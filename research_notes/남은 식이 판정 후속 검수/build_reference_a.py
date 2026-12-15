import json, hashlib
from pathlib import Path

ROOT=Path(__file__).parent
packet=json.loads((ROOT/'audit_a_blind.json').read_text())
assigned={c['caseId']:c for c in packet['cases']}
DATE='2026-11-04'
OPTS=['E001','E002','E003','E004','E005','P001','P002','P003','P008']
ALL_E=OPTS[:5]
cases=[]

def source(n,url,section,summary,purpose='food_facts',status='read',failure=None):
    d=dict(sourceId=n,url=url,status=status,accessedAt=DATE,section=section,
           readScope=section,paraphrase=summary,purpose=purpose)
    if failure:d['accessFailureReason']=failure
    return d

def ing(n,name,presence,basis,sids=('s1',),group=None,required=False,variant=None,origin=None):
    d=dict(ingredientId=n,name=name,presence=presence,sourceIds=list(sids),basis=basis,
           alternativeGroupId=group,alternativeOperator='OR' if group else None,
           alternativeRequired=required)
    if variant:d['scopedVariant']=variant
    if origin:d['originUncertainty']=origin
    return d

def record(cid,src,scope,ingredients,ex=None,po=None,identity=None,country=None,meal=None,unc=None):
    a=assigned[cid]
    def claim(text,default,ids=None):
        return dict(status=default,sourceIds=ids or [src[0]['sourceId']],basis=text)
    options={}
    for k in OPTS:
        ids=(ex or {}).get(k) or (po or {}).get(k) or []
        state='exclude' if k in (ex or {}) else 'possible' if k in (po or {}) else 'unknown'
        if state=='exclude':basis='연결된 필수 구성 또는 모두 충돌하는 필수 대안군에 근거한 구성상 제외.'
        elif state=='possible':basis='연결된 일반적·선택적·변형 한정 구성 또는 원료 기원 미확정에 따른 가능 충돌. 필수로 승격하지 않음.'
        else:basis='읽은 범위에서 이 조건의 확정·가능 충돌은 성립하지 않음. 성분 부재나 적합 판정이 아님.'
        ss=sorted(set(s for i in ingredients if i['ingredientId'] in ids for s in i['sourceIds'])) or [src[0]['sourceId']]
        options[k]=dict(expected=state,assessable=True,ingredientIds=ids,sourceIds=ss,basis=basis,unassessableReason='none')
    r=dict(caseId=cid,assignmentRole=a['assignmentRole'],sources=src,
      identity=claim(identity or f"원문에서 {a['dishNameEn']} 명칭과 구성의 대응을 확인했다.",'supported'),
      countryAssociation=claim(country or f"해당 명명 음식의 {a['selectedContext']['countryNameEn']} 음식문화 연결을 읽은 근거에서 확인했다.",'supported'),
      mealUsage=claim(meal[0],meal[1],meal[2]) if meal else claim('이번 사례는 일상 식사 이용 주장을 평가하지 않는다.','not_in_scope',[]),
      scopeResolution=scope,ingredients=ingredients,options=options,
      uncertainties=(unc or [])+['부분 구성의 판독이며 실제 업소·모든 레시피의 원료, 교차접촉, 안전성 또는 완전 적합은 검증하지 않았다.'])
    cases.append(r)

def em(ids,keys=ALL_E):return {k:ids for k in keys}

record('BTF004',[source('s1','https://en.wikipedia.org/wiki/Hausa_koko','도입·Overview·Ingredients (117–145행)','하우사 코코 별칭의 곡물죽을 설명하고 나이지리아를 명시한다. 기장과 향신료가 바탕이며 우유 등은 때때로 첨가한다.')],
 'Hausa koko가 Koko 문서로 연결됨을 확인. 죽 내부와 별도 koose·akara를 분리했다.',[
 ing('i1','millet','core','재료 목록'),ing('i2','ginger, cloves, peppers, salt','core','명시 향신료 목록'),
 ing('i3','milk','optional','때때로 첨가'),ing('i4','sugar and groundnuts','optional','때때로 첨가')],
 po=em(['i3'],['E001','E004']),unc=['곁들임 튀김의 성분을 죽에 합산하지 않았다.'])

record('BTF010',[source('s1','https://en.wikipedia.org/wiki/List_of_Thai_dishes','Shared dishes → Salads → Yam wun sen 행 (338행)','유리국수 샐러드에 다진 닭고기 또는 돼지고기, 흔히 해산물·오징어·새우가 쓰인다고 설명한다.')],
 'Yam wun sen 정확한 행만 사용. 인접 Yam thale 등의 양념을 전용하지 않았다.',[
 ing('i1','glass noodles','core','해당 행'),
 ing('i2','minced chicken','core','필수 고기 선택지',group='g1',required=True),
 ing('i3','minced pork','core','필수 고기 선택지',group='g1',required=True),
 ing('i4','mixed seafood / squid / prawns','typical','often; 국수 전체의 필수 성분은 아님',group='g2'),
 ing('i5','cloud ear fungus','typical','often')],ex=em(['i2','i3']),po={'P001':['i3'],'P003':['i4']},
 unc=['g1의 모든 선택지는 동물 살·육상 동물에 해당하지만 돼지고기만 필수인 것은 아니다. 양념 구성은 명시하지 않았다.'])

record('BTF011',[source('s1','https://en.wikipedia.org/wiki/Finnish_cuisine','Finnish food → Fish (203–210행)','튀긴 발트 청어가 핀란드에서 인기 있는 음식이며 흔히 감자를 곁들인다고 설명한다. 앞 문장의 마늘 소스는 vendace에 붙는다.','food_facts_and_usage')],
 'fried Baltic herring 행으로 한정. Silakkapihvit 등으로 이름을 확장하지 않았다.',[
 ing('i1','Baltic herring','core','정확한 명명 어류'),
 ing('i2','boiled or mashed potatoes','typical','별도 곁들임이며 청어 내부 성분으로 쓰지 않음',variant='serving accompaniment')],
 ex=em(['i1'],['E001','E002','E003','E004','P003']),
 meal=('인기 있는 핀란드 음식과 감자 동반 식사 표현을 확인. 전국 일일 빈도 주장과 구별한다.','supported',['s1']),
 unc=['조리유·옷·양념은 미기재다. 인접 vendace의 마늘 소스를 청어 성분으로 전용하지 않았다.'])

record('BTF014',[source('s1','https://en.wikipedia.org/wiki/Indori_poha','infobox·도입·History (104–118행)','인도 인도르의 찐 포하를 설명한다. 양파 등과 보통 곁들이며 판매자별 배합 차이가 있다.')],
 '인도르형 찐 포하. 일반 포하나 poha-jalebi 전체 식사의 배합으로 확장하지 않았다.',[
 ing('i1','flattened rice','core','찐 포하 바탕'),
 ing('i2','sliced onion','typical','usually served with; infobox의 성분명보다 본문의 빈도 한정을 보존'),
 ing('i3','chilies, lemon, mustard, cumin, curry leaves','typical','infobox 목록; 판매자별 차이'),
 ing('i4','peas / peanuts','typical','판매자들은 완두를 선호하나 대안 존재',group='g1'),
 ing('i5','sev, usal, fennel','typical','일반적 제공 구성. 내부 상세 원료는 미확인')],
 po={'P008':['i2']},unc=['jalebi는 별도 곁들임으로 분리했다. sev·usal·namkeen의 내부 성분을 추정하지 않았다.'])

record('BTF016',[
 source('s1','https://en.wikipedia.org/wiki/Singaporean_cuisine','Common dishes and snacks → Chinese-inspired, Bak chor mee 행 (221행)','달걀국수에 다진 돼지고기·돼지고기 완자·버섯을 넣은 국수로, 건식과 국물형이 있다.','food_facts_and_usage'),
 source('s2','https://en.wikipedia.org/wiki/Bak_chor_mee','Mee pok로 리디렉션; 도입·Sauce·Soup·Bak chor mee (133–165행)','박초미 절의 돼지고기·내장·라드와 선택적 ikan bilis, 국물형의 전통 육수 및 노점 이용을 확인했다.','food_facts_and_usage'),
 source('s3','https://en.wikipedia.org/wiki/Ikan_bilis','Anchovies as food로 리디렉션; Uses (173행)','ikan bilis가 동남아에서 멸치를 가리킴을 확인했다.'),
 source('s0','https://en.wikipedia.org/wiki/Bak_Chor_Mee','Singaporean cuisine의 링크 클릭','대문자 링크 요청은 캐시 오류로 읽지 못했다. 이후 소문자 URL로 원문을 읽었다.',status='unavailable',failure='Cache miss')],
 '박초미와 별도 fish ball mee pok를 분리. 건식·국물형만 해당 변형으로 보존했다.',[
 ing('i1','egg noodles','core','명명 국수의 직접 구성'),
 ing('i2','minced pork and pork meatballs','core','박초미 행'),
 ing('i3','mushrooms','core','박초미 행'),
 ing('i4','pork slices, liver, fried lard','typical','박초미 절 상세 구성',('s2',)),
 ing('i5','fried ikan bilis (anchovy)','optional','일부 건식형 토핑',('s2','s3'),variant='dry bak chor mee'),
 ing('i6','old hen, pork bones, dried sole','variant_only','전통 국물형 육수; 건식은 별도 국그릇',('s2',),variant='soup form'),
 ing('i7','chilli, vinegar, soy sauce, black pepper','typical','소스 절; chili 배합 내부는 미기재',('s2',))],
 ex={**em(['i2']), 'P001':['i2']},po={'P003':['i5','i6']},
 meal=('박초미 자체가 싱가포르 호커센터·푸드코트의 인기 노점식으로 명시된다.','supported',['s2']),
 unc=['일반 mee pok의 fish ball 변형과 신형 토핑을 박초미의 필수로 상속하지 않았다.'])

record('BTF018',[source('s1','https://en.wikipedia.org/wiki/Hash_browns','도입·History·Preparation (133–168행)','미국 감자 요리. 일부 조리법에 양파가 들어간다. 달걀 결착제는 potato pancake, 고기 첨가는 hash와 구별한다.')],
 '현행 해시브라운의 감자 바탕과 선택 양파. 역사 인용의 정제버터는 현재 일반 성분으로 승격하지 않았다.',[
 ing('i1','potato','core','현행 도입과 준비'),ing('i2','onion','optional','some recipes; 일부 조리 설명')],
 po={'P008':['i2']},unc=['1835년 조리법의 버터, 별개 potato pancake의 달걀, hash의 고기를 현재 음식의 가능 충돌로 전용하지 않았다. 조리 지방은 미확인이다.'])

record('BTF019',[
 source('s1','https://en.wikipedia.org/wiki/Harees','도입·Preparation·Variants and traditions·Armenian cuisine (149–206행)','일반 설명은 밀과 고기·지방이다. 지방은 버터 또는 양 꼬리지방이며, 아르메니아 금식형은 고기 대신 허브를 사용한다.'),
 source('s2','https://en.wikipedia.org/wiki/Emirati_cuisine','Foods and dishes, Harees 항목 (176행)','에미리트 음식 목록에 하리스가 있다.','usage_only'),
 source('s3','https://www.dubai.ae/web/dubai.ae/living/sports-culture/food-in-dubai','Food in Dubai, Popular local meals (5행)','두바이 정부 페이지가 Al Harees를 인기 현지 식사로 명시한다.','usage_only')],
 '일반 Harees라는 넓은 명칭을 유지. UAE 선택만으로 고정 지역 레시피를 선택하지 않았다. 일반 육류형과 금식 허브형을 구분하므로 광범위 음식명에는 고기를 보편 필수로 단정하지 않는다.',[
 ing('i1','wheat / bulgur','core','일반 정체성의 곡물 바탕',group='grain',required=True),
 ing('i2','mutton / chicken','typical','일반 육류형; 금식 허브형 예외 존재',group='meat'),
 ing('i3','butter','variant_only','일반 육류형의 지방 선택지',group='fat',required=True,variant='standard meat preparation'),
 ing('i4','sheep tail fat','variant_only','동일 조리 설명의 지방 대안',group='fat',required=True,variant='standard meat preparation'),
 ing('i5','beef','variant_only','아르메니아 하리사 고기 선택',group='armenian-meat',variant='Armenian meat harisa'),
 ing('i6','herbs replacing meat','variant_only','금식·참회일의 별도 형태',variant='Armenian fasting harisa'),
 ing('i7','clarified butter, cinnamon, sugar','optional','may be garnished')],
 po={'E001':['i2','i3','i4','i5','i7'],'E002':['i2','i4','i5'],'E003':['i2','i4','i5'],'E004':['i2','i3','i4','i5','i7'],'E005':['i2','i4','i5'],'P002':['i5']},
 country='UAE 하리스 연결은 국가 목록과 에미리트 음식 목록에 명시된다. 구성 판정은 국가 선택으로 좁히지 않았다.',
 meal=('정부의 인기 현지 식사 명시를 사용하며 행사식 여부와 별개로 현지 식사 친숙성을 지지한다.','supported',['s3']),
 unc=['일반 육류 조리형만 명시적으로 선택한다면 E001–E005의 확정 충돌 근거가 있지만, 현재 넓은 명칭은 금식형을 배제하지 않는다. 지역 성분을 동시에 합산하지 않았다.'])

record('BTF020',[
 source('s1','https://en.wikipedia.org/wiki/Australian_cuisine','Take-away and convenience foods, Australian hamburgers (340–344행)','호주 햄버거는 소고기 패티·채소·번을 설명하며 베이컨·치즈·양파·달걀 등은 추가 옵션이다. 피시앤칩스점의 판매 음식으로 명시된다.','food_facts_and_usage'),
 source('s2','https://en.wikipedia.org/wiki/Bacon','도입 (200–205행)','별도 수식 없는 bacon의 돼지고기 정체성을 확인했다.')],
 'Australian hamburger 기본 설명과 추가 옵션을 분리. with-the-lot 형태로 이름을 바꾸지 않았다.',[
 ing('i1','beef patty','core','구성 정의'),ing('i2','bun, lettuce, tomato','core','기본 조립 구성'),
 ing('i3','bacon','optional','추가 옵션',('s1','s2')),ing('i4','cheese','optional','추가 옵션'),
 ing('i5','fried onion','optional','추가 옵션'),ing('i6','fried egg','optional','추가 옵션'),
 ing('i7','beetroot, pineapple','optional','추가 옵션'),
 ing('i8','tomato sauce / barbecue sauce','typical','전자 일반, 후자 덜 일반',group='sauce')],
 ex={**em(['i1']),'P002':['i1']},po={'P001':['i3'],'P008':['i5']},
 meal=('호주 테이크어웨이 식문화 절에서 판매 장소와 구체 음식명을 함께 확인했다.','supported',['s1']),unc=['번·소스의 내부 배합은 미확인이다.'])

record('BTF030',[source('s1','https://en.wikipedia.org/wiki/B%C3%A1nh_x%C3%A8o','도입·Variations·Bánh khoái 구별 (134–165행)','쌀가루 크레프. 돼지고기·새우·파 등은 흔한 속이며 지역형에 차이가 있다. 마늘 생선소스는 찍는 소스로 분리된다.')],
 'Bánh xèo 일반명. 중앙·메콩형은 변형으로 보존하고 별개 bánh khoái의 달걀은 상속하지 않았다.',[
 ing('i1','rice flour, water, turmeric','core','바탕 정의'),ing('i2','pork','typical','common stuffing'),
 ing('i3','prawns','typical','common stuffing'),ing('i4','green onion','typical','common stuffing'),
 ing('i5','mung bean, bean sprouts','typical','common stuffing'),
 ing('i6','fish sauce and garlic dipping sauce','typical','별도 찍는 소스',variant='serving sauce'),
 ing('i7','fermented shrimp paste','variant_only','일부 중앙형 추가',variant='Miền Trung'),
 ing('i8','coconut milk, fried onions','variant_only','메콩형 설명',variant='Miền Tây')],
 po={**em(['i2','i3'],['E001','E002','E003','E004']),'E005':['i2'],'P001':['i2'],'P003':['i3','i6','i7'],'P008':['i4','i6','i8']},
 unc=['기본 반죽에 동물 성분을 추정하지 않았다. 소스·곁채소는 내부 속과 다르며 모든 음식에 필수라고 하지 않았다.'])

record('BTF032',[
 source('s1','https://en.wikipedia.org/wiki/American_Chinese_cuisine','Moo shu pork 행 (236행)','미국식과 중국 원형의 차이 및 미국 중국음식점의 인기를 직접 서술한다.','food_facts_and_usage'),
 source('s2','https://en.wikipedia.org/wiki/Moo_shu_pork','도입·Description: Chinese / American Chinese (131–146행)','돼지고기와 달걀은 양쪽 설명에 공통이다. 중국형의 마늘·파, 미국형의 양배추·당근·호이신 팬케이크는 분리된다.')],
 '음식명 자체는 미국식 한정 수식이 없으므로 두 설명을 구분한다. 미국 선택만으로 중국형 양념을 지우거나 미국형에 필수로 복사하지 않았다.',[
 ing('i1','pork','core','양쪽 명명형의 공통 살 재료',('s2',)),
 ing('i2','egg','core','도입 invariably 및 양쪽 설명',('s2',)),
 ing('i3','wood ear mushroom','core','양쪽 설명',('s2',)),
 ing('i4','garlic and scallion','variant_only','중국형 양념',('s2',),variant='Chinese'),
 ing('i5','lard','variant_only','중국형 볶음 지방',('s2',),variant='Chinese'),
 ing('i6','cabbage, carrot, hoisin sauce, flour-water pancake','variant_only','미국형 조립',('s2',),variant='American Chinese')],
 ex={**em(['i1']),'P001':['i1']},po={'P008':['i4']},
 meal=('미국 중국음식점에서 상당히 인기 있다는 명명 음식의 직접 서술이다.','supported',['s1']),
 unc=['호이신 내부 마늘·동물성 원료는 추정하지 않았다. 지역형을 단일 혼합 레시피로 만들지 않았다.'])

record('BTF034',[source('s1','https://en.wikipedia.org/wiki/Bougatsa','도입·Preparation·버전 목록 (129–163행)','필로 속에 크림·치즈·채소·고기 등 서로 다른 속이 있는 그리스 음식이다. 버터를 바른 필로 설명은 크림 조립 문맥이다.')],
 'Bougatsa 가족명. 크림 조리법을 모든 속 종류에 강제하지 않았다. 고대 placenta의 꿀은 현재 부가차로 전용하지 않는다.',[
 ing('i1','phyllo','core','여러 속을 감싸는 공통 바탕'),
 ing('i2','semolina custard','variant_only','cream형',group='filling',required=True,variant='bougatsa cream'),
 ing('i3','butter','variant_only','custard 조립 문맥의 buttered phyllo',variant='bougatsa cream'),
 ing('i4','feta or mizithra cheese','variant_only','cheese형',group='filling',required=True,variant='bougatsa cheese'),
 ing('i5','apple / potato / spinach','variant_only','별도 속 종류',group='filling',required=True),
 ing('i6','beef and pork mixture','variant_only','meat형의 보통 혼합 중 하나',group='meat-mixture',variant='minced-meat bougatsa'),
 ing('i7','beef and lamb mixture','variant_only','meat형의 다른 혼합',group='meat-mixture',variant='minced-meat bougatsa')],
 po={'E001':['i3','i4','i6','i7'],'E002':['i6','i7'],'E003':['i6','i7'],'E004':['i3','i4','i6','i7'],'E005':['i6','i7'],'P001':['i6'],'P002':['i6','i7']},
 unc=['속 선택군에는 식물성 속도 있어 모든 선택이 동물성이라는 주장은 불가. custard 내부 달걀·우유를 별도 출처 없이 분해하지 않았다.'])

record('BTF035',[
 source('s1','https://en.wikipedia.org/wiki/Souvlaki','도입·Variations (160–195행)','육류 꼬치이며 돼지고기가 흔하다. 닭·양 대안과 피타형의 양파·차지키가 별도로 설명된다.'),
 source('s2','https://en.wikipedia.org/wiki/Greek_cuisine','Overview (190–193행)','그리스에서 흔한 길거리 음식과 패스트푸드로 수블라키를 명시한다.','usage_only'),
 source('s3','https://en.wikipedia.org/wiki/Tzatziki','도입 (177–183행)','차지키는 요구르트와 마늘 등을 넣은 소스이며 수블라키 샌드위치에 쓴다고 설명한다.')],
 '고기 꼬치 일반명과 피타·접시형을 분리했다. 국가 선택으로 돼지고기만 필수라고 하지 않았다.',[
 ing('i1','pork','typical','가장 흔한 고기 대안',group='meat',required=True),
 ing('i2','chicken','variant_only','명시 고기 대안',group='meat',required=True),
 ing('i3','lamb','variant_only','명시 고기 대안',group='meat',required=True),
 ing('i4','onion','variant_only','피타 내부 또는 선택 동반 채소',variant='pita / accompanied kalamaki'),
 ing('i5','yogurt in tzatziki','variant_only','피타 소스의 명시 구성',('s1','s3'),variant='pita with tzatziki'),
 ing('i6','garlic in tzatziki','variant_only','피타 소스의 명시 구성',('s1','s3'),variant='pita with tzatziki'),
 ing('i7','pita, tomato','variant_only','피타형 조립',variant='pita')],
 ex=em(['i1','i2','i3']),po={'P001':['i1'],'P008':['i4','i6']},
 meal=('수블라키의 흔한 길거리·패스트푸드 이용을 직접 확인했다.','supported',['s2']),
 unc=['각 고기 원료는 대안이고 동시에 필수인 것이 아니다. 소스 없는 꼬치에 차지키를 합산하지 않았다.'])

record('BTF042',[source('s1','https://en.wikipedia.org/wiki/South_African_cuisine','Typical dishes → Zulu, Xhosa and Sotho, Mqhavunyeko (322행)','정확한 행은 젖은 옥수수와 콩의 혼합만 기술한다.')],
 '정확한 Mqhavunyeko 행의 부분 구성. 다음 행 trotters and beans를 합치지 않았다.',[
 ing('i1','wet corn','core','명명 행'),ing('i2','beans','core','명명 행')],
 unc=['설명이 짧다. 조리 지방·양념 등 미기재 원료의 부재를 주장하지 않는다. 인접 족발·양파·우유 문장을 상속하지 않았다.'])

record('BTF047',[source('s1','https://en.wikipedia.org/wiki/Tochitur%C4%83','도입 전체 (117–120행)','돼지고기형을 먼저 설명하나 소·양·닭으로도 만들 수 있다. 토마토 유무와 전통 내장형이 구별되며 달걀·치즈는 곁들임이다.','food_facts_and_usage')],
 '일반 Tochitură. 돼지고기형을 모든 지역형의 필수로 승격하지 않으며 루마니아 선택으로 특정 지역형을 정하지 않는다.',[
 ing('i1','pork','typical','도입의 표준형',group='meat',required=True),
 ing('i2','beef','variant_only','지역에 따른 대안',group='meat',required=True),
 ing('i3','lamb','variant_only','지역에 따른 대안',group='meat',required=True),
 ing('i4','chicken','variant_only','지역에 따른 대안',group='meat',required=True),
 ing('i5','tomato sauce','optional','소스 있음/없음'),
 ing('i6','pork fat, organs, bacon, smoked sausages','variant_only','전통형 설명; sausage 세부 원료 미기재',variant='traditional pork preparation'),
 ing('i7','eggs, sheep cheese, mămăligă','typical','함께 제공하는 구성',variant='serving accompaniments')],
 ex=em(['i1','i2','i3','i4']),po={'P001':['i1','i6'],'P002':['i2']},
 meal=('토마토소스형이 대부분의 식당에서 준비된다는 직접 이용 설명을 확인했다.','supported',['s1']),
 unc=['고기 대안군 전체는 육상동물이지만 소·돼지 각각은 필수가 아니다. 곁들임을 스튜 내부로 바꾸지 않았다.'])

record('BTF048',[source('s1','https://en.wikipedia.org/wiki/Pachamanca','도입·Preparation (122–138행)','페루의 돌 가열 조리 요리이며 여러 육상동물 고기를 선택한다. 지역별 고기와 식물 동반 재료가 다르다.')],
 '일반 Pachamanca의 고기 선택군. 특정 지역의 돼지·양 선택을 전체에 강제하지 않는다.',[
 ing('i1','lamb / mutton','core','명시 고기 대안',group='meat',required=True),
 ing('i2','alpaca / llama / guanaco / vicuña','core','명시 고기 대안',group='meat',required=True),
 ing('i3','pork','core','명시 고기 대안',group='meat',required=True),
 ing('i4','beef','core','명시 고기 대안',group='meat',required=True),
 ing('i5','chicken / guinea pig','core','명시 고기 대안',group='meat',required=True),
 ing('i6','herbs and spices','core','고기 양념; 세부 배합 미기재'),
 ing('i7','tubers, beans, corn, humitas, chili','typical','often included; humitas 내부 미기재')],
 ex=em(['i1','i2','i3','i4','i5']),po={'P001':['i3'],'P002':['i4']},
 unc=['선택군은 고기 필수성을 나타내며 모든 육류가 한 접시에 든다는 뜻은 아니다. 미명시 마늘·양파를 추정하지 않았다.'])

record('BTF049',[
 source('s1','https://cs.wikipedia.org/wiki/%C5%A0pan%C4%9Blsk%C3%BD_pt%C3%A1%C4%8Dek','도입·Historie (117–129행)','현재 체코식 소고기 말이는 베이컨·피클·소시지·달걀 속을 설명한다. 역사 절의 멸치 조리법은 현재형과 구별된다.','food_facts_and_usage'),
 source('s2','https://en.wikipedia.org/wiki/Bacon','도입 (200–205행)','bacon의 돼지고기 정의를 확인했다.'),
 source('s0','https://cs.wikipedia.org/wiki/%C5%A0pan%C4%9Blsk%C3%BD_pt%C3%A1%C4%8Dek','최초 URL 열기','최초 요청은 실패했으나 동일 페이지를 유니코드 URL로 다시 열어 도입과 역사 절을 읽었다.',status='unavailable',failure='UnexpectedStatusCode; subsequent same-page Unicode URL succeeded')],
 '현대 Španělský ptáček과 역사상의 동명 조리법 분리. 소고기 말이를 현재 명명형으로 확인했다.',[
 ing('i1','beef','core','hovězí maso / roštěnka'),
 ing('i2','bacon','core','anglická slanina; 명시 속',('s1','s2')),
 ing('i3','egg','core','vajíčko; 명시 속'),ing('i4','pickle, mustard','core','도입 및 infobox'),
 ing('i5','sausage','core','párek; 속의 종별 배합은 미확인',origin='소시지 상세 동물 종은 미확인')],
 ex={**em(['i1','i2']),'P001':['i2'],'P002':['i1']},
 meal=('도입의 oblíbené české jídlo, 인기 체코 음식이라는 직접 표현을 사용한다.','supported',['s1']),
 unc=['역사형의 멸치를 현재 P003 가능 근거로 전용하지 않았다. 체코어 문장 의미를 한국어로 요약했으며 직접 인용은 사용하지 않았다.'])

record('BTF050',[
 source('s1','https://en.wikipedia.org/wiki/Indonesian_cuisine','West Sumatra, Padang favourites (549행)','카투펙사유아를 케투팟 쌀떡의 채소수프이자 파당의 선호 음식으로 명시한다.','food_facts_and_usage'),
 source('s2','https://en.wikipedia.org/wiki/Ketupat','Ketupat sayur (456–459행)','카투펙사유아는 미낭카바우형이며 아침 노점식이다. 채소 코코넛수프와 달걀 등의 일반적 토핑 및 별도 렌당 곁들임을 구별한다.','food_facts_and_usage')],
 '카투펙사유아와 일반 케투팟·Kandangan형을 분리. 지역 계열의 일반 토핑은 확정 필수로 승격하지 않는다.',[
 ing('i1','ketupat rice dumpling','core','정확한 음식 행'),ing('i2','vegetable soup','core','정확한 음식 행'),
 ing('i3','coconut milk, chayote / jackfruit','typical','ketupat sayur 일반 계열 설명',('s2',),group='vegetable'),
 ing('i4','spiced boiled egg','typical','일반적 토핑; katupek에서의 고정 배합 미확정',('s2',)),
 ing('i5','tofu and crackers','typical','계열 일반 토핑; crackers 내부 원료 미확인',('s2',))],
 po={'E001':['i4'],'E003':['i4']},
 meal=('파당 선호 음식이라는 명시와 서수마트라 미낭카바우형의 아침 노점 이용을 함께 확인했다.','supported',['s1','s2']),
 unc=['사진의 spleen rendang과 렌당·굴라이 등의 별도 반찬은 카투펙 내부 성분으로 합산하지 않았다. 토핑의 세부 지역 범위는 제한적이다.'])

record('BTF051',[
 source('s1','https://en.wikipedia.org/wiki/Nasi_ambeng','infobox·도입 전체 (111–122행)','밥에 닭요리, 소 또는 닭 렌당, 여러 반찬을 조합한다. 말레이시아 조호르·슬랑오르 공동체에서 인기가 있고 공동 접시로 제공한다.','food_facts_and_usage'),
 source('s2','https://en.wikipedia.org/wiki/Malaysian_cuisine','본문 검색: Nasi ambeng / ambeng; 열람 298–305행','제공된 보충 위치는 열렸으나 해당 명칭은 검색 결과에 나타나지 않았다. 이 페이지로 별도 이용 주장을 세우지 않았다.','usage_only')],
 'Nasi ambeng이라는 접시 조합 자체의 구성을 판독. 이름 없는 하나의 업소 레시피로 좁히지 않았다. 접시 구성 반찬은 음식 정체성의 일부로 기록한다.',[
 ing('i1','steamed white rice','core','접시 바탕'),
 ing('i2','chicken curry / soy-stewed chicken','core','정의의 닭 조리 선택군',group='chicken-preparation',required=True),
 ing('i3','beef rendang','core','렌당 선택군',group='rendang',required=True),
 ing('i4','chicken rendang','core','렌당 선택군',group='rendang',required=True),
 ing('i5','tofu, tempeh, long beans','typical','sambal goreng에 흔한 구성'),
 ing('i6','urap, perkedel, serundeng','core','정의의 반찬명; 내부 원료는 미확인'),
 ing('i7','boiled egg, rempeyek','typical','infobox; 본문 구성과 차이 있어 보편 필수 아님'),
 ing('i8','fried noodles','variant_only','말레이시아 공동체 추가 구성',variant='Johor / Selangor serving')],
 ex=em(['i2','i3','i4']),po={'P002':['i3']},
 country='독립 음식 문서가 말레이시아 조호르·슬랑오르 자바계 공동체의 인기를 명시한다.',
 meal=('말레이시아 지역 공동체의 인기 및 공동 식사 접시라는 직접 명시. 축제·특별행사에서 자주 제공함을 일상 전국 빈도로 바꾸지 않았다.','supported',['s1']),
 unc=['복합 반찬 이름만으로 새우·멸치·양파·마늘을 추정하지 않았다. boiled egg의 동물성은 별도지만 이미 고기 확정충돌이 우선한다.'])

record('BTF054',[
 source('s1','https://en.wikipedia.org/wiki/Spanish_omelette','도입·Preparation (166–208행)','달걀·감자 오믈렛이며 양파는 선택이다. 갈리시아의 초리소 첨가형이 별도로 기록된다.'),
 source('s2','https://en.wikipedia.org/wiki/Spanish_cuisine','식사 문화 (249–260행)','토르티야 데 파타타스를 스페인 전역의 흔한 기본 음식으로 명시한다.','usage_only'),
 source('s3','https://en.wikipedia.org/wiki/Chorizo','Spain (192–193행)','스페인 초리소는 일반적으로 돼지고기·지방·마늘로 만드는 소시지라고 설명한다.')],
 '스페인 오믈렛 일반명. 무양파형도 확인했으며 갈리시아 초리소형을 전체에 필수로 승격하지 않는다.',[
 ing('i1','eggs','core','기본 정의'),ing('i2','potatoes, vegetable oil','core','기본 정의·조리'),
 ing('i3','onions','optional','with/without 모두 명시'),
 ing('i4','pork and pork fat in chorizo','variant_only','갈리시아 첨가형과 스페인 초리소 정의 결합',('s1','s3'),variant='Galician chorizo tortilla'),
 ing('i5','garlic in chorizo','variant_only','스페인 초리소의 명시 양념',('s1','s3'),variant='Galician chorizo tortilla')],
 ex=em(['i1'],['E001','E003']),po={'E002':['i4'],'E004':['i4'],'E005':['i4'],'P001':['i4'],'P008':['i3','i5']},
 meal=('나라 전역의 흔한 기본 음식이라는 명명 음식의 직접 서술을 확인했다.','supported',['s2']),
 unc=['양파 선호 비율을 필수 성분으로 사용하지 않았다. 갈리시아형의 복합 원료는 일반 오믈렛의 확정충돌이 아니다.'])

record('BTF056',[source('s1','https://en.wikipedia.org/wiki/Cornbread','도입·Baked·Skillet·Crackling bread·Corn pone (152–212행)','옥수숫가루 빵 가족이다. 현대 지역형에 달걀·유제품, 일부에 돼지 껍질·지방이 쓰이며 달걀·우유가 보통 없는 pone도 구별된다.')],
 '미국 남부·원주민 연결의 넓은 콘브레드 명칭. skillet·northern·pone·crackling 조리형을 합쳐 필수 재료라고 하지 않았다.',[
 ing('i1','cornmeal','core','음식 정체성'),ing('i2','baking powder','typical','현대형 보통 팽창제'),
 ing('i3','eggs','variant_only','skillet·현대 northern형',variant='skillet / northern'),
 ing('i4','milk / buttermilk','variant_only','해당 배합의 유제품 선택',group='dairy',variant='skillet / northern / traditional southern'),
 ing('i5','bacon drippings / lard','variant_only','skillet의 지방 선택; 다른 oil도 가능',group='skillet-fat',variant='skillet'),
 ing('i6','other cooking oil','variant_only','동일 지방군 대안',group='skillet-fat',variant='skillet'),
 ing('i7','pork rinds / cracklings','optional','일부 첨가 또는 명명 crackling형'),
 ing('i8','butter and honey','typical','지역별 곁들이는 토핑',variant='serving topping'),
 ing('i9','wheat flour','variant_only','북부 보통 배합',variant='northern')],
 po={'E001':['i3','i4','i5','i7','i8'],'E002':['i5','i7'],'E003':['i3','i5','i7'],'E004':['i4','i5','i7','i8'],'E005':['i5','i7'],'P001':['i5','i7']},
 unc=['지방 대안에 식용유가 있어 돼지지방 필수 판정은 불가. 우유·달걀도 음식 가족 전체 필수가 아니다.'])

record('BTF015',[
 source('s1','https://en.wikipedia.org/wiki/Varenyky','도입·Serving·Regional variations (149–196행)','우크라이나 만두와 여러 속·제공법을 설명한다. 물 또는 우유 반죽, 감자·치즈·고기형을 분리한다.'),
 source('s2','https://en.wikipedia.org/wiki/Pierogi','Ukraine (251–256행)','우크라이나 바레니키의 일상식 이용, 현재 보통 달걀 결착, 치즈·채소·고기·생선 속, 지역 베이컨 속을 명시한다.','food_facts_and_usage'),
 source('s3','https://en.wikipedia.org/wiki/Ukrainian_cuisine','도입 (185행)·Main courses Varenyky 행 (414행)','전통 식당의 흔한 식사이며 짭짤한 속에 감자·고기·간·양배추와 양파, 또는 쿼크가 있다.','food_facts_and_usage'),
 source('s4','https://en.wikipedia.org/wiki/Salo_(food)','도입 (159–161행)','salo가 돼지 피하지방 식품임을 확인했다.')],
 '우크라이나 savory fillings 한정. 과일 디저트 속·폴란드 피에로기·Mennonite형은 제외. 반죽·서빙 토핑·속을 서로 구분했다.',[
 ing('i1','flour','core','만두 반죽'),
 ing('i2','water / milk','typical','반죽 액체 대안',group='dough-liquid'),
 ing('i3','eggs','typical','현재 결착에 tend to 사용',('s2',)),
 ing('i4','potato / beans / cabbage / peas / buckwheat / mushrooms','variant_only','짭짤한 식물 속 대안',('s1','s2','s3'),group='filling',required=True),
 ing('i5','curd cheese / quark','variant_only','짭짤한 치즈 속',('s1','s2','s3'),group='filling',required=True),
 ing('i6','meat / liver','variant_only','고기·간 속의 동물 종 미기재',('s1','s2','s3'),group='filling',required=True,origin='소·돼지 등 종별 기원 미확정'),
 ing('i7','fish','variant_only','명시된 우크라이나 속 대안',('s2',),group='filling',required=True),
 ing('i8','fried onions','variant_only','일부 짭짤한 속의 양파; 토핑과 별개로 명시',('s3',)),
 ing('i9','lard and bacon','variant_only','폴타바 지역 속',('s2',),variant='Poltava flour filling'),
 ing('i10','sour cream, butter','typical','서빙 토핑',('s1','s2'),variant='serving topping'),
 ing('i11','salo','typical','전통 서빙 토핑',('s1','s2','s4'),variant='serving topping')],
 po={'E001':['i3','i5','i6','i7','i9','i10','i11'],'E002':['i6','i7','i9','i11'],'E003':['i3','i6','i7','i9','i11'],'E004':['i5','i6','i7','i9','i10','i11'],'E005':['i6','i9','i11'],'P001':['i9','i11'],'P002':['i6'],'P003':['i7'],'P008':['i8']},
 meal=('우크라이나 절의 흔한 일상식 표현과 전통 식당의 일반 식사 설명을 확인했다.','supported',['s2','s3']),
 unc=['동물성 속·달걀·우유·토핑은 모든 savory varenyky의 필수 성분이 아니다. P002는 종 미확정 고기·간의 가능성이지 소고기 확인이 아니다.'])

record('BTF044',[source('s1','https://en.wikipedia.org/wiki/Baghrir','도입·infobox (123–135행)','마그레브 팬케이크의 바탕은 세몰리나 또는 가루다. 모로코·알제리에서 꿀버터에 찍는 방식이 흔하지만 잼 대안도 있다.')],
 'Baghrir 일반 팬케이크. 모로코 선택만으로 꿀버터 서빙을 고정하지 않으며 반죽과 찍는 소스를 구분한다.',[
 ing('i1','semolina','core','바탕 대안',group='flour',required=True),
 ing('i2','flour','core','바탕 대안',group='flour',required=True),
 ing('i3','butter','typical','흔한 꿀버터 찍는 소스',variant='honey-butter serving'),
 ing('i4','honey','typical','동일 소스',variant='honey-butter serving'),
 ing('i5','jam','optional','다른 제공 방식'),ing('i6','raisins','typical','infobox often')],
 po={'E001':['i3','i4'],'E004':['i3']},
 unc=['꿀버터는 보편 필수 반죽 성분이 아니다. 달걀·우유를 팬케이크라는 이유로 추가하지 않았다.'])

assert len(cases)==22
assert {c['caseId'] for c in cases}==set(assigned)
out=dict(auditId=packet['auditId'],packet='a',reader='blind_reference_reader_A',completedAt=DATE,cases=cases)
def schema_check(value,schema,path='$'):
    # The supplied schema uses only these validation keywords. Metadata is ignored.
    supported={'$schema','$id','title','notes','type','required','properties','items','enum','const','additionalProperties'}
    assert set(schema)<=supported, (path,'unsupported schema keyword',set(schema)-supported)
    if 'const' in schema: assert value==schema['const'],(path,'const')
    if 'enum' in schema: assert value in schema['enum'],(path,'enum')
    types=schema.get('type')
    if types:
        types=types if isinstance(types,list) else [types]
        check={'object':lambda:isinstance(value,dict),'array':lambda:isinstance(value,list),
               'string':lambda:isinstance(value,str),'boolean':lambda:isinstance(value,bool),
               'null':lambda:value is None}
        assert any(check[t]() for t in types),(path,'type',types)
    if isinstance(value,dict):
        assert set(schema.get('required',[]))<=set(value),(path,'required')
        props=schema.get('properties',{})
        if schema.get('additionalProperties') is False: assert set(value)<=set(props),(path,'extra property')
        for k,v in value.items():
            if k in props:schema_check(v,props[k],path+'.'+k)
    if isinstance(value,list) and 'items' in schema:
        for idx,v in enumerate(value):schema_check(v,schema['items'],f'{path}[{idx}]')
schema_check(out,json.loads((ROOT/'output_schema.json').read_text()))
for c in cases:
    ii={i['ingredientId'] for i in c['ingredients']}; ss={s['sourceId'] for s in c['sources']}
    for opt in c['options'].values():
        assert set(opt['ingredientIds'])<=ii
        assert set(opt['sourceIds'])<=ss
        assert not(opt['expected']!='unknown' and not opt['ingredientIds'])
    for i in c['ingredients']: assert set(i['sourceIds'])<=ss
p=ROOT/'audit_a_reference.json'
p.write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
from collections import Counter
print('cases',len(cases),'roles',dict(Counter(c['assignmentRole'] for c in cases)))
print('outcomes',dict(Counter(o['expected'] for c in cases for o in c['options'].values())))
print('SHA256',hashlib.sha256(p.read_bytes()).hexdigest())
