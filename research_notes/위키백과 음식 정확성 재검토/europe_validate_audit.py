import json, hashlib, collections
from pathlib import Path
root=Path('/Users/jeongyun_shin/foreigner_bm'); out=root/'research_notes/위키백과 음식 정확성 재검토'; base=root/'research_notes/위키백과 음식 3차 다양성 확장'
a=json.loads((out/'europe_audit.json').read_text()); b=json.loads((base/'food_catalog.json').read_text()); e=json.loads((base/'dietary_evaluations.json').read_text())
fs=[f for f in b['foods'] if f['primary_collection_region']=='유럽·서아시아']; ids={f['food_id'] for f in fs}; rm={r['food_id']:r for r in a['food_reviews']}
assert len(fs)==len(rm)==len(a['food_reviews'])==394 and set(rm)==ids
obs={o['observation_id'] for o in a['source_observations']}; ev={v['evidence_id'] for v in a['evidence']}
assert len(obs)==len(a['source_observations'])==338 and len(ev)==len(a['evidence'])==394
allstage=[x['ingredient_assertion_id'] for x in a['ingredient_option_staging']]; allorig=[i['ingredient_assertion_id'] for f in fs for i in f['ingredients']]
assert len(allstage)==len(set(allstage))==2378 and set(allstage)==set(allorig)
for f in fs:
 r=rm[f['food_id']]
 assert [(c['code'],c['original_relation']) for c in r['country_assessments']]==[(c['code'],c['relation']) for c in f['country_associations']]
 assert [x['ingredient_assertion_id'] for x in r['ingredient_assessments']]==[i['ingredient_assertion_id'] for i in f['ingredients']]
 assert set(r['identity_assessment']['evidence_ids'])<=ev
 for cl in r['country_assessments']+r['ingredient_assessments']:
  assert set(cl['evidence_ids'])<=ev
  assert cl['status'] in {'supported','corrected','unsupported','unclear','unavailable','not_reviewed'}
 for er in r['evaluation_assessments']:
  assert set(er['evidence_ids'])<=ev and set(er['matched_ingredient_assertion_ids'])<=set(allorig)
  if er['decision']=='retain':
   assert er['matched_ingredient_assertion_ids']
   aa={x['ingredient_assertion_id']:x for x in r['ingredient_assessments']}
   assert all(aa[x]['status'] in ('supported','corrected') and aa[x]['original_presence']=='core' and aa[x].get('proposed_presence') in (None,'core') for x in er['matched_ingredient_assertion_ids'])
 for v in [x for x in a['evidence'] if x['food_id']==f['food_id']]:assert set(v['source_observation_ids'])<=obs
expected={x['evaluation_id'] for x in e['evaluations'] if x['food_id'] in ids and x['result']=='FALSE'}
actual=[x['evaluation_id'] for r in rm.values() for x in r['evaluation_assessments']]
assert len(actual)==len(set(actual))==959 and set(actual)==expected
known={s for f in fs for s in f['source_ids']}; observed={o['original_source_id'] for o in a['source_observations']};assert known<=observed and len(known)==335
assert sum(len(r['country_assessments']) for r in rm.values())==495
assert a['metadata']['baseline_sha256']==hashlib.sha256((base/'food_catalog.json').read_bytes()).hexdigest()
assert all(x['editorial_only'] and not x['rule_inheritance'] and x['subingredient_decomposition'] is None for x in a['ingredient_option_staging'])
assert sum(r['overall_status']=='unavailable' for r in rm.values())==10
result={'status':'passed','date':'2026-10-30','partition_foods':394,'original_country_links':495,'original_ingredient_assertions':2378,'existing_FALSE_evaluations':959,'known_source_ids_attempted':335,'source_observations':338,'fresh_body_compared_foods':384,'unavailable_foods':10,'unavailable_source_observations':10,'duplicate_or_missing_claim_rows':0,'dangling_evidence_or_source_ids':0,'original_baseline_sha256_unchanged':True}
(out/'europe_validation.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n'); print(json.dumps(result,ensure_ascii=False))
