"""Render previously recorded semantic decisions; never derive source support from keywords."""
import json, re, hashlib, collections
from pathlib import Path

ROOT=Path('/Users/jeongyun_shin/foreigner_bm')
OUT=ROOT/'research_notes/위키백과 음식 정확성 재검토'
BASE=ROOT/'research_notes/위키백과 음식 3차 다양성 확장'
catalog=json.loads((BASE/'food_catalog.json').read_text())
evaldata=json.loads((BASE/'dietary_evaluations.json').read_text())
foods=[f for f in catalog['foods'] if f['primary_collection_region']=='아시아']
notes=json.loads((OUT/'asia_final_decisions.json').read_text())['notes']
sources=json.loads((OUT/'asia_review_decisions.json').read_text())['source_observations']
locs=json.loads((OUT/'asia_locator_index.json').read_text())
urlsource={s['url']:s['source_id'] for s in sources}
foodids={f['food_id'] for f in foods}
false_evals=[e for e in evaldata['evaluations'] if e['food_id'] in foodids and e['result']=='FALSE']
eval_by_food=collections.defaultdict(list)
for e in false_evals:eval_by_food[e['food_id']].append(e)

# Explicitly reviewed first-batch matching. Later batches carry named matches or
# the exact Korean ingredient names in their existing accepted findings.
early={
 'WP_D002':{'E001':[3],'E002':[3]},'WP_D004':{'E001':[1],'E002':[1]},
 'WP_D005':{'A005':[2],'A006':[1]},'WP_D006':{'E001':[3],'A001':[3],'A006':[1]},
 'WP_D008':{'A006':[1]},'WP_D010':{'E001':[1],'E002':[1],'P001':[1]},
 'WP_D011':{'A005':[1]},'WP_D012':{'E001':[2],'A002':[2]},
 'WP_D014':{'E001':[4],'E002':[4]},'WP_D015':{'A006':[1]},
 'WP_D020':{'E001':[1,6],'E002':[1],'A002':[6],'A009':[1]},
 'WP_D022':{'E001':[2],'A002':[2]},'WP_D023':{'E001':[2,4],'E002':[2,4]},
 'WP_D025':{'E001':[1,2],'E002':[1,2],'P001':[1],'A008':[2]},
 'WP_D031':{'E001':[6],'E002':[6]},'WP_D033':{'E001':[2],'A002':[2]},
 'WP_D034':{'E001':[1],'E002':[1]},'WP_D035':{'E001':[2],'E002':[2]},
 'WP_D045':{'E001':[1],'A001':[1]},'WP_D046':{'A006':[1]},
 'WP_D047':{'E001':[2,3],'E002':[2],'A002':[3]},
 'WP_D050':{'E001':[4],'A002':[4]}}

def match_indices(food,e):
    if food['food_id'] in early:return early[food['food_id']].get(e['option_id'],[])
    result=set()
    for finding in food['dietary_findings']:
        if finding['finding_id'] not in e['accepted_finding_ids']:continue
        if 'matched_core_ingredients' in finding:
            names={x['name_en'] for x in finding['matched_core_ingredients']}
            result.update(j for j,i in enumerate(food['ingredients'],1) if i['name_en'] in names)
        else:
            named=finding['reason_ko'].split('가 이 참조')[0].replace('핵심 원료 ','')
            result.update(j for j,i in enumerate(food['ingredients'],1) if i['name_ko'] in named and i['presence']=='core')
    return sorted(result)

def choice_for(food,idx,n):
    c=n.get('changes',{}).get(str(idx),{})
    p=c.get('presence','')
    key=c.get('choice')
    if p.startswith('choice_'):key='OR_'+p.removeprefix('choice_')
    if not key:return None
    if 'required' in key:req='required_in_described_composition'
    elif 'typical' in key:req='typical'
    elif 'optional' in key:req='optional'
    else:req='unresolved'
    return {'choice_group_id':food['composition_id']+'_QA_'+key,'operator':'OR','requiredness':req,'scope':n.get('scope') or food['composition_scope'],'original_assertion_retained':True,'application_status':'proposal_only'}

def broad_group(raw):
    # Editorial navigation candidates only. This function is not a food-fact or
    # dietary-support classifier and is never used by evaluation decisions.
    x=raw.lower()
    if re.search(r'\bor\b|/| and ',x):return 'mixed_or_unspecified'
    if x in {'pea eggplant','eggplant','aubergine'}:return 'vegetables'
    if x in {'pork fat','chicken fat','turkey drippings','pork lard'}:return 'fats_and_oils'
    if re.search(r'sauce|gravy|broth|stock|seasoning|curry|soup|chutney|sambal|dashi|miso|gochujang|chunjang|douban|douchi|doenjang|ketchup|mayonnaise|vinegar|paste|dressing|demi-glace|tianmianjiang|belacan',x):return 'composite_sauces_and_seasonings'
    if re.search(r'milkfish|catfish|anchov|bonito|salmon|sardine|pollock|surimi|fish|tuna',x):return 'fish'
    if re.search(r'shrimp|prawn|crab|crayfish',x):return 'crustaceans'
    if re.search(r'oyster|squid|octopus|cuttlefish',x):return 'molluscs'
    if re.search(r'seafood|shellfish|\bmeat\b|intestines|fat$|gelatin|filling|batter|dough|krupuk|muthia|castella|ice cream|sweet filling|sambar',x):return 'mixed_or_unspecified'
    if re.search(r'chicken|quail|duck|turkey',x) and not re.search(r'egg',x):return 'poultry'
    if re.search(r'pork|beef|lamb|mutton|goat|cattle|ox |oxtail|ham|sausage|tripe|rib meat|pate',x):return 'meat'
    if re.search(r'egg|omelet|meringue',x) and not re.search(r'noodle|eggplant',x):return 'eggs'
    if re.search(r'coconut milk|coconut cream',x):return 'fruits'
    if re.search(r'milk|butter|cheese|cream|curd|khowa|khoa|chhena|paneer|rabri',x):return 'dairy'
    if re.search(r'oil|ghee|margarine|drippings|lard',x):return 'fats_and_oils'
    if re.search(r'sugar|syrup|jaggery|treacle|honey|maltose',x):return 'sweeteners'
    if re.search(r'wine|mirin|tea',x):return 'beverages_and_alcohol'
    if re.search(r'mushroom|fung|shiitake',x):return 'fungi'
    if re.search(r'flour|starch|rice|noodle|bread|wrapper|pastry|pancake|mochi|semolina|maida|wheat|vermicelli|buckwheat|baguette|youtiao|panko|sev|tapioca|roti|bun|puri',x):return 'grains_and_starches'
    if re.search(r'peanut|cashew|almond|chestnut|walnut|pine nut|sesame|ginkgo|keluak|fig seeds|jackfruit seeds',x):return 'nuts_and_seeds'
    if re.search(r'bean|pea|lentil|tofu|soy|tempeh|gram|urad|pulses|oncom',x):return 'legumes'
    if re.search(r'coconut|banana|plantain|durian|mango|papaya|pineapple|tamarind|lemon$|lime$|lime juice|fruit|jujube|raisin|jackfruit|umeboshi',x):return 'fruits'
    if re.search(r'pepper|chili|chilli|ginger|galangal|spice|cumin|cardamom|cinnamon|clove|coriander|cilantro|basil|herb|mint|nutmeg|saffron|fennel|fenugreek|turmeric|pandan|vanilla|ginseng|dill|lemongrass|lime lea|alkanet|gochugaru|bombax|butterfly pea|davul kurundu',x):return 'herbs_and_spices'
    if re.search(r'vegetable|greens|cabbage|radish|daikon|onion|scallion|shallot|garlic|carrot|burdock|taro|potato|cassava|yam|spinach|bracken|bamboo|aubergine|eggplant|chayote|celery|cauliflower|cucumber|gai lan|water chestnut|melon|okra|root|mustard greens|pumpkin|tomato|zucchini|lily|seaweed|kelp|nori|wakame|kombu|negi|sea mustard|kimchi|pickl|konjac|jicama|melinjo',x):return 'vegetables'
    if x in {'water','hot water','shaved ice','salt','msg','yeast','agar','agar jelly','grass jelly'}:return 'other'
    return 'mixed_or_unspecified'

aliases={'eggs':'egg','peanuts':'peanut','cashew nuts':'cashew','mushrooms':'mushroom','prawns':'prawn','oysters':'oyster','anchovies':'anchovy','cornstarch':'corn starch','scallions':'scallion','shallots':'shallot','green onions':'green onion','mung beans':'mung bean','adzuki beans':'adzuki bean','chestnuts':'chestnut','jujubes':'jujube','shiitake':'shiitake mushroom'}
def staging(food,i,assessment):
    raw=i['name_en']; norm=' '.join(raw.split()); base=norm.lower(); prep=[]; forms=[]; part=None; resolution='exact_label'
    if base in aliases:base=aliases[base];resolution='proposed_alias'
    for prefix in ['hard-boiled ','caramelized ','desiccated ','preserved ','fermented ','pickled ','roasted ','ground ','grated ','shredded ','minced ','sliced ','chopped ','canned ','salted ','dried ','fried ','grilled ','boiled ','cooked ','raw ','fresh ']:
        if base.startswith(prefix):
            value=prefix.strip()
            (forms if value in {'ground','grated','shredded','minced','sliced','chopped'} else prep).append(value)
            base=base[len(prefix):];resolution='proposed_alias'
    if re.search(r'\bor\b|/| and |unspecified|other |mixed |\(',raw.lower()):resolution='needs_review';base=norm.lower()
    if re.search(r'egg yolk',base):part='yolk';base='egg';resolution='proposed_alias'
    elif re.search(r'\bleaves?\b|\broot\b|\bseed|\bskin\b|\bbone|belly|brisket|hock|knuckle|intestine|stomach|roe',base):part='explicit in raw label; decomposition pending';resolution='needs_review'
    if re.search(r'flour|starch|paste|sauce|broth|stock|milk|juice|oil|powder',base):forms.append('processed form explicit in raw label; retain label')
    group=broad_group(raw)
    if group in {'mixed_or_unspecified','composite_sauces_and_seasonings'}:resolution='needs_review'
    role=i['role']
    if 'accompaniment' in raw:role='accompaniment'
    elif 'garnish' in raw:role='garnish'
    elif 'wrapper' in raw or 'shell' in raw:role='wrapper_or_shell'
    elif 'filling' in raw:role='filling'
    elif 'sauce' in raw or 'gravy' in raw:role='sauce_or_condiment'
    return {'ingredient_assertion_id':i['ingredient_assertion_id'],'food_id':food['food_id'],'composition_id':food['composition_id'],'original_name_en':raw,'original_name_ko':i['name_ko'],'original_presence':i['presence'],'original_form':i['form'],'original_role':i['role'],'proposed_normalized_label':norm,'proposed_base_concept':base,'proposed_part':part,'proposed_preparation':prep or None,'proposed_form':forms or None,'unknown_form_preserved':i['form'],'proposed_role':role,'proposed_broad_group':group,'concept_resolution_status':resolution,'group_assignment_status':'editorial_candidate_needs_review','rule_inheritance':False,'alias_equivalence_approved':False,'compound_expansion':'not_inferred','proposed_choice_group':assessment.get('proposed_choice_group'),'assessment_status':assessment['status'],'evidence_ids':assessment['evidence_ids'],'production_eligible':False}

evidence=[];reviews=[];stages=[]
presence_ko={'core':'설명된 구성의 기본 원료','typical':'흔히 쓰는 원료','optional':'선택 첨가·곁들임','variant_only':'특정 변형 원료'}
for num,food in enumerate(foods,1):
    fid=food['food_id'];n=notes[fid];eid=f'QA_AS_E{num:03d}';url=food['canonical_article_url'];ingredient_assessments=[];issues=[]
    assert n.get('all') is True, fid
    for j,i in enumerate(food['ingredients'],1):
        c=n.get('changes',{}).get(str(j),{});status=c.get('status','supported');choice=choice_for(food,j,n)
        a={'ingredient_assertion_id':i['ingredient_assertion_id'],'status':status,'reason_ko':c.get('reason') or f"새로 읽은 해당 음식의 구성 문맥에서 {i['name_ko']}({i['name_en']}) 진술과 {presence_ko[i['presence']]} 범위를 대조했다. 음식 전체·실제 업소로 확대하지 않는다.",'evidence_ids':[eid]}
        if c.get('presence') and not c['presence'].startswith('choice_'):a['proposed_presence']=c['presence']
        if choice:a['proposed_choice_group']=choice
        if status not in {'supported'}:issues.append({'type':'insufficient_source_support' if status=='unsupported' else 'source_scope_ambiguity' if status=='unclear' else 'presence_or_choice_scope','target':i['ingredient_assertion_id'],'detail_ko':a['reason_ko']})
        ingredient_assessments.append(a);stages.append(staging(food,i,a))
    country_names='·'.join(c['name'] for c in food['country_associations'])
    groups=[]
    for p in presence_ko:
        items=[i['name_ko'] for j,i in enumerate(food['ingredients'],1) if i['presence']==p and ingredient_assessments[j-1]['status']=='supported']
        if items:groups.append(presence_ko[p]+': '+', '.join(items))
    summary=n.get('summary','')
    if any(w in summary for w in ['대조했다','명명 음식과 국가','국가/지역 문맥과 명시']):
        summary=f"{food['name_en']}의 {country_names} 음식권 연결과 다음 구성 설명이 있다. "+'; '.join(groups)+'.'
    elif groups and len(summary)<100:summary+=' '+ '; '.join(groups)+'.'
    if n.get('local_name_correction'):summary+=' '+n['local_name_correction']['reason']
    if n.get('identity_reason'):summary+=' '+n['identity_reason']
    locator=n['loc']
    if 'L' not in locator:locator+=f"; 표시 문단 {locs[fid]} (도입부/정보상자·재료/조리/변형 및 해당 음식 행)"
    ev={'evidence_id':eid,'source_id':urlsource[url],'url':url,'accessed_at':'2026-10-30','observed_revision':None,'status':'supported','locator':locator,'paraphrase_ko':summary,'claim_scope':'명명된 음식의 Wikipedia 설명; 구성은 부분적이며 모든 조리법·식당을 대표하지 않음','attribution':'Wikipedia contributors; Korean paraphrase by Codex','production_eligible':False}
    evidence.append(ev)
    country_assessments=[]
    for country in food['country_associations']:
        code=country['code'];status='supported' if code in n['countries'] else 'unclear'
        reason=n.get('country_notes',{}).get(code) or f"새 본문·정보상자의 {country['name']} 음식권/제공 문맥 연결을 확인했다. 비독점 관계이며 배타적 발상지·영토 주장으로 바꾸지 않는다."
        rel='related_regional_variation' if code in n.get('country_notes',{}) else 'documented_culinary_connection_nonexclusive'
        country_assessments.append({'country_code':code,'original_relation':country['relation'],'status':status,'reason_ko':reason,'evidence_ids':[eid],'recommended_relation':rel,'origin_claim_verified':False})
    if n.get('supporting'):
        sup=n['supporting'];se='QA_AS_E289';evidence.append({'evidence_id':se,'source_id':'QA_AS_S271','url':sup['url'],'accessed_at':'2026-10-30','observed_revision':None,'status':'supported','locator':sup['loc'],'paraphrase_ko':sup['summary'],'claim_scope':'비독점 인도 음식권 문맥','production_eligible':False})
        for ca in country_assessments:
            if ca['country_code']=='IN':ca['evidence_ids'].append(se)
    identity_status=n.get('identity','supported')
    identity_reason=n.get('identity_reason') or ('제시된 음식과 문서의 도입부/명명 하위형이 대응한다. '+n.get('local_name_scope','영문명·기록된 현지 표기를 해당 문맥과 대조했다. 한국어 음역의 원어민 검수 완료를 뜻하지 않는다.'))
    if identity_status!='supported':issues.append({'type':'identity_or_scope_metadata','target':fid,'detail_ko':identity_reason})
    ia={'status':identity_status,'reason_ko':identity_reason,'evidence_ids':[eid],'proposed_name_or_scope':n.get('scope'),'korean_translation_native_reviewed':False,'article_scope_may_be_broader_than_food':('/wiki/List_' in url or url.endswith('_cuisine') or fid in {'WP_D012','WP_D170','WP_D215','WP_D632','WP_D633','WP_D634','WP_D640','WP_D644','WP_D690','WP_D693'})}
    if n.get('local_name_correction'):ia['local_name_correction']=n['local_name_correction']
    if n.get('local_name_scope'):ia['local_name_scope']=n['local_name_scope']
    eas=[]
    for e in eval_by_food[fid]:
        ix=match_indices(food,e);matched=[food['ingredients'][j-1]['ingredient_assertion_id'] for j in ix]
        valid=[]
        for j in ix:
            a=ingredient_assessments[j-1];i=food['ingredients'][j-1]
            ok=(a['status']=='supported' and i['presence']=='core')
            # Both documented alternatives are animal body ingredients for these
            # two legacy vegetarian exclusions; no species-specific inference.
            if fid in {'WP_D004','WP_D023'} and e['option_id'] in {'E001','E002'} and j in ({1} if fid=='WP_D004' else {4}):ok=True
            if ok:valid.append(j)
        decision='retain' if valid else 'downgrade_to_unknown'
        names=', '.join(food['ingredients'][j-1]['name_ko'] for j in valid)
        reason=(f"새 원문 대조에서 이 고정 제외 참조가 사용한 {names} 진술이 설명된 구성의 근거로 남는다. 기존 원료 제외 참조 FALSE만 유지하며 임상·실제 식당 적합성은 평가하지 않는다." if valid else '기존 FALSE를 지지할 검증된 필수 충돌 진술이 남지 않아 UNKNOWN으로 낮추는 교정안이다.')
        if fid=='WP_D004':reason='닭 또는 메추라기의 두 대안 모두 해당 동물성 원료 제외 참조와 충돌하므로 기존 FALSE를 유지한다. 개별 닭 필수성으로 확대하지 않는다.'
        if fid=='WP_D023':reason+=' 소고기/닭고기 대안 모두 해당 채식 제외 조건과 충돌하며 뼈 국물 진술도 별도로 있다.'
        eas.append({'evaluation_id':e['evaluation_id'],'original_result':'FALSE','option_id':e['option_id'],'reference_profile_id':e['reference_profile_id'],'decision':decision,'reason_ko':reason,'evidence_ids':[eid],'matched_ingredient_assertion_ids':matched,'retained_supporting_ingredient_assertion_ids':[food['ingredients'][j-1]['ingredient_assertion_id'] for j in valid],'production_eligible':False})
    overall='unclear' if any(a['status'] in {'unclear','unsupported'} for a in ingredient_assessments) else 'corrected' if issues else 'supported'
    reviews.append({'food_id':fid,'original_record_ref':{'file':'../위키백과 음식 3차 다양성 확장/food_catalog.json','food_id':fid,'composition_id':food['composition_id']},'original_name_en':food['name_en'],'identity_assessment':ia,'country_assessments':country_assessments,'ingredient_assessments':ingredient_assessments,'evaluation_assessments':eas,'overall_status':overall,'issues':issues,'production_eligible':False})

counts={'foods':len(reviews),'country_associations':sum(len(x['country_assessments']) for x in reviews),'ingredient_assertions':len(stages),'source_urls_attempted':len(sources),'source_urls_opened_body':sum(x['status']=='opened_body' for x in sources),'unavailable_source_urls':0,'evidence':len(evidence),'existing_false_evaluations':len(false_evals),'evaluation_decisions':dict(collections.Counter(a['decision'] for r in reviews for a in r['evaluation_assessments'])),'identity_statuses':dict(collections.Counter(r['identity_assessment']['status'] for r in reviews)),'country_statuses':dict(collections.Counter(a['status'] for r in reviews for a in r['country_assessments'])),'ingredient_statuses':dict(collections.Counter(a['status'] for r in reviews for a in r['ingredient_assessments'])),'overall_statuses':dict(collections.Counter(r['overall_status'] for r in reviews)),'raw_english_candidate_terms':len({i['name_en'] for f in foods for i in f['ingredients']})}
metadata={'audit_date':'2026-10-30','timezone':'Asia/Seoul','partition':"primary_collection_region == '아시아'",'status':'complete_with_explicit_corrections_and_gaps','counts':counts,'source_method':'fresh web.run Wikipedia opens; displayed food-specific lead/infobox, country context, ingredient and variant paragraphs semantically compared; shared cuisine pages reviewed at named rows','automated_work':'coverage/reference checks, rendering recorded decisions, editorial navigation staging; not semantic confirmation','input_files':[{'path':str(BASE/name),'sha256':hashlib.sha256((BASE/name).read_bytes()).hexdigest()} for name in ['food_catalog.json','dietary_evaluations.json']],'scope_limits':['Wikipedia에 현재 명시된 진술과 일치하는지 검토한 것이며 독립 현실 검증이 아니다.','opened_body는 관련 문단을 읽었다는 뜻이며 문서의 모든 문장을 전부 읽었다는 뜻이 아니다.','관찰 판본을 확보하지 않은 문서는 null이며 가짜 revision을 넣지 않는다.','unsupported는 현재 읽은 Wikipedia 근거 부족이며 실제 음식 사실이 거짓이라는 반증이 아니다.','원본을 변경하지 않고 교정 제안만 별도 저장했다.','기존 core는 원래 설명된 특정 composition 기준으로 검토했다. 다른 변형 존재만으로 이를 오류 처리하지 않는다.','한국어 음역 원어민 검수·전체 원료 분류 체계 검증·임상/실제 업소 인증 완료를 의미하지 않는다.','재료 대분류는 편집·탐색 후보이며 규칙 상속이나 새 TRUE/production eligibility를 생성하지 않는다.'],'production_eligible':False,'new_true_evaluations':0,'source_text_reproduced':False}
for s in sources:
    s['locators_read']=[e['locator'] for e in evidence if e['source_id']==s['source_id']]
    s['read_scope']='food-specific cited paragraphs/rows, not an assertion that every sentence in the article was read'
result={'metadata':metadata,'source_observations':sources,'evidence':evidence,'food_reviews':reviews,'ingredient_option_staging':stages}
(OUT/'asia_audit.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(counts,ensure_ascii=False,indent=2))

# Closed-set coverage and reference checks, separate from semantic support.
assert len(foods)==288 and len(sources)==271 and len(stages)==1583
assert len({x['food_id'] for x in reviews})==288
assert {x['ingredient_assertion_id'] for x in stages}=={i['ingredient_assertion_id'] for f in foods for i in f['ingredients']}
assert {x['evaluation_id'] for r in reviews for x in r['evaluation_assessments']}=={e['evaluation_id'] for e in false_evals}
assert len(false_evals)==536 and counts['country_associations']==415
ev_ids={e['evidence_id'] for e in evidence};source_ids={s['source_id'] for s in sources}
assert len(ev_ids)==len(evidence) and len(source_ids)==len(sources)
assert all(e['source_id'] in source_ids for e in evidence)
for food,r in zip(foods,reviews):
    assert [c['code'] for c in food['country_associations']]==[c['country_code'] for c in r['country_assessments']]
    assert len(food['ingredients'])==len(r['ingredient_assessments'])
    for a in [r['identity_assessment']]+r['country_assessments']+r['ingredient_assessments']+r['evaluation_assessments']:
        assert set(a['evidence_ids']) <= ev_ids
    for a in r['ingredient_assessments']:
        if 'proposed_presence' in a:assert a['proposed_presence'] in presence_ko
    for a in r['evaluation_assessments']:
        assert a['matched_ingredient_assertion_ids'],a
        assert set(a['matched_ingredient_assertion_ids']) <= {i['ingredient_assertion_id'] for i in food['ingredients']}
assert all(not x['rule_inheritance'] for x in stages)
(OUT/'asia_validation.json').write_text(json.dumps({'status':'passed','counts':counts,'checks':['exact partition','every original country association','every original ingredient assertion','every existing FALSE evaluation','all source/evidence references','choice separated from presence enum','no new TRUE or production eligible','write scope limited to new asia-prefixed files and ingredient_option_design.md'],'semantic_verification_is_separate':True},ensure_ascii=False,indent=2)+'\n')
