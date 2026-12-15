import json,copy,pathlib,collections,hashlib
OLD=pathlib.Path('research_notes/음식 판정 교정과 재검증');OUT=pathlib.Path('research_notes/남은 식이 판정 후속 검수')
r=json.loads((OLD/'runtime_after.json').read_text()); by={f['id']:f for f in r['foods']};tri=json.loads((OUT/'population_followup.json').read_text());cases={(p['foodId'],p['optionId']):p for p in tri['pairs']};excluded={p['foodId'] for p in tri['pairs'] if p['owner']!='population_followup'}
opts=['E001','E002','E003','E004','E005'];foods=[];reads=[]
wiki=lambda name:'https://en.wikipedia.org/wiki/'+name
# Explicit human-reviewed, food-specific assignments. No regex classification creates decisions.
def food(fid,page,section,core={},possible={},choice=None,notes=''):
 f=by[fid];assert fid not in excluded,fid
 scope=f'{page}의 {section}에서 읽은 {f["nameEn"]} 구성. 기존 국가·이름 범위와 선택/변형 구분을 유지하며 모든 업소·레시피의 고정 배합으로 확대하지 않음.'
 p={'foodId':fid,'compositionId':f['compositionId'],'nameEn':f['nameEn'],'phase':'remaining_population_source_review','scopeNoteKo':scope,'scopeNoteEn':f'Only the described {f["nameEn"]} composition in {page}, {section}; optional and regional variations remain conditional, not all recipes or venues.','addIngredients':[],'ingredientPatches':[],'decisions':[],'sourceReads':[],'reviewNotesKo':notes}
 def source(pg,sec):
  rec={'url':wiki(pg),'status':'read','readDate':'2026-11-04','section':sec,'readScope':'해당 항목·정의의 직접 읽은 부분만; 페이지 전체 전수검수 아님.'}
  if rec not in p['sourceReads']:p['sourceReads'].append(rec)
 source(page,section)
 def ingredient(i):return f['ingredients'][i-1]
 def decision(op,kind,inds,extra=[]):
  # Retain only new gap/hold decisions, and keep already-fail assertions untouched.
  prior=cases.get((fid,op));
  if prior is not None and prior['currentStatus']=='fail':return
  ids=[ingredient(i)['id'] for i in inds]
  for pg,sec in extra:source(pg,sec)
  d={'optionId':op,'kind':kind,'ingredientIds':ids,'evidenceUrls':[wiki(page)]+[wiki(x[0]) for x in extra], 'reasonKo':('원문에 명시된 이 구성의 재료가 선택한 제외 범위에 해당합니다.' if kind=='core' else '원문에 선택·일반적 곁들임·지역 변형·대안으로 기록된 충돌 재료가 있어 탐색에서 보류합니다. 모든 조리법의 필수 재료라고 단정하지 않습니다.'),'reasonEn':('The source-explicit ingredient in this composition conflicts with the selected exclusion.' if kind=='core' else 'A documented optional, customary accompaniment, regional variant or alternative may conflict, so this item is withheld without asserting a universal ingredient.'),'status':'source_reviewed'}
  if kind=='core':
   assert all(ingredient(i)['presence']=='core' and not ingredient(i).get('choiceGroupId') for i in inds),(fid,op)
  p['decisions'].append(d)
 for op, spec in core.items():
  inds,extra=spec if isinstance(spec,tuple) else (spec,[]);decision(op,'core',inds,extra)
 for op,spec in possible.items():
  inds,extra=spec if isinstance(spec,tuple) else (spec,[]);decision(op,'possible',inds,extra)
 if choice:
  inds,ops=choice;gid=f['compositionId']+'_R37P_REQUIRED_OR'
  for i in inds:
   x=copy.deepcopy(ingredient(i));x.update(presence='core',choiceGroupId=gid,choiceGroupIds=[gid],choiceOperator='OR',status='supported',sourceUrls=list(dict.fromkeys(x['sourceUrls']+[wiki(page)])));x.pop('unresolvedAlternatives',None);p['ingredientPatches'].append(x)
  for op in ops:
   p['decisions'].append({'optionId':op,'kind':'required_any_of','ingredientIds':[ingredient(i)['id'] for i in inds],'evidenceUrls':[wiki(page)],'reasonKo':'이 명명 구성에서 고기는 필수이고, 원문에 제시된 필수 대안 모두 해당 제외 범위와 충돌합니다. 특정 축종 하나가 항상 필수라는 뜻은 아닙니다.','reasonEn':'Meat is required in this named composition and every documented alternative conflicts; no one species is treated as universally mandatory.','status':'source_reviewed','choiceGroup':{'id':gid,'required':True,'exhaustive':True,'scopeKo':scope,'sourceUrls':[wiki(page)],'alternatives':[{'ingredientIds':[ingredient(i)['id']]} for i in inds]}})
 assert len({d['optionId'] for d in p['decisions']})==len(p['decisions']),fid
 foods.append(p);reads.append({'foodId':fid,'nameEn':f['nameEn'],'sourceUrls':[wiki(page)],'sections':[section],'reviewedOptionIds':[d['optionId'] for d in p['decisions']]});return p
M=lambda i:{o:[i] for o in opts};S=lambda i:{o:[i] for o in ['E001','E002','E003','E004','P003']};D=lambda i:{'E001':[i],'E004':[i]};E=lambda i:{'E001':[i],'E003':[i]}
B=[('Bacon','Lead/definition L220–221')];H=[('Ham','Lead L199–203')];L=[('Lard','Lead L201')];C=[('Cheese','Lead/infobox L314–323')];CC=[('Clotted_cream','Description L162–168')];SC=[('Scallion','Names/varieties L163–178')]
# Italy: each exact menu item, not regional neighbouring recipes.
food('WP_D1159','Italian_cuisine','Abruzzo L434',{**M(3),'P001':[3]})
food('WP_D1160','Italian_cuisine','Abruzzo L434',{**M(1),'P008':[2]})
food('WP_D1161','Italian_cuisine','Abruzzo L435',{**S(1),'P008':[3]})
food('WP_D1162','Italian_cuisine','Apulia L457',{'E001':([4],C),'E004':([4],C)},notes='베샤멜·페이스트리의 미기재 하위 재료는 합산하지 않고 명시 모차렐라만 사용.')
food('WP_D1165','Italian_cuisine','Lombardy L571',{**M(2),'P001':[2]})
food('WP_D1166','Italian_cuisine','Lombardy L571',{'E001':([5],C),'E004':([5],C)})
food('WP_D1167','Italian_cuisine','Marche L581',{'E001':[3],'E003':[3],'E004':([4],C)},notes='minced meats 축종 미명시라 이 패치는 달걀·치즈 명시 근거만 사용.')
food('WP7_EU_021','Italian_cuisine','Emilia-Romagna L510',{'P001':([3],L)})
food('WP7_EU_024','Italian_cuisine','Friuli-Venezia Giulia L526',possible={'P008':[5]},notes='이탈리아 명명 조리형의 양파를 크로아티아 등 공통 필수 재료로 승격하지 않음.')
food('WP7_EU_028','Italian_cuisine','Lombardy L571',possible=D(1))
food('WP7_EU_031','Italian_cuisine','Piedmont L598',{'P001':([5],L)})
# Lebanon.
food('WP_D824','Lebanese_cuisine','Sweets L392',D(3))
food('WP_D827','Lebanese_cuisine','Sweets L389',{'E001':([2],CC),'E004':([2],CC)})
food('WP_D1243','Lebanese_cuisine','Dairy L224',{**E(1),'P008':([3],SC)})
food('WP_D1246','Lebanese_cuisine','Stews L264',possible={'P002':[5]},choice=([5,6],opts),notes='beef meatballs (also lamb)는 두 고기형의 대안으로 읽음. beef 단독은 possible.')
food('WP_D1247','Lebanese_cuisine','Mixed meat L326',possible={'P002':[3],'P008':[4]},choice=([1,2,3],opts),notes='either chicken, lamb or beef의 필수 고기 선택군. toppings such as onions는 필수화하지 않음. 별도 lahmeh/djeij 소스는 합산하지 않음.')
food('WP_D1248','Lebanese_cuisine','Lamb L337',M(1))
food('WP_D1249','Lebanese_cuisine','Lamb L341',M(1))
food('WP_D1250','Lebanese_cuisine','Salads L284',{'E001':([1,2],C),'E004':([1,2],C)})
# Spain.
food('WP_D1180','Spanish_cuisine','Cantabria L341–342',{**M(3),'P001':[3]})
food('WP_D1181','Spanish_cuisine','Extremadura L382',{**M(1),'P001':[1],'P008':[3]})
food('WP_D1182','Spanish_cuisine','Galicia L398',{**M(1),'P001':[1]})
food('WP_D1183','Spanish_cuisine','Madrid L418',S(1))
food('WP7_EU_093','Spanish_cuisine','Asturias L297',{'E005':([5],B),'P001':([5],B)})
food('WP7_EU_094','Spanish_cuisine','Asturias L298',{'P001':([2],H)})
# Germany.
food('WP_D1192','List_of_German_dishes','Famous dishes L137',{**S(1),'P008':[2]})
food('WP_D1193','List_of_German_dishes','Famous dishes L151', {**M(1),'P002':[1]},notes='Westphalia L494의 추가 라드·양파는 이번 기존 일반행 범위에 자동 합산하지 않음.')
food('WP_D1194','List_of_German_dishes','Bavaria L214',{'E001':([1],C),'E004':([1],C)})
food('WP_D1198','List_of_German_dishes','Saarland L403',E(1),possible={o:([4],B) for o in ['E002','E004','E005','P001']},notes='달걀면은 명시 core. normally served bacon sauce OR bacon은 일반 곁들임이며 필수라고 승격하지 않음. 크림의 모든 조리형 존재도 미확정.')
food('WP_D1199','List_of_German_dishes','Saxony L412',possible=S(9))
food('WP7_EU_062','List_of_German_dishes','Famous dishes L155',{'E005':[1],'P001':[1]})
food('WP7_EU_067','List_of_German_dishes','Mecklenburg-Vorpommern L355',{'E005':([1],H),'P001':([1],H)})
food('WP7_EU_073','List_of_German_dishes','Schleswig-Holstein L443',possible={o:([2],B) for o in opts+['P001']},notes='served with bacon을 독립 덤플링 전체의 필수 속재료로 바꾸지 않음.')
food('WP7_EU_079','List_of_German_dishes','Famous dishes L157',{'E005':([1],B),'P001':([1],B)})
food('WP7_EU_081','List_of_German_dishes','Franconia L303',possible={'P001':[1]},choice=([1,2],opts),notes='pork (or in some cases lamb) shoulder라는 명명 어깨구이 두형의 필수 고기 대안. pork 단독 필수 아님.')
# Brazil.
food('WP_D1316','List_of_Brazilian_dishes','Main dishes L127',{'E003':[4],'E004':[4],'E005':[4],'P002':[4]})
food('WP_D1317','List_of_Brazilian_dishes','Main dishes L128',possible=D(3),notes='butter OR margarine 대안 중 butter만 유제품 충돌 근거. coconut milk는 동물성 우유로 분류하지 않음; margarine 전체가 유제품이라는 추정도 없음.')
food('WP_D1318','List_of_Brazilian_dishes','Main dishes L131',{'E003':[2]},possible={'P008':[6]})
food('WP_D1319','List_of_Brazilian_dishes','Main dishes L137',M(1),notes='chicken meat farofa에 명시된 닭고기만 연결; farofa의 일반 butter/bacon을 이 배합에 전용하지 않음.')
food('WP_D1320','List_of_Brazilian_dishes','Main dishes L140',{'E003':[1],'E004':[1],'P003':[1]})
food('WP_D1322','List_of_Brazilian_dishes','Meat and fish L197',{'E003':[1],'E004':[1],'E005':[1],'P002':[1]})
# Poland.
food('WP_D881','Polish_cuisine','Soups L407',possible={o:([7],B) for o in opts+['P001']},notes='kielbasa OR bacon. kielbasa 원료를 추가 확인하지 않아 필수대안 fail은 만들지 않음. bacon 가능 충돌만 보류.')
food('WP_D882','Polish_cuisine','Soups L412',{'E005':([4],B),'P001':([4],B)})
food('WP_D885','Polish_cuisine','Side dishes L499',D(4))
food('WP_D887','Polish_cuisine','Soups L410',{'E005':([2],B),'P001':([2],B)},possible={'P002':[11]},notes='pork OR beef와 별도로 smoked bacon이 명시돼 pig 성분은 확정. beef 단독은 대안.')
food('WP_D1211','Polish_cuisine','Silesia L367',{**M(1),'P001':[1]})
food('WP_D1212','Polish_cuisine','Soups L390',possible=D(6),notes='often sour cream은 필수 아님. 일반 stock의 동물 종을 추론하지 않음.')
food('WP_D1213','Polish_cuisine','Soups caption L389 and list L394',possible=E(4),notes='사진 설명 egg와 기본 soup 행을 구분해 egg 곁들임 가능성만 유지.')
food('WP_D1214','Polish_cuisine','Soups L398',possible=E(3),notes='served with egg는 곁들임으로 보수적으로 유지; core로 승격하지 않음.')
food('WP_D1216','Polish_cuisine','Soups L416',{**M(1),'P008':([4],SC)},notes='명시 chicken stock만 육상동물 유래로 연결. sometimes cream은 새 필수성 판단에 쓰지 않음.')
# France.
food('WP_D1173','List_of_French_dishes','Ardennes L192',{'P008':[2]},possible={o:([3],B) for o in opts+['P001']})
food('WP_D1174','List_of_French_dishes','Alsace L217',{**M(3),'P001':[3]})
food('WP_D1175','List_of_French_dishes','Normandy L230',{**S(1),'P008':[4]})
food('WP_D1172','Baeckeoffe','Lead/infobox L121–126',{**M(3),'P001':[5],'P002':[4],'P008':[2]})
# Extra directly read dairy definitions, only for the exact reviewed foods.
for fid,pg,sec in [('WP_D824','Butter','Lead L279–280'),('WP7_EU_028','Butter','Lead L279–280'),('WP_D1317','Butter','Lead L279–280'),('WP_D885','Cream','Lead L227–229'),('WP_D1212','Cream','Lead L227–229')]:
 p=next(x for x in foods if x['foodId']==fid)
 p['sourceReads'].append({'url':wiki(pg),'status':'read','readDate':'2026-11-04','section':sec,'readScope':'해당 dairy 정의만 직접 읽음; 다른 음식·레시피로 자동 전파하지 않음.'})
 for d in p['decisions']:
  if d['optionId'] in ['E001','E004']:d['evidenceUrls'].append(wiki(pg))
counts={'foods':len(foods),'decisions':sum(len(f['decisions']) for f in foods),'byKind':dict(collections.Counter(d['kind'] for f in foods for d in f['decisions']))}
proposal={'schemaVersion':1,'date':'2026-11-04','status':'source_reviewed_proposal_not_applied','baselineSha256':hashlib.sha256((OLD/'runtime_after.json').read_bytes()).hexdigest(),'counts':counts,'selection':'Targeted shared-Wikipedia-page verification of high-impact repeated direct/optional/OR gaps among remaining2917 candidates. Not random or complete original-source census.','limits':['Food-specific reviewed source proof only; no lexical global inference or TRUE.','The remaining candidate pairs are triaged but not source-verified.','Existing39 corrections and fresh41 cases excluded from these proposals.'],'terms':[],'foods':foods}
(OUT/'proposals_population.json').write_text(json.dumps(proposal,ensure_ascii=False,indent=2)+'\n')
# Two Acaça dairy flags are a directly checked lexical false-positive, not proof of total dairy absence.
resolved={(f['foodId'],d['optionId']):(d['kind'],d['ingredientIds']) for f in foods for d in f['decisions']}
for p in tri['pairs']:
 if (p['foodId'],p['optionId']) in resolved:
  kind,ids=resolved[(p['foodId'],p['optionId'])];p.update(sourceReviewStatus='source_reviewed_proposal',proposedKind=kind,reviewedIngredientIds=ids,why='Directly read named composition and matched ingredient conflict for this option; proposal pending integration.')
 if p['foodId']=='WP_D1315' and p['optionId'] in ['E001','E004']:
  p.update(sourceReviewStatus='source_reviewed_lexical_false_positive_only',why='Brazilian list L124 names coconut milk; Coconut_milk L206 identifies plant milk. This specific milk-token signal is not dairy evidence. Whole composition remains UNKNOWN; no pass or absence inferred.')
tri['sourceReviewCounts']={'proposalFoods':counts['foods'],'proposalDecisions':counts['decisions'],'candidatePairsWithProposal':sum(p['sourceReviewStatus']=='source_reviewed_proposal' for p in tri['pairs']),'sourceResolvedFalsePositivePairs':2,'notSourceReviewedPairs':sum(p['sourceReviewStatus']=='not_source_reviewed_in_followup' for p in tri['pairs'])}
(OUT/'population_followup.json').write_text(json.dumps(tri,ensure_ascii=False,indent=2)+'\n')
# Conservative holdout exposure: shared pages are excluded wholesale, explicitly NOT counted as read or verified.
shared={wiki(p) for p in ['Italian_cuisine','Lebanese_cuisine','Spanish_cuisine','List_of_German_dishes','List_of_Brazilian_dishes','Polish_cuisine','List_of_French_dishes','Baeckeoffe']}
readIds={x['foodId'] for x in reads}|{'WP_D1315'}
exposure=[{'foodId':f['id'],'nameEn':f['nameEn'],'reason':'source_reviewed_named_composition' if f['id'] in readIds else 'conservative_shared_page_exposure_exclusion_not_claimed_read','urls':list(shared.intersection(f['sourceUrls']))} for f in r['foods'] if f['id'] in readIds or shared.intersection(f['sourceUrls'])]
registry={'date':'2026-11-04','directNamedFoodReadCount':len(readIds),'directNamedFoodIds':sorted(readIds),'directReads':reads+[{'foodId':'WP_D1315','nameEn':'Acaçá','sourceUrls':[wiki('List_of_Brazilian_dishes'),wiki('Coconut_milk')],'sections':['Main dishes L124','Lead L206'],'reviewedOptionIds':['E001','E004']}],'conservativeExclusionFoodIds':[x['foodId'] for x in exposure],'exposureRows':exposure,'limits':'All foods sharing the eight cuisine pages are conservatively excluded from the new holdout, because excerpts exposed adjacent entries. This is deliberately broader than actual read/verification count and must not be counted as source review. Ingredient definition pages do not imply all linked foods were read.','sourceReceipts':list({(s['url'],s['section']):s for f in foods for s in f['sourceReads']}.values())+[{'url':wiki('Coconut_milk'),'status':'read','readDate':'2026-11-04','section':'Lead L206','readScope':'Plant milk definition only'}]}
(OUT/'source_read_population.json').write_text(json.dumps(registry,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(counts));print(json.dumps(tri['sourceReviewCounts']));print('holdout exclusions',len(exposure))
