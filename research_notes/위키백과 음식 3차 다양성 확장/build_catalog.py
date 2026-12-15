"""Offline, append-only third research merge. Run with Python 3; no packages/network.
Reads immutable first/second collections and stable regional deltas. Writes HERE only.
The matrix is a research ingredient screen, not a user/clinical/restaurant rule engine.
"""
from pathlib import Path
from collections import Counter, defaultdict
from urllib.parse import urlsplit, urlunsplit, unquote
import copy, hashlib, json, re, statistics, unicodedata

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OLD = ROOT / 'research_notes/위키백과 나라별 음식 확장 수집'
FIRST = ROOT / 'research_notes/위키백과 세계 음식 데이터 수집'
DATE = '2026-10-29'
VERSION = '0.3.0-wikipedia-research-2026-10-29'
FILES = ['asia_delta.json', 'europe_delta.json', 'other_regions_delta.json']
REGIONS = ['아시아', '유럽·서아시아', '아프리카·아메리카·오세아니아']
def read(p): return json.loads(p.read_text())
def write(name, obj, compact=False):
    (HERE/name).write_text(json.dumps(obj, ensure_ascii=False, indent=None if compact else 2, separators=(',', ':') if compact else None)+'\n')
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def objsha(v): return hashlib.sha256(json.dumps(v, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()).hexdigest()
def uniq(v): return list(dict.fromkeys(v))
def urlkey(u):
    p=urlsplit(u)
    return urlunsplit((p.scheme.lower(),p.netloc.lower(),unquote(p.path).replace(' ','_').rstrip('/'),p.query,''))
def norm(s): return re.sub(r'[^\w]+','',unicodedata.normalize('NFKC',s).casefold())
def md(s): return str(s).replace('|','\\|').replace('\n',' ')
def rawkey(filename,pointer): return 'batch3/'+filename+'#'+pointer

# Snapshot BOTH previous collections and reports; never write to these paths.
protected = [p for folder in [FIRST,OLD] for p in sorted(folder.rglob('*')) if p.is_file()]
protected += [ROOT/'reports/위키백과 세계 음식 데이터 수집.md',ROOT/'reports/위키백과 나라별 음식 확장 수집.md']
hashes = {str(p.relative_to(ROOT)):sha(p) for p in protected}
manifest = HERE/'baseline_integrity.json'
if manifest.exists():
    assert read(manifest)['sha256']==hashes, 'Previously recorded baseline files changed'
else:
    write('baseline_integrity.json', {'captured_at':DATE,'basis':'Build-start snapshot of both earlier collections and reports; parent independently compares turn-start snapshot.','file_count':len(hashes),'sha256':hashes})
base=read(OLD/'food_catalog.json'); base_eval=read(OLD/'dietary_evaluations.json')
first=read(FIRST/'food_catalog.json')
options_doc=read(ROOT/'research_notes/음식 룰렛 식이 규칙과 데이터/option_catalog.json')
options={x['id']:x for x in options_doc['entries']}; assert len(options)==119
raw=[read(HERE/f) for f in FILES]
input_hashes={f:sha(HERE/f) for f in FILES}
selected=base['metadata']['selected_countries_regions']
countries={c['country_code']:c['name'] for c in base['coverage']}
base_n=len(base['foods']); oldrow_n=len(base_eval['evaluations'])
assert base_n==627 and oldrow_n==base_n*len(options)

registry_path=HERE/'id_registry.json'
old_registry=read(OLD/'id_registry.json')
registry=read(registry_path) if registry_path.exists() else copy.deepcopy(old_registry)
registry.setdefault('relationship_raw',{})
registry['version']=2
for group,values in old_registry.items():
    if isinstance(values,dict):
        assert all(registry[group].get(k)==v for k,v in values.items()), 'Inherited registry overwritten'
# Floors come from all real baseline entities, not incomplete raw-ID maps.
seed={
 'source_url':('WP_S',[s['source_id'] for s in base['sources']]),
 'evidence_raw':('WP_E',[e['evidence_id'] for e in base['evidence']]),
 'food_raw':('WP_D',[f['food_id'] for f in base['foods']]),
 'composition_raw':('WP_C',[f['composition_id'] for f in base['foods']]),
 'queue_raw':('WP_Q',[q['queue_id'] for q in base['discovery_queue']]),
 'relationship_raw':('WP_REL',[r['relationship_id'] for r in base['identity_relationships']]),
 'profile_parameters':('REF3_',[])}
for s in base['sources']: registry['source_url'].setdefault(urlkey(s['url']),s['source_id'])
def allocate(group,key):
    prefix,baseline_values=seed[group]
    if key not in registry[group]:
        values=list(registry[group].values())+baseline_values
        largest=max([int(v[len(prefix):]) for v in values if isinstance(v,str) and v.startswith(prefix) and v[len(prefix):].isdigit()]+[0])
        registry[group][key]=f'{prefix}{largest+1:03d}'
    return registry[group][key]

sources=copy.deepcopy(base['sources']); evidence=copy.deepcopy(base['evidence']); foods=copy.deepcopy(base['foods'])
profiles=copy.deepcopy(base_eval['reference_profiles']); rows=copy.deepcopy(base_eval['evaluations'])
relationships=copy.deepcopy(base['identity_relationships']); queue=copy.deepcopy(base['discovery_queue'])
adjustments=copy.deepcopy(base['reference_qa_adjustments']); decisions=copy.deepcopy(base['deduplication_decisions'])
cross=copy.deepcopy(base['crosswalk'])
for group in ['source_ids','evidence_ids','food_ids','composition_ids','ingredient_assertion_ids','finding_ids','profile_ids','queue_ids','relationship_ids']:
    cross.setdefault(group,{})
source_index={urlkey(s['url']):s for s in sources}
source_map={}; evidence_map={}; food_map={}; comp_map={}

def register_source(s,filename,pointer,raw_id=None):
    u=s.get('url') or s.get('requested_url') or s.get('candidate_url')
    if not u or not u.startswith(('https://','http://')): return None
    k=urlkey(u); sid=allocate('source_url',k)
    if k not in source_index:
        ns={a:copy.deepcopy(v) for a,v in s.items() if a not in ['evidence','observations','access_observations']}
        ns.update(source_id=sid,url=u,canonical_url_key=k,language=s.get('language') or urlsplit(u).netloc.split('.')[0],original_source_ids=[],observations=[],evidence_ids=[],attribution='Wikipedia contributors; Korean paraphrase/translation and structured extraction by Codex',production_eligible=False)
        ns.setdefault('revision_id',None); ns.setdefault('observed_license',None)
        sources.append(ns);source_index[k]=ns
    ns=source_index[k]
    provenance=rawkey(filename,pointer)
    observation={a:copy.deepcopy(v) for a,v in s.items() if a not in ['evidence','observations','access_observations']}
    observation.update(source_batch='batch3/'+filename,provenance=provenance,original_source_id=raw_id,verification_status=s.get('verification_status',s.get('status')),observed_license=s.get('observed_license'),revision_id=s.get('revision_id'))
    ns.setdefault('observations',[]).append(observation)
    if raw_id:
        source_map[raw_id]=sid
        ns['original_source_ids']=uniq(ns.get('original_source_ids',[])+[raw_id])
    cross['source_ids'][provenance]=sid
    return ns

for filename,batch in zip(FILES,raw):
    for sn,s in enumerate(batch['sources']):
        ns=register_source(s,filename,f'/sources/{sn}',s['source_id'])
        for en,e in enumerate(s.get('evidence',[])):
            key=rawkey(filename,f'/sources/{sn}/evidence/{en}')
            eid=allocate('evidence_raw',key)
            ne=copy.deepcopy(e)
            ne.update(evidence_id=eid,source_id=ns['source_id'],original_evidence_ids=[e['evidence_id']],source_batch='batch3/'+filename,provenance=key,content_kind='authored_Korean_paraphrase_or_translation',verification_status=s['verification_status'],production_eligible=False)
            evidence.append(ne);evidence_map[e['evidence_id']]=eid;cross['evidence_ids'][key]=eid
            ns['evidence_ids']=uniq(ns.get('evidence_ids',[])+[eid])
        for obsfield in ['observations','access_observations']:
            for on,o in enumerate(s.get(obsfield,[])):
                if not o.get('url'):o=dict(o,url=s['url'])
                register_source(o,filename,f'/sources/{sn}/{obsfield}/{on}')
    # Includes opened candidate pages that did not become food sources, failures and redirects.
    for n,o in enumerate(batch['metadata'].get('access_observations',[])):
        register_source(o,filename,f'/metadata/access_observations/{n}')
    for n,q in enumerate(batch.get('discovery_queue',[])):
        status=q.get('verification_status',q.get('status'))
        if status=='direct_access_failed':status='확인 불가'
        if status in ['확인','확인 불가','불일치','존재만 확인']:
            qs=copy.deepcopy(q);qs['verification_status']=status
            register_source(qs,filename,f'/discovery_queue/{n}')

# Allocate all IDs before rekeying forward/new-to-new relationship references.
for filename,batch in zip(FILES,raw):
    for n,f in enumerate(batch['foods']):
        food_map[f['food_id']]=allocate('food_raw',rawkey(filename,f'/foods/{n}'))
        comp_map[f['composition_id']]=allocate('composition_raw',rawkey(filename,f'/foods/{n}/composition_id'))
def rekey(v):
    if isinstance(v,list):return [rekey(x) for x in v]
    if isinstance(v,dict):return {k:rekey(x) for k,x in v.items()}
    if isinstance(v,str):return food_map.get(v,comp_map.get(v,evidence_map.get(v,source_map.get(v,v))))
    return v
for filename,batch,region in zip(FILES,raw,REGIONS):
    for n,original in enumerate(batch['foods']):
        f=rekey(copy.deepcopy(original));fid=f['food_id'];cid=f['composition_id']
        key=rawkey(filename,f'/foods/{n}')
        cross['food_ids'][key]=fid;cross['composition_ids'][key+'/composition_id']=cid
        src=next(s for s in sources if s['source_id']==f['primary_source_id'])
        f.update(original_food_ids=[original['food_id']],original_composition_id=original['composition_id'],source_batch='batch3/'+filename,provenance=key,primary_collection_region=region,canonical_article_url=src['url'],identity_key=[urlkey(src['url']),norm(f['name_en'])],production_eligible=False)
        f.setdefault('primary_collection_country_code',next(a['code'] for a in f['country_associations'] if a['code'] in selected))
        f['maps_query_raw']=copy.deepcopy(original['maps_query'])
        q=f['maps_query'];term=q if isinstance(q,str) else q.get('term',q.get('text',q.get('query',f['name_en'])))
        f['maps_query']={'term':term,'status':'planned_untested','location':None,'country_is_food_context':True,'preserve_selected_variant':True,'venue_or_dietary_verification':False}
        for j,i in enumerate(f['ingredients']):
            i['ingredient_assertion_id']=f'{cid}_I{j+1:03d}';i['is_complete_recipe']=False
            cross['ingredient_assertion_ids'][key+f'/ingredients/{j}']=i['ingredient_assertion_id']
        for j,x in enumerate(f['dietary_findings']):
            x['finding_id']=f'{cid}_F{j+1:03d}'
            x['raw_scope']=copy.deepcopy(original['dietary_findings'][j]['scope'])
            x['scope']={'composition_id':cid,'level':'encyclopedia_described_composition','assessment':'narrow_declared_ingredient_exclusion_only','venue':None,'not_all_recipes':True}
            x['provenance']={'file':'batch3/'+filename,'json_pointer':f'/foods/{n}/dietary_findings/{j}'}
            cross['finding_ids'][key+f'/dietary_findings/{j}']=x['finding_id']
            # This links explicitly named core assertions, not inferred subingredients.
            x['matched_core_ingredient_assertion_ids']=[i['ingredient_assertion_id'] for i in f['ingredients'] if x['result']=='FALSE' and i['presence']=='core' and (i.get('name_ko','\0') in x['reason_ko'] or i['name_en'].casefold() in x['reason_ko'].casefold()) and set(i['evidence_ids'])&set(x['evidence_ids'])]
        f['all_catalog_options_ref']='dietary_evaluations.json'
        f['raw_identity_relationship_candidates']=copy.deepcopy(original.get('identity_relationship_candidates',[]))
        for j,candidate in enumerate(f.get('identity_relationship_candidates',[])):
            target=candidate.get('existing_food_id',candidate.get('related_food_id'))
            assert target or candidate.get('related_name'), (fid,candidate)
            rid=allocate('relationship_raw',key+f'/identity_relationship_candidates/{j}')
            candidate['relationship_id']=rid
            rel={'relationship_id':rid,'food_ids':[fid]+([target] if target else []),'unresolved_related_name':candidate.get('related_name') if not target else None,'relationship':candidate.get('relationship',candidate.get('relation')),'status':'named_compositions_retained_family_boundary_review_required','reason_ko':candidate.get('reason_ko',candidate.get('reason')),'identity_evidence_ids':candidate['evidence_ids'],'scope':'Source-reported relation or research review candidate only; not equivalent recipes, independent families, or validated roulette tickets.','roulette_weighting':'Review parent/child/related-family weighting before production.','raw_candidate':copy.deepcopy(original['identity_relationship_candidates'][j]),'provenance':key+f'/identity_relationship_candidates/{j}'}
            relationships.append(rel);cross['relationship_ids'][rel['provenance']]=rid
        foods.append(f)
newfoods=foods[base_n:]

# Exact names are an identity alarm; cuisine-page sharing is not a merge rule.
identities=defaultdict(list)
for f in foods:identities[norm(f['name_en'])].append(f['food_id'])
assert all(len(v)==1 for v in identities.values()), 'Exact normalized-name overlap needs explicit resolution'
decisions.append({'action':'no_exact_normalized_name_merge_in_third_batch','new_raw_records':len(newfoods),'new_retained_records':len(newfoods),'scope':'Exact normalized canonical names compared with all earlier records. Raw alias/source reviews retained; independent-family uniqueness not asserted.','provenance':'batch3/all_regions'})
shared=defaultdict(list)
for f in foods:shared[urlkey(f['canonical_article_url'])].append(f['food_id'])
newids={f['food_id'] for f in newfoods}
for url,ids in shared.items():
    if len(ids)>1 and newids.intersection(ids):
        decisions.append({'action':'retained_separate_named_compositions_sharing_article','url':url,'food_ids':ids,'scope':'Article sections/rows and named compositions are distinct in regional research; shared source alone does not establish aliases.','provenance':'batch3/shared_article_review'})
for filename,batch in zip(FILES,raw):
    for n,q in enumerate(batch.get('discovery_queue',[])):
        key=rawkey(filename,f'/discovery_queue/{n}');nq=rekey(copy.deepcopy(q))
        nq.update(queue_id=allocate('queue_raw',key),source_batch='batch3/'+filename,provenance=key,production_eligible=False)
        if key in cross['source_ids']:nq['attempt_source_id']=cross['source_ids'][key]
        queue.append(nq);cross['queue_ids'][key]=nq['queue_id']

reasons=copy.deepcopy(base_eval['reason_dictionary'])
reasons.update(REFERENCE_PROFILE_CONFLICT='한 옵션의 서로 다른 참조 매개변수를 단일 행으로 합치지 않는다. 원판정과 프로필을 모두 보존하고 통합행은 UNKNOWN이다.',NO_EXPLICIT_CORE_EVIDENCE='명시된 핵심 원료·근거·매개변수 연결이 불충분해 UNKNOWN이다.')
base_profile={oid:f'REF_{oid}_v1' for oid in options}
assert all(any(p['reference_profile_id']==pid and p['option_id']==oid for p in profiles) for oid,pid in base_profile.items())
profile_ids={p['reference_profile_id'] for p in profiles}
for f in newfoods:
    findings=defaultdict(list);f['reference_evaluation_ids']=[]
    for x in f['dietary_findings']:
        oid=x['option_id'];assert oid in options
        params=x.get('reference_parameters',{})
        key=f['source_batch']+'|'+json.dumps([oid,params],ensure_ascii=False,sort_keys=True)
        pid=allocate('profile_parameters',key)
        if pid not in profile_ids:
            profiles.append({'reference_profile_id':pid,'option_id':oid,'option_name_ko':options[oid]['ko'],'not_a_user_default':True,'parameters':copy.deepcopy(params),'parameters_status':'declared_regional_research_screen','source_batch':f['source_batch'],'catalog_version':options_doc['catalog_version'],'catalog_required_parameters':options[oid]['required_parameters'],'scope':'명시 원료 회피 하위조건만; 개인 진단·허용량·임상·종교인증·업소 안전 미평가.'})
            profile_ids.add(pid)
        cross['profile_ids'][key]=pid;x['reference_profile_id']=pid;findings[oid].append(x)
    for oid in options:
        xs=findings[oid];pids=uniq(x['reference_profile_id'] for x in xs)
        result='UNKNOWN';codes=['PARTIAL_COMPOSITION','REVIEW_NOT_RECORDED'];accepted=[];conditional=[]
        pid=pids[0] if len(pids)==1 else base_profile[oid]
        if len(pids)>1:codes=['PARTIAL_COMPOSITION','REFERENCE_PROFILE_CONFLICT']
        elif xs:
            codes=['PARTIAL_COMPOSITION','UNRESOLVED_VARIANT']
            for x in xs:
                assert x['result'] in ['FALSE','UNKNOWN']
                if x['result']!='FALSE':continue
                matched=[i for i in f['ingredients'] if i['ingredient_assertion_id'] in x['matched_core_ingredient_assertion_ids']]
                invalid=None
                if oid=='P010':conditional.append(x['finding_id']);invalid='CONDITIONAL_EXAMPLE_ONLY'
                elif not x.get('reference_parameters') or not x.get('evidence_ids') or not matched:invalid='NO_EXPLICIT_CORE_EVIDENCE'
                elif oid=='E005' and not any(re.search(r'\b(beef|pork|lamb|mutton|chicken|quail|duck|goose|venison|horse|poultry|veal|goat|turkey|rabbit|cow|pig|pigeon|sheep|lard|cattle|oxtail)\b',i['name_en'],re.I) for i in matched):invalid='ANIMAL_GROUP_UNRESOLVED'
                if invalid:
                    codes.append(invalid);adjustments.append({'food_id':f['food_id'],'option_id':oid,'finding_id':x['finding_id'],'action':'FALSE_to_UNKNOWN_in_reference_matrix','reason_code':invalid,'source_batch':f['source_batch']})
                else:accepted.append(x['finding_id'])
            if accepted:result='FALSE';codes=['EXPLICIT_INGREDIENT_CONFLICT']
        else:
            if oid.startswith(('M','D')):codes.append('MISSING_PERSONAL_PLAN')
            if oid.startswith('R'):codes.append('CERTIFICATION_OR_PROCESS_UNKNOWN')
            if oid.startswith('F'):codes.append('TEXTURE_OR_SERVICE_UNKNOWN')
        eid=f"{f['composition_id']}_{oid}";f['reference_evaluation_ids'].append(eid)
        row={'evaluation_id':eid,'food_id':f['food_id'],'composition_id':f['composition_id'],'option_id':oid,'reference_profile_id':pid,'result':result,'reason_codes':uniq(codes),'accepted_finding_ids':accepted,'conditional_example_finding_ids':conditional,'source_finding_ids':[x['finding_id'] for x in xs],'evidence_ids':uniq(e for x in xs for e in x['evidence_ids']),'production_eligible':False}
        if len(pids)>1:row['ambiguous_reference_profile_ids']=pids
        rows.append(row)

coverage=[]
for code in uniq(selected+[a['code'] for f in foods for a in f['country_associations']]):
    fs=[f for f in foods if code in {a['code'] for a in f['country_associations']}]
    before=sum(code in {a['code'] for a in f['country_associations']} for f in base['foods'])
    one=sum(code in {a['code'] for a in f['country_associations']} for f in first['foods'])
    coverage.append({'country_code':code,'name':countries.get(code,next(a['name'] for f in fs for a in f['country_associations'] if a['code']==code)),'collection_status':'selected_third_sample' if code in selected else 'incidental_association_not_independent_country_survey','first_batch_associated_unique_food_count':one,'before_associated_unique_food_count':before,'added_associated_unique_food_count':len(fs)-before,'associated_unique_food_count':len(fs),'primary_collection_count':sum(f['primary_collection_country_code']==code for f in foods),'third_batch_primary_collection_count':sum(f['primary_collection_country_code']==code for f in newfoods),'food_ids':[f['food_id'] for f in fs],'categories_seen':sorted({c for f in fs for c in f['categories']}),'gaps':['전수·대표성·모든 지역과 공동체 미확인','번역·복합원료·구체 변형 완전성 미확인','임상·업소·인증·접촉·정량·지도 검색 미검증'],'production_eligible':False})
selected_coverage=[c for c in coverage if c['country_code'] in selected]
food_source_ids={sid for f in foods for sid in f['source_ids']}
new_food_source_ids={sid for f in newfoods for sid in f['source_ids']}
for s in sources:
    observations=s.get('observations',[])
    statuses=[o.get('verification_status',o.get('status')) for o in observations]
    s['ever_directly_read']='확인' in statuses
    s['has_failed_access_observation']='확인 불가' in statuses
    s['has_mismatch_observation']='불일치' in statuses
    s['latest_observation_status']=statuses[-1] if statuses else s.get('verification_status')
    s['used_for_food_evidence']=s['source_id'] in food_source_ids
    s['used_for_third_batch_food_evidence']=s['source_id'] in new_food_source_ids
    s.setdefault('observed_license',None);s.setdefault('revision_id',None)
third_sources=[s for s in sources if any(o.get('source_batch','').startswith('batch3/') for o in s.get('observations',[]))]
def statuscounts(ss,batch3=False):
    counts=Counter()
    for s in ss:
        statuses={o.get('verification_status',o.get('status')) for o in s.get('observations',[]) if not batch3 or o.get('source_batch','').startswith('batch3/')}
        if '확인' in statuses:counts['directly_read']+=1
        if '확인 불가' in statuses:counts['failure_history']+=1
        if '불일치' in statuses:counts['mismatch_history']+=1
        if '확인 불가' in statuses and '확인' not in statuses:counts['failed_without_success']+=1
    return dict(counts)
results=Counter(r['result'] for r in rows);newresults=Counter(r['result'] for r in rows[oldrow_n:])
rawresults=Counter(x['result'] for f in newfoods for x in f['dietary_findings'])
# Breadth is editorial tag grouping; overlapping sets, never dietary eligibility.
category_groups={'채소':['vegetable','vegetables'],'콩':['legume','legumes'],'곡물·밥·죽':['grain','rice','porridge','starch'],'빵·반죽·면':['bread','pasta','noodle','noodles','dumpling','pancake','pastry','pie','sandwich'],'수프·스튜·커리':['soup','stew','curry'],'고기·가금':['meat','poultry','sausage'],'어류·해산물':['fish','seafood'],'디저트':['dessert','cake','biscuit'],'간식':['snack','street_food']}
category_counts={k:sum(bool(set(f['categories'])&set(tags)) for f in newfoods) for k,tags in category_groups.items()}
stats={'baseline_food_count':base_n,'new_raw_food_count':sum(len(b['foods']) for b in raw),'new_food_count':len(newfoods),'canonical_food_count':len(foods),'composition_count':len(foods),'semantic_independent_family_count':None,'new_foods_by_region':dict(zip(REGIONS,[len(b['foods']) for b in raw])),'selected_country_region_count':len(selected),'selected_country_associations_before':sum(c['before_associated_unique_food_count'] for c in selected_coverage),'selected_country_associations_added':sum(c['added_associated_unique_food_count'] for c in selected_coverage),'selected_country_associations_after':sum(c['associated_unique_food_count'] for c in selected_coverage),'country_food_link_count':sum(len(set(a['code'] for a in f['country_associations'])) for f in foods),'associated_country_region_count':len(coverage),'country_min':min(c['associated_unique_food_count'] for c in selected_coverage),'country_median':statistics.median(c['associated_unique_food_count'] for c in selected_coverage),'country_max':max(c['associated_unique_food_count'] for c in selected_coverage),'ingredient_assertion_count':sum(len(f['ingredients']) for f in foods),'new_ingredient_assertion_count':sum(len(f['ingredients']) for f in newfoods),'ingredient_presence_counts':dict(Counter(i['presence'] for f in foods for i in f['ingredients'])),'registered_source_count':len(sources),'registered_unique_url_count':len(source_index),'new_registered_unique_url_count':len(sources)-len(base['sources']),'source_status_counts':statuscounts(sources),'third_batch_observed_unique_url_count':len(third_sources),'third_batch_source_status_counts':statuscounts(third_sources,True),'food_evidence_source_url_count':len(food_source_ids),'third_batch_food_evidence_source_url_count':len(new_food_source_ids),'third_batch_food_evidence_language_counts':dict(Counter(s['language'] for s in sources if s['source_id'] in new_food_source_ids)),'primary_food_source_url_count':len({urlkey(f['canonical_article_url']) for f in foods}),'third_batch_primary_food_source_url_count':len({urlkey(f['canonical_article_url']) for f in newfoods}),'evidence_count':len(evidence),'new_evidence_count':len(evidence)-len(base['evidence']),'source_urls_with_observed_revision':sum(any(o.get('revision_id') for o in s['observations']) for s in sources),'reference_profile_count':len(profiles),'new_reference_profile_count':len(profiles)-len(base_eval['reference_profiles']),'option_count':len(options),'reference_evaluation_count':len(rows),'new_reference_evaluation_count':len(rows)-oldrow_n,'reference_result_counts':{k:results[k] for k in ['TRUE','FALSE','UNKNOWN']},'new_reference_result_counts':{k:newresults[k] for k in ['TRUE','FALSE','UNKNOWN']},'new_raw_finding_result_counts':dict(rawresults),'discovery_queue_count':len(queue),'new_discovery_queue_count':len(queue)-len(base['discovery_queue']),'relationship_review_group_count':len(relationships),'new_relationship_review_group_count':len(relationships)-len(base['identity_relationships']),'new_category_group_counts_overlapping':category_counts,'new_category_group_tag_mapping':category_groups,'new_raw_category_counts':dict(Counter(c for f in newfoods for c in f['categories'])),'all_foods_partial':all(f['composition_completeness']=='partial' for f in foods),'production_eligible_food_count':sum(f['production_eligible'] for f in foods)}
metadata=copy.deepcopy(base['metadata'])
metadata.update(dataset_version=VERSION,created_at=DATE,baseline_dataset_version=base['metadata']['dataset_version'],scope='선정35개 국가·지역의 3차 다양성 목적표집. 음식·음식유형·명명 지역 구성의 레코드 수이며 독립 음식군·전수·대표성·출시 준비를 뜻하지 않음.',statistics=stats,input_files=[{'file':'batch3/'+f,'local_file':f,'sha256':input_hashes[f],'metadata':raw[n]['metadata']} for n,f in enumerate(FILES)],baseline_integrity_file='baseline_integrity.json',identity_registry_file='id_registry.json')
output={'metadata':metadata,'sources':sources,'evidence':evidence,'foods':foods,'crosswalk':cross,'deduplication_decisions':decisions,'identity_relationships':relationships,'discovery_queue':queue,'coverage':coverage,'reference_qa_adjustments':adjustments}
evalmeta=copy.deepcopy(base_eval['metadata'])
evalmeta.update(dataset_version=VERSION,evaluated_at=DATE,row_count=len(rows),results=stats['reference_result_counts'],reference_profile_policy='All 178 baseline profiles and 74613 baseline rows preserved. New declared profiles use REF3; unassessed new options use original REF_OPTION_v1. Different profiles never silently collapse; one option-row is not actual-user instance completeness.')
write('id_registry.json',registry)
write('food_catalog.json',output)
write('dietary_evaluations.json',{'metadata':evalmeta,'reason_dictionary':reasons,'reference_profiles':profiles,'evaluations':rows},True)
write('country_coverage.json',{'date':DATE,'basis':'Distinct food IDs associated with each selected country; shared foods counted once per country and once globally. Primary allocation is a separate denominator.','statistics':{k:stats[k] for k in ['selected_country_associations_before','selected_country_associations_added','selected_country_associations_after','country_min','country_median','country_max']},'selected_countries':selected_coverage,'incidental_country_codes':[c['country_code'] for c in coverage if c['country_code'] not in selected]})

rowsbyfood=defaultdict(list)
for r in rows:
    if r['result']=='FALSE':rowsbyfood[r['food_id']].append(r['option_id'])
relationbyfood=defaultdict(list)
byid={f['food_id']:f for f in foods}
for r in relationships:
    r.setdefault('names',[byid[fid]['name_en'] for fid in r['food_ids']])
    for fid in r['food_ids']:relationbyfood[fid].append(r['relationship_id'])
# Add names before final serialization; inherited relations already had names.
write('food_catalog.json',output)
presence={'core':'핵심','typical':'전형','optional':'선택','variant_only':'변형'}
def foodtable(path,tablefoods,title):
    lines=[f'# {title}','',f'{DATE} · {len(tablefoods):,}개 레코드. 나라별 주 배치로 음식마다 한 번씩 표시하며, 공유 국가 연결은 [국가 비교](country_coverage.md)에서 확인한다.','', '핵심/전형/선택/변형은 해당 문서 구성의 포함 방식이다. 핵심도 모든 레시피의 필수 원료를 보증하지 않는다. 또는/or 대안은 동시 포함이 아니다. 모든 구성은 partial·production_eligible=false다.','', '충돌은 해당 고정 참조 프로필의 원료 회피 FALSE만 표시한다. 나머지 옵션은 UNKNOWN이며 적합 증명이 아니다. 원문 라벨은 reported_dietary_labels에 별도 보존했다. 지도 검색은 planned_untested, 번역·업소·임상·인증·접촉·정량은 미검증이다.','', 'Wikipedia contributors의 본문을 한국어로 요약·번역·구조화했다. 원문 URL과 확인된 판본은 JSON에 보존했으며 원문 전체·이미지는 복제하지 않았다.']
    for code in selected:
        fs=[f for f in tablefoods if f['primary_collection_country_code']==code]
        lines += ['',f'## {countries[code]} ({code}) — 주 배치 {len(fs)}개','','| ID·차수 | 음식명·현지 표기·분류 | 국가 연결 | 재료와 포함 방식 | 원료 충돌·미확인 | Wikipedia |','|---|---|---|---|---|---|']
        for f in fs:
            local=' / '.join((x['text'] if isinstance(x,dict) else x) for x in f.get('name_local',[]))
            name=f"{f['name_ko']} / {f['name_en']}"+(f' / {local}' if local else '')+' · '+', '.join(f['categories'])
            ing='; '.join(f"{i.get('name_ko',i['name_en'])} [{presence.get(i['presence'],i['presence'])}]" for i in f['ingredients'])
            conflicts=', '.join(f'{oid} {options[oid]["ko"]}' for oid in rowsbyfood[f['food_id']]) or '확정 충돌 기록 없음; 적합 증명 아님'
            unknown='; '.join(f['unresolved_components'][:2])
            rel='; 관계 검토 '+','.join(relationbyfood[f['food_id']]) if relationbyfood[f['food_id']] else ''
            lines.append('| '+' | '.join([f"{f['food_id']} {'3차 신규' if f['food_id'] in newids else '1·2차 보존'}",md(name),', '.join(a['code'] for a in f['country_associations']),md(ing),md(conflicts+' / 미확인: '+unknown+rel),f"[본문](<{f['canonical_article_url']}>)"])+ ' |')
    if path=='food_catalog.md':
        lines += ['','## 음식군·지역형 관계 검토','', '아래는 동의어 확정이나 독립 추첨권의 보증이 아닌 관계 후보다. 원래 ID와 근거·판정 범위는 JSON에 보존했다.']
        for r in relationships:lines.append('\n'+r['relationship_id']+' — '+', '.join(r['names'])+': '+str(r['reason_ko']))
    (HERE/path).write_text('\n'.join(lines)+'\n')
foodtable('food_catalog.md',foods,'위키백과 음식 1·2·3차 누적 전체표')
foodtable('third_batch_foods.md',newfoods,'위키백과 3차에서 새로 추가한 음식만 보기')
coverage_lines=['# 선정35개 국가·지역 음식 연결 비교','', '각 국가와 근거로 연결된 고유 food_id 수다. 공유 음식은 국가마다 한 번, 전체 고유 레코드에서는 한 번 센다. 주 배치 수와 다르며 전수·대표성을 뜻하지 않는다.','','| 국가·지역 | 1차 | 2차 누적 | 3차 추가 | 3차 누적 |','|---|---:|---:|---:|---:|']
for c in selected_coverage:coverage_lines.append(f"| {c['name']} ({c['country_code']}) | {c['first_batch_associated_unique_food_count']} | {c['before_associated_unique_food_count']} | {c['added_associated_unique_food_count']} | {c['associated_unique_food_count']} |")
coverage_lines+=['',f"선정국 연결 합계 {stats['selected_country_associations_before']} → {stats['selected_country_associations_after']}; 최소 {stats['country_min']}, 중앙 {stats['country_median']}, 최대 {stats['country_max']}. 부수 연결을 포함한 {stats['associated_country_region_count']}개 국가·지역은 추가 조사 완료 국가 수가 아니다."]
(HERE/'country_coverage.md').write_text('\n'.join(coverage_lines)+'\n')

# Structural QA is deliberately explicit about its limits.
checks={}
def check(name,value):
    checks[name]=bool(value)
    assert value,name
check('all_earlier_files_sha256_unchanged',all(sha(ROOT/p)==h for p,h in hashes.items()))
check('final_regional_input_hashes_match',all(sha(HERE/p)==h for p,h in input_hashes.items()))
check('all_627_baseline_food_objects_unchanged',foods[:base_n]==base['foods'])
check('all_74613_baseline_evaluation_objects_unchanged',rows[:oldrow_n]==base_eval['evaluations'])
check('all_178_baseline_profiles_unchanged',profiles[:len(base_eval['reference_profiles'])]==base_eval['reference_profiles'])
check('baseline_evidence_queue_relations_adjustments_preserved',evidence[:len(base['evidence'])]==base['evidence'] and queue[:len(base['discovery_queue'])]==base['discovery_queue'] and relationships[:len(base['identity_relationships'])]==base['identity_relationships'] and adjustments[:len(base['reference_qa_adjustments'])]==base['reference_qa_adjustments'])
check('baseline_crosswalk_keys_values_preserved',all(all(cross[g].get(k)==v for k,v in values.items()) for g,values in base['crosswalk'].items()))
check('baseline_source_observation_prefixes_preserved',all(source_index[urlkey(s['url'])]['observations'][:len(s.get('observations',[]))]==s.get('observations',[]) for s in base['sources']))
for label,items,key in [('food',foods,'food_id'),('composition',foods,'composition_id'),('source',sources,'source_id'),('evidence',evidence,'evidence_id'),('profile',profiles,'reference_profile_id'),('evaluation',rows,'evaluation_id'),('queue',queue,'queue_id'),('relationship',relationships,'relationship_id')]:
    check(label+'_ids_unique',len(items)==len({x[key] for x in items}))
sourceids={s['source_id'] for s in sources}; evidenceids={e['evidence_id'] for e in evidence}; foodids=set(byid); compids={f['composition_id'] for f in foods}
findings_byid={x['finding_id']:x for f in foods for x in f['dietary_findings']}
ingredients_byid={i['ingredient_assertion_id']:i for f in foods for i in f['ingredients']}
profile_byid={p['reference_profile_id']:p for p in profiles}
findingids=set(findings_byid)
check('ingredient_assertion_ids_unique',len(ingredients_byid)==sum(len(f['ingredients']) for f in foods))
check('finding_ids_unique',len(findings_byid)==sum(len(f['dietary_findings']) for f in foods))
check('all_evidence_source_refs_exist',all(e['source_id'] in sourceids for e in evidence))
check('food_source_refs_exist',all(set(f['source_ids'])<={*sourceids} and f['primary_source_id'] in sourceids for f in foods))
check('all_structured_evidence_refs_exist',all(set(x.get('evidence_ids',[]))<=evidenceids for f in foods for x in f['ingredients']+f['country_associations']+f['dietary_findings']+f.get('variants',[])+[n for n in f.get('name_local',[]) if isinstance(n,dict)]))
check('all_new_foods_primary_source_has_confirmed_observation',all(source_index[urlkey(f['canonical_article_url'])]['ever_directly_read'] for f in newfoods))
check('relationship_refs_exist',all(set(r['food_ids'])<=foodids and set(r['identity_evidence_ids'])<=evidenceids for r in relationships))
check('new_nested_relationship_refs_remapped',all(((r.get('existing_food_id',r.get('related_food_id')) in foodids or (r.get('related_name') and not r.get('existing_food_id',r.get('related_food_id')))) and set(r['evidence_ids'])<=evidenceids) for f in newfoods for r in f.get('identity_relationship_candidates',[])))
rowgroups=defaultdict(list)
for r in rows:rowgroups[r['food_id']].append(r)
check('each_food_exact_119_known_option_set',all(len(rowgroups[f['food_id']])==len(options) and {r['option_id'] for r in rowgroups[f['food_id']]}==set(options) for f in foods))
check('row_profile_composition_finding_refs_exist',all(r['reference_profile_id'] in profile_byid and profile_byid[r['reference_profile_id']]['option_id']==r['option_id'] and r['composition_id']==byid[r['food_id']]['composition_id'] and set(r.get('source_finding_ids',[]))<=findingids and set(r['evidence_ids'])<=evidenceids for r in rows))
check('false_rows_have_explicit_finding_evidence_parameters_scope',all(r['accepted_finding_ids'] and r['evidence_ids'] and all(findings_byid[i]['result']=='FALSE' and findings_byid[i].get('reference_parameters') and findings_byid[i].get('scope') for i in r['accepted_finding_ids']) for r in rows if r['result']=='FALSE'))
check('new_false_rows_have_matching_named_core_assertions',all(all(findings_byid[i]['matched_core_ingredient_assertion_ids'] and all(ingredients_byid[j]['presence']=='core' and set(ingredients_byid[j]['evidence_ids'])&set(findings_byid[i]['evidence_ids']) for j in findings_byid[i]['matched_core_ingredient_assertion_ids']) for i in r['accepted_finding_ids']) for r in rows[oldrow_n:] if r['result']=='FALSE'))
check('new_unassessed_rows_use_original_default_profile',all(r['reference_profile_id']==base_profile[r['option_id']] for r in rows[oldrow_n:] if not r['source_finding_ids']))
check('no_true_or_production_eligible',results['TRUE']==0 and all(not f['production_eligible'] and f['composition_completeness']=='partial' for f in foods) and all(not r['production_eligible'] for r in rows))
check('new_maps_queries_untested',all(f['maps_query']['status']=='planned_untested' for f in newfoods))
check('country_coverage_counts_match',len(selected_coverage)==35 and all(c['associated_unique_food_count']==len(c['food_ids'])==c['before_associated_unique_food_count']+c['added_associated_unique_food_count'] for c in coverage))
for filename,expected in [('food_catalog.md',len(foods)),('third_batch_foods.md',len(newfoods))]:
    actual=re.findall(r'^\| (WP_D\d+) ',(HERE/filename).read_text(),re.M)
    check(filename+'_all_food_rows_once',len(actual)==expected==len(set(actual)))
check('country_markdown_35_rows_match_json',all(f"| {c['name']} ({c['country_code']}) | {c['first_batch_associated_unique_food_count']} | {c['before_associated_unique_food_count']} | {c['added_associated_unique_food_count']} | {c['associated_unique_food_count']} |" in (HERE/'country_coverage.md').read_text() for c in selected_coverage))
for filename in ['food_catalog.json','dietary_evaluations.json','country_coverage.json','id_registry.json','baseline_integrity.json']:read(HERE/filename)
check('all_generated_json_parse',True)
validation={'date':DATE,'dataset_version':VERSION,'status':'passed_structural_checks','statistics':stats,'checks':checks,'baseline_file_count':len(hashes),'baseline_canonical_object_sha256':{'foods':objsha(base['foods']),'evaluation_rows':objsha(base_eval['evaluations']),'reference_profiles':objsha(base_eval['reference_profiles'])},'regional_input_sha256':input_hashes,'not_validated':['full food_data_contract JSON Schema compliance','all original article semantics and translations independently re-reviewed','all original627 articles re-opened during third batch','independent food-family uniqueness or roulette weighting','clinical/individual-user requirement-instance completeness','restaurant recipes, certifications, cross-contact, serving quantities','actual Google Maps/mobile/nearby results','all revision IDs, licences and publication/reuse permissions']}
write('validation_summary.json',validation)
print(json.dumps({'statistics':stats,'checks_passed':len(checks),'baseline_files':len(hashes)},ensure_ascii=False,indent=2))
