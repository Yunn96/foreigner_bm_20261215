import json
from pathlib import Path
import hashlib

ROOT = Path(__file__).parent
packet = json.loads((ROOT / 'audit_b_blind.json').read_text())
OPTIONS = ['E001','E002','E003','E004','E005','P001','P002','P003','P008']
sources = {}

def source(key, page, section, scope, text, purpose='food_facts', url=None):
    sources[key] = dict(sourceId=key, url=url or 'https://en.wikipedia.org/wiki/'+page,
        status='read', accessedAt='2026-11-04', section=section, readScope=scope,
        paraphrase=text, purpose=purpose)

source('panel','Panellets','Lead / infobox','L118–128','스페인·카탈루냐 과자. 아몬드·설탕 마지팬이 바탕이며, 가장 인기 있는 잣 형태에는 달걀 표면 처리가 있다. 모든 형태에 달걀이 있다는 진술은 아니다.')
source('roll','Chicken_fillet_roll','Lead, History, Variations','L114–134','아일랜드의 바게트·닭고기 샌드위치. 전국 델리와 간편식당에서 판매된다. 버터·치즈·양파·마요네즈 등은 선택 성분. 식물성 대체품은 별도 변형으로 소개한다.','food_facts_and_usage')
source('potato','Potato_cake','Potato scallops/potato cakes','L118–137','호주의 potato scallop은 얇은 감자 조각을 반죽으로 덮어 튀긴 음식이다. 해산물 scallop, 다른 나라의 으깬 감자 케이크와 구별된다. 반죽의 내부 배합은 명시하지 않는다.')
source('uchepo','Uchepo','Lead','L105–110','멕시코의 어린 옥수수 타말. 단독으로 먹거나 살사·생치즈·사워크림을 곁들인다. 디저트 제공형에는 연유를 붓는다. 남미 humita 설명을 멕시코 기본형에 합치지 않는다.')
source('pizza','Pizza','Lead; Crust; Cheese; Varieties; United States; Argentina','L273–287,346–368,399–409','피자는 반죽 바탕의 음식군이다. 치즈는 전형적이나 무치즈 marinara도 있다. 변형·토핑에 햄, 소고기, 닭고기, 멸치류, 달걀, 양파, 마늘 등이 명시된다. 각 재료는 모든 피자의 필수가 아니다.')
source('taiwan','Taiwanese_cuisine','Foreign cuisines > Italian > Pizza','L488–494','대만에서 피자가 인기 있고 이탈리아·미국식 피자 수요와 다수 체인점이 있다고 설명한다. 홍보용 토핑 예를 기본 레시피로 사용하지 않는다.','usage_only')
source('varenyky','Varenyky','Lead; Steamed varenyky; Serving; Regional variations','L141–203','우크라이나 만두이며 물 또는 우유 반죽을 쓴다. 감자, 치즈, 양배추·버섯, 고기 속과 곁들임 사워크림·버터·양파·salo를 구분한다. 식물성 속도 있어 고기는 공통 필수가 아니다.')
source('ukraine','Ukrainian_cuisine','Lead; Main courses > Varenyky','L182–185,395,414','바레니키는 우크라이나 전통 식당의 익숙한 식사이다. 짭짤한 속 예는 감자와 볶은 양파, 간 고기와 양파, 간과 양파, 양배추와 양파, quark이다. 과일 속은 이번 범위에서 제외한다.','food_facts_and_usage')
source('pierogi','Pierogi','Lead; Terminology','L188–199','폴란드 pierogi와 우크라이나 varenyky를 관련 있지만 구별되는 만두로 설명한다. 폴란드 반죽·속 배합을 바레니키에 전용하지 않았다.')
source('salo','Salo_(food)','Lead','L153–161','Salo는 염장한 돼지 피하지방이다. 바레니키 문서의 선택 곁들임 원료를 확인하기 위한 읽기이다.')
source('bhutan','Bhutanese_cuisine','Regional cuisines; gallery caption','L131–137,169–178','Jasha maru를 닭 요리로 명명하고 사진 설명은 다진 닭고기와 토마토 등을 명시한다. 전체 식문화의 마늘·치즈 목록을 이 음식에 복사하지 않는다.')
source('bhutanusage','','Traditional Cuisine','L45–54; footer L84','부탄 관광부 사이트는 현지 가정·노변 식당의 전통 식사를 설명하며 밥과 함께 먹는 조합에 jasha maru를 명시한다. 전국 매일 빈도는 확인하지 않는다.','usage_only','https://bhutan.travel/experiences-foodanddrink')
source('bhutanarticle','','Must-try Bhutanese dishes > Jasha Maroo','L16–30','부탄 관광부의 음식 안내에서 Jasha Maroo를 현지 닭 스튜로 소개한다. 재료 판정에는 사용하지 않았다.','usage_only','https://bhutan.travel/journal/editorial/the-diverse-and-delicious-food-of-bhutan')
source('bhutancommercial','','Jasha Maroo','L165–167','상업 여행 사이트 VisitBhutan.com의 현지 스튜 설명을 읽었다. 정부 관광부 근거를 우선하며 이 사이트의 배합·대체육 진술은 식이 판정에 사용하지 않았다.','usage_only','https://visitbhutan.com/page.php?id=12')
source('xlb','Xiaolongbao','Lead; Origins; Ingredients; Serving','L135–144,200–209,216–231','중국 상하이 계통 만두. 돼지고기는 전통·전형적 속이지만 해산물·채식·디저트 속도 명시된다. 고기형의 고기 aspic과 일반 명칭 전체를 구분한다. 창작 속에는 치즈·마늘도 있다.')
source('egypt','Egyptian_cuisine','Desserts > Sad el hanak','L422–426','Sad el hanak 행은 밀가루를 설탕·버터에 조리하는 디저트로 설명한다. 코코넛·견과류는 흔한 토핑이다. 이웃 디저트의 성분은 합치지 않는다.')
source('rat','Ratatouille','Lead / infobox','L173–186','프랑스 프로방스 채소 요리. 올리브유에 조리하며 토마토·양파·마늘·주키니·가지·피망은 전형적 재료이다. 사진의 confit byaldi와 토마토 크림 소스는 별도 제공 예이다.')
source('okinawa','Okinawan_cuisine','Common dishes of modern Okinawan cuisine > Main dishes','L189–206','현대 오키나와의 흔한 주요리 목록에서 Rafute를 돼지 배 부위 조림으로 명명한다. 다른 육류·채소 목록은 이 음식 성분이 아니다.','food_facts_and_usage')
source('rafute','Rafute','Lead / infobox','L115–126','일본 오키나와의 껍질 붙은 돼지 배 부위를 간장·흑설탕에 조린 음식이다. 다시·미림·사케는 일반 사용 성분으로 나열된다. 하와이 점심 이용은 일본 이용 근거와 구별한다.')
source('dashi','Dashi','Preparation; Variations','L144–167','다시는 육수군이다. 흔한 형태에는 다시마와 가다랑어류가 있으나 다시마 단독·표고 형태도 있다. 라후테에 쓰인 다시의 종류는 확정되지 않는다.')
source('kibbeh','Kibbeh','Lead; Variations > Levant / Lebanon','L161–173,191–203','레바논에서 인기 있는 음식군이다. 고기·불구르 형태 외에 채소형, 생선형, 요구르트 소스형을 구분한다. Nayyeh의 양고기 또는 소고기는 그 변형 안의 대안이며, 채소형에는 양파가 명시된다.','food_facts_and_usage')
source('koreanbbq','Korean_barbecue','Lead; Un-marinated barbecue meats; Side dishes','L131–133,160,202–218','차돌박이는 양념하지 않은 얇은 소 양지 부위 구이로 설명된다. 한국 내 삼겹살과의 섭취 비교도 있다. 파무침·달걀 반찬은 곁들임이며 고기의 내부 성분이 아니다.','food_facts_and_usage')
source('baghrir','Baghrir','Lead / infobox','L123–135','모로코·알제리·튀니지 팬케이크. 세몰리나 또는 밀가루 바탕이며 꿀·버터 혼합물에 찍는 방식이 흔하지만 잼 제공형도 있다.')
source('ethiopia','Ethiopian_cuisine','Oromo dishes > Ukkaamssa (affaanyii)','L267–285','해당 명명 행은 간 소고기, 향신료, 다진 양파, 마늘, 풋고추, 정제버터를 넣은 스튜를 명시한다. 오로모 지역의 요리 연결이다.')
source('vietnam','Vietnamese_cuisine','Soups and cháo > Cháo lòng','L629–638','Cháo lòng 행은 돼지 내장 등이 들어간 쌀죽으로 명명한다. 이웃 일반 cháo의 생선·오리 선택지를 가져오지 않았다.')
source('chaolong','Ch%C3%A1o_l%C3%B2ng','Lead; Description; Ingredients; Preparation; Regional variations','L111–155','돼지 육수에 쌀을 끓이고 돼지 내장을 제공하는 베트남 죽이다. 아침·늦은 시간 식사와 노점·간편식당 이용을 명시한다. 생선소스·파·튀긴 샬롯 등은 조절 가능한 양념이며 지역별 배합이 다르다.','food_facts_and_usage')
source('fishsauce','Fish_sauce','Lead / infobox','L172–177,247–250','생선소스는 어류 또는 크릴을 소금에 발효시킨 조미료로 설명된다. 짜오롱의 선택 조미료 내부 동물 원료 확인에만 사용한다.')
source('iran','Iranian_cuisine','Stew table > Khoresh-e alu esfenaj','L270–278','해당 행은 자두·시금치·고기 스튜라고 명시한다. 고기 종은 없고, 이웃 qormeh sabzi의 리크 등은 이 음식에 포함시키지 않는다.')
source('waldorf','Waldorf_salad','Lead; History; Alternative versions','L137–159','미국 뉴욕 기원의 사과·셀러리·견과·포도 샐러드. 마요네즈는 일반 드레싱이며 닭·칠면조 추가와 요구르트 드레싱 변형이 있다. 역사적 초기 배합과 현재 변형을 분리한다.')
source('mayo','Mayonnaise','Lead / infobox','L204–216','일반 마요네즈는 기름·난황·산의 유화물이다. 무란 제품도 있으므로 조미료 이름만으로 특정 업소 배합을 확정하지 않는다.')
source('torly','Torly','Lead; Preparation','L106–121','이집트 채소 캐서롤로, 본문은 고기가 흔히 들어간다고 설명한다. 상세 조리 예는 소·양·닭 중 고기와 양파·마늘을 사용한다. 일반 이름을 해당 고기 조리 예로 고정할 근거는 없다.')
source('simit','Simit','Lead; Name; Consumption; Similar products','L145–164,171–190','그리스명 koulouri가 연결된 고리빵이다. 밀가루·물·효모·소금 반죽과 씨앗, 당밀물 처리가 명시된다. 치즈·아이란·달걀 등은 함께 먹는 음식으로, 빵 내부 재료가 아니다.')
source('luosifen','Luosifen','Lead; Dish > Broth / Toppings / Noodles','L120–156','중국 류저우 쌀국수. 달팽이를 끓인 육수와 돼지뼈를 설명하고 소·닭뼈 대안도 명시한다. 토핑은 식당에서 선택한다. 류저우 식당·노점 및 전국 가정 이용을 설명한다.','food_facts_and_usage')
source('irish','Irish_stew','Lead / infobox; introductory composition discussion','L137–150','아일랜드 스튜. 양고기·소고기·새끼염소 등 고기 대안, 감자·양파·파슬리를 설명한다. 당근 등은 선택이며 소고기는 전체의 필수 재료가 아니다.')
source('irishusage','Irish_cuisine','Lead; Modern cuisine; Traditional foods','L170–175,385,453–461','현대 아일랜드 대표 음식 및 다시 인기를 얻은 전통 요리로 Irish stew를 명시한다. 식문화 연결과 현지 식사 이용 근거이다.','usage_only')

cases = []

def make(case_id, keys, identity_basis, country_basis, scope, meal_basis=None, uncertainties=None):
    packet_case=next(c for c in packet['cases'] if c['caseId']==case_id)
    foodkeys=[k for k in keys if sources[k]['purpose'] != 'usage_only']
    c=dict(caseId=case_id,assignmentRole=packet_case['assignmentRole'],sources=[sources[k].copy() for k in keys],
      identity=dict(status='supported',sourceIds=foodkeys,basis=identity_basis),
      countryAssociation=dict(status='supported',sourceIds=keys,basis=country_basis),
      mealUsage=dict(status='supported' if meal_basis else 'not_in_scope',sourceIds=keys if meal_basis else [],basis=meal_basis or '국가 음식문화 연결만 요청되어 식사 이용 판정은 범위 밖이다.'),
      scopeResolution=scope,ingredients=[],options={},uncertainties=uncertainties or [])
    for o in OPTIONS:
        c['options'][o]=dict(expected='unknown',assessable=True,ingredientIds=[],sourceIds=foodkeys,
          basis='읽은 정확한 음식의 부분 구성에서 이 조건의 확정·가능 충돌은 확인되지 않았다. 부재·적합·통과를 뜻하지 않는다.',unassessableReason='none')
    cases.append(c)
    return c

def ing(c, key, name, presence, src, basis, group=None, required=False, variant=None, origin=None):
    item=dict(ingredientId=c['caseId']+'-'+key,name=name,presence=presence,sourceIds=src,basis=basis)
    if group:
        item.update(alternativeGroupId=c['caseId']+'-'+group,alternativeOperator='OR',alternativeRequired=required)
    if variant: item['scopedVariant']=variant
    if origin: item['originUncertainty']=origin
    c['ingredients'].append(item)
    return item['ingredientId']

def decide(c, opts, expected, ids, basis, reason='none'):
    for o in opts.split():
        ss=[]
        for it in c['ingredients']:
            if it['ingredientId'] in ids:
                ss.extend(it['sourceIds'])
        c['options'][o]=dict(expected=expected,assessable=reason=='none',ingredientIds=ids,
            sourceIds=list(dict.fromkeys(ss)) or c['identity']['sourceIds'],basis=basis,unassessableReason=reason)

c=make('BTF002',['panel'],'Panellets 일반 과자군을 확인했다.','스페인·카탈루냐 연결이 명시된다.','일반 과자군. 인기 잣 형태의 달걀을 전체 필수로 확장하지 않는다.')
ing(c,'base','almonds and sugar (marzipan)','core',['panel'],'마지팬 바탕.')
ing(c,'pine','pine nuts','typical',['panel'],'가장 인기 있는 코팅 형태.',variant='pine-nut panellets')
a=ing(c,'egg','egg glaze','variant_only',['panel'],'잣 코팅 형태에 달걀 표면 처리.',variant='pine-nut panellets')
decide(c,'E001 E003','possible',[a],'달걀은 인기 있는 잣 형태에 한정되어 일반형의 필수로 볼 수 없다.')

c=make('BTF003',['roll','mayo'],'일반 닭고기 필레 롤을 확인했다.','아일랜드 기원·현지 이용이 명시된다.','닭고기를 이름으로 특정한 일반형. 별도 vegan 대체품은 이 닭고기 형태의 재료와 합산하지 않는다.','전국 델리·간편식당 판매와 점심/간식 용도가 명시된다.', ['가공 닭고기·빵·조미료의 완전 배합은 확인되지 않았다.'])
a=ing(c,'chicken','processed chicken fillet','core',['roll'],'정의상의 닭고기 속.')
ing(c,'bread','baguette','core',['roll'],'빵 바탕.')
ing(c,'dairy','butter or cheese','optional',['roll'],'선택 추가 성분.')
ing(c,'mayo','mayonnaise (ordinary egg-yolk form)','optional',['roll','mayo'],'선택 소스; 일반 마요네즈 내부 난황은 보조 원문으로 확인.',origin='무란 상품 여부는 업소별 미확인')
b=ing(c,'onion','onion','optional',['roll'],'may contain 목록.')
decide(c,'E001 E002 E003 E004 E005','exclude',[a],'이름과 일반 정의가 특정하는 닭고기 필레가 충돌한다.')
decide(c,'P008','possible',[b],'양파는 선택 추가 재료이다.')

c=make('BTF005',['potato'],'호주식 감자 슬라이스 튀김을 확인했다.','호주의 명칭·지역별 이름을 직접 설명한다.','Potato scallop은 감자튀김 형태로 해석하며 해산물·다른 potato cake 형태를 합치지 않는다.',uncertainties=['반죽·튀김 매체의 내부 구성은 원문에 없다. UNKNOWN을 무동물성·무해산물 보장으로 사용하지 않는다.'])
ing(c,'potato','potato slice','core',['potato'],'명명 형태의 감자 조각.')
ing(c,'batter','batter, internal composition unspecified','core',['potato'],'반죽에 입혀 튀김.',origin='달걀·우유·동물성 지방·조미료 유무 미기재')

c=make('BTF006',['uchepo'],'멕시코 옥수수 타말 Uchepo를 확인했다.','멕시코·미초아칸 연결이 명시된다.','어린 옥수수 기본형과 선택 제공 형태를 분리한다. 남미 humita와 병합하지 않는다.')
ing(c,'corn','tender maize','core',['uchepo'],'기본 타말 바탕.')
a=ing(c,'dairy','fresh cheese or sour cream','optional',['uchepo'],'단독 제공도 가능하며 함께 제공하는 선택 성분.',variant='optional serving accompaniment, not core filling')
b=ing(c,'condensed','sweetened condensed milk','variant_only',['uchepo'],'디저트 제공형에서 붓는 토핑.',variant='dessert serving')
decide(c,'E001 E004','possible',[a,b],'유제품이 붙는 제공형은 가능하나 단독 옥수수형의 필수 성분은 아니다.')

c=make('BTF012',['pizza','taiwan'],'일반 피자 음식군으로 확인했다.','대만의 현지 식사 목적지 연결은 별도 이용 문단으로 확인했다.','명시적으로 넓은 피자 범위. 대만 선택이 특정 홍보 토핑·지역 레시피를 지정하지 않는다.','대만에서 인기 있는 음식이며 다수 식당·체인과 현지 수요가 명시된다.')
ing(c,'dough','wheat-based dough','typical',['pizza'],'일반 바탕이며 변형이 있다.')
a=ing(c,'cheese','dairy cheese','typical',['pizza'],'일반 토핑; 무치즈 형태도 명시된다.')
b=ing(c,'ham','ham','variant_only',['pizza'],'명명 피자·토핑 예.',variant='ham-topped pizzas')
d=ing(c,'beef','ground beef or steak','variant_only',['pizza'],'미국식 토핑 예.',variant='beef-topped pizzas')
e=ing(c,'chicken','chicken','variant_only',['pizza'],'미국식 토핑 예.',variant='chicken-topped pizzas')
f=ing(c,'fish','anchovies','variant_only',['pizza'],'생선 토핑 예.',variant='anchovy pizzas')
g=ing(c,'egg','hard-boiled egg','variant_only',['pizza'],'아르헨티나 토핑 예.',variant='egg-topped pizzas')
h=ing(c,'allium','onion or garlic','variant_only',['pizza'],'토핑·마리나라·크러스트 양념 예.',variant='allium-seasoned pizzas')
decide(c,'E001','possible',[a,b,d,e,f,g],'치즈·육류·어류·달걀은 전형적 또는 변형 재료이며 고정 배합은 아니다.')
decide(c,'E002','possible',[b,d,e,f],'육류·어류 토핑 변형이 있다.')
decide(c,'E003','possible',[b,d,e,f,g],'육류·어류·달걀 토핑 변형이 있다.')
decide(c,'E004','possible',[a,b,d,e,f],'치즈·육류·어류 변형이 있다.')
decide(c,'E005','possible',[b,d,e],'육상 동물 토핑 변형이 있다.')
decide(c,'P001','possible',[b],'햄 토핑 형태에 한정한다.')
decide(c,'P002','possible',[d],'소고기 토핑 형태에 한정한다.')
decide(c,'P003','possible',[f],'멸치류 토핑 형태에 한정한다.')
decide(c,'P008','possible',[h],'마늘·양파는 모든 피자의 필수 재료가 아니다.')

c=make('BTF015',['varenyky','ukraine','pierogi','salo'],'우크라이나 바레니키의 짭짤한 속 범위를 확인했다.','우크라이나 연결이 직접 명시된다.','과일 속·폴란드 피에로기는 제외. 짭짤한 여러 속과 선택 제공 곁들임을 분리한다.','우크라이나 전통 식당의 흔한 식사라는 진술이 있다.', ['육류 속의 동물 종은 명시하지 않는다. salo는 현재 Serving 문단의 선택 곁들임이며 역사적 lard 속을 되살린 것이 아니다.'])
ing(c,'flour','flour','core',['varenyky'],'만두 반죽.')
ing(c,'water','water','core',['varenyky'],'반죽 액체 대안.',group='liquid',required=True)
a=ing(c,'milk','milk','core',['varenyky'],'물 또는 우유 중 하나.',group='liquid',required=True)
ing(c,'potato','potato filling','variant_only',['varenyky','ukraine'],'짭짤한 속 선택지.',group='savory-filling',required=True)
ing(c,'veg','cabbage or mushroom filling','variant_only',['varenyky','ukraine'],'식물성 속 선택지.',group='savory-filling',required=True)
b=ing(c,'meat','ground meat or liver filling','variant_only',['ukraine'],'육류 속 선택지.',group='savory-filling',required=True,origin='동물 종 미기재')
d=ing(c,'quark','quark / cheese filling','variant_only',['varenyky','ukraine'],'치즈 속 선택지.',group='savory-filling',required=True)
e=ing(c,'onion','fried onion','variant_only',['ukraine'],'여러 짭짤한 속에 명시된다.',variant='potato/meat/liver/cabbage-and-onion fillings')
f=ing(c,'salo','fried salo pieces','optional',['varenyky','salo'],'Serving에 나열된 선택 곁들임.',variant='optional serving addition, not core filling')
g=ing(c,'dairytop','sour cream or butter','optional',['varenyky'],'Serving의 곁들임.',variant='optional serving addition, not core filling')
decide(c,'E001 E004','possible',[a,b,d,f,g],'우유 대안·고기/치즈 속·선택 곁들임으로 가능 충돌이며 전체 필수는 아니다.')
decide(c,'E002 E003 E005','possible',[b,f],'육류 속 또는 돼지지방 곁들임이 있는 형태에 한정한다.')
decide(c,'P001','possible',[f],'돼지지방은 선택 제공 곁들임이며 속의 공통 성분이 아니다.')
decide(c,'P008','possible',[e],'양파가 명시된 속 대안이 있으나 치즈·감자 단독 형태까지 고정하지 않는다.')

c=make('BTF022',['bhutan','bhutanusage','bhutanarticle','bhutancommercial'],'Jasha maru의 닭 요리 정체성을 확인했다.','부탄 식문화 연결을 확인했다.','음식 사실은 Wikipedia의 닭·토마토 부분 진술에 한정. 관광 자료의 추가 양념은 식이 판정에 사용하지 않는다.','관광부가 현지 가정·노변 식당의 전통 식사 문맥에서 밥에 곁들이는 jasha maru를 명시한다.', ['관광 안내에는 추가 재료가 있으나 허용된 음식 사실 근거가 아니므로 판정 성분으로 가져오지 않았다.'])
a=ing(c,'chicken','minced chicken','core',['bhutan'],'명명 음식과 사진 설명에 명시된다.')
ing(c,'tomato','tomato','core',['bhutan'],'명명 사진 설명에 명시된다.')
decide(c,'E001 E002 E003 E004 E005','exclude',[a],'명시된 닭고기가 충돌한다.')

c=make('BTF029',['xlb'],'중국 샤오룽바오 음식군을 확인했다.','중국·상하이 기원을 확인했다.','일반 이름이 돼지고기형만 고정하지 않는다. 채식·디저트·해산물 형태와 고기 aspic형을 분리한다.',uncertainties=['정보상자 lard·gelatin을 채식·디저트까지 보편화할 수 없다. 각 업소의 육수·고기 종은 미확인이다.'])
ing(c,'dough','flour dough','core',['xlb'],'만두 껍질.')
a=ing(c,'pork','pork filling','typical',['xlb'],'전통적·전형적 속.')
b=ing(c,'aspic','meat aspic / gelatin','variant_only',['xlb'],'고기 속 수프만두 조리 설명.',variant='meat soup-dumpling form',origin='고기 종 미기재')
d=ing(c,'lard','lard','uncertain',['xlb'],'정보상자에 명시되나 모든 변형에 적용되는지 불명확.',origin='범위 불명확; 일반 이름의 보편 필수로 판정하지 않음')
e=ing(c,'seafood','shrimp or crab / seafood filling','variant_only',['xlb'],'현대 속 변형.',variant='seafood fillings')
f=ing(c,'cheese','cheese filling','variant_only',['xlb'],'일부 식당의 창작 속.',variant='cheese filling')
g=ing(c,'garlic','garlic filling','variant_only',['xlb'],'일부 식당의 창작 속.',variant='garlic filling')
ing(c,'plant','vegetarian or dessert fillings','variant_only',['xlb'],'고기가 모든 형태의 필수라는 추론을 막는 명시 대안.',variant='vegetarian/dessert forms')
decide(c,'E001 E004','possible',[a,b,d,e,f],'전형적 육류와 조건부 해산물·유제품 형태가 있다.')
decide(c,'E002 E003','possible',[a,b,d,e],'고기·해산물 형태는 있으나 일반군 전체의 확정 성분은 아니다.')
decide(c,'E005 P001','possible',[a,d],'전통 돼지고기형과 범위 불명확 lard 진술이 있다.')
decide(c,'P003','possible',[e],'해산물 속 형태에 한정한다.')
decide(c,'P008','possible',[g],'마늘 창작 속 형태에 한정한다.')

c=make('BTF033',['egypt'],'Sad el hanak 명명 행을 확인했다.','이집트 디저트 목록의 해당 행이다.','해당 행의 밀가루·설탕·버터 조리형에 한정한다.')
ing(c,'flour','flour and sugar','core',['egypt'],'명명 행의 바탕.')
a=ing(c,'butter','butter','core',['egypt'],'밀가루를 조리하는 혼합물에 명시된다.')
ing(c,'topping','coconut or nuts','typical',['egypt'],'흔한 토핑.')
decide(c,'E001 E004','exclude',[a],'명명 행의 버터가 유제품 충돌을 확정한다.')

c=make('BTF037',['rat'],'프랑스 채소 라타투이의 일반형을 확인했다.','프랑스·프로방스 연결이 명시된다.','일반 채소 스튜/볶음 범위. 사진의 confit byaldi 크림 소스 제공 예를 일반형 내부 성분으로 옮기지 않는다.')
ing(c,'veg','tomato, courgette, aubergine, bell pepper','typical',['rat'],'전형적 여름 채소.')
ing(c,'oil','olive oil','core',['rat'],'채소를 조리하는 기름.')
a=ing(c,'allium','onion and garlic','typical',['rat'],'typically made 문장에 명시된다.')
decide(c,'P008','possible',[a],'양파·마늘은 전형적 배합으로 명시되며 모든 지역·가정의 필수라고 확정하지 않는다.')
c['uncertainties'].append('사진의 크림 소스는 별도 이름 변형의 제공 예로 보존하며 기본 채소 요리의 유제품 충돌을 확정하지 않았다.')

c=make('BTF039',['okinawa','rafute','dashi'],'오키나와 돼지 배 부위 조림 Rafute를 확인했다.','일본 오키나와 연결을 확인했다.','껍질 붙은 돼지 배 조림. 일반 사용 다시의 종류는 미확인이다.','현대 오키나와의 흔한 주요리 목록에 명명된다.')
a=ing(c,'pork','skin-on pork belly','core',['okinawa','rafute'],'정의상 돼지 배 부위.')
ing(c,'sauce','soy sauce and brown sugar','core',['rafute'],'정의의 조림 재료; 간장 내부 첨가물을 추정하지 않는다.')
b=ing(c,'dashi','dashi, possibly fish-based','typical',['rafute','dashi'],'일반 사용 목록; 다시군에는 생선형과 식물형이 있다.',origin='사용된 다시의 종류 불명')
decide(c,'E001 E002 E003 E004 E005 P001','exclude',[a],'정의상의 돼지고기가 충돌한다.')
decide(c,'P003','possible',[b],'다시는 생선형일 수 있지만 다시마·표고형도 있어 종류를 확정하지 않는다.')

c=make('BTF041',['kibbeh'],'Kibbeh 일반 음식군을 확인했다.','레바논의 명명 변형과 식문화 연결을 확인했다.','레바논 선택은 고기·생선·채소·요구르트 형태 중 하나를 지정하지 않는다. 지역별 변형을 별도 보존한다.','레바논에서 인기 있는 구운/요구르트/감자 형태와 meze 제공이 명시된다.')
ing(c,'bulgur','bulgur wheat','typical',['kibbeh'],'일반 바탕.')
a=ing(c,'lamb','lamb','variant_only',['kibbeh'],'Nayyeh의 육류 선택지.',group='nayyeh-meat',required=True,variant='kibbeh nayyeh')
b=ing(c,'beef','beef','variant_only',['kibbeh'],'Nayyeh의 육류 선택지.',group='nayyeh-meat',required=True,variant='kibbeh nayyeh')
d=ing(c,'fish','fish','variant_only',['kibbeh'],'북레바논 kibbet samak.',variant='kibbet samak')
e=ing(c,'yogurt','yogurt sauce','variant_only',['kibbeh'],'Labaniyeh 조리 소스.',variant='kibbeh labaniyeh')
f=ing(c,'onion','onion','variant_only',['kibbeh'],'레바논 채소형 속에 명시된다.',variant='meatless / pumpkin kibbeh')
ing(c,'plant','walnut, wheat, pumpkin, chickpea and spinach forms','variant_only',['kibbeh'],'채소형은 다른 고기형과 동시 합산하지 않는다.',variant='distinct vegetarian forms')
decide(c,'E001 E004','possible',[a,b,d,e],'육류·생선·요구르트는 특정 변형에 한정된다.')
decide(c,'E002 E003','possible',[a,b,d],'고기 또는 생선형이 있으나 채소형도 명시된다.')
decide(c,'E005','possible',[a,b],'고기형 대안군이며 전체 kibbeh 필수군은 아니다.')
decide(c,'P002','possible',[b],'소고기는 Nayyeh 안에서도 양고기와 대안이다.')
decide(c,'P003','possible',[d],'생선형에 한정한다.')
decide(c,'P008','possible',[f],'양파가 명시된 속 변형에 한정한다.')

c=make('BTF043',['koreanbbq'],'차돌박이의 얇은 소고기 무양념 구이를 확인했다.','한국 바비큐의 명명 부위·현지 섭취 비교가 있다.','무양념 차돌박이 자체. 갈비 양념·파무침·달걀 반찬은 내부 성분으로 합치지 않는다.','한국에서 먹는 부위로 명명되고 삼겹살과 섭취 빈도 비교가 나온다. 절대 빈도를 추정하지 않는다.')
a=ing(c,'beef','beef brisket','core',['koreanbbq'],'차돌박이의 명시된 부위.')
decide(c,'E001 E002 E003 E004 E005 P002','exclude',[a],'소고기 부위가 직접 명시된다.')
c['uncertainties'].append('파무침을 함께 싸 먹는 선택은 가능하지만 일반 바비큐 제공 문맥이다. 차돌박이 자체에 파·마늘이 들어간다고 판정하지 않았다.')

c=make('BTF044',['baghrir'],'다공성 팬케이크 Baghrir를 확인했다.','모로코 소비와 명칭 연결이 명시된다.','팬케이크 바탕과 선택 찍음 소스를 구별한다.')
ing(c,'semolina','semolina','core',['baghrir'],'바탕 대안.',group='grain',required=True)
ing(c,'flour','flour','core',['baghrir'],'바탕 대안.',group='grain',required=True)
a=ing(c,'butter','butter','typical',['baghrir'],'흔한 꿀·버터 찍음 소스.',variant='honey-butter serving')
b=ing(c,'honey','honey','typical',['baghrir'],'흔한 꿀·버터 찍음 소스.',variant='honey-butter serving')
ing(c,'jam','jam','optional',['baghrir'],'다른 제공 소스.')
decide(c,'E001','possible',[a,b],'꿀·버터 소스는 흔하지만 잼 등 다른 제공형도 있다.')
decide(c,'E004','possible',[a],'버터 소스를 사용하는 경우의 충돌이다.')

c=make('BTF045',['ethiopia'],'Ukkaamssa (affaanyii) 명명 행을 확인했다.','에티오피아 오로모 요리 항목에 명시된다.','해당 행의 스튜 배합에 한정하며 다른 오로모 음식의 재료는 합치지 않는다.')
a=ing(c,'beef','ground beef','core',['ethiopia'],'명명 행의 주재료.')
b=ing(c,'butter','clarified butter','core',['ethiopia'],'명명 행에 명시된다.')
d=ing(c,'allium','minced onion and garlic','core',['ethiopia'],'명명 행에 명시된다.')
ing(c,'pepper','green chilli and spices','core',['ethiopia'],'명명 행에 명시되며 향신료 내부는 추정하지 않는다.')
decide(c,'E001 E004','exclude',[a,b],'소고기·정제버터가 명시된다.')
decide(c,'E002 E003 E005 P002','exclude',[a],'명시된 소고기가 충돌한다.')
decide(c,'P008','exclude',[d],'양파와 마늘이 명시된다.')

c=make('BTF046',['vietnam','chaolong','fishsauce'],'동명 다른 음식과 구별되는 Cháo lòng 쌀죽을 확인했다.','베트남 기원·지역별 형태가 명시된다.','돼지 육수·내장 쌀죽과 선택 조미료를 분리한다. 이웃 일반 cháo의 육종 대안을 가져오지 않는다.','아침·늦은 시간 식사, 전국의 노점·간편식당 판매가 명시된다.')
a=ing(c,'pork','pork offal and pork-bone broth','core',['vietnam','chaolong'],'명명 쌀죽의 동물성 구성.')
ing(c,'rice','rice','core',['chaolong'],'죽의 바탕.')
b=ing(c,'fishsauce','fish sauce','optional',['chaolong','fishsauce'],'조절 가능한 조미료; 생선/크릴 원료 확인.')
d=ing(c,'allium','scallions and shallots','typical',['chaolong'],'흔한 조미·고명이나 지역별 선택이 달라진다.')
decide(c,'E001 E002 E003 E004 E005 P001','exclude',[a],'돼지 내장·돼지 육수가 명시된다.')
decide(c,'P003','possible',[b],'생선소스를 추가하는 제공형의 충돌이다.')
decide(c,'P008','possible',[d],'파·샬롯은 전형적 조미·고명이며 고정 배합이 아니다.')

c=make('BTF053',['iran'],'Khoresh-e alu esfenaj의 정확한 명명 행을 확인했다.','이란 스튜 목록의 명명 행이다.','Stew의 자두·시금치·고기 부분 배합. 고기 종은 미해결이며 인접 행의 리크를 옮기지 않는다.',uncertainties=['육류의 동물 종이 없으므로 돼지·소·해산물 여부는 판정 불가능하다.'])
ing(c,'plants','prunes and spinach','core',['iran'],'명명 행의 식물 구성.')
a=ing(c,'meat','meat, species unspecified','core',['iran'],'명명 행의 고기.',origin='육상 동물 여부 및 세부 동물 종 미기재')
decide(c,'E001 E002 E003 E004','exclude',[a],'종을 몰라도 명시된 고기는 동물 살 제외 조건과 충돌한다.')
decide(c,'E005','possible',[a],'고기는 명시되지만 육상 동물의 종류로 한정하는 정보가 없어 가능한 충돌이다.')
decide(c,'P001 P002 P003','unknown',[a],'필수 고기의 종이 미기재되어 이 특정 동물군을 평가할 구성이 부족하다. 부재를 뜻하지 않는다.','insufficient_composition')

c=make('BTF055',['waldorf','mayo'],'미국 Waldorf salad 일반형과 현재 변형을 확인했다.','미국 뉴욕 호텔 기원이 명시된다.','현재 일반형과 추가 가금류·요구르트 드레싱 변형을 분리한다.')
ing(c,'plants','apple, celery, walnut and grapes','typical',['waldorf'],'일반 샐러드 구성.')
a=ing(c,'mayo','mayonnaise with egg yolk','typical',['waldorf','mayo'],'일반 드레싱의 통상 배합; 다른 드레싱과 무란 제품 가능성은 구별.',origin='개별 상품 배합 미확인')
b=ing(c,'poultry','chicken or turkey','optional',['waldorf'],'sometimes added로 명시된다.')
d=ing(c,'yogurt','yogurt dressing','variant_only',['waldorf'],'마요네즈를 바꾸는 드레싱.',variant='yogurt-dressed salad')
decide(c,'E001','possible',[a,b,d],'난황 드레싱·선택 가금류·유제품 드레싱 가능성이 있다.')
decide(c,'E002 E005','possible',[b],'가금류는 선택 추가 성분이다.')
decide(c,'E003','possible',[a,b],'전형 난황 드레싱 또는 선택 가금류의 충돌이다.')
decide(c,'E004','possible',[b,d],'가금류 추가·요구르트 드레싱 변형의 충돌이다.')

c=make('BTF057',['torly'],'Torly 채소 캐서롤 음식군을 확인했다.','이집트 음식으로 명시된다.','일반 이름과 often meat 진술을 우선한다. 상세 고기 조리 예의 필수 OR는 그 예 안에서만 보존하고 일반 음식군의 필수로 확대하지 않는다.',uncertainties=['제공된 범위가 상세 Preparation 고기형만을 의도했다면 고기 공통 제외가 달라질 수 있다. 이름만으로 그 조리 예를 선택하지 않았다.'])
ing(c,'veg','assorted vegetables','core',['torly'],'일반 채소 캐서롤 바탕.')
a=ing(c,'beef','beef','variant_only',['torly'],'본문 고기 조리 예의 선택지.',group='meat-preparation',required=True,variant='described meat-containing preparation')
b=ing(c,'lamb','lamb','variant_only',['torly'],'본문 고기 조리 예의 선택지.',group='meat-preparation',required=True,variant='described meat-containing preparation')
d=ing(c,'chicken','chicken','variant_only',['torly'],'본문 고기 조리 예의 선택지.',group='meat-preparation',required=True,variant='described meat-containing preparation')
e=ing(c,'allium','onion and garlic','variant_only',['torly'],'상세 고기 조리 예의 양념.',variant='described meat-containing preparation')
ing(c,'broth','broth, unspecified origin','uncertain',['torly'],'상세 조리 예의 육수 종류 미기재.',variant='described preparation',origin='동물성/식물성 및 종 미기재')
decide(c,'E001 E002 E003 E004 E005','possible',[a,b,d],'상세 고기형의 대안들은 모두 충돌하지만 일반 Torly는 고기를 often 포함하는 범위다.')
decide(c,'P002','possible',[a],'소고기는 고기형 안에서도 대안이다.')
decide(c,'P008','possible',[e],'상세 조리 예의 양파·마늘을 일반형 필수로 확대하지 않는다.')
c['scopeResolution']='unresolved: 일반 Torly는 고기를 often 포함하지만 제공된 compositionScope는 본문의 특정 조리 구성을 가리킨다. 이름·한정어만으로 일반 채소군인지 상세 고기 Preparation인지 정할 수 없다. 두 후보 해석을 합치지 않는다.'
for o in OPTIONS:
    decide(c,o,'unknown',[],'본문은 읽었지만 일반 음식군과 상세 고기 조리 예 사이의 요구 범위를 확정할 수 없다. 위 재료는 변형별 재구성이지 확정 적용 배합이 아니다.','scope_unresolved')

c=make('BTF059',['simit'],'Simit/koulouri 고리빵을 확인했다.','그리스명 koulouri 연결이 명시된다.','빵 자체의 명시 반죽·씨앗 범위. 함께 먹는 유제품·달걀을 내부 재료로 옮기지 않는다.')
ing(c,'dough','flour, water, yeast, salt','core',['simit'],'정보상자 반죽 배합.')
ing(c,'seeds','sesame or other seeds','typical',['simit'],'일반 표면 씨앗.')
ing(c,'molasses','water and molasses syrup','typical',['simit'],'Similar products 문단의 전처리 설명.')
c['uncertainties'].append('그리스 선택이 터키·이집트·사우디 제공 곁들임을 자동 선택하지 않는다. 치즈·아이란·달걀·요구르트는 별도 곁들임으로 남겼다.')

c=make('BTF017',['luosifen'],'달팽이 육수 쌀국수 Luosifen을 확인했다.','중국 류저우·광시의 특산 음식으로 명시된다.','육수의 달팽이와 동물 뼈 대안군을 분리한다. 돼지뼈가 유일한 뼈라고 고정하지 않는다.','류저우 노점·식당 이용과 전국 가정용 상품 소비가 명시된다.')
ing(c,'rice','rice noodles','core',['luosifen'],'국수 바탕.')
a=ing(c,'snail','river snails in broth','core',['luosifen'],'육수에 끓이며 살이 분해된다고 명시한다.')
b=ing(c,'pig','pork bones','core',['luosifen'],'기본 설명의 뼈; 다른 종 대안도 명시된다.',group='broth-bones',required=True)
d=ing(c,'beef','beef bones','core',['luosifen'],'가능한 다른 뼈.',group='broth-bones',required=True)
e=ing(c,'chicken','chicken bones','core',['luosifen'],'가능한 다른 뼈.',group='broth-bones',required=True)
ing(c,'topping','pickled bamboo shoots, tofu skin, peanuts, wood-ear fungus','typical',['luosifen'],'흔한 토핑; 추가 토핑은 손님이 고른다.')
decide(c,'E001 E002 E003 E004 P003','exclude',[a],'육수에 실제로 끓이는 달팽이가 연체동물 충돌을 확정한다.')
decide(c,'E005','exclude',[b,d,e],'설명된 뼈 대안이 모두 육상 동물에서 나온 재료다.')
decide(c,'P001','possible',[b],'돼지뼈가 설명되나 소·닭뼈 대안이 있어 종별 필수는 아니다.')
decide(c,'P002','possible',[d],'소뼈는 가능한 대안이며 유일한 필수가 아니다.')

c=make('BTF025',['irish','irishusage'],'Irish stew의 육류·채소 스튜를 확인했다.','아일랜드 기원·대표 음식 연결이 있다.','양/소/새끼염소 대안을 합산하지 않고 필수 고기군으로 처리한다.','현대 아일랜드에서 다시 인기를 얻은 전통 식사로 명시된다.')
a=ing(c,'lamb','lamb or mutton','core',['irish'],'전통 고기 선택지.',group='meat',required=True)
b=ing(c,'beef','beef','core',['irish'],'현대의 흔한 고기 대안.',group='meat',required=True)
d=ing(c,'kid','kid (young goat)','core',['irish'],'명시된 고기 대안.',group='meat',required=True)
e=ing(c,'onion','onion','core',['irish'],'기본 구성·전통 설명에 공통 명시된다.')
ing(c,'veg','potato and parsley','core',['irish'],'기본 채소.')
ing(c,'carrot','carrot','optional',['irish'],'may sometimes 명시.')
decide(c,'E001 E002 E003 E004 E005','exclude',[a,b,d],'필수 고기 대안군의 모든 구성원이 동물 살·육상동물 조건과 충돌한다.')
decide(c,'P002','possible',[b],'소고기 대안은 가능하지만 양·염소형에까지 필수로 확대하지 않는다.')
decide(c,'P008','exclude',[e],'명명 기본 구성에 양파가 명시된다.')

result=dict(auditId=packet['auditId'],packet='b',reader='blind_reader_b',completedAt='2026-11-04',cases=cases)
assert [c['caseId'] for c in cases] == [c['caseId'] for c in packet['cases']]
assert len(cases)==22 and sum(c['assignmentRole']=='primary' for c in cases)==20
for c in cases:
    ids={i['ingredientId'] for i in c['ingredients']}
    sids={s['sourceId'] for s in c['sources']}
    assert set(c['options'])==set(OPTIONS)
    for o in c['options'].values():
        assert set(o['ingredientIds'])<=ids
        assert set(o['sourceIds'])<=sids
        assert o['assessable'] or (o['expected']=='unknown' and o['unassessableReason']!='none')
    for i in c['ingredients']: assert set(i['sourceIds'])<=sids

output=ROOT/'audit_b_reference.json'
output.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
schema=json.loads((ROOT/'output_schema.json').read_text())
def validate(value, rule, path='$'):
    supported={'$schema','$id','title','notes','type','required','properties','items','enum','const','additionalProperties'}
    assert set(rule)<=supported, (path,'unsupported schema keyword',set(rule)-supported)
    if 'const' in rule: assert value==rule['const'], (path,'const')
    if 'enum' in rule: assert value in rule['enum'], (path,'enum')
    def istype(t):
        return {'object':lambda:isinstance(value,dict), 'array':lambda:isinstance(value,list),
                'string':lambda:isinstance(value,str), 'boolean':lambda:type(value)is bool,
                'null':lambda:value is None}[t]()
    if 'type' in rule:
        types=rule['type'] if isinstance(rule['type'],list) else [rule['type']]
        assert any(istype(t) for t in types),(path,'type')
    if isinstance(value,dict):
        assert set(rule.get('required',[]))<=set(value),(path,'required')
        props=rule.get('properties',{})
        if rule.get('additionalProperties') is False: assert set(value)<=set(props),(path,'additionalProperties')
        for k,v in value.items():
            if k in props: validate(v,props[k],path+'.'+k)
    if isinstance(value,list) and 'items' in rule:
        for idx,v in enumerate(value): validate(v,rule['items'],path+'['+str(idx)+']')
validate(result,schema)
print('PASS: every constraint in output_schema.json, recursive local validator; jsonschema package unavailable')
print('cases',len(cases),'primary',20,'overlap',2,'options',sum(len(c['options']) for c in cases))
print('SHA256',hashlib.sha256(output.read_bytes()).hexdigest())
