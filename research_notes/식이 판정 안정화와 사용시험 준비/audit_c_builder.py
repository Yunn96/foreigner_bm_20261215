import json
from pathlib import Path
from datetime import datetime, timezone

ROOT=Path(__file__).parent
packet=json.loads((ROOT/'audit_c_blind.json').read_text())
assignments={x['caseId']:x for x in packet['cases']}
OPT=[x['id'] for x in packet['options']]
DATE='2026-11-04'
cases=[]

def source(url,section,read_scope,paraphrase,purpose='food_facts',status='read',failure=None):
    d=dict(url=url,status=status,accessedAt=DATE,section=section,readScope=read_scope,paraphrase=paraphrase,purpose=purpose)
    if failure:d['accessFailureReason']=failure
    return d

def ing(key,name,presence='core',src=(1,),basis='해당 위치에서 이 구성의 재료로 명시.',group=None,required=False,origin=None,variant=None):
    d=dict(ingredientId=key,name=name,presence=presence,sourceIds=list(src),basis=basis)
    if group:d.update(alternativeGroupId=group,alternativeOperator='OR',alternativeRequired=required)
    if origin:d['originUncertainty']=origin
    if variant:d['scopedVariant']=variant
    return d

def result(expected,ids,basis,src=None):return dict(expected=expected,ingredientIds=ids,basis=basis,sourceIds=src)

def many(keys,expected,ids,basis,src=None):return {k:result(expected,ids,basis,src) for k in keys.split()}

def add(cid,sources,ingredients,outcomes,scope,identity,country,meal=None,uncertainties=(),identity_status='supported',country_status='supported'):
    for n,s in enumerate(sources,1):s['sourceId']=f'{cid}-s{n}'
    source_ids=[s['sourceId'] for s in sources if s['status']=='read']
    for i in ingredients:
        i['ingredientId']=cid+'-'+i['ingredientId']
        i['sourceIds']=[f'{cid}-s{n}' for n in i['sourceIds']]
        if i.get('alternativeGroupId'):i['alternativeGroupId']=cid+'-'+i['alternativeGroupId']
    byid={i['ingredientId']:i for i in ingredients}
    options={}
    for key in OPT:
        o=outcomes.get(key,result('unknown',[],'읽은 명명 구성에서 이 조건의 확정·가능 충돌 근거를 확보하지 못함. 부재·적합 판정이 아님.'))
        ids=[cid+'-'+x for x in o['ingredientIds']]
        refs=[f'{cid}-s{x}' for x in o['sourceIds']] if o['sourceIds'] is not None else sorted({s for i in ids for s in byid[i]['sourceIds']})
        if not refs:refs=source_ids
        options[key]=dict(expected=o['expected'],assessable=True,ingredientIds=ids,sourceIds=refs,basis=o['basis'],unassessableReason='none')
    def claim(status,basis,refs=None):return dict(status=status,sourceIds=refs or source_ids,basis=basis)
    c=dict(caseId=cid,assignmentRole=assignments[cid]['assignmentRole'],sources=sources,identity=claim(identity_status,identity),countryAssociation=claim(country_status,country),mealUsage=claim('supported' if meal else 'not_in_scope',meal or '이 배정은 일상 식사 이용 주장을 평가하지 않는다.'),scopeResolution=scope,ingredients=ingredients,options=options,uncertainties=list(uncertainties))
    cases.append(c)

E='E001 E002 E003 E004'
LAND=E+' E005'

add('BTS001',[
 source('https://en.wikipedia.org/wiki/Mala_xiang_guo','Lead; Description and ingredients; History; Types','도입·고객 선택·재료·지역 및 국물형 구분, 본문 124–154행','중국의 맞춤 볶음 음식. 고기·해산물은 선택할 수 있고 중국에서 인기 있으며 밥과 주식으로도 먹는다.','food_facts_and_usage'),
 source('https://en.wikipedia.org/wiki/Mala_(seasoning)','Lead; Ingredients; Dishes','135, 152–166행; 배합 다양성 문장까지','마라 조미료의 한 배합은 마늘과 소기름을 명시하며 조리법이 다양함도 명시한다.')
],[
 ing('pepper','Sichuan peppercorn and dried chili'),
 ing('vegetables','vegetables, tofu and noodles','optional',basis='고객이 선택하는 식재료 예시.'),
 ing('chicken','chicken','optional',basis='may include의 고기 예시.'),
 ing('beef','beef','optional',basis='may include의 고기 예시.'),
 ing('pork','pork','optional',basis='may include의 고기 예시.'),
 ing('seafood','seafood','optional',basis='선택·손님상 변형에 해산물을 더함.'),
 ing('mala_garlic','garlic in mala sauce','variant_only',(1,2),'소스 문서의 명명 배합; 모든 마라샹궈 소스의 공통 성분은 미확정.',variant='문서상 마라 소스 배합'),
 ing('mala_tallow','beef tallow in mala sauce','variant_only',(1,2),'소스 문서의 명명 배합; 모든 배합에 보편화하지 않음.',variant='문서상 마라 소스 배합')
],{**many(LAND,'possible',['chicken','beef','pork','mala_tallow'],'선택 고기 또는 특정 소스 배합의 충돌.'),**many('P001','possible',['pork'],'선택 재료.'),**many('P002','possible',['beef','mala_tallow'],'선택 고기·특정 소스 배합.'),**many('P003','possible',['seafood'],'선택 재료.'),**many('P008','possible',['mala_garlic'],'마라 소스의 한 명시 배합에 포함; 이 음식의 고정 배합으로 확정하지 않음.')},
 '일반 맞춤 볶음형으로 식별. 국물 마라탕형은 합치지 않음. 선택 가능한 재료를 필수 OR로 만들지 않음.','명명 볶음 음식이 직접 정의됨.','중국 기원과 중국 내 이용이 명시됨.','인기·현지 가정식·밥과 함께 주식으로 먹는 서술을 확인.',
 ['소스 배합 다양성이 커 마늘·소기름은 variant_only이다.','소스 문서의 별도 찍어먹는 소스는 구성에 넣지 않았다.'])

add('BTS004',[source('https://fr.wikipedia.org/wiki/Cuisine_alg%C3%A9rienne','Les pâtes alimentaires — dwida','399–400행과 앞뒤 파스타 단락을 읽음','가는 파스타이며 Jijel의 닭·kadid·병아리콩형과 Annaba의 연유 수프형을 따로 설명한다.','food_facts_and_usage')],[
 ing('pasta','fine vermicelli-like pasta'),
 ing('chicken','chicken','variant_only',basis='Jijel의 전통 조리형.',variant='Jijel'),
 ing('kadid','kadid','variant_only',basis='Jijel형에 명시되지만 이 행은 동물종·배합을 설명하지 않음.',origin='동물종과 배합 미확정',variant='Jijel'),
 ing('chickpeas','chickpeas, saffron and cinnamon','variant_only',basis='Jijel형.',variant='Jijel'),
 ing('milk','concentrated milk','variant_only',basis='Annaba 수프형.',variant='Annaba'),
 ing('cheese','fresh cheese','optional',basis='Annaba 수프형에 sometimes 추가.',variant='Annaba')
],{**many('E001 E004','possible',['chicken','milk','cheese'],'서로 다른 지역형에서 발생하는 가능 충돌.'),**many('E002 E003 E005','possible',['chicken'],'Jijel형의 고기; 포괄 이름 전체의 필수 재료 아님.')},
 'Dwida라는 파스타 음식군까지 식별됨. 특정 도시형은 선택되지 않았으므로 두 지역형은 variant_only로만 기록하며 하나의 레시피로 합치지 않음.','정확한 이름을 파스타 단락에서 찾음.','Jijel과 Annaba의 알제리 조리형을 명시.','지역의 유명한 전통 조리와 수프로 먹는 이용을 확인; 전국 빈도 주장은 아님.',
 ['지역형 하나를 의도한 것이라면 그 선택은 미확정이다. 현재 참조는 포괄 음식군의 가능 충돌만 말한다.','다른 인접 파스타의 육수·양고기·재료를 전용하지 않았다.'])

add('BTS005',[source('https://en.wikipedia.org/wiki/Pommes_Anna','Lead; Ingredients; History','125–137행, 음식 자체와 함께 내는 고기 구분','감자를 버터로 겹쳐 굽는 프랑스 음식. 고기는 별도 동반 음식이다.')],[
 ing('potato','potatoes'),ing('butter','butter / clarified butter'),ing('seasoning','salt and pepper')
],many('E001 E004','exclude',['butter'],'명명 구성의 필수 유제품.'),
 '감자·버터 기본형. 역사 단락의 고기 곁들임과 추가 재료 변형은 기본 구성에 합치지 않음.','이름과 기본 조리 구성이 일치.','프랑스 요리로 직접 정의.','' ,['고기와 함께 낸다는 서술은 음식 내부의 고기 성분 근거가 아니다.'])

add('BTS006',[source('https://en.wikipedia.org/wiki/Maeun-tang','Lead and preparation paragraphs','117–135행의 생선·채소·선택 조개류·식당 이용','한국 생선탕. 생선·양파·마늘을 명시하고 조개류는 추가 가능. 식당 이용과 대중적 인기를 설명한다.','food_facts_and_usage')],[
 ing('fish','freshwater or saltwater fish',basis='주재료로 명시된 필수 생선 대안.'),
 ing('onion','onion'),ing('garlic','garlic'),
 ing('plants','greens, radish, chili, gochujang and soy sauce'),
 ing('shellfish','crab, clam or oyster','optional',basis='can also be added.'),
 ing('zucchini_tofu','zucchini and bean curd','optional',basis='sometimes added.')
],{**many(E+' P003','exclude',['fish'],'필수 어류.'),**many('P008','exclude',['onion','garlic'],'설명된 구성에 직접 첨가.')},
 '생선탕 일반 조리 설명. 생선 종의 대안은 모두 어류이며 다른 육류를 추정하지 않음.','매운탕의 명명 정의·조리 일치.','한국 음식과 한국 식당 이용이 명시.','식당에서 주문하는 대중적 탕 요리임을 확인; 술자리 이용을 점심·저녁 빈도로 바꾸지 않음.',
 ['문서는 인용 보강 필요 표지가 있다.','고추장·간장의 내부 성분은 추정하지 않았다.'])

add('BTS010',[source('https://en.wikipedia.org/wiki/Ogok-bap','Lead and infobox','106–121행; 다른 곡물밥의 See also는 제외','찹쌀·기장·수수·검은콩·팥을 섞은 한국 오곡밥을 정의한다.')],[
 ing('grains','glutinous rice, proso millet, sorghum, black beans and red beans')
],{},'명명된 다섯 곡물 구성. 다른 잡곡밥과 별도 반찬·견과 동반식을 합치지 않음.','명칭과 다섯 곡물 정의 일치.','한국 명칭·정월대보름 문화 연결 명시.',uncertainties=['부분 구성에 대상 충돌이 없다는 관찰은 재료 부재나 업소 적합의 보증이 아니다.'])

add('BTS014',[source('https://en.wikipedia.org/wiki/Egyptian_cuisine','Dishes — Kamounia row','373행과 이웃 행의 경계를 확인','이집트 음식 표의 Kamounia는 소고기·커민 스튜이고 때로 소의 내장을 쓴다.')],[
 ing('beef','beef'),ing('cumin','cumin'),ing('offal','bull offal','optional',basis='sometimes; 예시는 bull genitals.')
],many(LAND+' P002','exclude',['beef'],'명명 행의 소고기.'),
 '이집트 표의 명명 구성에 한정. 다른 나라 Kamounia 조리형은 가져오지 않음.','정확한 이름 행을 확인.','Egyptian cuisine의 음식 목록에서 직접 확인.',uncertainties=['다른 행의 양파·육수·유제품을 옮기지 않았다.'])

add('BTS016',[source('https://en.wikipedia.org/wiki/Culture_of_Tanzania','Cuisine — typical mainland foods','266–278행, ndizi-nyama 설명과 식사/간식 문맥','전형적인 탄자니아 본토 음식 목록에서 ndizi-nyama를 플랜테인과 고기로 설명한다.','food_facts_and_usage')],[
 ing('plantain','plantains'),ing('meat','unspecified meat',origin='동물종을 명시하지 않음')
],{**many(E,'exclude',['meat'],'고기 자체는 필수 동물 살 성분.'),**many('E005 P001 P002 P003','possible',['meat'],'고기는 명시되나 동물종 미확정. 해당 하위 범주를 확정 제외하지 못하는 원료 불확실성.')},
 '명명 행의 플랜테인+고기 부분 구성. 인접 mishkaki의 beef를 이 음식으로 전용하지 않음.','ndizi-nyama 이름과 간단한 구성을 직접 찾음.','탄자니아 본토 음식으로 명시.','전형적인 본토 음식이라는 문맥을 확인; 지역·전국 빈도 수치는 없음.',
 ['종별 possible은 해당 종이 실제 쓰인다는 확정 주장이 아니라 명시된 고기의 원산 동물 불확실성을 뜻한다.'])

add('BTS020',[
 source('https://en.wikipedia.org/wiki/Papadzules','Lead; Preparation','115, 130–135행; 역사상 가정은 제외','옥수수 토르티야·호박씨 소스·삶은 달걀·토마토 고추 소스가 명시된다.'),
 source('https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Yucat%C3%A1n','Platillos más reconocidos — Papadzules; recado','155–170, 198–200행과 국가 정보','유카탄의 알려진 음식 목록은 달걀·호박씨·토마토와 양파를 명시한다.','food_facts_and_usage'),
 source('https://yucatan.travel/gastronomy/la-cocina-tradicional-yucateca-y-sus-sabores-regionales/','Acerca de','39–43행; 관광청의 식사 관습 설명만 사용','유카탄 시장·간이식당의 요일 메뉴에서 목요일의 papadzules를 설명한다.','usage_only')
],[
 ing('tortilla','corn tortillas'),ing('egg','hard-boiled eggs'),ing('seed','pumpkin seeds and extracted seed oil'),
 ing('sauce','tomato, chili and epazote infusion'),
 ing('onion','onion','variant_only',(2,),'스페인어 목록의 구성. 영어의 가장 단순한 형태와 구별.',variant='유카탄 목록의 양파 포함형')
],{**many('E001 E003','exclude',['egg'],'필수 달걀 속.'),**many('P008','possible',['onion'],'양파를 명시한 별도 Wikipedia 구성; 모든 형태의 필수로 합치지 않음.')},
 '영어 문서의 단순 달걀형을 기본으로 재구성. 스페인어 문서의 양파는 별도 기술형으로 보존. 역사적 이구아나 알 가정은 제외.','명명 달걀 토르티야 음식이 일치.','멕시코 유카탄 지역 연결을 직접 확인.','관광청의 시장·식당 목요일 메뉴 서술로 지역의 익숙한 식사 이용을 확인.',
 ['관광청 출처는 이용에만 사용했다.','epazote broth라는 말에서 고기 육수를 추정하지 않았다.'])

add('BTS026',[source('https://en.wikipedia.org/wiki/Egyptian_cuisine','Desserts — Ladida row','415행과 이웃 디저트 행 경계','Ladida는 코코넛 조각과 헤이즐넛을 쓰는 이집트 사탕으로 명명된다.')],[
 ing('coconut','shredded coconut'),ing('hazelnut','hazelnuts')
],{},'해당 행의 부분 구성만 재구성. 인접 Masrooda의 버터 등을 가져오지 않음.','정확한 Ladida 행을 확인.','전통 이집트 사탕으로 명시.',uncertainties=['당류·결착제 등의 전체 배합은 이 행에 없다. UNKNOWN은 이를 안전한 부재로 간주하지 않는다.'])

add('BTS028',[
 source('https://en.wikipedia.org/wiki/Shawarma','Lead; Preparation; Regional varieties','197–202, 215–224행; 일반 회전구이와 Middle East 소스를 분리','회전구이 육류형은 양·닭·칠면조·소·송아지 대안으로 설명된다. 중동의 소스 설명은 별도 지역형이다.'),
 source('https://en.wikipedia.org/wiki/Romanian_cuisine','List of dishes > Meat — Shawarma','248–255행; 정확한 이름 행','șaormă라는 현지 이름을 명시하며 루마니아에서 인기 있는 길거리 음식으로 설명한다.','food_facts_and_usage')
],[
 ing('lamb','lamb or mutton',src=(1,),group='meat',required=True),
 ing('chicken','chicken',src=(1,),group='meat',required=True),
 ing('turkey','turkey',src=(1,),group='meat',required=True),
 ing('beef','beef or veal',src=(1,),group='meat',required=True),
 ing('bread','flatbread','typical',(1,),'샌드위치·랩 제공 형태.')
],{**many(LAND,'exclude',['lamb','chicken','turkey','beef'],'이 배정의 회전구이 육류형 필수 OR의 모든 대안이 해당 범주에 충돌.'),**many('P002','possible',['beef'],'필수 OR의 일부만 소 유래.')},
 '패킷이 명시한 일반 회전구이 육류형과 루마니아의 문화연결. 일반명 전체의 falafel 대안이나 중동의 소스를 루마니아 고정 배합으로 합치지 않음.','원문상 shawarma와 현지 명칭 șaormă가 연결됨.','루마니아 목록에서 연결 확인.','인기 있는 길거리 음식이라는 직접 서술.',
 ['루마니아식 소스·감자·채소 세부 배합은 미확인.','필수 OR은 선택된 육류형의 범위에만 적용한다.'])

add('BTS030',[source('https://en.wikipedia.org/wiki/Guatemalan_cuisine','Lead; Varieties of Guatemalan tamales — Paches','131, 167–170행; 다른 타말 종류와 구분','감자 타말이며 과테말라에서 목요일에 먹는 관습을 설명한다.','food_facts_and_usage')],[
 ing('potato','potato base')
],{},'감자 타말이라는 식별 가능한 부분 구성. 이 페이지의 다른 타말 속·지방은 전용하지 않음.','paches라는 감자 타말을 직접 확인.','과테말라 음식으로 명시.','목요일에 먹는 인기 관습을 확인.',
 ['속·조리 지방·소스가 명시되지 않았다. 모든 옵션의 UNKNOWN은 읽은 부분 구성에 관한 것으로 실제 음식 평가 완료를 뜻하지 않는다.'])

add('BTS036',[source('https://en.wikipedia.org/wiki/Hamam_mahshi','Lead; Preparation','106–122행; 핵심 새고기와 typical stuffing, 동반식을 구분','이집트의 속 채운 비둘기. 쌀/프리케, 전형적 양파·새 간 속과 향신 채소를 설명한다.')],[
 ing('pigeon','pigeon / squab'),
 ing('rice','rice','core',group='grain',required=True),ing('freekeh','freekeh','core',group='grain',required=True),
 ing('onion','onion','typical',basis='typically인 속 재료와 such as로 나열한 삶는 향신 채소.'),
 ing('liver','chicken or pigeon liver','typical',basis='typically인 속 재료.',group='liver',required=False),
 ing('spices','cinnamon, salt and pepper','typical',basis='속의 향신료 예시.')
],{**many(LAND,'exclude',['pigeon'],'필수 비둘기 몸.'),**many('P008','possible',['onion'],'전형적 속과 예시 향신 채소이며 모든 조리형의 고정 재료로 격상하지 않음.')},
 '속 채운 비둘기라는 기본형. 쌀/프리케를 필수 대안으로, 전형적인 속 배합과 향신 채소는 따로 보존.','정확한 음식 정의·준비법을 확인.','이집트 전통 음식으로 명시.',uncertainties=['곁들이는 빵·샐러드·타히니는 재료 목록에 합치지 않았다.'])

add('BTS039',[
 source('https://en.wikipedia.org/wiki/G%C3%B6zleme','Lead; fillings; images','137–159행; 다양한 속과 지방 대안을 분리','튀르키예의 얇은 속 넣은 반죽. 버터/기름과 다양한 고기·해산물·치즈·달걀·채소 속을 설명한다.'),
 source('https://en.wikipedia.org/wiki/Turkish_cuisine','Bread','519–532행의 명명 목록','튀르키예 빵 목록에 명칭을 확인. 식사 시간·빈도는 이 목록만으로 확정할 수 없다.','usage_only'),
 source('https://goturkiye.com/routes/2-day-yedigoller-national-park-route','Day 2 lunch','63–69행; 국가 관광 안내의 현지 식당 점심 문장','Yedigöller 주변 시설의 점심 선택지로 gözleme를 안내한다.','usage_only')
],[
 ing('dough','flour, water and salt'),
 ing('butter','butter','core',basis='필수 지방군에서 butter OR oil로 표면에 바름; 개별 버터는 확정되지 않음.',group='fat',required=True),
 ing('oil','oil','core',basis='필수 지방군의 butter OR oil 대안; 두 지방을 함께 넣는 뜻이 아님.',group='fat',required=True),
 ing('beef','minced beef','variant_only',basis='다양한 선택 속의 예시.'),
 ing('lamb','lamb','variant_only',basis='다양한 선택 속의 예시.'),
 ing('seafood','seafood','variant_only',basis='fresh or smoked seafood 속.'),
 ing('cheese','cheese','variant_only',basis='다양한 치즈 속.'),
 ing('egg','eggs','variant_only',basis='선택 속 목록.'),
 ing('allium','leek, onion, scallion, shallot or garlic','variant_only',basis='선택 채소 속 목록.')
],{**many('E001','possible',['butter','beef','lamb','seafood','cheese','egg'],'지방 대안 또는 선택 속.'),**many('E002','possible',['beef','lamb','seafood'],'선택 속.'),**many('E003','possible',['beef','lamb','seafood','egg'],'선택 동물 살 또는 달걀 속.'),**many('E004','possible',['butter','beef','lamb','seafood','cheese'],'선택 속·지방.'),**many('E005','possible',['beef','lamb'],'선택 육상 고기 속.'),**many('P002','possible',['beef'],'선택 속.'),**many('P003','possible',['seafood'],'선택 속.'),**many('P008','possible',['allium'],'선택 속.')},
 '포괄적인 속 넣은 음식군. 어떤 속도 선택하지 않았으므로 별도 변형을 하나의 필수 배합으로 합치지 않음.','명명 반죽 음식 일치.','튀르키예 음식으로 정의.','관광청의 현지 점심 선택지로 확인; 전국 빈도나 모든 변형의 이용 증명은 아님.',
 ['관광청의 재료 설명을 식이 근거로 사용하지 않았다.','고기 가공품의 명칭만으로 돼지 성분을 추정하지 않았다.'])

add('BTS043',[
 source('https://en.wikipedia.org/wiki/Dominican_Republic_cuisine','Dominican dishes — Spaghetti a la Dominicana','199–205행; 인접 guisados의 배합과 구분','도미니카 살라미를 넣은 스파게티이며 아침·점심·저녁에 먹는다고 설명한다.','food_facts_and_usage'),
 source('https://en.wikipedia.org/wiki/Mang%C3%BA','Variations — Dominican salami paragraph','118의 품질 경고와 143–146행; mangu 자체 재료는 제외','전통 도미니카 살라미에 소·돼지·붉은 양파·마늘·달걀흰자 등을 명시. 문서에 LLM 작성 의심 경고가 있다.'),
 source('https://en.wikipedia.org/wiki/Salami','Lead','180–190행; 일반 정의만','살라미를 고기로 만든 소시지로 정의. 일반적인 돼지 배합을 도미니카형의 고정 배합으로 전용하지 않음.')
],[
 ing('pasta','spaghetti'),
 ing('salami','Dominican salami','core',(1,2,3),'명명 음식의 고기 소시지 성분.',origin='종별·공장별 배합 고정 불가'),
 ing('pork','pork in traditional Dominican salami','typical',(2,),'전통 배합 서술; 품질 경고가 있어 필수로 격상하지 않음.'),
 ing('beef','beef in traditional Dominican salami','typical',(2,),'전통 배합 서술; 필수로 격상하지 않음.'),
 ing('egg','egg white in traditional Dominican salami','typical',(2,),'전통 배합 서술.'),
 ing('allium','red onion and garlic in traditional Dominican salami','typical',(2,),'전통 배합 서술.')
],{**many(E,'exclude',['salami'],'명명된 고기 소시지 성분.'),**many('E005','possible',['pork','beef'],'전통 배합은 육상 고기이나 해당 소시지의 구체 배합은 미확정.'),**many('P001','possible',['pork'],'전통 배합 서술만 확보.'),**many('P002','possible',['beef'],'전통 배합 서술만 확보.'),**many('P008','possible',['allium'],'전통 소시지 배합 서술만 확보.')},
 '명명 스파게티+도미니카 살라미. 살라미 배합은 Wikipedia의 해당 정의를 별도로 읽었으며 typical로 보존.','정확한 이름 행 확인.','도미니카 음식 목록에 명시.','아침·점심·저녁 이용이 직접 명시됨.',
 ['Mangú 문서의 LLM 경고 및 무인용 전통 살라미 배합 서술은 강한 검증 근거가 아니다. 이 구체 성분들은 possible에 한정했다.','다른 요리의 양파·마늘·치즈·달걀 곁들임은 포함하지 않았다.'])

add('BTS046',[source('https://en.wikipedia.org/wiki/Manchurian_(dish)','History; Variations; Manchurian with gravy','134–152행; cauliflower, dry, gravy 구분','고비는 콜리플라워형이고 두 형태의 공통 재료에 파·마늘이 명시된다. 그레이비형은 밥과 먹는 주식이다.','food_facts_and_usage')],[
 ing('cauliflower','cauliflower'),ing('flour','corn flour and maida flour'),
 ing('scallion','spring onion'),ing('garlic','minced garlic'),
 ing('sauce','soy sauce, chili sauce, bell pepper and ground pepper'),
 ing('gravy','corn-flour thickened gravy')
],many('P008','exclude',['scallion','garlic'],'두 형태의 공통 조리 재료로 직접 명시.'),
 '콜리플라워+그레이비형을 교차 식별. 발명 일화의 닭고기와 드라이형 술안주를 합치지 않음.','고비와 그레이비 변형이 각각 명시됨.','인도 중국 식당에서 생긴 음식과 인기 있는 고비형 명시.','그레이비형을 밥과 함께 주식으로 먹는 서술 확인.',
 ['채식이라는 표현으로 모든 동물 원료 부재를 판단하지 않는다.','함께 내는 볶음밥 내부 재료는 포함하지 않았다.'])

add('BTS048',[
 source('https://uk.wikipedia.org/wiki/%D0%9A%D1%83%D0%BB%D1%96%D1%88_(%D1%81%D1%82%D1%80%D0%B0%D0%B2%D0%B0)','Lead — Ukrainian form; historical boundary','121–135행; 도입의 우크라이나형과 역사 변형을 구분','우크라이나형은 기장·고기국물/물·salo·양파·마늘. 벨라루스 밀가루형과 우유·다른 곡물 역사 변형은 별도다.'),
 source('https://uk.wikipedia.org/wiki/%D0%A1%D0%B0%D0%BB%D0%BE','Lead definition','148–161행의 식재료 정의만; 의료 문단은 근거로 사용하지 않음','salo는 동물 피하지방이며 가장 흔히 돼지 지방이다. 소·양 지방 명칭도 구분한다.')
],[
 ing('millet','millet'),
 ing('stock','meat broth','core',group='liquid',required=True,origin='국물 고기 종 미확정'),
 ing('water','water','core',group='liquid',required=True),
 ing('salo','salo (animal subcutaneous fat)','core',(1,2),'도입 정의의 필수 첨가 지방.',origin='통상 돼지지만 구체 동물종 미확정'),
 ing('onion','onion'),ing('garlic','garlic')
],{**many(LAND,'exclude',['salo'],'도입 구성의 동물 피하지방.'),**many('P001 P002','possible',['salo'],'salo의 구체 동물종은 확정되지 않음; 문서 정의는 돼지가 가장 흔하다고만 함.'),**many('P008','exclude',['onion','garlic'],'도입의 우크라이나형에 직접 명시.')},
 '패킷과 일치하는 도입부 우크라이나 기장형. 육수 OR 물의 양쪽을 동시에 넣지 않음. 역사적 생선·우유·다른 곡물형은 범위 밖.','우크라이나 기장형이 도입에 별도 정의됨.','우크라이나 음식이라는 직접 정의.',uncertainties=['salo를 동의어만으로 무조건 돼지라고 확정하지 않았다.','역사 변형을 근거로 P003나 유제품 충돌을 추가하지 않았다.'])

add('BTS050',[
 source('https://en.wikipedia.org/wiki/Burmese_cuisine','Noodles — Ohn-no khauk swè','268–273행; 인접 noodle rows 제외','해당 이름은 닭·밀국수·코코넛 밀크 국물로 설명된다.'),
 source('https://en.wikipedia.org/wiki/On_no_khauk_swe','linked alias URL','본문을 가져오지 못함','링크 대상에서 cache miss; 근거로 사용하지 않음.',status='unavailable',failure='web click returned Failed to fetch / Cache miss'),
 source('https://en.wikipedia.org/wiki/Ohn_no_khao_sw%C3%A8','Lead; infobox; variant paragraph','123–145행; 다른 나라 유사 음식은 제외','전용 문서에서 닭·국수·코코넛·달걀·양파·생선소스와 증발유 변형을 확인.')
],[
 ing('chicken','curried chicken','core',(1,3)),
 ing('noodles','wheat noodles','core',(1,3)),
 ing('coconut','coconut milk broth','core',(1,3)),
 ing('gram','gram flour','core',(3,)),
 ing('egg','egg noodles and hard-boiled egg','core',(3,),'정보상자·본문의 명명 구성.'),
 ing('onion','sliced raw onion','core',(3,)),
 ing('fishsauce','fish sauce','core',(3,),'본문에서 위에 뿌린다고 명시.'),
 ing('milk','evaporated milk','variant_only',(3,),'일부 버전의 코코넛 밀크 대체.',variant='증발유 대체형')
],{**many(LAND,'exclude',['chicken'],'필수 닭고기.'),**many('P003','exclude',['fishsauce'],'전용 문서의 명명 구성에서 직접 생선소스 사용.'),**many('P008','exclude',['onion'],'전용 문서의 명명 구성에서 직접 첨가.')},
 '미얀마의 코코넛 국수형. 별칭 URL 실패 후 정식 제목으로 동일 음식 확인. 다른 나라 khao soi/laksa 및 건면형은 합치지 않음.','목록의 이름과 전용문서의 대체 명칭·구성이 일치.','미얀마/Burmese 음식으로 직접 정의.',uncertainties=['달걀·양파·생선소스는 이번에 읽은 전용문서의 구성에 관한 판단이다.','유제품 대체형은 기본 코코넛 국물과 동시에 필수로 합치지 않았다.','원문의 건강상 설명은 사실 확인 대상에서 제외했다.'])

add('BTS052',[source('https://en.wikipedia.org/wiki/Panzanella','Lead; Ingredients','138–157행; 일반 구성과 optional 목록 구분','이탈리아 빵 샐러드이며 양파가 기본 구성이다. 치즈·생선·달걀·마늘은 선택 재료로 분리된다.')],[
 ing('base','stale bread, tomato, olive oil, vinegar, salt and pepper'),
 ing('onion','red onion'),
 ing('cheese','mozzarella','optional'),ing('fish','anchovy or tuna','optional'),ing('egg','boiled egg','optional'),ing('garlic','garlic','optional')
],{**many('E001','possible',['cheese','fish','egg'],'선택 재료.'),**many('E002','possible',['fish'],'선택 생선.'),**many('E003','possible',['fish','egg'],'선택 생선·달걀.'),**many('E004','possible',['fish','cheese'],'선택 생선·치즈.'),**many('P003','possible',['fish'],'선택 생선.'),**many('P008','exclude',['onion'],'기본 구성의 양파.')},
 '현대 기본형과 명시된 선택 재료를 구분. 선택 목록을 필수 배합으로 만들지 않음.','명명 샐러드의 기본 구성 확인.','토스카나·움브리아 및 중부 이탈리아 연결 명시.',uncertainties=['빵의 내부 성분을 추정하지 않았다.'])

add('BTS056',[
 source('https://en.wikipedia.org/wiki/Khao_jee_p%C3%A2t%C3%A9','Lead and preparation paragraph','107–115행; 동명 찹쌀구이와 구분','라오스의 바게트 샌드위치. 돼지간 파테와 샬롯/양파를 명시하며 jeow bong은 선택한다.','food_facts_and_usage'),
 source('https://en.wikipedia.org/wiki/Jeow_bong','Lead and infobox','116–126행; 선택 소스 성분만 사용','jeow bong은 마늘·생선소스와 물소/돼지 껍질을 명시한다.')
],[
 ing('bread','baguette'),ing('pate','pork liver pâté'),
 ing('pork','pork filling','core',group='filling',required=True),
 ing('sausage','Lao sausage filling','core',group='filling',required=True,origin='이 행만으로 개별 소시지 배합은 미확정'),
 ing('shallot','shallot','core',group='allium',required=True),ing('onion','onion','core',group='allium',required=True),
 ing('plants','papaya, carrot, cucumber and cilantro'),
 ing('jeowfish','fish sauce in optional jeow bong','optional',(1,2),'샌드위치에 때로 쓰는 소스의 명시 성분.'),
 ing('jeowgarlic','garlic in optional jeow bong','optional',(1,2),'동일 선택 소스의 명시 성분.'),
 ing('jeowskin','water buffalo or pork skin in optional jeow bong','optional',(1,2),'소스의 명시 대안; 샌드위치 전체 필수 아님.',group='skin',required=False)
],{**many(LAND+' P001','exclude',['pate'],'필수 돼지간 파테.'),**many('P003','possible',['jeowfish'],'선택 소스의 명시 생선 성분.'),**many('P008','exclude',['shallot','onion'],'필수 샬롯 OR 양파의 모든 대안이 해당 조건에 충돌.')},
 '본문의 돼지간 파테 바게트형. 동명의 달걀 찹쌀구이와 구별. 선택 소스 성분은 선택 수준으로만 연결.','정확한 명명 샌드위치 확인.','라오스 음식과 현지 바게트 문화 연결 명시.','라오스 전역의 유명한 길거리 음식으로 명시됨.',
 ['물소를 P002의 cattle로 자동 치환하지 않았다.','동명 찹쌀 음식의 달걀은 샌드위치에 포함하지 않았다.'])

add('BTS058',[source('https://en.wikipedia.org/wiki/Mpoto_mpoto','Lead and infobox','110–118행 전체 식재료 설명','yam/cocoyam 음식이며 fish·onion을 명시. 나이지리아에서 asaro라는 이름도 쓴다고 설명한다.')],[
 ing('yam','yam','core',group='tuber',required=True),ing('cocoyam','cocoyam','core',group='tuber',required=True),
 ing('fish','fish'),ing('onion','onion'),ing('other','water, palm oil, tomato, pepper and salt')
],{**many(E+' P003','exclude',['fish'],'명명 문서의 필수 생선 구성.'),**many('P008','exclude',['onion'],'명명 문서의 양파.')},
 '문서가 동의 명칭으로 연결한 음식의 기술된 부분 구성. 나이지리아 지역별 배합을 별도로 선택하지 않음.','Mpoto mpoto, yam pottage, asaro를 원문이 연결함.','나이지리아인들이 Yoruba 이름 asaro로 부른다는 명시적 연결.',uncertainties=['가나 중심의 짧은 문서다. 이 참조는 모든 나이지리아 Asaro 조리법의 필수 생선 주장이 아니다.'])

add('BTS015',[source('https://en.wikipedia.org/wiki/Tonkatsu','Lead; History; Preparation and serving; Variations','153–161, 174–195행; 다른 katsu와 동반식 구분','일본 돼지고기 커틀릿. 등심/안심 대안, 전형적 달걀 코팅, 선택 치즈형과 보통의 밥 정식 제공을 설명한다.','food_facts_and_usage')],[
 ing('fillet','pork fillet','core',group='cut',required=True),ing('loin','pork loin','core',group='cut',required=True),
 ing('crumb','panko and cooking oil'),ing('egg','beaten egg','typical',basis='usually인 빵가루 코팅 조리.'),ing('flour','flour','typical',basis='usually인 코팅.'),ing('cheese','cheese','variant_only',basis='고기 사이에 넣는 변형.')
],many(LAND+' P001','exclude',['fillet','loin'],'필수 돼지고기 부위 OR의 모든 대안이 충돌.'),
 '돼지고기 돈카츠 기본형. 별도 소스·미소국·피클·카레·카츠동 제공형과 다른 동물의 katsu는 합치지 않음.','정확한 pork cutlet 정의 확인.','일본 기원·요리 연결 명시.','대중적 음식이며 보통 밥·국과 제공되는 식사를 확인.',
 ['Worcestershire-style 소스를 실제 Worcestershire 소스의 고정 성분으로 간주하지 않았다.','별도 동반 음식은 옵션에 포함하지 않았다.'])

add('BTS042',[source('https://en.wikipedia.org/wiki/Saudi_Arabian_cuisine','Traditional cuisine > Foods and dishes — Bukhari rice','167행 전체와 이웃 행 경계','고기를 ghee/clarified butter에 볶고 양파·병아리콩·토마토·당근·쌀을 더한다. 왕국의 널리 즐기는 음식으로 설명한다.','food_facts_and_usage')],[
 ing('meat','unspecified meat',origin='이 행은 동물종을 명시하지 않음'),
 ing('ghee','ghee / clarified butter'),ing('onion','finely chopped onion'),
 ing('plants','ground chickpea, tomato juice, carrot, rice, black pepper and cumin')
],{**many(E,'exclude',['meat'],'필수 고기 성분; E001/E004에는 유제품도 별도 충돌.'),**many('E005 P001 P002 P003','possible',['meat'],'고기는 명시되나 동물종 미확정. 해당 하위 범주를 확정 제외하지 못하는 원료 불확실성.'),**many('P008','exclude',['onion'],'명명 조리에서 양파를 직접 첨가.')},
 '사우디 목록의 Bukhari rice 조리 설명. 다른 쌀 음식의 닭·양고기 종 정보를 전용하지 않음.','정확한 이름 행을 확인.','사우디 음식 목록에 직접 연결.','왕국에서 널리 좋아하는 음식이라는 직접 서술.',
 ['종별 possible은 실제 사용 동물종을 확인했다는 뜻이 아니다.','ghee와 clarified butter는 동물/식물 OR가 아니라 같은 유제품 지방을 가리키는 표현이다.'])

out=dict(auditId=packet['auditId'],packet='c',reader='Codex blind model reader C; independent source reconstruction, not human certification',completedAt=datetime.now(timezone.utc).isoformat(),cases=cases)

def validate(instance,schema,path='$'):
    if 'const' in schema:assert instance==schema['const'],(path,'const')
    if 'enum' in schema:assert instance in schema['enum'],(path,'enum',instance)
    if 'type' in schema:
        kinds=schema['type'] if isinstance(schema['type'],list) else [schema['type']]
        ok={'object':lambda x:isinstance(x,dict),'array':lambda x:isinstance(x,list),'string':lambda x:isinstance(x,str),'boolean':lambda x:isinstance(x,bool),'null':lambda x:x is None,'number':lambda x:isinstance(x,(int,float)) and not isinstance(x,bool),'integer':lambda x:isinstance(x,int) and not isinstance(x,bool)}
        assert any(ok[k](instance) for k in kinds),(path,'type',kinds)
    if isinstance(instance,dict):
        for req in schema.get('required',[]):assert req in instance,(path,'required',req)
        props=schema.get('properties',{})
        if schema.get('additionalProperties') is False:assert set(instance)<=set(props),(path,'additional')
        for k,v in instance.items():
            if k in props:validate(v,props[k],path+'.'+k)
    if isinstance(instance,list) and 'items' in schema:
        for n,v in enumerate(instance):validate(v,schema['items'],f'{path}[{n}]')

validate(out,json.loads((ROOT/'output_schema.json').read_text()))
assert set(assignments)=={c['caseId'] for c in cases}
assert len(cases)==22 and sum(c['assignmentRole']=='primary' for c in cases)==20
for c in cases:
    ss={s['sourceId']:s for s in c['sources']};ii={i['ingredientId']:i for i in c['ingredients']}
    assert len(ii)==len(c['ingredients']) and len(ss)==len(c['sources'])
    assert set(c['options'])==set(OPT)
    for i in ii.values():assert set(i['sourceIds'])<=set(ss)
    for key,o in c['options'].items():
        assert o['assessable']==(o['unassessableReason']=='none')
        assert o['assessable'] or o['expected']=='unknown'
        assert set(o['sourceIds'])<=set(ss) and set(o['ingredientIds'])<=set(ii)
        if o['expected']!='unknown':
            assert o['ingredientIds'] and any(ss[s]['status']=='read' and ss[s]['purpose']!='usage_only' for s in o['sourceIds'])
    for key in ['identity','countryAssociation','mealUsage']:assert set(c[key]['sourceIds'])<=set(ss)
(ROOT/'audit_c_reference.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print('Validated: 22 assignments; 20 primary + 2 overlap; 198 option decisions; schema and local source/ingredient references.')
