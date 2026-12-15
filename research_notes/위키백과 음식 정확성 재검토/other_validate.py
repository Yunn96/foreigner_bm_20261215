import json,collections
from pathlib import Path
R=Path(__file__).parent
D=R.parent/'위키백과 음식 3차 다양성 확장'
a=json.loads((R/'other_regions_audit.json').read_text())
c=json.loads((D/'food_catalog.json').read_text())
foods={f['food_id']:f for f in c['foods']if f['primary_collection_region']=='아프리카·아메리카·오세아니아'}
e=json.loads((D/'dietary_evaluations.json').read_text())
false={x['evaluation_id']:x for x in e['evaluations']if x['food_id']in foods and x['result']=='FALSE'}
profiles={x['reference_profile_id']:x for x in e['reference_profiles']}
assert len(foods)==401 and len(a['food_reviews'])==401
assert set(foods)=={f['food_id']for f in a['food_reviews']}
obs={o['observation_id']:o for o in a['source_observations']}
ev={x['evidence_id']:x for x in a['evidence']}
assert len(obs)==len(a['source_observations']) and len(ev)==len(a['evidence'])
assert len({o['url']for o in obs.values()})==304
for x in ev.values():
 assert x['source_observation_ids'] and set(x['source_observation_ids'])<=set(obs)
 assert any(obs[s]['status']=='body_read_partial'for s in x['source_observation_ids']) or not any(z['status']=='supported' for f in a['food_reviews'] if x['evidence_id'] in f['identity_assessment']['evidence_ids'] for z in [f['identity_assessment']])
claims=collections.Counter();evals=[];assertions=[]
for f in a['food_reviews']:
 orig=foods[f['food_id']]
 assert [(x['code'],x['original_relation'])for x in f['country_assessments']]==[(x['code'],x['relation'])for x in orig['country_associations']]
 assert [x['ingredient_assertion_id']for x in f['ingredient_assessments']]==[x['ingredient_assertion_id']for x in orig['ingredients']]
 for x in [f['identity_assessment']]+f['country_assessments']+f['ingredient_assessments']:
  assert x['status'] in ['supported','corrected','unsupported','unclear','unavailable','not_reviewed']
  assert x['status']!='not_reviewed'
  assert set(x['evidence_ids'])<=set(ev)
  if x['status']=='supported':assert x['evidence_ids']
  claims[x['status']]+=1
 ia={x['ingredient_assertion_id']:x for x in f['ingredient_assessments']}
 for x in f['evaluation_assessments']:
  assert x['evaluation_id']in false and x['reference_profile_id']in profiles
  assert x['option_id']==false[x['evaluation_id']]['option_id']
  assert x['decision']in ['retain','downgrade_to_unknown','not_reassessed']
  assert set(x['evidence_ids'])<=set(ev)
  assert set(x['matched_ingredient_assertion_ids'])<=set(ia)
  if x['decision']=='retain':
   assert x['matched_ingredient_assertion_ids']
   for aid in x['matched_ingredient_assertion_ids']:
    v=ia[aid];assert v['status']in ['supported','corrected'];assert v.get('proposed_presence',v['original_presence'])=='core'
  evals.append(x['evaluation_id'])
 assertions.extend(ia)
assert len(evals)==1085 and set(evals)==set(false)
assert len(assertions)==1911 and len(set(assertions))==1911
stage=a['ingredient_option_staging'];assert len(stage)==1911 and {x['ingredient_assertion_id']for x in stage}==set(assertions)
allowed={'grains_and_starches','legumes','vegetables','fruits','nuts_and_seeds','fungi','meat','poultry','fish','crustaceans','molluscs','eggs','dairy','fats_and_oils','herbs_and_spices','sweeteners','beverages_and_alcohol','composite_sauces_and_seasonings','mixed_or_unspecified','other'}
for x in stage:
 assert x['proposed_group']in allowed and x['concept_resolution_status']in ['exact_label','proposed_alias','needs_review']
 assert x['automatic_filter_inheritance']is False
assert sum(len(f['country_assessments'])for f in a['food_reviews'])==435
result={'validation_status':'passed','foods':401,'countries':435,'ingredients':1911,'existing_false_evaluations':1085,'known_source_urls_attempted':304,'primary_source_urls':302,'observations':len(obs),'evidence':len(ev),'claim_status_counts':dict(claims),'false_decisions':a['metadata']['false_review_decision_counts'],'warning':'Structure and provenance coverage validated; not real-world truth, clinical safety or every Wikipedia statement validation.'}
(R/'other_validation.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
print(json.dumps(result,ensure_ascii=False))
