import json
from pathlib import Path
from collections import Counter

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent
COUNTRIES = 'KR JP CN TW VN TH ID MY IN LK SG PH KH LA MM NP BD PK MN BT LB IR JO IL AE SA OM'.split()
base = json.loads((ROOT / 'mvp/food-roulette/public/data/catalog.json').read_text())
previous = json.loads((ROOT / 'mvp/food-roulette/public/data/meal-scope-country.json').read_text())
existing = {f['id']: f for f in base['foods'] + previous['foods']}
before = {(r['country'], r['foodId']): r for r in previous['reviews']}
sources = []

def source(n, url, title, purpose='meal_usage_only', publisher='Wikipedia contributors', kind='encyclopedia', scope='', reliability='음식·식문화 백과의 해당 문단을 직접 읽음. 문서의 서술 범위를 넘겨 일반화하지 않음.', status='read'):
    row = dict(id=f'DIV_AS_S{n:03}',url=url,title=title,publisher=publisher,sourceType=kind,sourcePurpose=purpose,status=status,accessedAt='2026-11-03',readScopeKo=scope,reliabilityNoteKo=reliability)
    sources.append(row)
    return row

S = {}
S[1]=source(1,'https://en.wikipedia.org/wiki/Sushi','Sushi','food_facts',scope='도입부, 재료와 Types, 회전초밥 보급, Australia 문단. 식초 밥 정의와 토핑 차이 및 호주 롤 하위형을 확인.')
S[2]=source(2,'https://en.wikipedia.org/wiki/Pizza','Pizza','food_facts',scope='도입부·infobox, Italian varieties. 반죽, 통상적 소스·치즈, 치즈 없는 marinara, Margherita 하위형을 확인.')
S[3]=source(3,'https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country','List of pizza varieties by country',scope='Asia의 China·India·Indonesia·Japan·Korea·Philippines·Thailand 문단. 소비/인기와 단순 출점 설명을 구별.')
S[4]=source(4,'https://en.wikipedia.org/wiki/Japanese_cuisine','Japanese cuisine',scope='Imported and adapted foods, Singapore·Taiwan·Thailand·Indonesia. 현지 이용 문맥과 특정 메뉴 명시만 사용.')
S[5]=source(5,'https://en.sedaily.com/finance/2026/10/20/korea-sushi-omakase-bookings-hit-record-high-this-year','Korea Sushi Omakase Bookings Hit Record High This Year',publisher='Seoul Economic Daily',kind='local_news_reporting',scope='본문의 예약 플랫폼 분석·반복 식사 이용 설명.',reliability='실명 기자의 현지 보도. CatchTable 이용자와 해당 업소 자료이므로 전국민 빈도로 일반화하지 않음.')
S[6]=source(6,'https://pulse.mk.co.kr/m/news/english/12122830','Ready-to-eat meals gain popularity as dining costs rise',publisher='Maeil Business News Korea / Pulse',kind='local_news_reporting',scope='본문의 가구 일상 간편식 이용, GS The Fresh 초밥 구매, Emart 피자 판매 문단.',reliability='현지 경제지의 여러 유통업체 취재. 업체 실적·업계 관계자 설명이며 인구 대표 표본은 아님.')
S[7]=source(7,'https://www.mfds.go.kr/brd/m_629/view.do?seq=30','식품통계로 알아보는 외식업계 동향',publisher='식품의약품안전처',kind='public_institution',scope='주요 방문·배달·포장 외식 메뉴 문단. 햄버거 방문·포장 이용 확인.',reliability='식약처가 aT 외식트렌드 자료를 출처로 명시한 공공 통계 안내. 2019~2020년 자료이며 최신 비율 주장에 쓰지 않음.')
S[8]=source(8,'https://en.wikipedia.org/wiki/Hamburger','Hamburger','food_facts',scope='도입부·infobox의 고기 패티와 빵, main course 및 fast-food 식사 맥락. 기존 고기형 구성 재사용.')
S[9]=source(9,'https://en.wikipedia.org/wiki/Ramen','Ramen','food_facts',scope='도입부·infobox, Restaurants in Japan 및 Outside Japan의 중국 인기 설명. 한국 ramyeon과 혼동하지 않음.')
S[10]=source(10,'https://www.nationthailand.com/business/economy/40045018','Japanese restaurants flourish in Thailand, nearing 6,000 nationwide',publisher='The Nation Thailand',kind='local_news_reporting',scope='JETRO 조사 발표 및 태국인 소비, 초밥 업종의 품질·가격 수요 설명.',reliability='현지 언론이 JETRO 담당자와 조사를 인용. 수량은 음식 빈도가 아닌 업소 수이며 이용 근거 보조에만 사용.')
S[11]=source(11,'https://www.jetro.go.jp/ext_images/thailand/food/2024Survey/japaneserestaurantsurvey2024_jp.pdf','2024年度タイ国日本食レストラン調査',publisher='Japan External Trade Organization (JETRO)',kind='public_institution',scope='p1 조사방법, p2 메뉴 업종 정의, p9~10 초밥·라멘 소비자 선호 및 태국인 정착 설명. 표 수치는 판정에 사용하지 않음.',reliability='공공 무역기관의 업계 면담 및 현지 음식점 조사. 일반 국민의 식사 빈도 조사와는 다름. PDF 텍스트 확인; 도구에서 스크린샷 불가.')
S[12]=source(12,'https://en.wikipedia.org/wiki/Sushi_King','Sushi King',scope='회사 개요와 History: 말레이시아 회전초밥의 인기·체인 확대와 말레이시아 소비자 기반. 할랄 인증을 일반 초밥 판정에 전용하지 않음.')
S[13]=source(13,'https://en.wikipedia.org/wiki/Nasi_goreng','Nasi goreng','food_facts',scope='도입부·infobox, Sri Lanka. main course와 싱가포르 일상 식사, 지역별 재료 변형 확인.')
S[14]=source(14,'https://en.wikipedia.org/wiki/Sri_Lankan_cuisine','Sri Lankan cuisine',scope='Sate 주변 nasi goreng 설명 및 Nasi goreng and mee goreng 문단. 말레이 이주 영향·인기 명시.')
S[15]=source(15,'https://www.dhakatribune.com/amp/business/170218/pizza-makes-its-way-to-the-top-as-a-bangladeshi','Pizza makes its way to the top as a Bangladeshi favourite',publisher='Dhaka Tribune',kind='local_news_reporting',scope='다카 젊은층·맞벌이 가정·배달 이용 설명과 취재 발언.',reliability='2019년 현지 경제 보도. 업계 발언의 비중과 도시·소득 편향을 명시하고 전국민 빈도를 추정하지 않음.')
S[16]=source(16,'https://www.fao.org/4/aq039e/aq039e.pdf','Food and Nutrition Profile: The Hashemite Kingdom of Jordan (2011)',publisher='Food and Agriculture Organization of the United Nations',kind='public_institution',scope='p5 Food consumption patterns의 저녁 식사 및 falafel/chawerma/beef burger 문단.',reliability='FAO·현지 대학·보건기관 협력 국가 식품소비 개요. 2011년 설명이며 2026년 빈도나 모든 업소의 재료는 확정하지 않음. PDF 텍스트 확인; 도구 스크린샷 불가.')
S[17]=source(17,'https://en.wikipedia.org/wiki/Falafel','Falafel','food_facts',scope='도입부: 콩류 대안과 flatbread sandwich 또는 snack/meze 구분. 기존 음식의 샌드위치 식사 맥락만 선택.')
S[18]=source(18,'https://en.wikipedia.org/wiki/Lebanese_cuisine','Lebanese cuisine','food_facts',scope='Meats의 shawarma 문단: 얇게 썬 고기 샌드위치, chicken/lamb/beef 대안. 기존 해당 구성과 대조.')
S[19]=source(19,'https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2025.1590522/full','The most popular local and traditional food dishes in different regions of the Kingdom of Saudi Arabia and their cultural significance',publisher='Frontiers in Nutrition — study authors',kind='peer_reviewed_research',scope='2.1 표집 방법, 결과의 Al-Ahsa 고기 버거 및 Jazan chicken pizza 식사 목록.',reliability='75가구 편의표본(5도시 각15가구), 3일 식사기록 연구. 지역의 실제 이용 사례이며 국가 대표 빈도·순위는 아님. 재료 사실 근거로 사용하지 않음.')
S[20]=source(20,'https://www.thenationalnews.com/lifestyle/food/where-to-find-the-best-shawarma-in-dubai-1.1126908','The best shawarma in Dubai: 19 restaurants to buy the popular sandwich',publisher='The National (UAE)',kind='local_culinary_editorial',scope='Al Safadi·Filful·Barbar Beirut·Allo Beirut·Zaatar W Zeit의 레바논식 샌드위치와 지역 식문화 설명.',reliability='현지 언론의 여러 동네·업소와 현지 식문화 저자 취재. 두바이 레바논식 샌드위치 범위만 연결하며 모든 UAE 주민·샤와르마 변형으로 확대하지 않음.')
S[21]=source(21,'https://en.wikipedia.org/wiki/New_York%E2%80%93style_pizza','New York–style pizza','food_facts',scope='도입부의 pizza 하위형과 기본 토핑형. 기존 New York-style pizza와 새 generic pizza의 계열 관계만 기록.')
S[22]=source(22,'https://en.wikipedia.org/wiki/Momo_(food)','Momo (food)','food_facts',scope='도입부·infobox. 방글라데시·부탄·인도의 인기는 확인하나 이번에 점심·저녁 역할을 분리 입증하지 못함.')
S[23]=source(23,'https://www.jetro.go.jp/world/asia/kr/foods/288f5fa0ae40b71e.html','農林水産物・食品マーケティング基礎情報 — 韓国',publisher='JETRO',kind='public_institution',scope='본문 개요·시장특성·수입제도까지 확인. 검색 요약의 일본식 라멘 보급 문단은 열린 본문에서 확인하지 못해 판정에 쓰지 않음.',reliability='공공기관 페이지이나 필요한 해당 문단은 검색 요약 수준으로만 확보. read 상태는 읽은 다른 범위에 한정.')
S[24]=source(24,'https://www.visitdubai.com/en/articles/top-arabic-food-to-try-in-dubai','Try Arabic Dishes and Drinks in Dubai',publisher='Dubai Department of Economy and Tourism / Visit Dubai',kind='official_tourism',scope='탐색 메뉴만 열렸으며 필요한 음식 본문은 확보되지 않음.',reliability='공식 관광청이나 본문 미확인. 검색 요약을 확정 근거로 사용하지 않음.',status='unavailable')
S[25]=source(25,'https://www.statista.com/statistics/1332391/south-korea-food-delivery-items-ordered-by-households/','South Korea: delivery or takeaway food items ordered by households 2024',publisher='Statista',kind='statistical_aggregator',scope='검색 결과 존재만 확인. 본문은 403.',reliability='원자료 조사 항목·비율 미확인, 링크 판정에 사용하지 않음.',status='unavailable')
S[26]=source(26,'https://time.com/6177083/frying-pan-destination-dubai/','Bridging Dubai’s Food Traditions Old and New',publisher='TIME',kind='news_reporting',scope='검색 결과만 확보; 직접 열기 404.',reliability='직접 원문 대조 불가하여 확정 링크에 사용하지 않음.',status='unavailable')

terms=[]
def makefood(id, en, ko, country, ingredients, src):
    comp=id.replace('WP8_GLOBAL_', 'WP8_GLOBAL_C')
    rows=[]
    for n,(raw,nameko,presence,choice) in enumerate(ingredients,1):
        termid=f'WP8_AS_T{len(terms)+1:03}'
        terms.append(dict(id=termid,raw=raw,nameEn=raw,nameKo=nameko,language='en',derivedTranslation=True,groupIds=[],conflict=False,translationPending=False))
        row=dict(id=f'{comp}_I{n:03}',termId=termid,raw=raw,nameEn=raw,nameKo=nameko,language='en',derivedTranslation=True,presence=presence,role='component',form='Wikipedia 명시 수준; 세부 배합·하위 성분 미확인',status='new_source_supported_not_independently_reaudited',sourceUrls=[S[src]['url']])
        if choice:row.update(choiceGroupId=f'{comp}_OR01',choiceGroupIds=[f'{comp}_OR01'],choiceOperator='OR')
        rows.append(row)
    return dict(id=id,compositionId=comp,nameEn=en,nameKo=ko,localNames=[],countries=[country],categories=['meal'],scope='일반 음식의 부분 구성. 이름으로 특정 토핑·단백질·소스·곡물 변형을 고정하지 않음.',ingredients=rows,uncertainties=['완전한 레시피가 아님. 미기재 성분의 부재·식이 통과·실제 업소 적합성 미확인.','국가나 계열 관계에서 재료·식이 판정을 상속하지 않음. 선택 토핑은 고정 핵심 성분이 아님.'],sourceUrls=[S[src]['url']],mapQuery=en,identityStatus='new_source_supported',familyId=id,relationshipIds=[],evaluations={},negativeFindings=[],unresolvedNegativeFindings=[])

foods=[
makefood('WP8_GLOBAL_001','Sushi','초밥','JP',[('vinegared rice','식초로 간한 밥','core',False),('sugar','설탕','typical',False),('salt','소금','typical',False),('seafood','해산물','optional',True),('vegetables','채소','optional',True),('meat','고기','optional',True)],1),
makefood('WP8_GLOBAL_002','Pizza','피자','IT',[('dough','반죽','core',False),('wheat-based dough','밀 기반 반죽','typical',False),('tomato sauce','토마토 소스','typical',False),('cheese','치즈','typical',False)],2)]
foods[0]['uncertainties'].append('생선이 없는 초밥도 있다. 모든 초밥에 해산물·고기를 동시에 포함시키지 않음.')
foods[1]['uncertainties'].append('원문은 밀 반죽·치즈 등을 전형적 구성으로 설명하며 치즈 없는 marinara도 구분함. 일반 피자 전체의 유제품·밀 포함을 확정하지 않음.')

links=[]
def link(food,country,src,text,role,familiar,composition,etype='contextual_common',region=None,relation='adopted_international',extra=None):
    assert not before.get((country,food),{}).get('include'), (country,food)
    row=dict(foodId=food,country=country,include=True,tier='everyday_meal',relationType=relation,mealRoles=['main'],reasonKo=text,reasonEn='A documented meal option at this destination; popularity and availability are limited to the cited context.',mealRoleBasisKo=role,familiarityBasisKo=familiar,compositionMatchKo=composition,beforeInclude=before.get((country,food),{}).get('include',False),usageEvidence=[dict(sourceId=S[src]['id'],url=S[src]['url'],paraphraseKo=text,evidenceType=etype)])
    if region:row['region']=region
    if extra:
        for s,t in extra:row['usageEvidence'].append(dict(sourceId=S[s]['id'],url=S[s]['url'],paraphraseKo=t,evidenceType='contextual_common'))
    links.append(row)

sushi='새 일반 초밥 기록의 식초 밥과 선택 토핑 범위만 재사용. 현지 토핑이나 인증을 상속하지 않음.'
pizza='새 일반 피자 기록의 반죽·가변 토핑 범위만 사용. 특정 마르게리타·고기·치즈 구성으로 고정하지 않음.'
ramen='기존 일반 일본식 라멘의 국수·가변 육수/토핑 범위를 재사용. 한국 인스턴트 라면으로 치환하지 않음.'
burger='기존 다진 고기 패티와 빵의 햄버거에 한정. 치킨필레·생선·채식 버거를 이 구성에 합치지 않음.'
shawarma='기존 레바논 문서의 얇게 썬 고기 샌드위치 범위와 일치. 다른 샤와르마 접시·밥 메뉴·고정 소스를 추가하지 않음.'
link('WP8_GLOBAL_001','KR',5,'한국의 초밥 코스는 반복 이용되는 외식 메뉴로 보도되며, 간편 초밥의 가구 구매 맥락도 확인된다.','초밥 코스 및 간편식 식사 맥락. 낱개만으로 충분한 한 끼라는 뜻은 아님.','예약 플랫폼의 반복 이용자와 여러 유통업체의 간편식 소비 문맥.',sushi,'contextual_common',extra=[(6,'가구 일상 간편식 설명과 초밥 구매 사례를 함께 확인했다.')])
link('WP8_GLOBAL_002','KR',3,'한국에서 피자는 특히 젊은층에게 인기 있는 음식으로 설명된다.','피자 본문에서 한 끼 음식으로 분류.','국가별 문서가 한국의 인기를 명시.',pizza,'explicit_popular',extra=[(6,'현지 간편식·가구 구매 문맥에서도 피자 이용이 확인된다.')])
link('WP5_OT_005','KR',7,'햄버거가 한국의 주요 방문·포장 외식 메뉴에 들어간다.','방문 외식 및 포장 외식 메뉴.','공공기관의 aT 외식통계 요약.',burger,'explicit_popular')
link('WP8_GLOBAL_001','JP',1,'일본에서 회전초밥이 전국에 보급되며 초밥이 대중적인 외식 선택지로 확산됐다.','식사로 선택하는 회전초밥 외식 맥락.','전국적 보급과 가격 대중화 설명.',sushi,'explicit_common',relation='local_cuisine')
link('WP8_GLOBAL_002','JP',3,'일본에서는 현지 취향을 반영한 피자가 인기를 얻고 있다.','피자 자체의 한 끼 역할. 디저트 피자는 제외.','국가별 문서의 local types 인기 설명.',pizza,'explicit_popular')
link('WP8_GLOBAL_002','CN',3,'중국의 피자 소비 확대가 국가별 문서에 설명된다.','일반 피자의 한 끼 역할과 외식 소비 문맥.','단순 출점뿐 아니라 피자 소비 증가를 명시.',pizza)
link('WP5_AS_024','CN',9,'일본식 라멘이 중국에서 인기를 얻었다는 문단을 확인했다.','일본식 국수 식사 범위.','Outside Japan에서 중국의 라멘 인기를 명시.',ramen,'explicit_popular')
for food in ['WP8_GLOBAL_001','WP5_AS_024']:
    link(food,'TW',4,'대만 현지인에게 초밥과 라멘이 인기 있는 메뉴로 명시된다.','명명된 초밥·국수 외식 메뉴.','Taiwan 문단의 locals 인기 명시.',sushi if food.endswith('001') else ramen,'explicit_popular')
for food in ['WP8_GLOBAL_001','WP5_AS_024']:
    link(food,'SG',4,'싱가포르의 일본 음식은 현지인 외식으로 자리 잡았고 초밥집·라멘집이 폭넓게 존재한다.','초밥집·라멘집의 외식 메뉴 문맥.','현지 소비자층으로 확산한 배경과 특정 음식점 종류를 함께 명시.',sushi if food.endswith('001') else ramen)
link('WP8_GLOBAL_001','TH',11,'태국 소비자에게 초밥 외식이 정착했고 합리적 가격과 품질을 찾는 수요가 확인된다.','좌석을 갖춘 식사 업소 조사와 초밥 소비 문맥.','JETRO 면담에서 태국 소비자 정착을 명시.',sushi,'contextual_common',extra=[(10,'태국 현지 소비자의 초밥 수요를 다룬 조사 발표 보도도 확인했다.')])
link('WP5_AS_024','TH',11,'태국의 라멘 업종에서 품질을 중시하는 업소가 인기를 얻는다고 조사됐다.','조사의 라멘 식사 업종 및 소비자 이용 문맥.','JETRO 업계 면담의 라멘 인기 설명.',ramen,'explicit_popular')
link('WP8_GLOBAL_002','IN',3,'인도의 여러 도시에서 피자가 정착한 패스트푸드 선택지로 설명된다.','피자 한 끼와 도시 패스트푸드 문맥.','대부분 도시의 보급 및 소비시장 문맥.',pizza,'contextual_common',region='도시권')
link('WP8_GLOBAL_001','MY',12,'말레이시아의 회전초밥은 현지 고객의 인기를 바탕으로 여러 지역의 외식 체인으로 확대됐다.','회전초밥 외식 문맥.','현지 말레이시아 고객과 인기·체인 확대 설명을 함께 확인.',sushi,'contextual_common')
link('WP_D032','LK',14,'나시고렝은 스리랑카 말레이 공동체의 영향으로 현지에서 인기 있는 볶음밥이 됐다.','기존 main course 볶음밥 구성과 현지 소비 문맥.','여러 민족 집단에 걸친 인기 설명.','기존 가변 재료 나시고렝을 재사용. 현지 레시피를 특정 육류·소스로 단정하지 않음.','explicit_popular',relation='localized_international')
link('WP_D032','SG',13,'나시고렝은 싱가포르의 일상 식사에 포함되는 볶음밥으로 설명된다.','도입부가 daily meals를 명시.','현지 일상 이용과 지역 요리 연관을 명시.','기존 나시고렝의 넓은 재료 변형 범위를 그대로 사용.','explicit_common',relation='local_cuisine')
link('WP8_GLOBAL_002','BD',15,'다카에서는 젊은층·맞벌이 가정의 배달과 외식에서 피자가 사용된다.','조리 시간이 부족한 가정의 식사 대안과 배달 문맥.','2019년 다카 현지 취재. 행사 소비만으로 판정하지 않음.',pizza,'regional_familiar',region='다카의 도시 가정·외식')
link('WP_D414','JO',16,'요르단에서 팔라펠 샌드위치는 저녁이나 간단한 식사로 설명된다.','저녁 식사·quick meals 문단.','FAO의 현지 식사 관행 설명. 2011년 자료.','기존 팔라펠이 포함하는 샌드위치 제공형에 한정. 단독 튀김·메제 전체를 한 끼로 취급하지 않음.')
link('WP5_OT_005','JO',16,'요르단 저녁 식사 선택지에 쇠고기 버거 샌드위치가 기재돼 있다.','저녁 식사 문단.','FAO의 현지 식사 관행 설명. 현재 전국민 빈도는 미확인.',burger)
link('WP_D1247','JO',16,'요르단의 샤와르마 샌드위치는 저녁 또는 간단한 식사로 설명된다.','저녁·quick meals로 명시.','FAO의 현지 식사 패턴 설명.',shawarma)
link('WP_D1247','AE',20,'두바이 여러 동네에서 레바논식 샤와르마 샌드위치가 친숙한 외식으로 소개된다.','샌드위치 단위 외식의 지역 식문화 문맥.','여러 동네의 레바논식 업소와 현지 음식 저자 취재.',shawarma,'regional_familiar',region='두바이')

english = {
('KR','WP8_GLOBAL_001'): 'Sushi is documented as a repeat restaurant choice and a household ready-meal purchase in South Korea; this does not establish a national eating frequency.',
('KR','WP8_GLOBAL_002'): 'Pizza is described as popular in South Korea, especially among younger people, with additional evidence of household ready-meal purchases.',
('KR','WP5_OT_005'): 'Hamburgers appear among major dine-in and takeaway choices in the Korean public-agency summary of eating-out statistics. This entry covers meat-patty burgers.',
('JP','WP8_GLOBAL_001'): 'The spread of conveyor-belt restaurants made sushi a widely accessible and affordable dining option in Japan.',
('JP','WP8_GLOBAL_002'): 'Locally adapted pizzas are described as popular in Japan. Dessert pizzas are outside this meal selection.',
('CN','WP8_GLOBAL_002'): 'The country overview documents increased pizza consumption in China, beyond merely recording the existence of chains.',
('CN','WP5_AS_024'): 'Japanese-style ramen is explicitly described as having become popular in China.',
('TW','WP8_GLOBAL_001'): 'Sushi is explicitly described as popular among local diners in Taiwan.',
('TW','WP5_AS_024'): 'Ramen is explicitly described as popular among local diners in Taiwan.',
('SG','WP8_GLOBAL_001'): 'Japanese dining has developed a local Singaporean customer base, with sushi bars specifically documented in that dining scene.',
('SG','WP5_AS_024'): 'Japanese dining has developed a local Singaporean customer base, with ramen shops specifically documented in that dining scene.',
('TH','WP8_GLOBAL_001'): 'JETRO interviews document sushi dining and Thai consumer interest in quality at accessible prices.',
('TH','WP5_AS_024'): 'JETRO interviews describe the popularity of quality-focused ramen restaurants among consumers in Thailand.',
('IN','WP8_GLOBAL_002'): 'Pizza is documented as an established urban fast-food option across many Indian cities; this is not a nationwide consumption-rate claim.',
('MY','WP8_GLOBAL_001'): 'Conveyor-belt sushi gained a Malaysian customer base and expanded into a popular multi-location dining chain. No general halal certification is inferred.',
('LK','WP_D032'): 'Nasi goreng is described as popular in Sri Lanka across ethnic groups, following Malay community and Indonesian culinary influences.',
('SG','WP_D032'): 'Nasi goreng is explicitly described as part of daily meals in Singapore.',
('BD','WP8_GLOBAL_002'): 'Dhaka reporting documents pizza delivery and dining among younger urban consumers and working households. The evidence is city-focused and dates from 2019.',
('JO','WP_D414'): 'The FAO country profile describes falafel sandwiches as dinner or quick meals in Jordan; standalone snack portions are not being counted as meals.',
('JO','WP5_OT_005'): 'The FAO country profile lists beef-burger sandwiches as a dinner option in Jordan. The description dates from 2011.',
('JO','WP_D1247'): 'The FAO country profile describes shawarma sandwiches as dinner or quick meals in Jordan. This link covers the sliced-meat sandwich form.',
('AE','WP_D1247'): 'Local food reporting documents Lebanese-style shawarma sandwiches across several Dubai neighbourhoods. This is a Dubai dining association, not an origin claim.'
}
for row in links: row['reasonEn'] = english[(row['country'], row['foodId'])]

familyLinks=[
dict(foodIds=['WP8_GLOBAL_001','WP5_OT_011'],sourceId=S[1]['id'],url=S[1]['url'],reasonKo='Sushi 문서 Australia 절은 호주 핸드롤을 초밥의 지역형으로 설명한다.'),
dict(foodIds=['WP8_GLOBAL_002','WP_D276'],sourceId=S[2]['id'],url=S[2]['url'],reasonKo='Pizza 문서의 Italian varieties 표에 Margherita를 하위 종류로 명시한다.'),
dict(foodIds=['WP8_GLOBAL_002','WP5_OT_008'],sourceId=S[21]['id'],url=S[21]['url'],reasonKo='New York-style pizza 도입부는 이를 피자의 한 종류로 정의한다.')]

held=[
dict(country='SA',foodId='WP5_OT_005',candidateName='고기 햄버거',region='알아흐사 (Al-Ahsa)',observedMealUseKo='15가구 편의표본의 3일 식사기록을 설명한 고기 식사 목록에 쇠고기 버거가 등장한다.',reasonKo='실제 식사 이용 사례는 있으나 지역 주민의 반복 섭취·친숙함을 별도로 입증하지 못했다. 관찰된 이용을 regional_familiar로 확정하지 않고 보류한다.',sourceIds=[S[19]['id']]),
dict(country='SA',foodId='WP8_GLOBAL_002',candidateName='피자',region='지잔 (Jazan)',observedMealUseKo='15가구 편의표본의 3일 식사기록을 설명한 pie meals 목록에 닭고기 피자가 등장한다.',reasonKo='실제 식사 이용 사례는 있으나 지역 주민의 반복 섭취·친숙함을 별도로 입증하지 못했다. 관찰된 이용을 regional_familiar로 확정하지 않고 보류한다.',sourceIds=[S[19]['id']]),
dict(country='KR',foodId='WP5_AS_024',candidateName='일본식 라멘',reasonKo='JETRO 검색 요약에서 보급 설명을 발견했으나 열린 본문에서 해당 문단을 읽지 못함. 인스턴트 라면의 인기를 일본 라멘 근거로 전용하지 않음.',sourceIds=[S[23]['id']]),
dict(country='KR',foodId='WP_D010',candidateName='일본식 돈카츠',reasonKo='이번 이용 출처의 해당 문단 원문 미확인. 기존 한국식 돈가스와 차이를 확인한 후 연결해야 함.',sourceIds=[S[23]['id']]),
dict(country='PH',foodId='WP8_GLOBAL_002',candidateName='피자',reasonKo='형태·출점 설명은 확인했으나 현지인의 식사 친숙성 근거가 부족함.',sourceIds=[S[3]['id']]),
dict(country='ID',foodId='WP8_GLOBAL_002',candidateName='피자',reasonKo='체인과 현지 토핑 존재만으로 현지인의 식사 이용을 확정하지 않음.',sourceIds=[S[3]['id']]),
dict(country='ID',foodId='WP8_GLOBAL_001',candidateName='초밥',reasonKo='일본식 세트의 한 구성으로 제시된 설명만 확보. 초밥 자체의 한 끼 이용과 대중성은 추가 확인 필요.',sourceIds=[S[4]['id']]),
dict(country='TH',foodId='WP8_GLOBAL_002',candidateName='피자',reasonKo='관광지·방콕 업소 설명만으로 현지인 식사 근거를 확정하지 않음.',sourceIds=[S[3]['id']]),
dict(country='JP',foodId='WP5_OT_005',candidateName='고기 햄버거',reasonKo='지역형과 여러 체인 존재는 확인했으나 이번에는 구체적인 고기 패티 식사 이용 근거를 더 엄격하게 보류.',sourceIds=[S[8]['id'],S[4]['id']]),
dict(country='IN',foodId='WP5_ASX_028',candidateName='모모',reasonKo='인기는 확인되지만 점심·저녁과 간식 역할을 분리 입증하지 못함.',sourceIds=[S[22]['id']]),
dict(country='BD',foodId='WP5_ASX_028',candidateName='모모',reasonKo='인기는 확인되지만 점심·저녁과 간식 역할을 분리 입증하지 못함.',sourceIds=[S[22]['id']]),
dict(country='BT',foodId='WP5_ASX_028',candidateName='모모',reasonKo='인기는 확인되지만 점심·저녁과 간식 역할을 분리 입증하지 못함.',sourceIds=[S[22]['id']]),
dict(country='AE',foodId='WP_D414',candidateName='팔라펠',reasonKo='관광청 검색 결과는 있으나 필요한 원문 본문이 열리지 않아 사용하지 않음.',sourceIds=[S[24]['id']])]

counts=Counter(r['country'] for r in links)
audits=[]
for country in COUNTRIES:
    l=[r for r in links if r['country']==country]
    h=[r for r in held if r['country']==country]
    audits.append(dict(country=country,addedLinks=len(l),status='verified_partial' if l else ('held_only' if h else 'not_completed_in_this_round'),readSourceIds=sorted({e['sourceId'] for r in l for e in r['usageEvidence']}|{s for r in h for s in r['sourceIds']}),noteKo='이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.' if l or h else '이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님.'))

data=dict(schemaVersion=1,region='asia_middleeast',countries=COUNTRIES,sources=sources,links=links,heldCandidates=held,countryAudit=audits,familyLinks=familyLinks)
assert len({(r['country'],r['foodId']) for r in links})==len(links)
for r in links:
    assert r['foodId'] in existing or any(f['id']==r['foodId'] for f in foods)
    for e in r['usageEvidence']:assert next(s for s in sources if s['id']==e['sourceId'])['status']=='read'
for name,content in [('asia_dining.json',data),('asia_additions.json',dict(region='asia_middleeast',foods=foods,terms=terms))]:
    (OUT/name).write_text(json.dumps(content,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(dict(links=len(links),countries=len(counts),counts=dict(counts),newFoods=len(foods),terms=len(terms),held=len(held),sources=len(sources)),ensure_ascii=False))
