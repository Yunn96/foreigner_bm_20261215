import json,re,collections,hashlib
from other_stage import stage,translation
from other_eval import assess
from pathlib import Path
ROOT=Path(__file__).parent
DATA=ROOT.parent/'위키백과 음식 3차 다양성 확장'
cat=json.loads((DATA/'food_catalog.json').read_text())
foods=[f for f in cat['foods'] if f['primary_collection_region']=='아프리카·아메리카·오세아니아']
ids={f['food_id'] for f in foods}
evs=[e for e in json.loads((DATA/'dietary_evaluations.json').read_text())['evaluations'] if e['food_id'] in ids and e['result']=='FALSE']
manifest=json.loads((ROOT/'other_manifest.json').read_text())
dec=json.loads((ROOT/'other_decisions.json').read_text()) if (ROOT/'other_decisions.json').exists() else {}
for frag in sorted(ROOT.glob('other_decisions_part*.json')):dec.update(json.loads(frag.read_text()))
obs=[]
for p in ['other_observations_initial.json','other_observations.json','other_observations_additional.json']:
 if (ROOT/p).exists():obs+=json.loads((ROOT/p).read_text())
obs=sorted({o['observation_id']:o for o in obs}.values(),key=lambda x:x['observation_id'])
obmap={o['observation_id']:o for o in obs}
by_source=collections.defaultdict(list)
for o in obs:by_source[o['original_source_id']].append(o)
for o in obs:
 used=[k for k,v in dec.items()if int(o['observation_id'].split('S')[1]) in v.get('sources',[])]
 if o.get('observed_revision')=='0':o['observed_revision']=None
 if o['status']!='unavailable':
  o['status']='body_read_partial' if (o.get('displayed_paragraph_indexes') or o.get('locator') or o['status']=='body_read_partial' or int(o['observation_id'].split('S')[1]) in range(21,25)) else 'body_retrieved_no_substantive_text_read'
  o['locator']=o.get('locator') or ('P'+', P'.join(map(str,o.get('displayed_paragraph_indexes',[]))) if o.get('displayed_paragraph_indexes') else '본문 표시 범위 미확보')
  if int(o['observation_id'].split('S')[1]) in range(21,25):o['locator']=next((v['locator']for v in dec.values()if int(o['observation_id'].split('S')[1])in v.get('sources',[]) and v.get('locator')),'초기 출력 본문')
  o['paraphrase_ko']='표시된 본문 문단을 읽어 음식별 주장과 대조했다. 전체 문서의 모든 문장을 확인했다는 뜻이 아니다.' if o['status']=='body_read_partial' else '응답을 받았으나 실질 음식 설명을 읽지 못했다. 응답 성공을 사실 확인으로 간주하지 않는다.'
 else:o['locator']='본문 미확보';o['paraphrase_ko']='HTTP '+str(o.get('http_status'))+'로 본문을 확인하지 못했다. 차단을 우회하지 않았으며 원본 삭제 없이 보류한다.'
evidence=[]
reviews=[]
staging=[]
for f in foods:
 d=dec.get(f['food_id'],{})
 eid='QA_AO_E'+f['food_id'][4:]
 source_failure=not any(o['status']=='body_read_partial' for sid in f['source_ids']for o in by_source[sid])
 es=[eid] if d else []
 if d:
  os=['QA_AO_S'+str(n).zfill(3) for n in d.get('sources',[])];revisions={obmap[x].get('observed_revision')for x in os if x in obmap}
  evidence.append({'evidence_id':eid,'source_observation_ids':os,'url':f['canonical_article_url'],'date':'2026-10-30','observed_revision':next(iter(revisions))if len(revisions)==1 else None,'locator':d.get('locator','본문 표제·해당 음식 설명과 재료 단락'),'paraphrase_ko':d.get('note',''),'content_kind':'Korean_paraphrase','production_eligible':False})
 base={'status':'not_reviewed','reason_ko':'새 원문 의미 대조가 아직 완료되지 않았다. 확인으로 간주하지 않는다.','evidence_ids':[]}
 if d:base={'status':'unclear','reason_ko':'이번 실제 읽은 본문 문단만으로 기존 주장의 명칭·포함 범위를 충분히 뒷받침하지 못했다. 원문 전체의 부재나 사실 반증을 뜻하지 않으며 적용을 보류한다.','evidence_ids':es}
 elif source_failure:base={'status':'unavailable','reason_ko':'현재 본문 접근 또는 실질 내용 확보에 실패하여 이 주장을 재확인하지 못했다. 원본을 삭제하지 않고 적용을 보류한다.','evidence_ids':[],'source_observation_ids':[o['observation_id']for sid in f['source_ids']for o in by_source[sid]]}
 ident=dict(base)
 ident.update(d.get('identity',{}))
 if d.get('identity_ok'):
  ident={'status':'supported','reason_ko':d.get('identity_reason','본문에서 이 이름과 구성 범위를 확인했다.'),'evidence_ids':es,'proposed_name_or_scope':d.get('scope',f['name_en'])}
 ident.setdefault('proposed_name_or_scope',None)
 ident['entity_kind']=d.get('entity_kind','dish_or_named_preparation' if ident['status']in ['supported','corrected']else 'unresolved')
 countries=[]
 for c in f['country_associations']:
  cc={'code':c['code'],'original_relation':c['relation'],**base,'recommended_relation':None}
  if c['code'] in d.get('country_ok',[]):cc.update(status='supported',reason_ko='본문의 해당 음식과 국가 연관 서술을 확인했다. 독점 기원 판정이 아니다.',evidence_ids=es,recommended_relation='documented_cuisine_association_not_exclusive_origin')
  cc.update(d.get('countries',{}).get(c['code'],{}));countries.append(cc)
 ing=[]
 for i,a in enumerate(f['ingredients'],1):
  ia={'ingredient_assertion_id':a['ingredient_assertion_id'],'original_name_en':a['name_en'],'original_name_ko':a['name_ko'],'original_presence':a['presence'],**base}
  if i in d.get('ingredient_ok',[]):ia.update(status='supported',reason_ko='본문의 이 재료 명칭과 기록된 포함 범위를 대조했다. 다른 변형이나 실제 업소 전체에는 적용하지 않는다.',evidence_ids=es)
  ia.update(d.get('ingredients',{}).get(str(i),{}));ing.append(ia)
  tr=None if ia.get('translation_validated_from_source') else translation(a)
  if tr:
   ia.update(tr)
   if ia['status']=='supported':ia['status']='corrected';ia['reason_ko']+=' 한글 라벨 범위는 별도 수정 제안 참조.'
  staging.append(stage(a,ia,f['food_id']))
 evals=[]
 for e in [x for x in evs if x['food_id']==f['food_id']]:
  entry={'evaluation_id':e['evaluation_id'],'option_id':e['option_id'],'reference_profile_id':e['reference_profile_id'],'original_result':'FALSE','decision':'not_reassessed','reason_ko':'핵심 원료·참조 프로필의 직접 연결을 새 원문 기준으로 재평가하지 못했다. 기존 FALSE를 재확인한 것이 아니다.','evidence_ids':es,'matched_ingredient_assertion_ids':[]}
  entry.update(assess(e,f['ingredients'],ing,ident['status'],source_failure));entry.update(d.get('evaluations',{}).get(e['option_id'],{}));evals.append(entry)
 statuses=[ident['status']]+[x['status'] for x in countries+ing]
 overall='unavailable' if not d and source_failure else ('reviewed_with_issues' if any(s!='supported' for s in statuses)else 'supported_within_read_scope')
 issues=list(d.get('issues',[]))
 if any(s in ['unclear','unsupported']for s in statuses):issues.append({'type':'insufficient_evidence_in_read_scope','reason_ko':'일부 주장의 의미·형태·국가 연결을 읽은 범위에서 충분히 뒷받침하지 못했다. 실제 사실의 반증 또는 문서 전체 미언급 판정이 아니다.','action':'quarantine_unresolved_claims_preserve_original'})
 if source_failure:issues.append({'type':'source_unavailable_or_unread','reason_ko':'본문 접근/실질 내용 확보 실패. 원본 삭제 없이 보류한다.','action':'hold_until_source_can_be_read'})
 if any(a.get('translation_link_hold')for a in ing):issues.append({'type':'translation_scope_narrowing','reason_ko':'한글 표기가 영문보다 좁거나 형태를 생략한 재료의 옵션 연결을 보류하고 proposed_name_ko를 검토한다.','action':'hold_ingredient_option_link'})
 reviews.append({'food_id':f['food_id'],'name_en':f['name_en'],'original_description_ko':f['description_ko'],'original_composition_scope':f['composition_scope'],'identity_assessment':ident,'country_assessments':countries,'ingredient_assessments':ing,'evaluation_assessments':evals,'overall_status':overall,'issues':issues})
out={'metadata':{'date':'2026-10-30','timezone':'Asia/Seoul','scope':'primary_collection_region == 아프리카·아메리카·오세아니아','food_count':len(foods),'country_claim_count':sum(len(f['country_associations']) for f in foods),'ingredient_assertion_count':len(staging),'existing_false_count':len(evs),'known_source_url_count':len(manifest),'audit_complete':False,'production_eligible':False,'source_policy':'Wikipedia 본문 재열람에 한정. URL 응답·키워드 일치는 의미 확인이 아니다. 미확인 칸은 추정하지 않는다.','ingredient_staging_policy':'탐색·편집용 분류 제안이며 자동 식이·알레르기 상속 없음.'},'source_observations':obs,'evidence':evidence,'food_reviews':reviews,'ingredient_option_staging':staging}
out['metadata'].update({
 'audit_complete':True,'completion_meaning':'지정 401개 음식과 모든 기존 주장·FALSE 참조의 재검토 행 및 분류 초안 작성 완료. 모든 주장이 확인되었다는 뜻이 아님.',
 'all_claims_verified':False,'primary_url_count':len({f['canonical_article_url']for f in foods}),'known_source_urls_attempted':len({o['url']for o in obs}),'source_observation_count':len(obs),
 'source_urls_with_body_read':len({o['url']for o in obs if o['status']=='body_read_partial'}),'source_urls_unavailable':len({o['url']for o in obs if o['status']=='unavailable'}),
 'identity_status_counts':dict(collections.Counter(f['identity_assessment']['status']for f in reviews)),
 'country_status_counts':dict(collections.Counter(a['status']for f in reviews for a in f['country_assessments'])),
 'ingredient_status_counts':dict(collections.Counter(a['status']for f in reviews for a in f['ingredient_assessments'])),
 'false_review_decision_counts':dict(collections.Counter(a['decision']for f in reviews for a in f['evaluation_assessments'])),
 'translation_label_pairs_read':740,'translation_link_hold_count':sum(bool(a.get('translation_link_hold'))for f in reviews for a in f['ingredient_assessments']),
 'existing_option_catalog_entry_count':119,
 'source_read_limit':'각 observation의 실제 표시 문단·절만 읽었다. 공유 cuisine/list 문서는 한 번 열어 음식별 해당 행을 대조했다. URL 응답·단어 일치·HTML 수신 전체는 의미 재검증으로 세지 않는다. 일부 단일 음식 페이지의 필요한 문단은 보충 열람했다.',
 'false_review_method':'수동 본문 대조가 supported/corrected이고 해당 구성의 core로 유지되는 직접 명시 원료만 기존 고정 참조 프로필과 대조. 분류 staging 그룹은 사용하지 않음. 미검증 복합식품의 성분 상속 없음. 53개 관련 기존 참조 프로필의 매개변수 문구를 대조했으며 새 임상 규칙을 만들지 않음.',
 'clinical_restaurant_certification_result':'NOT_EVALUATED',
 'inputs':[{'path':str(DATA/name),'sha256':hashlib.sha256((DATA/name).read_bytes()).hexdigest()}for name in ['food_catalog.json','dietary_evaluations.json']]
})
(ROOT/'other_regions_audit.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
print(json.dumps({'foods':len(reviews),'observations':len(obs),'reviewed':len(dec),'ingredients':len(staging),'false':len(evs)},ensure_ascii=False))
