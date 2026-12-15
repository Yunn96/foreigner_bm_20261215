import json, hashlib, datetime, collections
from pathlib import Path
B=Path('/Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수'); O=B/'reader_b'
def read(x):return json.loads(x.read_text())
def h(x):return hashlib.sha256(x.read_bytes()).hexdigest()
p=read(B/'fresh_reader_b_packet.json');r=read(O/'fresh_reference.json');l=read(O/'fresh_source_ledger.json');s=read(B/'reference_schema.json')
events=read(O/'fresh_retrieval_events.json')
for title,url,loc in [('Kimchi','https://en.wikipedia.org/wiki/Kimchi','find garlic and jeotgal: lead and Ingredients/Seasonings body, L238–240,339–351'),("Shepherd’s pie","https://en.wikipedia.org/wiki/Shepherd's_pie",'find butter (no match) and onion; Definitions, History, Variations table L151–233')]:
 events.append(dict(title=title,url=url,operation='find',locator=loc,status='read',accessedDuring='2026-11-10T14:34:41Z/2026-11-10T14:39:18Z',timestampPrecision='bounded session interval'))
(O/'fresh_retrieval_events.json').write_text(json.dumps(events,ensure_ascii=False,indent=2)+'\n')
l['retrievalEventsFile']='fresh_retrieval_events.json';l['retrievalEventCount']=len(events)
(O/'fresh_source_ledger.json').write_text(json.dumps(l,ensure_ascii=False,indent=2)+'\n')
errors=[]
def check(v,msg):
 if not v:errors.append(msg)
ids=[c['caseId'] for c in r['cases']];expected=[c['caseId'] for c in p['cases']]
check(ids==expected,'Exact original case order/coverage');check(len(set(ids))==33,'Unique33 cases')
OPS={x['optionId'] for x in p['options']};SS={x['sourceId']:x for x in l['sources']}
valid={'definite_conflict','possible_conflict','no_documented_conflict','unassessed'}
for c in r['cases']:
 check(all(k in c for k in s['requiredCase']),c['caseId']+' required fields')
 check(len(c['options'])==9 and {q['optionId'] for q in c['options']}==OPS,c['caseId']+' options')
 ii={i['id']:i for i in c['ingredients']};cs={x['sourceId'] for x in c['sources']}
 for x in c['sources']:
  check(x['sourceId'] in SS and x==SS[x['sourceId']],c['caseId']+' consistent source objects')
  check(all(k in x for k in ['url','status','accessedAt','section','readScope','paraphrase']),c['caseId']+' source trace')
 for i in c['ingredients']:
  check(set(i['sourceIds'])<=cs,c['caseId']+' ingredient source refs')
  check(set(i['excludedOptionIds'])<=OPS,c['caseId']+' valid ingredient predicate mapping')
  if i.get('parentIngredientId'):check(i['parentIngredientId'] in ii and set(i['definitionSourceIds'])<=cs,c['caseId']+' parent/definition trace')
 for q in c['options']:
  check(q['status'] in valid,c['caseId']+' status')
  check(set(q['evidenceIngredientIds'])<=set(ii),c['caseId']+' evidence IDs')
  check(bool(q['sourceIds']) and set(q['sourceIds'])<=cs,c['caseId']+' option source refs')
  if q['status'] in ['definite_conflict','possible_conflict']:check(bool(q['evidenceIngredientIds']),c['caseId']+' positive evidence')
  if c['caseAssessmentStatus']=='unassessed':check(q['status']=='unassessed',c['caseId']+' case unassessed propagation')
  if q['status']=='definite_conflict':
   ev=[ii[x] for x in q['evidenceIngredientIds']];core=any(i['presence']=='core' and not i['choiceGroup'] for i in ev)
   groups={i['choiceGroup']['id'] for i in ev if i['choiceGroup']};good=False
   for g in groups:
    branches=[i for i in c['ingredients'] if i['choiceGroup'] and i['choiceGroup']['id']==g]
    if all(i['choiceGroup']['required'] and i['choiceGroup']['exhaustive'] and q['optionId'] in i['excludedOptionIds'] for i in branches):good=True
   check(core or good,c['caseId']+' definite core or exhaustive OR')
old={'reference.json':'71eaf56b03c6874333d76557afa874fc3e49f3ba99ac18f7d29ff5bdfaf996fc','source_ledger.json':'a047bc25d59b7a0ae320499aa85a940f596f6f895baff7d308d1119c3d21be63','notes.md':'f7f08659d0e5b28e311826dfca51f7599d84666f33280270399aeb3b1fd031ca'}
oldcheck={n:h(O/n)==v for n,v in old.items()};check(all(oldcheck.values()),'Initial frozen reference hashes preserved')
initial=read(O/'source_ledger.json')
initialsources=initial.get('sources',[]) if isinstance(initial,dict) else initial
priorurls={x.get('url') for x in initialsources}
allowed={u for c in p['cases'] for u in c['allowedSourceUrls']}
foodurls={x['url'] for x in l['sources'] if x['sourceType']=='food_article'}
check(foodurls==allowed,'Only exact allowed food sources');overlap=sorted(allowed&priorurls);check(not overlap,'Own initial food-source overlap')
now=datetime.datetime.now(datetime.timezone.utc).isoformat().replace('+00:00','Z')
val=dict(auditId=r['auditId'],reader='reader_b',validatedAt=now,passed=not errors,errors=errors,caseCount=len(ids),decisionCount=sum(len(c['options']) for c in r['cases']),assignmentCounts=dict(collections.Counter(c['assignmentRole'] for c in r['cases'])),statusCounts=dict(collections.Counter(q['status'] for c in r['cases'] for q in c['options'])),sourceCounts=dict(collections.Counter(x['status'] for x in l['sources'])),foodSourceCount=len(foodurls),definitionSourceCount=2,caseLevelUnassessed=[dict(caseId=c['caseId'],reason=c['caseUnassessedReason']) for c in r['cases'] if c['caseAssessmentStatus']=='unassessed'],contaminatedCases=[c['caseId'] for c in r['cases'] if c['exposure']['contaminated']],classificationCueCases=[c['caseId'] for c in r['cases'] if c['exposure']['classificationCueExposed']],ownInitialFoodSourceOverlap=overlap,initialFrozenFilesUnchanged=oldcheck,validationScope='Completeness, trace integrity and declared OR logic only; not external truth validation or candidate performance.')
(O/'fresh_validation.json').write_text(json.dumps(val,ensure_ascii=False,indent=2)+'\n')
if errors:print(json.dumps(val,ensure_ascii=False));raise SystemExit(1)
outputs=['fresh_reference.json','fresh_source_ledger.json','fresh_notes.md','fresh_validation.json','fresh_retrieval_events.json']
inputs=['fresh_reader_b_packet.json','protocol_blind.md','reference_schema.json','fresh_sampling_plan.md','fresh_scope_protocol_amendment.md']
manifest=dict(auditId=r['auditId'],reader='reader_b',frozenAt=now,frozen=True,phase='fresh_holdout_before_outcome_comparison',outputs={n:h(O/n) for n in outputs},neutralInputs={n:h(B/n) for n in inputs},initialFrozenHashes=old,caseCount=33,decisionCount=297,noCandidateOrOtherReaderOutputsRead=True,policy='Do not overwrite frozen reference. Subsequent clarification only in separate amendment. No case replacement.')
(O/'fresh_freeze_manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(dict(validation=val,manifest=manifest),ensure_ascii=False,indent=2))
