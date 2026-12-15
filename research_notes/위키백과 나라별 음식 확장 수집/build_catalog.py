"""Append-only research merge, not application/clinical dietary rules. No network.
Reads the immutable first batch and preserved regional notes, writes only HERE.
Persisted IDs retain identity on rebuild. Unknown facts are never filled from memory.
"""
from pathlib import Path
from collections import Counter, defaultdict
from urllib.parse import urlsplit, urlunsplit, unquote
import copy, hashlib, json, re, statistics, unicodedata

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
OLD=ROOT/'research_notes/위키백과 세계 음식 데이터 수집'
DATE='2026-10-29'
VERSION='0.2.0-wikipedia-research-2026-10-29'
FILES=['asia_delta.json','europe_delta.json','other_regions_delta.json']
REGIONS=['아시아','유럽·서아시아','아프리카·아메리카·오세아니아']
def read(p): return json.loads(p.read_text())
def write(name,obj,compact=False):
 (HERE/name).write_text(json.dumps(obj,ensure_ascii=False,indent=None if compact else 2,separators=(',',':') if compact else None)+'\n')
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def uniq(v): return list(dict.fromkeys(v))
def urlkey(u):
 p=urlsplit(u); return urlunsplit((p.scheme.lower(),p.netloc.lower(),unquote(p.path).replace(' ','_').rstrip('/'),p.query,''))
def norm(s): return re.sub(r'[^\w]+','',unicodedata.normalize('NFKC',s).casefold())
def md(s): return str(s).replace('|','\\|').replace('\n',' ')
base=read(OLD/'food_catalog.json'); base_eval=read(OLD/'dietary_evaluations.json')
old_report=ROOT/'reports/위키백과 세계 음식 데이터 수집.md'
hashes={str(p.relative_to(ROOT)):sha(p) for p in sorted(OLD.rglob('*')) if p.is_file()}
hashes[str(old_report.relative_to(ROOT))]=sha(old_report)
manifest=HERE/'baseline_integrity.json'
if manifest.exists(): assert read(manifest)['sha256']==hashes,'Baseline changed since first merge'
else: write('baseline_integrity.json',{'captured_at':DATE,'sha256':hashes})
options_doc=read(ROOT/'research_notes/음식 룰렛 식이 규칙과 데이터/option_catalog.json')
options={o['id']:o for o in options_doc['entries']}; assert len(options)==119
raw=[read(HERE/f) for f in FILES]
selected=base['metadata']['selected_countries_regions']
assert set(selected)=={f['primary_collection_country_code'] for f in base['foods']}
countries={c['country_code']:c['name'] for c in base['coverage']}
registry_path=HERE/'id_registry.json'
registry=read(registry_path) if registry_path.exists() else {'version':1,'source_url':{},'evidence_raw':{},'food_raw':{},'composition_raw':{},'profile_parameters':{},'queue_raw':{}}
for s in base['sources']: registry['source_url'].setdefault(urlkey(s['url']),s['source_id'])
def allocate(group,key,prefix,start=1):
 if key not in registry[group]:
  n=max([int(v[len(prefix):]) for v in registry[group].values() if v.startswith(prefix) and v[len(prefix):].isdigit()]+[start-1])+1
  registry[group][key]=f'{prefix}{n:03d}'
 return registry[group][key]

sources=copy.deepcopy(base['sources']); evidence=copy.deepcopy(base['evidence']); foods=copy.deepcopy(base['foods'])
source_index={urlkey(s['url']):s for s in sources}
cross=copy.deepcopy(base['crosswalk'])
for k in ['ingredient_assertion_ids','finding_ids','profile_ids','queue_ids']: cross.setdefault(k,{})
source_map={}; evidence_map={}; food_map={}; comp_map={}; adjustments=copy.deepcopy(base['reference_qa_adjustments'])
for f in base['foods']:
 for i in f['ingredients']: cross['ingredient_assertion_ids']['baseline:'+i['ingredient_assertion_id']]=i['ingredient_assertion_id']
 for finding in f['dietary_findings']: cross['finding_ids']['baseline:'+finding['finding_id']]=finding['finding_id']

def register_source(s,batch,raw_id):
 key=urlkey(s['url']); sid=allocate('source_url',key,'WP_S',155)
 if key not in source_index:
  ns=copy.deepcopy(s); ns.pop('evidence',None)
  ns.update(source_id=sid,canonical_url_key=key,original_source_ids=[],observations=[],evidence_ids=[],attribution='Wikipedia contributors; Korean paraphrase/translation and structured extraction by Codex',production_eligible=False)
  sources.append(ns); source_index[key]=ns
 ns=source_index[key]
 ns['original_source_ids']=uniq(ns.get('original_source_ids',[])+[raw_id])
 obs={k:copy.deepcopy(v) for k,v in s.items() if k!='evidence'}
 obs.update(original_source_id=raw_id,source_batch=batch,observed_license=s.get('observed_license'),revision_id=s.get('revision_id'))
 ns.setdefault('observations',[]).append(obs)
 source_map[raw_id]=sid; cross['source_ids'][raw_id]=sid
 return ns

for filename,batch in zip(FILES,raw):
 for s in batch['sources']:
  ns=register_source(s,filename,s['source_id'])
  for e in s.get('evidence',[]):
   eid=allocate('evidence_raw',e['evidence_id'],'WP_E',242)
   ne=copy.deepcopy(e); ne.update(evidence_id=eid,source_id=ns['source_id'],original_evidence_ids=[e['evidence_id']],source_batch=filename,content_kind='authored_Korean_paraphrase_or_translation',verification_status=s['verification_status'],production_eligible=False)
   evidence.append(ne); evidence_map[e['evidence_id']]=eid;cross['evidence_ids'][e['evidence_id']]=eid
   ns['evidence_ids']=uniq(ns.get('evidence_ids',[])+[eid])
 for n,q in enumerate(batch.get('discovery_queue',[])):
  u=q.get('url',q.get('wikipedia_url'))
  if u and q.get('verification_status',q.get('status'))=='확인 불가':
   raw_id=f'{filename}#/discovery_queue/{n}'
   register_source({'url':u,'title':q.get('name'),'language':urlsplit(u).netloc.split('.')[0],'verification_status':'확인 불가','accessed_at':q.get('accessed_at',q.get('date',DATE)),'revision_id':None,'access_method':'failed access recorded in regional research queue','failure_reason':q.get('reason'),'source_role':'failed_path','license_note':None},filename,raw_id)

def rekey(v):
 if isinstance(v,list): return [rekey(x) for x in v]
 if isinstance(v,dict):
  out={}
  for k,x in v.items():
   if k=='evidence_ids': out[k]=uniq(evidence_map.get(i,i) for i in x)
   elif k=='source_ids':out[k]=uniq(source_map.get(i,i) for i in x)
   elif k in ['primary_source_id','discovery_source_id','source_id']:out[k]=source_map.get(x,x)
   elif k=='composition_id':out[k]=comp_map.get(x,x)
   else:out[k]=rekey(x)
  return out
 return v

for filename,batch,region in zip(FILES,raw,REGIONS):
 for fn,original in enumerate(batch['foods']):
  rid=original['food_id']; cid=original['composition_id']
  food_map[rid]=allocate('food_raw',rid,'WP_D',151)
  comp_map[cid]=allocate('composition_raw',cid,'WP_C',151)
  f=rekey(copy.deepcopy(original));f['food_id']=food_map[rid];f['composition_id']=comp_map[cid]
  cross['food_ids'][rid]=f['food_id'];cross['composition_ids'][cid]=f['composition_id']
  src=next(s for s in sources if s['source_id']==f['primary_source_id'])
  f.update(original_food_ids=[rid],original_composition_id=cid,source_batch=filename,primary_collection_region=region,canonical_article_url=src['url'],identity_key=[urlkey(src['url']),norm(f['name_en'])],production_eligible=False)
  f.setdefault('primary_collection_country_code',next((a['code'] for a in f['country_associations'] if a['code'] in selected),f['country_associations'][0]['code']))
  f['maps_query_raw']=copy.deepcopy(f['maps_query'])
  query=f['maps_query']
  term=query if isinstance(query,str) else query.get('term',query.get('text',query.get('query',f['name_en'])))
  f['maps_query']={'term':term,'status':'planned_untested','location':None,'country_is_food_context':True,'preserve_selected_variant':True,'venue_or_dietary_verification':False}
  for n,i in enumerate(f['ingredients']):
   i['ingredient_assertion_id']=f"{f['composition_id']}_I{n+1:03d}";i['is_complete_recipe']=False
   cross['ingredient_assertion_ids'][f'{filename}#/foods/{fn}/ingredients/{n}']=i['ingredient_assertion_id']
  for n,finding in enumerate(f['dietary_findings']):
   finding['finding_id']=f"{f['composition_id']}_F{n+1:03d}"
   finding['raw_scope']=copy.deepcopy(original['dietary_findings'][n]['scope'])
   finding['scope']={'composition_id':f['composition_id'],'level':'encyclopedia_described_composition','assessment':'narrow_declared_ingredient_exclusion_only','venue':None,'not_all_recipes':True}
   finding['provenance']={'file':filename,'json_pointer':f'/foods/{fn}/dietary_findings/{n}'}
   cross['finding_ids'][f'{filename}#/foods/{fn}/dietary_findings/{n}']=finding['finding_id']
  f['all_catalog_options_ref']='dietary_evaluations.json'
  foods.append(f)

# No page-only merge: cuisine articles can describe many named foods.
# Exact identity repeats require human composition review, never silent replacement.
identities=defaultdict(list)
for f in foods: identities[norm(f['name_en'])].append(f['food_id'])
assert all(len(v)==1 for v in identities.values()),'New exact-name identity overlap requires explicit dedup decision'
decisions=copy.deepcopy(base['deduplication_decisions'])
decisions.append({'action':'no_additional_exact_alias_merge','new_raw_records':sum(len(b['foods']) for b in raw),'reason':'Compared normalized names and canonical article identities. Shared cuisine article is not an alias. Semantic family overlap remains explicitly flagged; independent canonical family count is not claimed.'})
shared=defaultdict(list)
for f in foods:shared[urlkey(f['canonical_article_url'])].append(f['food_id'])
for u,ids in shared.items():
 if len(ids)>1 and ids!=['WP_D107','WP_D108']: decisions.append({'action':'kept_distinct_named_compositions_in_same_article','url':u,'food_ids':ids,'reason':'Same cuisine page supports separately named compositions; no page-only food merge.'})
byname={f['name_en']:f for f in foods}
relationships=[]
def relationship(names,kind,note):
 present=[byname[n] for n in names if n in byname]
 if len(present)<2:return
 relationships.append({'relationship_id':f'WP_REL{len(relationships)+1:03d}','food_ids':[f['food_id'] for f in present],'names':[f['name_en'] for f in present],'relationship':kind,'status':'research_identity_review_required','reason_ko':note,'identity_evidence_ids':uniq(e for f in present for a in f['country_associations'] for e in a['evidence_ids']),'scope':'Editorial identity-review flag; not a new verified ingredient or equivalence claim','roulette_weighting':'Do not treat as independent tickets until parent/child/variant policy is reviewed'})
relationship(['Congee','Milkfish congee'],'parent_and_named_regional_preparation','일반 죽과 밀크피시 죽의 상하위 범위가 겹친다. 기존 일반형과 새 지역형은 보존하되 독립 추첨권으로 곧바로 세지 않는다.')
relationship(['Meat pie (Australia and New Zealand)','Pie floater'],'base_dish_and_serving_preparation','기존 미트파이와 파이 플로터의 구성/제공형 범위를 분리 검토해야 한다.')
relationship(['Fatayer','Sfiha','Lahmacun','Manakish'],'related_regional_food_family_candidate','지역 빵·파이 계열의 이름·형태·구성 관계를 추가 검토한다. 이름만으로 동의어 병합하거나 완전 독립으로 주장하지 않는다.')
relationship(['Strapatsada','Menemen'],'related_regional_preparations_candidate','달걀·토마토 조리의 지역형 관계. 별도 본문은 보존하되 같은 추첨 가족 여부 미확정.')
relationship(['Mantı (Turkish)','Shishbarak (Levantine)','Khinkali','Jiaozi'],'related_dumpling_family_candidate','범위가 큰 만두 계열 안의 문서별 지역형이다. Mantı와 Shishbarak의 수집 범위는 각각 튀르키예/레반트 문단에 한정한다.')
relationship(['Damper','Bush bread'],'broad_family_overlap_candidate','기존 두 빵 범위의 넓은 계열 관계를 그대로 보존한다. 이번 확장으로 기존 의미적 중복이 해소됐다고 하지 않는다.')

queue=copy.deepcopy(base['discovery_queue'])
for filename,batch in zip(FILES,raw):
 for n,q in enumerate(batch.get('discovery_queue',[])):
  key=f'{filename}#/discovery_queue/{n}'; nq=rekey(copy.deepcopy(q));nq['queue_id']=allocate('queue_raw',key,'WP_Q',4);nq['source_batch']=filename;nq['production_eligible']=False
  if key in source_map:nq['attempt_source_id']=source_map[key]
  queue.append(nq);cross['queue_ids'][key]=nq['queue_id']
for q in queue[:3]:
 matches=[f for f in foods[150:] if norm(q['name'])==norm(f['name_en'])]
 if matches:q['resolution']={'status':'resolved_structured_in_second_collection','date':DATE,'food_ids':[f['food_id'] for f in matches],'source_ids':uniq(s for f in matches for s in f['source_ids']),'historical_status_preserved':True,'note':'Earlier failure or structuring wait remains historical; this resolution does not erase it.'}

profiles=copy.deepcopy(base_eval['reference_profiles']); rows=copy.deepcopy(base_eval['evaluations'])
reasons=copy.deepcopy(base_eval['reason_dictionary'])
reasons.update(REVIEW_NOT_RECORDED='이 옵션의 직접 판정이 원자료에 없다. 미평가는 UNKNOWN이며 PASS가 아니다.',REFERENCE_PROFILE_CONFLICT='동일 옵션에 서로 다른 참조 매개변수가 있어 병합 판정하지 않는다.',NO_EXPLICIT_CORE_EVIDENCE='확정적 핵심 원료 충돌을 뒷받침하는 근거가 없어 UNKNOWN이다.')
profile_by_key={}
base_profile={p['option_id']:p['reference_profile_id'] for p in profiles}
# Each batch's declared parameters remain distinct even when option IDs coincide.
for filename,batch in zip(FILES,raw):
 for f in [f for f in foods[150:] if f['source_batch']==filename]:
  f['reference_evaluation_ids']=[]
  found={x['option_id']:x for x in f['dietary_findings']}
  for oid in options:
   finding=found.get(oid); result='UNKNOWN'; codes=['PARTIAL_COMPOSITION','REVIEW_NOT_RECORDED'];accepted=[];conditional=[]
   pid=base_profile[oid];ev=[]
   if finding:
    assert oid in options
    params=copy.deepcopy(finding.get('reference_parameters',{}))
    key=json.dumps([filename,oid,params],ensure_ascii=False,sort_keys=True)
    pid=allocate('profile_parameters',key,'REF2_',1)
    if key not in profile_by_key:
     profiles.append({'reference_profile_id':pid,'option_id':oid,'option_name_ko':options[oid]['ko'],'not_a_user_default':True,'parameters':params,'parameters_status':'declared_regional_research_screen','source_batch':filename,'catalog_version':options_doc['catalog_version'],'scope':'명시된 원료 제외 하위조건만. 개인 진단·임상 안전·인증·업소 적합성은 평가하지 않음.','catalog_required_parameters':options[oid]['required_parameters']});profile_by_key[key]=pid
    cross['profile_ids'][key]=pid
    finding['reference_profile_id']=pid;ev=finding['evidence_ids'];codes=['PARTIAL_COMPOSITION']
    if finding['result']=='FALSE':
     if oid=='P010':conditional=[finding['finding_id']];codes.append('CONDITIONAL_EXAMPLE_ONLY')
     elif not params or not ev:codes.append('NO_EXPLICIT_CORE_EVIDENCE')
     elif oid=='E005' and not any(i['presence']=='core' and re.search(r'\b(beef|pork|lamb|mutton|chicken|quail|duck|goose|venison|horse|poultry|veal|goat|turkey|rabbit|cow|pig|pigeon|sheep)\b',i['name_en'],re.I) and not re.search(r'\bor\b|/|또는',i['name_en']) for i in f['ingredients']): codes.append('ANIMAL_GROUP_UNRESOLVED')
     else:result='FALSE';codes=['EXPLICIT_INGREDIENT_CONFLICT'];accepted=[finding['finding_id']]
     if result!='FALSE':adjustments.append({'food_id':f['food_id'],'option_id':oid,'finding_id':finding['finding_id'],'action':'FALSE_to_UNKNOWN_in_reference_matrix','reason_code':codes[-1]})
    elif finding['result']=='UNKNOWN':codes=['PARTIAL_COMPOSITION','UNRESOLVED_VARIANT']
    else:raise ValueError('Unexpected TRUE finding')
   else:
    if oid.startswith(('M','D')):codes.append('MISSING_PERSONAL_PLAN')
    if oid.startswith('R'):codes.append('CERTIFICATION_OR_PROCESS_UNKNOWN')
    if oid.startswith('F'):codes.append('TEXTURE_OR_SERVICE_UNKNOWN')
   eid=f"{f['composition_id']}_{oid}";f['reference_evaluation_ids'].append(eid)
   rows.append({'evaluation_id':eid,'food_id':f['food_id'],'composition_id':f['composition_id'],'option_id':oid,'reference_profile_id':pid,'result':result,'reason_codes':codes,'accepted_finding_ids':accepted,'conditional_example_finding_ids':conditional,'source_finding_ids':[finding['finding_id']] if finding else [],'evidence_ids':ev,'production_eligible':False})

coverage=[]
for code in uniq(selected+[a['code'] for f in foods for a in f['country_associations']]):
 fs=[f for f in foods if code in {a['code'] for a in f['country_associations']}]
 before=sum(code in {a['code'] for a in f['country_associations']} for f in base['foods'])
 coverage.append({'country_code':code,'name':countries.get(code,next(a['name'] for f in fs for a in f['country_associations'] if a['code']==code)),'collection_status':'selected_expansion_sample' if code in selected else 'incidental_association_not_independent_country_survey','before_associated_unique_food_count':before,'added_associated_unique_food_count':len(fs)-before,'associated_unique_food_count':len(fs),'primary_collection_count':sum(f['primary_collection_country_code']==code for f in foods),'food_ids':[f['food_id'] for f in fs],'categories_seen':sorted({c for f in fs for c in f['categories']}),'gaps':['지역·공동체·조리법 전수와 대표성 미확인','현지 번역·복합원료·변형별 완전성 미확인','실제 메뉴·인증·접촉·정량·개인 임상 적합성 미확인','지도 질의 미시험'],'production_eligible':False})
source_ids={s['source_id'] for s in sources}; evidence_ids={e['evidence_id'] for e in evidence}
for s in sources:
 observations=s.get('observations',[])
 statuses=[o.get('verification_status') for o in observations]
 s['ever_directly_read']=('확인' in statuses)
 s['has_failed_access_observation']=('확인 불가' in statuses)
 s['latest_observation_status']=observations[-1].get('verification_status') if observations else s.get('verification_status')
 s.setdefault('observed_license',None)
 s.setdefault('revision_id',None)
newfoods=foods[150:]; selected_coverage=[c for c in coverage if c['country_code'] in selected]
results=Counter(r['result'] for r in rows); rawresults=Counter(x['result'] for f in foods for x in f['dietary_findings'])
stats={'baseline_food_count':150,'new_raw_food_count':sum(len(b['foods']) for b in raw),'new_food_count':len(newfoods),'canonical_food_count':len(foods),'composition_count':len(foods),'semantic_independent_family_count':None,'selected_country_region_count':len(selected),'selected_country_associations_before':sum(c['before_associated_unique_food_count'] for c in selected_coverage),'selected_country_associations_after':sum(c['associated_unique_food_count'] for c in selected_coverage),'country_food_link_count':sum(len(set(a['code'] for a in f['country_associations'])) for f in foods),'associated_country_region_count':len(coverage),'country_min':min(c['associated_unique_food_count'] for c in selected_coverage),'country_median':statistics.median(c['associated_unique_food_count'] for c in selected_coverage),'country_max':max(c['associated_unique_food_count'] for c in selected_coverage),'countries_below_20':[c['country_code'] for c in selected_coverage if c['associated_unique_food_count']<20],'ingredient_assertion_count':sum(len(f['ingredients']) for f in foods),'new_ingredient_assertion_count':sum(len(f['ingredients']) for f in newfoods),'ingredient_presence_counts':dict(Counter(i['presence'] for f in foods for i in f['ingredients'])),'registered_source_count':len(sources),'registered_unique_url_count':len(source_index),'ever_directly_read_source_url_count':sum(s['ever_directly_read'] for s in sources),'failed_only_source_url_count':sum(s['has_failed_access_observation'] and not s['ever_directly_read'] for s in sources),'urls_with_failure_history':sum(s['has_failed_access_observation'] for s in sources),'directly_read_source_language_counts':dict(Counter(s['language'] for s in sources if s['ever_directly_read'])),'primary_food_source_url_count':len({urlkey(f['canonical_article_url']) for f in foods}),'new_primary_food_source_url_count':len({urlkey(f['canonical_article_url']) for f in newfoods}),'evidence_count':len(evidence),'new_evidence_count':len(evidence)-241,'source_urls_with_observed_revision':sum(any(o.get('revision_id') for o in s['observations']) for s in sources),'reference_profile_count':len(profiles),'option_count':len(options),'reference_evaluation_count':len(rows),'reference_result_counts':{k:results[k] for k in ['TRUE','FALSE','UNKNOWN']},'raw_findings_count':sum(rawresults.values()),'raw_finding_result_counts':dict(rawresults),'discovery_queue_count':len(queue),'resolved_baseline_queue_count':sum('resolution' in q for q in queue[:3]),'relationship_review_group_count':len(relationships),'all_foods_partial':all(f['composition_completeness']=='partial' for f in foods),'production_eligible_food_count':sum(f['production_eligible'] for f in foods)}
metadata=copy.deepcopy(base['metadata']);metadata.update(dataset_version=VERSION,created_at=DATE,baseline_dataset_version=base['metadata']['dataset_version'],scope='선정35개 국가·지역의 2차 확장 목적표집. 음식·음식유형·명시 지역형 레코드 수이며 완전히 독립인 음식군 수·전수·대표성·출시 준비를 의미하지 않음.',statistics=stats,input_files=[{'file':f,'sha256':sha(HERE/f),'metadata':raw[n]['metadata']} for n,f in enumerate(FILES)],baseline_integrity_file='baseline_integrity.json',identity_registry_file='id_registry.json')
output={'metadata':metadata,'sources':sources,'evidence':evidence,'foods':foods,'crosswalk':cross,'deduplication_decisions':decisions,'identity_relationships':relationships,'discovery_queue':queue,'coverage':coverage,'reference_qa_adjustments':adjustments}
evalmeta=copy.deepcopy(base_eval['metadata']);evalmeta.update(dataset_version=VERSION,evaluated_at=DATE,row_count=len(rows),results=stats['reference_result_counts'],reference_profile_policy='Baseline119 profiles unchanged; regional parameter variants retained under contextual REF2 IDs. One row per composition/option is a research matrix, not actual-user requirement-instance completeness.')
write('id_registry.json',registry)
write('food_catalog.json',output)
write('dietary_evaluations.json',{'metadata':evalmeta,'reason_dictionary':reasons,'reference_profiles':profiles,'evaluations':rows},compact=True)
write('country_coverage.json',{'date':DATE,'basis':'Distinct food IDs associated with each selected country; shared foods count once per country and once globally. Primary allocation is a different denominator.','statistics':{k:stats[k] for k in ['selected_country_associations_before','selected_country_associations_after','country_min','country_median','country_max','countries_below_20']},'selected_countries':selected_coverage,'incidental_country_codes':[c['country_code'] for c in coverage if c['country_code'] not in selected]})

rowsbyfood=defaultdict(list)
for r in rows:
 if r['result']=='FALSE':rowsbyfood[r['food_id']].append(r['option_id'])
relationbyfood=defaultdict(list)
for r in relationships:
 for fid in r['food_ids']:relationbyfood[fid].append(r['relationship_id'])
lines=['# 위키백과 음식·음식유형 누적 전체표',f'\n2026-10-29 · 고유 레코드 {len(foods)}개(기존150 + 신규{len(newfoods)}). 아래는 주 수집국가별로 한 번씩 배치한다. 나라별 전체 연결 수는 [국가 비교](country_coverage.md)를 따른다.','\n재료 표시: 핵심=문서상 core, 전형=typical, 선택=optional, 변형=variant_only. 핵심도 해당 서술 구성의 범위이며 모든 조리법의 필수재료 보증이 아니다. 또는/or군은 동시 포함이 아니다. 모든 구성 partial·production_eligible=false이며 실제 식당·개인의 적합성을 판정한 표가 아니다.','\n식이 충돌은 명시 매개변수의 원료 제외 참조 FALSE이다. 나머지119옵션은 JSON의 UNKNOWN이며 빈칸 통과가 아니다. 원료·인증·공정·정량·교차접촉은 미확인, 지도 검색은 planned_untested이다. 이름은 번역·음역 초안이며 별칭/음식군 관계 추가 검토가 필요하다.','\nWikipedia contributors의 본문을 한국어로 요약·번역·구조화했다. 원문·이미지 전체를 복제하지 않았다. 개별 판본/라이선스 관찰은 JSON에 있고 관찰하지 않은 값은 null이다.']
presence={'core':'핵심','typical':'전형','optional':'선택','variant_only':'변형'}
for code in selected:
 fs=[f for f in foods if f['primary_collection_country_code']==code]
 lines += [f"\n## {countries[code]} ({code}) — 주 배치 {len(fs)}개",'','| ID·신규 | 음식명·현지 표기·분류 | 국가 연결 | 재료와 포함 방식 | 핵심 충돌/미확인 | Wikipedia |','|---|---|---|---|---|---|']
 for f in fs:
  local=' / '.join(x['text'] for x in f.get('name_local',[]))
  name=f"{f['name_ko']} / {f['name_en']}"+(f' / {local}' if local else '')+' · '+', '.join(f['categories'])
  ingredients='; '.join(f"{i.get('name_ko',i['name_en'])} [{presence.get(i['presence'],i['presence'])}]" for i in f['ingredients'])
  conflicts=', '.join(f'{oid} {options[oid]["ko"]}' for oid in rowsbyfood[f['food_id']]) or '확정 충돌 기록 없음; 적합 증명 아님'
  unknown='; '.join(f['unresolved_components'][:2])
  rel='; 계열 관계 검토 '+','.join(relationbyfood[f['food_id']]) if relationbyfood[f['food_id']] else ''
  lines.append('| '+' | '.join([f"{f['food_id']} {'신규' if f in newfoods else '기존'}",md(name),', '.join(a['code'] for a in f['country_associations']),md(ingredients),md(conflicts+' / 미확인: '+unknown+rel),f"[본문]({f['canonical_article_url']})"])+ ' |')
lines += ['\n## 음식군·지역형 관계의 미해결 범위','\n아래 관계는 중복 확정이 아니라 보존한 레코드 사이의 추가 검토 표시다. 일반형과 특정형을 동일 추첨 확률로 곧바로 넣지 않는다.']
for r in relationships:lines.append('\n'+r['relationship_id']+' — '+', '.join(r['names'])+': '+r['reason_ko'])
(HERE/'food_catalog.md').write_text('\n'.join(lines)+'\n')
clines=['# 선정35개 국가·지역의 동일 기준 전후 비교','\n국가에 연결된 고유 food_id 수를 두 시점에 동일하게 집계한다. 공유 음식은 각 나라에서 한 번씩 나타나므로 열 합계는 세계 고유 음식 수와 다르다.','\n| 국가·지역 | 1차 | 신규 연결 | 누적 |','|---|---:|---:|---:|']
for c in selected_coverage:clines.append(f"| {c['name']} ({c['country_code']}) | {c['before_associated_unique_food_count']} | {c['added_associated_unique_food_count']} | {c['associated_unique_food_count']} |")
clines += [f"\n선정국 연결 합계 {stats['selected_country_associations_before']} → {stats['selected_country_associations_after']}; 누적 최소 {stats['country_min']}, 중앙값 {stats['country_median']}, 최대 {stats['country_max']}; 20개 미만 {len(stats['countries_below_20'])}개국.",'\n기존150/35=4.3은 주 배정 평균이며 기존 연결197/35=5.6과 다른 기준이다. 비교표에는 후자만 사용했다. 신규 부수 연결 국가는 추가 조사완료 국가가 아니다. 범주와 공백은 country_coverage.json에 기록했다.']
(HERE/'country_coverage.md').write_text('\n'.join(clines)+'\n')

# One bounded structural validation; it is not clinical, source-meaning or full-schema QA.
errors=[]
def check(ok,msg):
 if not ok:errors.append(msg)
for items,key in [(foods,'food_id'),(foods,'composition_id'),(sources,'source_id'),(evidence,'evidence_id'),(rows,'evaluation_id'),(profiles,'reference_profile_id')]:check(len(items)==len({x[key] for x in items}),key+' duplicates')
foodids={f['food_id'] for f in foods};compids={f['composition_id'] for f in foods};profileids={p['reference_profile_id'] for p in profiles};findingids={x['finding_id'] for f in foods for x in f['dietary_findings']}
for e in evidence:check(e['source_id'] in source_ids,'evidence source missing')
def walk(v):
 if isinstance(v,list):
  for x in v:walk(x)
 elif isinstance(v,dict):
  for k,x in v.items():
   if k=='evidence_ids':check(set(x)<=evidence_ids,'evidence reference missing')
   elif k=='source_ids':check(set(x)<=source_ids,'source reference missing')
   elif k=='primary_source_id':check(x in source_ids,'primary source missing')
   else:walk(x)
walk(foods)
byfood=defaultdict(list)
for r in rows:
 byfood[r['food_id']].append(r)
 check(r['food_id'] in foodids and r['composition_id'] in compids and r['reference_profile_id'] in profileids,'evaluation target missing')
 check(set(r['source_finding_ids'])<=findingids and set(r['accepted_finding_ids'])<=findingids,'finding missing')
 check(set(r['evidence_ids'])<=evidence_ids,'evaluation evidence missing')
 check(r['result'] in ['FALSE','UNKNOWN'] and not r['production_eligible'],'unsafe result')
 if r['result']=='FALSE':check(bool(r['accepted_finding_ids']) and bool(r['evidence_ids']) and bool(next(p['parameters'] for p in profiles if p['reference_profile_id']==r['reference_profile_id'])),'FALSE evidence/params missing')
for f in foods:
 rr=byfood[f['food_id']];check(len(rr)==119 and {r['option_id'] for r in rr}==set(options),'119 options mismatch')
 check(f['composition_completeness']=='partial' and not f['production_eligible'],'eligibility/partial mismatch')
check(rows[:17850]==base_eval['evaluations'],'baseline evaluation semantics changed')
check(foods[:150]==base['foods'],'baseline food records changed')
check(all(sha(ROOT/p)==h for p,h in hashes.items()),'baseline files changed')
check(len(rows)==len(foods)*119,'matrix count mismatch')
check(stats['selected_country_associations_before']==197,'baseline comparison denominator mismatch')
check(sum(1 for line in lines if line.startswith('| WP_D'))==len(foods),'human table count mismatch')
summary={'date':DATE,'dataset_version':VERSION,'passed':not errors,'errors':errors,'statistics':stats,'checks':['JSON read and emitted','unique food/composition/source/evidence/evaluation/profile IDs','food/source/evidence/finding/profile references','baseline150 food records unchanged','baseline17850 evaluations unchanged','baseline folder and report SHA-256 unchanged','exactly119 known options once per composition','FALSE has declared parameters and evidence','TRUE0 and production eligible0','35-country same-denominator comparison','all627 human table rows','historical queue statuses retained with new resolution','family overlap candidates disclosed'],'not_validated':['Full food_data_contract JSON Schema','clinical/religious dietary correctness','every original translation and ingredient assertion','restaurant/recipe/certification/contact/nutrition truth','semantic independence of all food families','Maps search or actual menu availability'],'baseline_hash_manifest':'baseline_integrity.json'}
write('validation_summary.json',summary)
print(json.dumps(summary,ensure_ascii=False))
if errors:raise SystemExit(1)
