"""Fetch public Wikipedia extracts at low rate. Retrieval is never semantic review."""
import collections, datetime, hashlib, json, pathlib, ssl, time, urllib.parse, urllib.request, urllib.error

ROOT=pathlib.Path(__file__).resolve().parent
DATA=json.loads((ROOT/'current-inventory-snapshot.json').read_text())
DEST=ROOT/'source_extracts'; DEST.mkdir(exist_ok=True)
urls=sorted({u for f in DATA['foods'] for u in f.get('sourceUrls',[])+[u for i in f['ingredients'] for u in i.get('sourceUrls',[])]})
groups=collections.defaultdict(list)
for url in urls:
    parsed=urllib.parse.urlparse(url)
    if parsed.scheme!='https' or not parsed.netloc.endswith('.wikipedia.org') or not parsed.path.startswith('/wiki/'):
        raise ValueError('Unexpected source '+url)
    title=urllib.parse.unquote(parsed.path[6:]).replace('_',' ')
    groups[parsed.netloc].append((url,title))
context=ssl.create_default_context(cafile='/etc/ssl/cert.pem')
ledger={'schemaVersion':1,'readDate':'2026-11-04','retrievalMethod':'Public MediaWiki API plaintext extracts and revision IDs; TLS validated using system CA; at most 20 titles per batch; one-second minimum interbatch delay','semanticReview':'not_performed_by_fetch','sources':[],'batches':[]}
ledgerpath=ROOT/'source-retrieval-ledger.json'
if ledgerpath.exists():
    prior=json.loads(ledgerpath.read_text())
    if any(b.get('accessStopped') for b in prior.get('batches',[])):
        raise SystemExit('Previous access/rate limit recorded. No automatic retry. Preserve ledger and obtain a later explicitly authorized collection plan before resuming.')
    ledger['sources']=prior.get('sources',[]); ledger['batches']=prior.get('batches',[])
done={x['url'] for x in ledger['sources']}
for host,pairs in groups.items():
    pairs=[p for p in pairs if p[0] not in done]
    # Full extracts support one page per request. Multi-page exlimit applies to
    # intro-only mode; do not repeat the first run's 157 empty-extract limitation.
    for start in range(0,len(pairs),1):
        batch=pairs[start:start+1]
        params={'action':'query','format':'json','formatversion':'2','prop':'extracts|revisions|info','explaintext':'1','exlimit':'1','redirects':'1','rvprop':'ids|timestamp','inprop':'url','titles':'|'.join(title for _,title in batch),'maxlag':'5'}
        requrl=f'https://{host}/w/api.php?'+urllib.parse.urlencode(params)
        stamp=datetime.datetime.now(datetime.timezone.utc).isoformat()
        batchreceipt={'host':host,'requestedTitles':[t for _,t in batch],'requestedAt':stamp}
        try:
            request=urllib.request.Request(requrl,headers={'User-Agent':'FoodRouletteIngredientAudit/1.0 (public food evidence audit; single connection; no authentication)','Accept':'application/json'})
            with urllib.request.urlopen(request,context=context,timeout=45) as response:
                body=response.read(); status=response.status
            result=json.loads(body)
            if 'error' in result: raise ValueError('API '+str(result['error']))
            receipt_name='response-'+hashlib.sha256(body).hexdigest()[:20]+'.json'
            (DEST/receipt_name).write_bytes(body)
            batchreceipt.update(responsePath='source_extracts/'+receipt_name,apiWarnings=result.get('warnings',{}))
            query=result.get('query',{}); pages={p['title']:p for p in query.get('pages',[])}
            mapping={r['from']:r['to'] for key in ['normalized','converted','redirects'] for r in query.get(key,[])}
            for url,title in batch:
                seen=set()
                while title in mapping and title not in seen:
                    seen.add(title); title=mapping[title]
                page=pages.get(title)
                # API may normalize Unicode/title case; exact resolved title only.
                record={'id':'R41_SRC_'+hashlib.sha256(url.encode()).hexdigest()[:12],'url':url,'requestedAt':stamp,'retrievalStatus':'unresolved','semanticReviewStatus':'not_semantically_reviewed','httpStatus':status}
                if page and not page.get('missing') and page.get('extract'):
                    extract=page['extract']; key=hashlib.sha256(url.encode()).hexdigest()[:20]+'.txt'
                    (DEST/key).write_text(extract)
                    record.update(retrievalStatus='retrieved',resolvedTitle=page['title'],resolvedUrl=page.get('canonicalurl'),pageId=page.get('pageid'),revisionId=(page.get('revisions') or [{}])[0].get('revid'),revisionTimestamp=(page.get('revisions') or [{}])[0].get('timestamp'),extractPath='source_extracts/'+key,extractSha256=hashlib.sha256(extract.encode()).hexdigest(),extractCharacters=len(extract))
                else:
                    record['error']='missing_page' if page and page.get('missing') else 'empty_or_unresolved_extract'
                ledger['sources'].append(record)
            batchreceipt.update(status='retrieved',httpStatus=status,responseSha256=hashlib.sha256(body).hexdigest())
        except (urllib.error.HTTPError, urllib.error.URLError,TimeoutError,ValueError) as error:
            batchreceipt.update(status='failed',error=str(error))
            for url,title in batch:
                ledger['sources'].append({'id':'R41_SRC_'+hashlib.sha256(url.encode()).hexdigest()[:12],'url':url,'requestedAt':stamp,'retrievalStatus':'unavailable','semanticReviewStatus':'not_semantically_reviewed','error':str(error)})
            if isinstance(error,urllib.error.HTTPError) and error.code in [403,429]:
                # Do not retry a host access/rate block through another route.
                batchreceipt['accessStopped']=True
                blocked={x['url'] for x in ledger['sources']}
                for url,title in pairs[start+1:]:
                    if url not in blocked:
                        ledger['sources'].append({'id':'R41_SRC_'+hashlib.sha256(url.encode()).hexdigest()[:12],'url':url,'retrievalStatus':'not_attempted_host_block','semanticReviewStatus':'not_semantically_reviewed','error':'Host access/rate block; no bypass or retry'})
        ledger['batches'].append(batchreceipt)
        ledger['counts']=dict(collections.Counter(s['retrievalStatus'] for s in ledger['sources']))
        ledgerpath.write_text(json.dumps(ledger,ensure_ascii=False,indent=2)+'\n')
        print(len(ledger['sources']),len(urls),ledger['counts'],flush=True)
        if batchreceipt.get('accessStopped'):
            # Rate limits may be shared by Wikimedia hosts. Stop globally.
            known={x['url'] for x in ledger['sources']}
            for remaining_url in urls:
                if remaining_url not in known:
                    ledger['sources'].append({'id':'R41_SRC_'+hashlib.sha256(remaining_url.encode()).hexdigest()[:12],'url':remaining_url,'retrievalStatus':'not_attempted_global_access_stop','semanticReviewStatus':'not_semantically_reviewed','error':'Public API rate/access limit; global stop without bypass'})
            ledger['counts']=dict(collections.Counter(s['retrievalStatus'] for s in ledger['sources']))
            ledgerpath.write_text(json.dumps(ledger,ensure_ascii=False,indent=2)+'\n')
            raise SystemExit('Access limit: all further collection stopped.')
        time.sleep(60)
print('DONE',ledger['counts'],flush=True)
