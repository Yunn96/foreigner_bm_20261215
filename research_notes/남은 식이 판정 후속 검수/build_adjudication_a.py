import json, copy, collections, re, unicodedata
from pathlib import Path

BASE=Path(__file__).parent
packet=json.loads((BASE/'review_a_packet.json').read_text())['cases']
runtime=json.loads((BASE.parent/'음식 판정 교정과 재검증/runtime_after.json').read_text())
cases={x['queue']['caseId']:x for x in packet}
options=['E001','E002','E003','E004','E005','P001','P002','P003','P008']
wiki='https://en.wikipedia.org/wiki/'
terms=[]; proposals=[]; adjudications=[]
term_lookup={}
for t in runtime['terms']: term_lookup.setdefault(t.get('nameEn','').lower(),t)

def source(page,section):
    return {'url':wiki+page,'status':'read','readDate':'2026-11-04','section':section,'readScope':'지정 절·문단을 직접 열어 대조. 페이지 전체의 사실 검증은 아님.'}
def start(cid,source_specs,ko,en):
    c=cases[cid]; f=c['food']; p={'foodId':f['id'],'compositionId':f['compositionId'],'nameEn':f['nameEn'],'caseId':cid,'phase':'fresh_holdout_adjudication','scopeNoteKo':ko,'scopeNoteEn':en,'addIngredients':[],'ingredientPatches':[],'decisions':[],'sourceReads':[source(*s) for s in source_specs]}
    proposals.append(p); return p
def add(p,name,ko,presence='optional',pages=None,role='source-described component'):
    t=term_lookup.get(name.lower())
    if t is None:
        tid='R37A_TERM_'+re.sub('[^A-Z0-9]+','_',name.upper()).strip('_')
        t={'id':tid,'nameEn':name,'nameKo':ko,'raw':name,'language':'en','groupIds':[],'conflict':False,'translationPending':False}
        terms.append(t);term_lookup[name.lower()]=t
    iid=p['compositionId']+'_R37A_I'+str(len(p['addIngredients'])+1).zfill(3)
    i={'id':iid,'termId':t['id'],'nameEn':name,'nameKo':ko,'raw':name,'language':'en','presence':presence,'role':role,'form':'not_specified','status':'supported','sourceUrls':[wiki+x for x in pages] if pages else [p['sourceReads'][0]['url']]}
    p['addIngredients'].append(i);return iid
def ing(cid,n): return cases[cid]['food']['ingredients'][n-1]['id']
def patch(p,iid,**changes):
    original=next(x for x in cases[p['caseId']]['food']['ingredients'] if x['id']==iid)
    p['ingredientPatches'].append(dict(copy.deepcopy(original),status='supported',**changes))
def decide(p,ops,kind,ids,ko,en,classification='confirmed_defect',pages=None):
    for op in ops:
        d={'optionId':op,'kind':kind,'ingredientIds':ids,'evidenceUrls':[wiki+x for x in pages] if pages else [x['url'] for x in p['sourceReads']],'reasonKo':ko,'reasonEn':en,'status':'source_reviewed','adjudicationClass':classification}
        if kind=='unknown':d['hold']=True
        p['decisions'].append(d)
def facts(p,summary,notes='',meal=None):
    c=cases[p['caseId']]; decisions={d['optionId']:d for d in p['decisions']}; states=[]
    for op in options:
        prior=c['comparison']['options'][op]; d=decisions.get(op)
        states.append({'optionId':op,'beforeStatus':prior['baselineStatus'],'previousReference':prior['referenceExpected'],'proposalKind':d['kind'] if d else 'unchanged','classification':d['adjudicationClass'] if d else 'unchanged_supported_fail' if prior['baselineStatus']=='fail' else 'unchanged_insufficient_evidence','expectedStatus':'fail' if d and d['kind'] in ['core','required_any_of'] else 'unknown_hold' if d else prior['baselineStatus'],'reasonKo':d['reasonKo'] if d else '기존 확정 충돌은 유지한다.' if prior['baselineStatus']=='fail' else '추가로 확정할 근거가 없어 기존 미확인을 유지하며 부재·적합을 추론하지 않는다.','confirmedDefect':bool(d and d['adjudicationClass']=='confirmed_defect' and d['kind'] in ['core','required_any_of'] and prior['baselineStatus']!='fail')})
    adjudications.append({'caseId':p['caseId'],'foodId':p['foodId'],'nameEn':p['nameEn'],'status':'adjudicated','sourceSummaryKo':summary,'scopeAssessmentKo':notes or p['scopeNoteKo'],'sourceReads':p['sourceReads'],'options':states,'mealUsageAdjudication':meal or 'unchanged; this ingredient review does not establish frequency','identityStatus':'unresolved' if p['caseId'] in ['BTH027','BTH046'] else 'supported within stated source scope'})

p=start('BTH028',[('List_of_German_dishes','Saarland: Dibbelabbes row L401'),('Bacon','Lead L200–211')],'Saarland 표의 감자·베이컨·리크 구성만. 곁들임 사과소스는 필수 내부재료로 바꾸지 않는다.','The Saarland row composition with potato, bacon and leek; applesauce remains an accompaniment.')
decide(p,options[:5]+['P001'],'core',[ing('BTH028',2)],'명명 구성의 베이컨은 돼지고기다.','The named composition contains pork bacon.')
decide(p,['P008'],'core',[ing('BTH028',3)],'명명 구성에 리크가 명시되어 있다.','Leeks are explicit in this composition.')
facts(p,'해당 row의 베이컨·리크와 기존 core 기록이 일치한다. 판정 연결 누락7쌍을 확인했다.')

p=start('BTH055',[('Turkish_cuisine','Pilav and pasta: Perde pilavı row L550')],'Perde pilavı 표의 닭고기·양파 배합. 다른 필라프 행의 재료를 합치지 않는다.','Only the Perde pilavı table row; no ingredients imported from neighboring pilafs.')
decide(p,options[:5],'core',[ing('BTH055',2)],'해당 구성의 닭고기가 제외 대상이다.','Chicken in this composition conflicts.')
decide(p,['P008'],'core',[ing('BTH055',3)],'해당 구성에 양파가 명시되어 있다.','Onion is explicit in this composition.')
facts(p,'닭고기와 양파가 이미 core인데 판정이 없어6쌍을 교정한다.')

p=start('BTH003',[('Dibi_(food)','Lead L112–115'),('Senegalese_cuisine','Meals: Dibi L159')],'Dibi 일반형은 불에 구운 고기이며 양고기가 통상적이고 닭·소도 예시다. 예시 목록의 완전성은 추론하지 않는다.','Dibi is fire-grilled meat; lamb is usual, chicken and beef are examples, not an asserted exhaustive set.')
meat=add(p,'meat','고기','core',pages=['Dibi_(food)'])
onion=add(p,'onion','양파','typical',pages=['Dibi_(food)'],role='typical accompaniment')
decide(p,options[:4],'core',[meat],'정의에 고기가 명시되어 있다.','The definition explicitly requires meat.',pages=['Dibi_(food)'])
decide(p,['E005'],'possible',[ing('BTH003',1),ing('BTH003',2),ing('BTH003',3)],'육상고기 예시는 있으나 완전한 필수 대안군은 아니다.','Land-meat examples are not an exhaustive required group.','reference_overstatement')
decide(p,['P002'],'possible',[ing('BTH003',3)],'소고기는 가능한 형태이며 단독 필수가 아니다.','Beef is a possible version, not mandatory.','prospective_hold')
decide(p,['P008'],'possible',[onion],'양파는 통상 곁들임으로 보류한다.','Onion is a typical accompaniment.','prospective_hold')
facts(p,'고기라는 정의의 누락4쌍은 확정하되 육상 동물 예시를 닫힌 필수 대안으로 바꾸지 않았다.')

p=start('BTH014',[('Cawl','Lead, History, Variations L128–142'),('Bacon','Lead L200–211')],'Cawl은 여러 조리형의 이름이다. 통상 양·소고기, 역사적 베이컨, 고기 없이 육수를 쓰는 cawl cennin을 한 필수 배합으로 합치지 않는다.','Cawl spans variants; common lamb/beef, historical bacon and meat-stock leek cawl are not combined into one recipe.')
lamb=add(p,'lamb','양고기','typical');beef=add(p,'beef','소고기','typical');bacon=add(p,'bacon','베이컨','variant_only',role='historical version');stock=add(p,'meat stock','고기육수(종 미상)','variant_only',role='cawl cennin version');leek=add(p,'leeks','리크','typical')
decide(p,options[:4],'possible',[lamb,beef,bacon,stock],'통상·역사적 변형을 일반형의 필수로 확정하지 않는다.','Typical and historical variants do not prove a universal requirement.','reference_overstatement')
decide(p,['E005'],'possible',[lamb,beef,bacon],'양·소·돼지고기 변형 가능성이 있다.','Lamb, beef and pork variants are documented.','prospective_hold')
decide(p,['P001'],'possible',[bacon],'역사적 베이컨 조리형의 가능성으로 보류한다.','Historical bacon preparation is held as possible.','prospective_hold')
decide(p,['P002'],'possible',[beef],'소고기는 통상 변형이며 보편 필수가 아니다.','Beef is a common version, not universally required.','prospective_hold')
decide(p,['P008'],'possible',[leek],'리크가 쓰이는 조리형을 일반형과 구분한다.','The leek version is distinguished from the broad family.','prospective_hold')
facts(p,'기존 무재료 모델은 보강하되 참조의 확정 제외4쌍을 일반형에 적용할 근거는 부족하다.','역사적·통상형과 현대 Welsh의 넓은 soup 의미를 구분했다. 명칭을 임의로 좁히지 않았다.')

p=start('BTH020',[('Moroccan_cuisine','Main dishes: g’did L206')],'원문이 sheep bacon으로 설명한 G’did 구성만. 무수식 bacon의 돼지고기 정의를 전용하지 않는다.','G’did is explicitly sheep meat; the unqualified bacon definition is not imported.')
decide(p,['E003','E004','E005'],'core',[ing('BTH020',1)],'양고기가 명시된 구성이다.','Sheep meat is explicit.')
facts(p,'양고기 core가 E001·E002에만 연결되던 공백3쌍을 확인. 돼지고기라고 판정하지 않는다.')

p=start('BTH004',[('Gamja-tang','Infobox and lead L121–133')],'돼지 척추·목뼈가 명시된 감자탕. 자주 포함되는 파·마늘은 필수로 승격하지 않는다.','Pork spine/neck bones are core; commonly used alliums remain nonmandatory.')
spine=add(p,'pig spine bones','돼지 등뼈','core');neck=add(p,'pig neck bones','돼지 목뼈','core')
for i in p['addIngredients']:
    i.update(choiceGroupId='R37A_GAMJA_BONE_OR',choiceGroupIds=['R37A_GAMJA_BONE_OR'],choiceOperator='OR',role='normalized branch of the existing pig spine-or-neck assertion')
decide(p,options[:5]+['P001'],'required_any_of',[spine,neck],'돼지 등뼈·목뼈의 어느 대안도 돼지 유래다.','Both pig spine and pig neck alternatives are pig-derived.')
for d in p['decisions']:
    d['choiceGroup']={'id':'R37A_GAMJA_BONE_OR','required':True,'exhaustive':True,'scopeKo':p['scopeNoteKo'],'sourceUrls':[wiki+'Gamja-tang'],'alternatives':[{'ingredientIds':[spine]},{'ingredientIds':[neck]}]}
decide(p,['P008'],'possible',[ing('BTH004',5)],'파는 often으로 기술되어 가능성으로 보류한다.','Green onion is described as often included.','prospective_hold')
facts(p,'돼지뼈6쌍의 확정 충돌 연결을 보완한다. 기존4쌍은 탐색에서도 이미 보류됐으므로 누출2쌍과 구별한다.')

p=start('BTH025',[('Gnocco_fritto','Lead L120–121'),('Lard','Definition L201')],'원문이 밀가루·물·라드를 주재료로 정의한 구성. 선택 우유·크래클링은 그대로 분리한다.','The flour-water-lard primary composition; milk and cracklings remain optional.')
decide(p,['E005','P001'],'core',[ing('BTH025',3)],'라드는 돼지 지방으로 정의된다.','Lard is defined as pig fat.')
facts(p,'기존 라드 core와 돼지 정의에 근거한 연결 누락2쌍. 다른 선택 재료를 필수로 바꾸지 않음.')

p=start('BTH038',[('Kapsalon','Lead L128–131'),('Doner_kebab','Infobox L173–180'),('Garlic_sauce','Definition L141')],'본문의 되네르 고기·치즈·마늘소스 구성만. 개별 고기 종류는 고정하지 않는다.','The lead composition with döner meat, cheese and garlic sauce; meat species remains unspecified.')
decide(p,['E005'],'core',[ing('BTH038',2)],'되네르 고기의 명시 종은 육상 동물이다.','The listed döner meat species are land animals.')
decide(p,['P008'],'core',[ing('BTH038',5)],'마늘소스는 마늘을 주재료로 정의한다.','Garlic sauce is defined by garlic as a primary ingredient.')
decide(p,['P001','P002'],'possible',[ing('BTH038',2)],'되네르의 돼지·소고기 가능성을 구분한다.','Pork/beef are possible döner meat choices.','prospective_hold')
facts(p,'기록된 복합재료의 정의로2쌍을 연결하며 소스의 미기재 부재·배합은 추론하지 않았다.')

p=start('BTH057',[('Lechon_manok','Lead L114–121'),('Fish_sauce','Definition L247 and Philippines L321'),('Filipino_cuisine','Lechon manok L397–398')],'본문의 마늘·양파·피시소스 양념 닭. 돼지간 사르사는 별도 통상 곁들임이다.','The garlic-onion-fish-sauce chicken composition; pork-liver sarsa is a separate typical accompaniment.')
garlic=add(p,'garlic','마늘','core',pages=['Lechon_manok']);onion=add(p,'onion','양파','core',pages=['Lechon_manok']);fish=add(p,'fish sauce','피시소스','core',pages=['Lechon_manok','Fish_sauce']);liver=add(p,'pork liver','돼지간','typical',pages=['Filipino_cuisine'],role='component of typical accompanying sarsa; not core chicken marinade')
decide(p,['P003'],'core',[fish],'양념의 피시소스에 어류·갑각류 유래가 명시된다.','Fish sauce marinade has explicit fish/crustacean origin.',pages=['Lechon_manok','Fish_sauce'])
decide(p,['P008'],'core',[garlic,onion],'마늘·양파 양념이 명시되어 있다.','Garlic and onion marinade are explicit.',pages=['Lechon_manok'])
decide(p,['P001'],'possible',[liver],'돼지간 소스는 통상 곁들임으로 보류한다.','Pork-liver sauce is a typical accompaniment.','prospective_hold',pages=['Filipino_cuisine'])
facts(p,'닭고기만 있던 모델에 실제 양념을 추가해2쌍을 교정했다. 사르사를 필수 양념으로 합치지 않았다.')

p=start('BTH006',[('Red_red','Lead and ingredients L117–146')],'Red red 일반형. 통상 양파·생선 및 특정 재료표를 모든 변형의 고정 배합으로 보지 않는다.','Broad Red red: typical onions/fish and one ingredient list do not fix every version.')
decide(p,['P008'],'possible',[ing('BTH006',3)],'본문의 typically를 보편 필수로 바꾸지 않는다.','Typically does not establish universal necessity.','reference_overstatement')
decide(p,options[:4]+['P003'],'possible',[ing('BTH006',6)],'생선 포함형과 채식형을 구분한다.','Fish-containing and vegetarian versions are distinct.','prospective_hold')
facts(p,'양파의 확정 제외 신호를 가능성으로 낮추고 생선 포함형도 보류한다. 채식형 설명을 적합/부재 보증으로 사용하지 않는다.')

p=start('BTH015',[('Jjimdak','Preparations L142–145')],'문서 Preparations 절에서 닭과 마늘·양파를 끓이는 조리 설명에 한정한 부분 구성. 다른 업소 배합을 보장하지 않는다.','Only the preparation described by boiling chicken with garlic and onion; not every venue recipe.')
patch(p,ing('BTH015',2),presence='core');patch(p,ing('BTH015',3),presence='core')
decide(p,['P008'],'core',[ing('BTH015',2),ing('BTH015',3)],'명시된 조리 설명에서 마늘·양파를 함께 끓인다.','The described preparation boils garlic and onion together.','prospective_scope_refinement')
facts(p,'원문 준비 절과 연결해 조리 범위를 명시하고 P008을 교정한다. 기존 typical 기록을 좁은 원문 조리형으로 명확히 한 전향적 변경이므로 확정 기존 결함에 합산하지 않는다.')

p=start('BTH018',[("Ploughman's_lunch",'Lead L122–125'),('Ham','Definition L203')],'빵·치즈·생 또는 절인 양파의 기본형. 햄·달걀은 추가 선택이다.','Bread, cheese and fresh/pickled onion base; ham and eggs are optional additions.')
decide(p,['P008'],'core',[ing('BTH018',3)],'기본형에 생양파 또는 절인 양파가 명시된다.','Fresh or pickled onions are in the base.')
decide(p,['E002','E003','E005','P001'],'possible',[ing('BTH018',4)],'햄은 추가할 수 있는 선택 재료다.','Ham is an optional addition.','prospective_hold')
facts(p,'양파 형태차이는 양파 부재를 뜻하지 않는다. 양파 연결1쌍을 수정하고 선택 햄은 별도 보류한다.')

p=start('BTH019',[('Borscht','Ingredients and preparation L246–253')],'우크라이나 비트형 가족의 부분 구성. 통상 양파, 고기·뼈 육수와 채식·생선 육수 변형을 분리한다.','Ukrainian beet-form family; common onions, meat/bone stock and vegetarian/fish-stock variants stay separate.')
beef=add(p,'beef','소고기','typical',role='common meat/bone stock source');pork=add(p,'pork','돼지고기','typical',role='common meat/bone stock source')
decide(p,['P008'],'possible',[ing('BTH019',4)],'양파는 most commonly이며 일반형 필수로 확정하지 않는다.','Most commonly added onions are not universal.','reference_overstatement')
decide(p,options[:4],'possible',[ing('BTH019',7),ing('BTH019',8),ing('BTH019',9)],'동물 육수·고기·생선 변형이 존재한다.','Animal stock, meat and fish versions exist.','prospective_hold')
decide(p,['E005'],'possible',[beef,pork],'소·돼지 육수 변형이 존재한다.','Beef/pork stock versions exist.','prospective_hold')
decide(p,['P001'],'possible',[pork],'돼지고기는 통상 육수 선택지다.','Pork is a common stock choice.','prospective_hold')
decide(p,['P002'],'possible',[beef],'소고기는 통상 육수 선택지다.','Beef is a common stock choice.','prospective_hold')
decide(p,['P003'],'possible',[ing('BTH019',9)],'생선 육수 변형도 명시된다.','Fish-stock versions are also described.','prospective_hold')
facts(p,'양파 확정 신호를 가능성으로 재판독했다. 고기 없는 채식 변형 때문에 육수·고기를 보편 필수로 처리하지 않는다.')

p=start('BTH043',[('Toriten','Lead L113')],'문서의 간장·사케·마늘가루로 양념한 닭 튀김 구성. 튀김옷 내부는 추정하지 않는다.','The soy-sake-garlic-powder chicken composition; batter internals are not inferred.')
garlic=add(p,'garlic powder','마늘가루','core')
decide(p,['P008'],'core',[garlic],'본문 양념에 마늘가루가 명시되어 있다.','Garlic powder is explicit in the marinade.')
facts(p,'마늘가루 누락1쌍을 수정한다. Oita 관광청 URL은 이번 접근에서502였으며 식사빈도 근거로 새로 확인했다고 하지 않는다.',meal={'status':'unresolved','reasonKo':'Wikipedia는 현지 인기·조리·서빙을 확인하지만 기존 다툼의 점심/저녁 친숙성 주장을 이번 관광청 원문 접근 실패로 독립 재확정하지 못함. 기존 meal flag 변경 없음.','unavailableUrl':'https://business.visit-oita.jp/topics/detail/e386fa71-cfb2-49f1-899e-bc54441132ba','failure':'502 Bad Gateway'})

p=start('BTH047',[('Mititei','Lead and History L134–145')],'Mititei 일반형에서 현재 돼지고기·소/양 혼합 설명과 역사적 변화를 구분한다. 모든 시대·변형의 단독 필수 종으로 만들지 않는다.','Broad Mititei distinguishes current pork/mixed descriptions and historical changes; no species is universalized.')
decide(p,['P001'],'possible',[ing('BTH047',4)],'현재 돼지고기 설명을 역사적 전체에 확장하지 않는다.','Current pork description does not cover every historical version.','reference_overstatement')
decide(p,['P002'],'possible',[ing('BTH047',2)],'소고기 혼합형을 가능한 변형으로 둔다.','Beef mixture remains a possible variant.','prospective_hold')
decide(p,['P008'],'possible',[ing('BTH047',5)],'마늘은 spices such as로 기술되어 보류한다.','Garlic appears among example spices.','prospective_hold')
facts(p,'과거와 현재 배합을 혼합해 P001을 확정하지 않는다. 기존5개 동물성 제외는 유지한다.')

p=start('BTH049',[('Kampot_pepper_crab','Lead L112–118')],'문서의 게·마늘·봄양파 볶음. 오징어·새우 변형을 게 배합에 더하지 않는다.','Crab stir-fried with garlic and spring onion; squid/shrimp variants are not added to the crab composition.')
garlic=add(p,'garlic','마늘','core');onion=add(p,'spring onions','봄양파','core')
decide(p,['P008'],'core',[garlic,onion],'명시된 마늘·봄양파가 누락되어 있었다.','Explicit garlic and spring onions were omitted.')
facts(p,'재료 누락으로 인한 파류1쌍을 교정한다.')

p=start('BTH027',[('Czech_cuisine','Soup L174–180')],'bean soup의 체코 이용은 보이나 Fazolová polévka라는 정확한 이름·조리형 연결은 이번 원문 범위에서 미해결이다.','Czech bean soup usage is described, but exact Fazolová polévka name/composition linkage remains unresolved.')
decide(p,options,'unknown',[],'정확한 음식명·조리 범위 연결을 확인할 때까지 보류한다.','Withhold until exact name/composition linkage is verified.','unresolved_identity_hold')
facts(p,'본문은 bean soup를 말하지만 해당 체코어 고유 명칭을 직접 지지하지 않는다. 검색도 새 근거를 확보하지 못했다.9조건 UNKNOWN보류.','identity와 country association의 기존 불확실성을 유지. 체코의 bean soup 일반 이용을 이름 검증으로 전용하지 않음.')

p=start('BTH046',[('List_of_Moroccan_dishes','Desserts table L178')],'합쳐진 표 제목 Limun bel-Qerfa o khayezzou mahekouk(carrotte)와 축약명 간 정확한 분리가 미해결이다.','The combined table title and shortened dish name are not unambiguously aligned.')
decide(p,options,'unknown',[],'혼합된 표 제목의 음식 정체성이 명확해질 때까지 보류한다.','Withhold until the combined row identity is clarified.','unresolved_identity_hold')
facts(p,'오렌지·계피 표기는 확인하되 결합된 행 제목을 두 음식 중 하나로 단정하지 않는다.9조건 UNKNOWN보류.','국가표에 있다는 사실과 정확한 개별 음식 정체성·배합확정은 다르다.')

p=start('BTH002',[('Malatang','Self-service and Ingredients L168–205')],'셀프 선택 마라탕 일반형. 선택 토핑·양념을 필수로 합산하지 않고 미상 육수 원료도 확정하지 않는다.','Self-selected malatang: toppings/condiments are optional and unspecified broth origin is unresolved.')
beef=add(p,'beef','소고기','optional');pork=add(p,'pork liver','돼지간','optional');fish=add(p,'fish balls','생선 완자','optional');garlic=add(p,'garlic','마늘','typical',role='example condiment');egg=add(p,'quail eggs','메추리알','optional')
decide(p,options[:5],'possible',[beef,pork],'육류 토핑을 고를 수 있어 보류한다.','Selectable meat toppings require withholding.','prospective_hold')
decide(p,['P001'],'possible',[pork],'돼지간은 선택 토핑이다.','Pork liver is a selectable topping.','prospective_hold')
decide(p,['P002'],'possible',[beef],'소고기는 선택 토핑이다.','Beef is a selectable topping.','prospective_hold')
decide(p,['P003'],'possible',[fish],'생선 완자는 선택 토핑이다.','Fish balls are selectable toppings.','prospective_hold')
decide(p,['P008'],'possible',[garlic],'마늘은 가능한 마무리 양념이다.','Garlic is a possible finishing condiment.','prospective_hold')
facts(p,'9조건 모두 선택·통상 재료의 가능성에 따른 보류다. 이미 확인한 확정 결함9건이라는 뜻은 아니다.')

p=start('BTH008',[('Enchilada','Fillings, toppings and garnishes L196')],'멕시코 엔칠라다 일반형. 고기·치즈·채소 속과 장식은 선택 조합이며 다른 나라 명명 형태와 합산하지 않는다.','Mexican enchilada family: fillings and garnishes are alternatives; other-country forms are not combined.')
beef=add(p,'beef','소고기','optional');pork=add(p,'pork','돼지고기','optional');seafood=add(p,'seafood','해산물','optional');onion=add(p,'onion','양파','typical',role='common garnish')
decide(p,options[:5],'possible',[beef,pork],'고기 속은 선택 조합이다.','Meat filling is an optional combination.','prospective_hold')
decide(p,['P001'],'possible',[pork],'돼지고기 속을 선택할 수 있다.','Pork filling is possible.','prospective_hold')
decide(p,['P002'],'possible',[beef],'소고기 속을 선택할 수 있다.','Beef filling is possible.','prospective_hold')
decide(p,['P003'],'unknown',[seafood],'해산물 속의 세부 종 범위가 미확인이므로 보류한다.','Seafood filling lacks a resolved species scope.','unresolved_taxon_hold')
decide(p,['P008'],'possible',[onion],'잘게 썬 양파는 통상 장식이다.','Chopped onion is a common garnish.','prospective_hold')
facts(p,'선택 고기 속과 양파 장식을 보완한다. seafood 단어만으로 P003의 정확한 분류를 확정하지 않는다.')

p=start('BTH009',[('Galbi','Marination/Pork/serving L182–201')],'돼지갈비 일반형. 양념 없는 돼지생갈비도 존재하며 마늘은 통상 양념·쌈 곁들임 가능성이다.','Dwaeji galbi includes unmarinated forms; garlic is a possible marinade/wrap accompaniment.')
garlic=add(p,'garlic','마늘','typical',role='typical wrap accompaniment; not all pork ribs')
decide(p,['P008'],'possible',[garlic],'양념·쌈의 마늘 가능성을 필수와 구분한다.','Possible garlic seasoning/wrap is not mandatory.','prospective_hold')
facts(p,'돼지고기6조건 확정은 유지하며 파류를 보편 필수로 바꾸지 않는다.')

assert len(proposals)==len(adjudications)==len(packet)==21
assert len({p['foodId'] for p in proposals})==21
counts={'cases':21,'optionAdjudications':189,'proposedDecisions':sum(len(p['decisions']) for p in proposals),'byKind':dict(collections.Counter(d['kind'] for p in proposals for d in p['decisions'])),'byClassification':dict(collections.Counter(s['classification'] for a in adjudications for s in a['options'])),'confirmedDefectPairs':sum(s['confirmedDefect'] for a in adjudications for s in a['options']),'confirmedDefectFoods':sum(any(s['confirmedDefect'] for s in a['options']) for a in adjudications),'newTerms':len(terms),'newIngredientAssertions':sum(len(p['addIngredients']) for p in proposals)}
out={'schemaVersion':1,'date':'2026-11-04','status':'source_reviewed_proposal_not_applied','counts':counts,'terms':terms,'foods':proposals}
(BASE/'proposals_a.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
(BASE/'adjudication_a.json').write_text(json.dumps({'schemaVersion':1,'date':'2026-11-04','counts':counts,'cases':adjudications,'limitations':['Same-model source adjudication, not external certification.','Confirmed defects, prospective scope refinement, reference overstatement and policy holds are separate.','No TRUE, absence, complete recipe or venue safety inference.','Previous audit/reference files remain unchanged.']},ensure_ascii=False,indent=2)+'\n')

# Conservative exposure register: page-level exclusion deliberately includes
# some records whose exact paragraphs were not read. It cannot falsely call
# those foods audited; it only keeps them out of the next blinded holdout.
source_urls={s['url'] for p in proposals for s in p['sourceReads']}
read_ids={p['foodId'] for p in proposals}
adjacent_names=['Schwenker','Geheirate','Eierschecke','Leipziger Allerlei','Quarkkeulchen','Schälklöße','Nohutlu pilav','İç pilav','Patlıcanlı pilav','Özbek pilavı','Acem pilavı','Bulgur pilavı','Hamsili pilav','Frik pilavı','Manti','Erişte','Keşkek','Kuskus','Acılı ezme','Acuka','Çoban salatası','Kourdass','Harira','Bissara','Beboush','Zaalouk','Taktouka','Bakoula','Kaab el ghzal','Chebakia','Yassa','Maafe','Tchou','Bassi-salté','Sombi','Capitaine à la Saint-Louisienne','Caldou','Fattaya','Thiakry','Lakh','Ngalakh','Kyselica','Bramboračka','Kulajda','Kyselo','Kare-kare','Dinuguan','Paksiw','Humba','Paksiw na lechon','Crispy pata','Mechado','Kaldereta','Afritada','Waknatoy','Puchero','Tocino','Longganisa','Sinigang','Tinola','Binacol','Enchiladas suizas','Enfrijoladas','Entomatadas','Enchiladas montadas','Enchiladas verdes','Enjococadas','Sellou','Sfenj','Qrashel','Maamoul']
def norm(v):return re.sub('[^a-z0-9]','',unicodedata.normalize('NFKD',v.lower()).encode('ascii','ignore').decode())
adj_norm={norm(n) for n in adjacent_names}
exposure=[]
for f in runtime['foods']:
    f_urls=set(f.get('sourceUrls',[]))|{u for i in f.get('ingredients',[]) for u in i.get('sourceUrls',[])}
    overlaps=sorted(f_urls&source_urls)
    n=norm(f['nameEn'].split('(')[0]); adjacent=n in adj_norm
    if f['id'] in read_ids or overlaps or adjacent:
        exposure.append({'foodId':f['id'],'nameEn':f['nameEn'],'reason':'assigned_case_directly_read' if f['id'] in read_ids else 'adjacent_description_seen_NOT_adjudicated' if adjacent else 'conservative_same_page_exclusion_NOT_claim_of_direct_food_review','urls':overlaps})
(BASE/'source_read_a.json').write_text(json.dumps({'date':'2026-11-04','primaryFoodIds':sorted(read_ids),'holdoutExcludedFoodIds':sorted(x['foodId'] for x in exposure),'adjacentDescriptionNamesObserved':adjacent_names,'records':exposure,'readSourceSections':[s for p in proposals for s in p['sourceReads']],'policy':'All directly adjudicated foods plus conservative same-page exposure exclusions and adjacent-description name matches. Same-page exclusions are not audited-food counts.','failedRequests':[{'url':'https://en.wikipedia.org/wiki/Perde_pilav%C4%B1','status':'unavailable','reason':'Cache miss; named row in Turkish_cuisine directly read instead'},{'url':'https://business.visit-oita.jp/topics/detail/e386fa71-cfb2-49f1-899e-bc54441132ba','status':'unavailable','reason':'502 Bad Gateway; meal claim left unresolved'}]},ensure_ascii=False,indent=2)+'\n')

lines=['# 후속 원문 재판정 A: 21개 사례','', '## 원문과 기존 판정 사이의 차이는 무엇인가?','','### Takeaway',f"21개 사례의 189개 지원 조건을 재판정했다. 확정 기존 결함은 {counts['confirmedDefectFoods']}개 음식·{counts['confirmedDefectPairs']}쌍이며, 아래 전향적 보류·범위 명확화와 합산하지 않는다.",'','### Cited Findings']
for a in adjudications:
    sources='; '.join('[Wikipedia]('+s['url']+')' for s in a['sourceReads'])
    lines.append('- **'+a['caseId']+' '+a['nameEn']+'** — '+a['sourceSummaryKo']+' — '+sources)
lines+=['','### Inferences','- 명시된 재료와 지원 옵션의 연결은 앱 정책에 따른 해석이다. 원문이 앱 적합성을 인증한 것은 아니다.','- `typical`, `common`, 역사적 조리형 및 예시 목록을 닫힌 필수 조합으로 바꾸지 않았다.','','### Gaps','- 두 명칭/조리범위 미해결은 18개 조건을 UNKNOWN·탐색 보류로 제안한다.','- Toriten 식사이용 쟁점은 관광청 원문 접근502로 미해결이며 기존 이용 플래그는 수정하지 않는다.','','## 무엇을 교정하거나 유지하는가?','','### Takeaway',f"{counts['proposedDecisions']}개 명시적 판정 제안을 별도 JSON에 남겼다. 음식·국가를 추가하거나 기존 감사 결과를 고치지 않았다.",'','### Cited Findings','- 명시 베이컨·닭고기·돼지뼈·라드·마늘가루·마늘소스와 같은 실제 연결은 위 사례별 원문을 사용한다. [Dibbelabbes](https://en.wikipedia.org/wiki/List_of_German_dishes), [Gamja-tang](https://en.wikipedia.org/wiki/Gamja-tang), [Toriten](https://en.wikipedia.org/wiki/Toriten).','- 조리 설명에 묶은 Andong jjimdak P008 1쌍은 **전향적 범위 명확화**로 분리했다. [준비 절](https://en.wikipedia.org/wiki/Jjimdak).','','### Inferences','- `proposals_a.json`은 적용 전 제안이며, 부모 작업에서 무결성·실제 후보풀 검증이 필요하다.','- `adjudication_a.json`에는 변경하지 않는 조건도 이유와 함께 9개씩 남겼다. 기존 fail을 임의로 TRUE로 바꾸지 않는다.','','### Gaps','- 범위가 넓거나 조리형이 다른 음식의 실제 메뉴·업소 성분은 확인하지 않았다.','','## 후속 블라인드 검수에 어떤 제한이 필요한가?','','### Takeaway','교정에 노출된 자료를 새 표본에 재사용하지 않도록 직접 읽은21개와 같은 원문 페이지 연결 음식의 보수적 제외집합을 기록했다.','','### Cited Findings','- 원문은 광역 음식 목록도 포함한다. 이웃 항목의 노출을 누락하지 않기 위해 해당 페이지에 연결된 기록을 넓게 제외한다. [독일 목록](https://en.wikipedia.org/wiki/List_of_German_dishes), [튀르키예 목록](https://en.wikipedia.org/wiki/Turkish_cuisine).','','### Inferences','- `source_read_a.json`의 같은 페이지 제외는 **검수 완료 수가 아니다**. 직접21개와 보수적 동일페이지 제외를 별도 필드로 구별한다.','- 새 표본의 성능은 수정 전 참조 차이를 새 기준으로 덮어쓴 수치와 비교하지 않는다.','','### Gaps','- 동일 모델의 분리된 판독은 외부 전문가·현지 식당 확인이나 완전 정확도를 뜻하지 않는다.','']
(BASE/'notes_a.md').write_text('\n'.join(lines))
print(json.dumps(counts,ensure_ascii=False,indent=2))
