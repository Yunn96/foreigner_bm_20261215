import json, pathlib, re, hashlib, unicodedata, urllib.parse, datetime
out=pathlib.Path(__file__).resolve().parent;root=out.parent.parent
read=lambda p:json.loads((root/p).read_text())
d=read(out.relative_to(root)/'runtime_current_private.json');foods={x['id']:x for x in d['foods']}
why={};sources={};aliases={}
def add(fid,reason):
 if fid in foods:why.setdefault(fid,set()).add(reason)
def url(u):
 try:
  p=urllib.parse.urlsplit(u);return p.netloc.lower().replace('.m.wikipedia.org','.wikipedia.org')+urllib.parse.unquote(p.path).replace('_',' ').rstrip('/').casefold()
 except:return u
def broad(u):return bool(re.search(r'cuisine|list of|food in|food and drink|cooking|gastronomy',url(u)))
def name(n):return ''.join(c for c in unicodedata.normalize('NFKD',n).casefold() if c.isalnum())
old28=read('research_notes/위키백과 음식 정확성 재검토/audit_catalog.json')
for r in old28['food_reviews']:add(r['food_id'],'stage28_1083_composition_and_dietary_audit')
for folder in ['음식 데이터 독립 표본 검수','음식 판정 교정과 재검증','남은 식이 판정 후속 검수','식이 판정 안정화와 사용시험 준비']:
 m=read('research_notes/'+folder+'/sample_manifest.json')
 for r in m['sample']:add(r['foodId'],'previous_sample_'+folder)
 p=root/'research_notes'/folder/'holdout_exclusions.json'
 if p.exists():
  for fid in json.loads(p.read_text()).get('combinedExcludedFoodIds',[]):add(fid,'prior_exposure_union_'+folder)
for r in read('mvp/food-roulette/public/data/dietary-corrections.json')['foods']:add(r['foodId'],'existing_food_specific_correction')
for r in read('research_notes/식이 판정 안정화와 사용시험 준비/fresh_review_queue.json')['cases']:add(r['foodId'],'current35_source_review')
p41='research_notes/전체 음식 재료 분리 검수/'
for fn,key in [('gap_review_additions.json','foods'),('gap_review_supplement.json','foods'),('expression_review_a_cases.json','cases'),('expression_review_b_cases.json','cases')]:
 for r in read(p41+fn)[key]:add(r['foodId'],'stage41_semantic_review_'+fn)
# Include every actual new ingredient addition, and unresolved reviewed case (not just successful additions).
for r in read('mvp/food-roulette/public/data/ingredient-details.json')['foods']:
 if any(a.get('provenance')=='new_source_reviewed_assertion' for a in r['assertions']):add(r['foodId'],'stage41_new_direct_assertion')
initial={k:sorted(v) for k,v in why.items()}
# Source identities from original audit receipts, not only current food URL fields.
reviewedUrls=set()
def gather_urls(x):
 if isinstance(x,dict):
  for k,v in x.items():
   if k in ['url','canonical_article_url','sourceUrl'] and isinstance(v,str) and v.startswith('http'):reviewedUrls.add(v)
   elif k in ['sourceUrls','evidenceUrls','reviewedSourceUrls'] and isinstance(v,list):reviewedUrls.update(u for u in v if isinstance(u,str) and u.startswith('http'))
   else:gather_urls(v)
 elif isinstance(x,list):
  for v in x:gather_urls(v)
gather_urls(old28['source_observations'])
gather_urls(old28['food_reviews'])
for folder in ['음식 데이터 독립 표본 검수','음식 판정 교정과 재검증','남은 식이 판정 후속 검수','식이 판정 안정화와 사용시험 준비']:
 for pattern in ['audit_*_reference.json','source_read*.json','adjudication_*.json']:
  for p in (root/'research_notes'/folder).glob(pattern):gather_urls(json.loads(p.read_text()))
for fn in ['gap_review_additions.json','gap_review_supplement.json','expression_review_a_cases.json','expression_review_b_cases.json','component_definitions.json']:gather_urls(read(p41+fn))
# Current completed references, if available before final candidate freeze, expand exposure.
for p in out.glob('reader_*/reference.json'):gather_urls(json.loads(p.read_text()))

defUrls={url(u) for x in read(p41+'component_definitions.json')['definitions'] for u in x.get('sourceUrls',[])}
for f in foods.values():
 if any(url(u) in defUrls for u in f.get('sourceUrls',[])+[u for a in f['ingredients'] for u in a.get('sourceUrls',[])]):add(f['id'],'source_identity_equals_stage41_definition')
# Article redirect equality from existing retrieval metadata only; no new content read.
redirect={}
for r in read(p41+'source-retrieval-ledger.json')['sources']:
 if r.get('resolvedUrl'):redirect[url(r['url'])]=url(r['resolvedUrl'])
def canon(u):return redirect.get(url(u),url(u))
# Exact source identity/family/name closure. Dedicated article shared by a differently named form remains exposed.
changed=True;rounds=[]
while changed:
 before=set(why);exurls={canon(u) for fid in why for u in foods[fid].get('sourceUrls',[]) if not broad(u)}|{canon(u) for u in reviewedUrls if not broad(u)}
 exnames={name(n) for fid in why for n in [foods[fid]['nameEn']]+[x.get('text','') for x in foods[fid].get('localNames',[]) if isinstance(x,dict)] if name(n)}
 exfamily={foods[fid].get('drawFamilyId') or foods[fid].get('familyId') or fid for fid in why}
 for fid,f in foods.items():
  if fid in why:continue
  matches=[u for u in f.get('sourceUrls',[]) if canon(u) in exurls and not broad(u)]
  if matches:add(fid,'same_dedicated_source_identity');sources[fid]=matches
  elif (f.get('drawFamilyId') or f.get('familyId') or fid) in exfamily:add(fid,'same_draw_or_food_family_conservative')
  elif any(name(n) in exnames for n in [f['nameEn']]+[x.get('text','') for x in f.get('localNames',[]) if isinstance(x,dict)] if name(n)):add(fid,'same_normalized_name_alias')
 for rel in d.get('relationships',[]):
  ids=rel.get('foodIds',[])
  if any(fid in why for fid in ids):
   for fid in ids:add(fid,'recorded_identity_or_variant_relationship_conservative')
 changed=set(why)!=before;rounds.append(len(set(why)-before))
# Broad-source reuse cannot be resolved from ID metadata: quarantine records relying only on shared broad pages.
exbroad={canon(u) for fid in why for u in foods[fid].get('sourceUrls',[]) if broad(u)}|{canon(u) for u in reviewedUrls if broad(u)}
broadReviewed=[];broadQuarantine=[]
for fid,f in foods.items():
 if fid in why:continue
 overlap=[u for u in f.get('sourceUrls',[]) if broad(u) and canon(u) in exbroad]
 if overlap:
  dedicated=[u for u in f.get('sourceUrls',[]) if not broad(u)]
  if not dedicated:add(fid,'shared_broad_source_only_paragraph_leakage_unresolved');broadQuarantine.append({'foodId':fid,'urls':overlap})
  else:broadReviewed.append({'foodId':fid,'sharedBroadUrls':overlap,'freshDedicatedUrls':dedicated,'rule':'Blind packet uses dedicated article only. Shared cuisine paragraphs excluded from validation source facts; if dedicated page insufficient mark unassessed.'})
remaining=sorted(set(foods)-set(why))
obj={'createdAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'stage':'Frame preparation before fresh sample/candidate freeze','population':len(foods),'initialExclusionCount':len(initial),'initialExclusions':initial,'exclusionCount':len(why),'eligibleCount':len(remaining),'excluded':{k:sorted(v) for k,v in sorted(why.items())},'eligibleFoodIds':remaining,'sameDedicatedSourceEvidence':sources,'reviewedSourceIdentityUrls':sorted(reviewedUrls),'identityClosureRounds':rounds,'broadSourceOnlyQuarantine':broadQuarantine,'eligibleBroadSourceOverlapWithDedicatedOnlyRule':broadReviewed,'limits':['Original collection and illustration source exposure applies to all2244; fresh means held from all earlier dietary audits and current correction.','Mechanical matching cannot establish all cross-language alias equivalences; identity uncertainty remains a limit, not proof of independence.','Metadata/source body retrieval without semantic reading in41 not treated as a dietary source review.','Whole shared cuisine pages not all counted as read; records relying only on already-shared broad sources quarantined because paragraph separation cannot be established.']}
(out/'holdout_exclusions_prepared.json').write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:obj[k] for k in ['population','initialExclusionCount','exclusionCount','eligibleCount']}));print('broadquarantine',len(broadQuarantine),'eligiblebroadwithdedicated',len(broadReviewed))
