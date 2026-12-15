"""Fifth sample Asia: hand-reviewed source statements, never prevalence inference."""
import json, hashlib
from pathlib import Path
from collections import Counter

ROOT=Path('/Users/jeongyun_shin/foreigner_bm')
OUT=ROOT/'research_notes/현지 일상식 5차 재조사'
BASE=ROOT/'mvp/food-roulette/public/data/catalog.json'
data=json.loads(BASE.read_text())
COUNTRIES=['KR','JP','CN','TW','VN','TH','ID','MY','IN','LK']
sources=[]; source_by_url={}; reviews={}; additions=[]; terms=[]; term_by_raw={}

def source(title,lang='en',note='Wikipedia 본문 또는 표의 해당 진술을 직접 읽음. 인구 빈도조사가 아니며 문서의 표현 범위만 채택.'):
    url=f'https://{lang}.wikipedia.org/wiki/'+title.replace(' ','_')
    if url not in source_by_url:
        sid=f'AS5_S{len(sources)+1:03}'
        source_by_url[url]=sid
        sources.append(dict(id=sid,url=url,title=title.replace('_',' '),accessed='2026-11-03',status='read',notesKo=note))
    return source_by_url[url],url

def review(c,fid,title,msg,include=True,typ='explicit_popular',roles=None,tier=None,confidence='explicit',lang='en'):
    sid,url=source(title,lang)
    reviews[c,fid]=dict(country=c,foodId=fid,include=include,
        tier=tier or ('everyday_meal' if include else 'usage_unverified'),
        mealRoles=roles if roles is not None else ['main'],usageEvidence=[dict(sourceId=sid,url=url,paraphraseKo=msg,shortQuote='',evidenceType=typ)],
        reasonKo=msg+(' 문서의 일반 식사/외식 맥락을 채택하며 매일 섭취하거나 모든 지역에서 흔하다는 뜻은 아니다.' if include else ' 흔하지 않다는 판정이 아니라 이번 일상식 채택 근거가 부족하다는 뜻이다.'),confidence=confidence)

for f in data['foods']:
    for c in set(f['countries'])&set(COUNTRIES):
        cats=set(f['categories'])
        tier='snack_dessert_breakfast' if cats&{'sweet','dessert','drink','beverage','confectionery'} else 'side_or_component' if cats&{'side','condiment','sauce','bread'} else 'usage_unverified'
        reviews[c,f['id']]=dict(country=c,foodId=f['id'],include=False,tier=tier,mealRoles=['side'] if tier=='side_or_component' else [],usageEvidence=[],reasonKo='기존 감사 통과 정체성·국가 연결은 보존. 이번 조사에서 점심·저녁의 현지 대중성까지 확인한 진술을 확보하지 못해 기본 일상식 채택을 보류한다. 희귀 음식이라는 뜻이 아니다.',confidence='unverified')

# Existing compositions are only referenced, never rewritten.
for fid,title,msg,typ in [
 ('WP_D001','Bibimbap','한국 약초비빔밥 설명이 기반 음식인 비빔밥을 인기 음식으로 지칭한다. 주식인 밥 요리라는 기존 구성과 함께 해석한다.','explicit_popular'),
 ('WP_D003','Naengmyeon','한국전쟁 이후 남북한 전역으로 대중화되었다고 명시한다.','explicit_popular'),
 ('WP_D004','Korean_cuisine','삼계탕은 복날에 흔히 먹는 선호 음식으로 설명한다. 여름 계절성을 유지한다.','explicit_common'),
 ('WP_D152','Bulgogi','한국의 식당부터 슈퍼마켓까지 판매되는 매우 인기 있는 요리이며 밥과 함께 먹는다고 설명한다.','explicit_popular'),
 ('WP_D154','Gimbap','한국의 인기 포장 음식이며 가벼운 점심과 도시락으로 먹는다고 명시한다.','explicit_popular'),
 ('WP_D155','List_of_Korean_dishes','한국에서 매우 인기 있고 주문·배달되는 면 요리로 명시한다.','explicit_popular'),
 ('WP_D158','Doenjang-jjigae','시간이나 행사와 무관하게 정기적으로 먹는 인기 찌개라고 명시한다.','explicit_common'),
 ('WP_D160','Kimchi-jjigae','한국에서 가장 흔한 찌개 중 하나라고 명시한다.','explicit_common'),
 ('WP_D635','Yukgaejang','맵고 뜨거운 특성으로 인기 있는 한국 소고기국이라고 설명한다.','explicit_popular'),
 ('WP_D637','Nakji-bokkeum','한국에서 인기 있는 낙지볶음으로 명시한다.','explicit_popular'),
 ('WP_D1088','Bossam','한국에서 인기 있는 요리이며 고기와 곁들임을 싸 먹는다고 설명한다.','explicit_popular')]:
    review('KR',fid,title,msg,typ=typ,roles=['lunch','dinner','main'] if fid not in ['WP_D152','WP_D1088'] else ['dinner','substantial_shared_meal'],confidence='contextual' if fid=='WP_D001' else 'explicit')
for fid,title,msg in [('WP_D159','Sundubu-jjigae','찌개 구성과 해외 인기는 확인했으나 한국 내 섭취 빈도 문장을 확보하지 못했다.'),('WP_D156','Kal-guksu','국수 정체성·지역 식사 문맥은 확인했으나 현재 현지 대중성 진술을 확보하지 못했다.'),('WP_D157','Sujebi','음식 문서를 열어 확인했으나 이번 직접 확인 범위에서 현지 대중성 진술을 확보하지 못했다.'),('WP_D161','Seolleongtang','국물 요리 정체성과 어원 문맥은 확인했으나 현지 섭취 빈도 진술은 확보하지 못했다.'),('WP_D1084','Gamja-tang','노동자 사이의 역사적 인기와 해외 식당 보급을 현재 한국의 식사 빈도로 대체하지 않는다.'),('WP_D636','Galbi-tang','탕 요리 사실은 유지하되 이번 확인 범위에서 일반 섭취 빈도는 미확인이다.'),('WP_D005','Kong-guksu','면 음식 사실은 유지하되 이번 확인 범위에서 일반 섭취 빈도는 미확인이다.'),('WP_D1085','Chueo-tang','국물 음식 사실은 유지하되 이번 확인 범위에서 일반 섭취 빈도는 미확인이다.')]:
    review('KR',fid,title,msg,False,'insufficient',roles=['main'],confidence='unverified')
for fid in ['WP_D631','WP_D639']:
    review('KR',fid,'Korean_barbecue','한국 고기구이의 인기 곁들임으로 명시한다. 독립 점심·저녁 추첨 대상에서는 제외한다.',False,'explicit_popular',['side'],'side_or_component')
for fid in ['WP_D1090','WP_D1091']:
    reviews['KR',fid]['reasonKo']='사용자가 일상 점심·저녁 표본과 맞지 않는 예로 명시했다. 기존 전통음식 기록은 보존하고 기본 추첨에서 제외한다. 이번 조사에서 빈도를 입증한 추가 자료를 확보하지 않았다.'
for fid in ['WP_D002','WP_D153','WP_D162','WP_D628','WP_D629','WP_D1087','WP_D1089']:
    reviews['KR',fid]['tier']='side_or_component';reviews['KR',fid]['mealRoles']=['side'];reviews['KR',fid]['reasonKo']='독립 식사로 주문하는 맥락과 현지 대중성을 함께 확인하지 못해 이번 기본 식사 표본에서 보류한다. 반찬·곁들임 또는 별도 식사로 쓰일 수 있는 기존 구성 기록은 보존한다.'
reviews['KR','WP_D151']['tier']='snack_dessert_breakfast'

for fid,title,msg in [('WP_D166','Gyūdon','일본의 인기 음식이며 다수 식당·전문 체인이 제공한다.'),('WP_D169','Omurice','가정에서 흔히 조리하고 일본의 어린이 식사·카페 메뉴로 제공한다.'),('WP_D172','Nikujaga','흔한 가정식이며 밥·미소국과 먹는다고 명시한다.'),('WP_D173','Sukiyaki','간토에서도 정착해 인기를 얻은 소고기 식사로 설명한다.'),('WP_D175','Tempura','다수 식당의 정식·도시락과 편의점 도시락에서 인기라고 명시한다.'),('WP_D177','Shabu-shabu','가정에서는 드물게 조리하나 일본 여러 지역에서 인기 있다고 구분한다.')]:
    review('JP',fid,title,msg,roles=['main'],confidence='contextual' if fid=='WP_D173' else 'explicit')
review('JP','WP_D010','Tonkatsu','가쓰카레·가쓰동 등 인기 식사 형태로 돈카츠가 쓰인다. 일반 돈카츠 단독의 빈도와 구별한다.',False,'meal_context',confidence='contextual')

for fid,title,msg in [('WP_D663','Stir-fried_tomato_and_scrambled_eggs','중국의 흔한 가정 요리이며 보통 주식사로 제공된다고 명시한다.'),('WP_D652','Disanxian','중국 북부에서 흔한 동북지역 요리라고 명시한다.'),('WP_D200','Jiaozi','중국에서 연중 먹으며 점심·저녁의 주식사로 제공한다고 명시한다.'),('WP_D203','Zhajiangmian','문서에 실린 도서 인용은 베이징 특산이 전국적으로 인기 있다고 설명한다.'),('WP_D1105','Luosifen','인기 지역 음식으로 식당·가게에서 주로 먹는다고 설명한다.')]:
    review('CN',fid,title,msg,typ='explicit_common' if fid in ['WP_D663','WP_D652','WP_D200'] else 'explicit_popular',roles=['lunch','dinner','main'],confidence='contextual' if fid=='WP_D203' else 'explicit')
for fid,title,msg in [('WP_D021','Braised_pork_rice','대만의 인기 편안한 식사로 노점·야시장 판매가 명시된다.'),('WP_D190','Sanbeiji','대만에서 인기 있는 닭고기 요리로 명시한다.'),('WP_D192','Taiwanese_beef_noodle_soup','대만의 인기 면 식사와 패스트푸드 판매를 명시한다. 기존 홍소 구성 범위는 유지한다.')]:
    review('TW',fid,title,msg,roles=['main'])
for fid in ['WP_D020','WP_D668','WP_D669','WP_D674']:
    reviews['TW',fid]['tier']='snack_dessert_breakfast'
review('TW','WP_D182','Taiwanese_cuisine','자이의 칠면조밥 구성은 명시하나 일상 섭취 대중성은 미확인이다.',False,'meal_context',['main'],'regional_specialty','contextual')
review('TW','WP_D197','Taiwanese_cuisine','지룽에서 거의 독점적으로 발견되는 훠궈 재료로 설명한다. 단독 식사로 채택하지 않는다.',False,'meal_context',['side'],'side_or_component','explicit')

for fid in ['WP_D023','WP_D208','WP_D211','WP_D216','WP_D1117','WP_D1120','WP_D1122']:
    review('VN',fid,'Vietnamese_cuisine','인기 음식 절의 식사형 국수·밥·소고기 요리에 해당 음식이 직접 열거된다.',roles=['main'],confidence='contextual')
review('VN','WP_D213','Bánh_mì','베트남식 샌드위치가 사이공에서 인기 길거리 음식으로 정착했다고 설명한다.',roles=['lunch','main'])
review('VN','WP_D682','Bún_thịt_nướng','전국적으로 인기 있는 고기 얹은 쌀국수 요리라고 명시한다.',roles=['main'])
review('VN','WP_D209','Bún_thịt_nướng','문서는 인기 분팃느엉과 함께 하노이 분짜를 명명한다. 이 간접 비교만으로 분짜 빈도는 확정하지 않는다.',False,'insufficient',['main'],confidence='contextual')
review('VN','WP_D1116','Vietnamese_cuisine','인기 음식 절에 들어 있으나 가족 식사의 국·곁들임 문맥이다. 단독 주식사 채택은 보류한다.',False,'meal_context',['side'],'side_or_component','contextual')

for fid,title,msg in [('WP_D027','Pad_thai','태국에서 흔히 노점 음식으로 제공되는 면 주식사라고 명시한다.'),('WP_D031','Khao_soi','태국 북부 현지인이 먹는 인기 노점 식사라고 명시한다.'),('WP_D221','Pad_see_ew','태국에서 흔히 먹고 노점에서 쉽게 찾는 면 요리라고 명시한다.'),('WP_D222','Phat_kaphrao','태국의 매우 인기 있는 음식이며 밥과 먹는 저렴하고 빠른 식사라고 명시한다.'),('WP_D226','Hainanese_chicken_rice','카오만까이는 태국에서 흔한 음식이라고 명시한다. 기존 국가별 부재료 차이 경고를 유지한다.'),('WP_D032','Nasi_goreng','태국 남부에서 일상 식사의 일부로 널리 먹는다고 명시한다. 전국 일반화는 하지 않는다.'),('WP_D709','Nasi_kerabu','말레이 문화권인 태국 남부에서 매우 인기 있다고 명시한다. 지역 범위를 유지한다.')]:
    review('TH',fid,title,msg,roles=['main'],typ='explicit_common' if fid in ['WP_D027','WP_D221','WP_D226','WP_D032'] else 'explicit_popular')
review('TH','WP_D028','Tom_yum','태국 내 인기 있는 맑은/크림형 똠얌과 공동 식사의 국 문맥을 확인한다.',True,'explicit_popular',['substantial_shared_meal'],confidence='contextual')

for fid,title,msg in [('WP_D032','Nasi_goreng','인도네시아 가정에서 일상적으로 먹는 볶음밥이라고 명시한다.'),('WP_D033','Gado-gado','가정·노점·식당에서 흔하며 밥 또는 론통과 먹는다고 명시한다.'),('WP_D233','Bakso','인도네시아 도시와 마을의 매우 인기 있는 노점 음식이며 면·국물 식사 형태를 설명한다.'),('WP_D234','Mie_goreng','인도네시아 전역 노점부터 고급 식당까지 판매되는 매우 널리 보급된 간단한 음식이라고 명시한다.'),('WP_D235','Ayam_goreng','인기 조리형들을 명명하며 밥과 닭고기를 먹는 구성으로 설명한다.'),('WP_D239','Nasi_uduk','자카르타 지역에서 대중화된 밥 요리로 설명한다. 역사적 진술이므로 현대 빈도 확신은 낮다.'),('WP_D697','Pecel','저렴하고 간편해 자바 전역에서 인기가 있으며 여행 중 쉽게 찾는다고 설명한다.'),('WP_D699','Ketoprak_(dish)','자카르타에서 인기를 얻어 자바로 확산한 개별 주문 노점 식사라고 명시한다.'),('WP_D241','Rawon','수라바야식이 인기 변형이며 심야 식사 판매를 설명한다. 일반 라원의 빈도를 별도 정량화하지 않는다.')]:
    review('ID',fid,title,msg,roles=['main'],confidence='contextual' if fid in ['WP_D235','WP_D239','WP_D241'] else 'explicit')
for fid,title,msg in [('WP_D032','Nasi_goreng','말레이시아에서 일상 식사의 일부로 널리 소비된다고 명시한다.'),('WP_D037','Malaysian_cuisine','나시르막을 매우 인기 있는 밥 음식으로 명시한다. 점심·저녁 전용 음식으로 한정하지 않는다.'),('WP_D226','Hainanese_chicken_rice','말레이시아 치킨라이스를 일상 주식과 인기 노점 음식으로 표현한다. 기존 하이난식 구성과 말레이시아 변형을 혼동하지 않는다.'),('WP_D709','Nasi_kerabu','동해안에서 인기이며 가정·식당·노점에서 먹는 밥 식사라고 명시한다.'),('WP_D232','Satay','말레이시아 닭고기 사테를 인기 현지 변형으로 명명한다. 공유 육류 식사 범위로 채택한다.')]:
    review('MY',fid,title,msg,roles=['substantial_shared_meal'] if fid=='WP_D232' else ['main'],confidence='contextual' if fid=='WP_D226' else 'explicit')
for c in ['MY','ID','TH']:
    review(c,'WP_D038','Roti_canai','주요 대중성 진술은 아침·간식에 관한 것이다. 점심·저녁 기본 식사 채택 근거와 구분한다.',False,'explicit_popular',[],'snack_dessert_breakfast','explicit')

for fid,title,msg in [('WP_D262','Baingan_bharta','인도에서 인기 있는 요리이며 지역별 조리법이 다르다고 명시한다.'),('WP_D263','Aloo_gobi','인도 전역에서 매우 인기 있는 채소 요리라고 명시한다.'),('WP_D264','Rajma','북인도의 인기 요리이며 밥과의 조합이 특히 선호된다고 명시한다.'),('WP_D1152','Dal_bati','라자스탄 등 여러 지역에서 인기 있으며 완전한 식사로 제공한다고 명시한다.'),('WP_D244','Appam','남인도에서 인기이며 아침 또는 저녁에 자주 먹는다고 명시한다.'),('WP_D245','Idiyappam','저녁 주식사로 커리와 함께 제공되며 케랄라에서 먹는다고 명시한다. 점심은 보통 아니라는 제한을 유지한다.')]:
    review('IN',fid,title,msg,roles=['dinner','main'] if fid in ['WP_D244','WP_D245'] else ['main'],typ='meal_context' if fid=='WP_D245' else 'explicit_popular',confidence='contextual' if fid=='WP_D245' else 'explicit')
# Explicit customary main-course dinner is a staple serving-context inference, not a population popularity claim.
reviews['IN','WP_D245']['usageEvidence'][0]['evidenceType']='staple'
for fid,title,msg in [('WP_D244','Appam','스리랑카에서 인기 있으며 아침 또는 저녁에 자주 먹는다고 명시한다.'),('WP_D245','Idiyappam','스리랑카에서 저녁 주식사로 커리와 먹는 관행을 설명한다. 점심용으로 일반화하지 않는다.')]:
    review('LK',fid,title,msg,roles=['dinner','main'],typ='explicit_popular' if fid=='WP_D244' else 'staple',confidence='explicit' if fid=='WP_D244' else 'contextual')
review('LK','WP_D047','Kottu','스리랑카의 저렴한 거리 식사 기원과 구성을 확인했다. 현재 인기·정기 섭취 진술은 확보하지 못했다.',False,'meal_context',['main'],confidence='contextual')
review('LK','WP_D736','Sri_Lankan_cuisine','가장 인기 있는 로티로 폴 로티를 명명하나 단독 점심·저녁인지 추가 확인이 필요하다.',False,'explicit_popular',['staple'],'side_or_component','contextual')
review('LK','WP_D247','Sri_Lankan_cuisine','조리 시간이 길고 묵직하여 큰 모임에서 흔하다고 명시한다. 일상 점심·저녁 대중성으로 바꾸지 않는다.',False,'meal_context',['main'],'regional_specialty','explicit')

def term(raw,ko,language="en",en=None):
    exact=[t for t in data['terms'] if t.get('raw')==raw and t.get('language')==language]
    if len(exact)==1: return exact[0]['id']
    key=(raw,language)
    if key not in term_by_raw:
        t=dict(id=f'WP5_AS_T{len(terms)+1:03}',nameKo=ko,nameEn=en or raw,raw=raw,language=language,groupIds=[],conflict=False,translationPending=False)
        term_by_raw[key]=t['id'];terms.append(t)
    return term_by_raw[key]

def add(ko,en,cs,title,ings,msg,include=True,local=None,cats=None,typ='explicit_popular',confidence='explicit',lang='en',family=None):
    n=len(additions)+1;fid=f'WP5_AS_{n:03}'; cid=f'WP5_AS_C{n:03}'; sid,url=source(title,lang)
    ingredients=[];negative={}
    # Tuples: raw English, Korean, source-scoped presence, explicit exclusion species.
    for j,(raw,k,p,*flags) in enumerate(ings,1):
        iid=f'{cid}_I{j:03}'; ingredients.append(dict(id=iid,termId=term(k if lang=='ko' else raw,k,lang,raw),nameKo=k,nameEn=raw,raw=k if lang=='ko' else raw,language=lang,presence=p,role='component',form='문서에 명명된 범위; 세부 가공·배합 미확인',status='new_source_supported_not_independently_reaudited',sourceUrls=[url]))
        if p=='core' and flags:
            species=flags[0];opts=(['E001','E002','E003','E004','E005'] if species in ['pork','beef','chicken','duck','landmeat'] else ['E001','E002','E003','E004'] if species=='seafood' else ['E001','E003'] if species=='egg' else ['E001','E004'] if species=='milk' else [])
            opts+= {'pork':['P001'],'beef':['P002'],'seafood':['P003'],'allium':['P008']}.get(species,[])
            for opt in opts:negative.setdefault(opt,[]).append(iid)
    f=dict(id=fid,compositionId=cid,nameKo=ko,nameEn=en,localNames=local or ([dict(text=ko,language='ko')] if cs==['KR'] else []),countries=cs,categories=cats or ['main_dish'],scope='Wikipedia의 명명된 부분 구성. 모든 레시피·업소·메뉴 변형을 대표하지 않음.',ingredients=ingredients,uncertainties=['기록은 완전한 레시피가 아니다. 미기재 재료의 부재를 추론하지 않는다.','양념·육수·튀김옷·가공제품의 세부 구성, 양, 업소 대체·교차접촉·인증은 미확인.'],sourceUrls=[url],mapQuery=en,identityStatus='new_source_supported',familyId=family or fid,relationshipIds=[],evaluations={},negativeFindings=[dict(optionId=o,ingredientIds=ids,reasonKo='해당 식이 제외 범위와 문서가 명시한 핵심 재료가 충돌한다. 정확한 사용자 범위와 교차 검증 후 적용하며 통과 판정은 만들지 않는다.') for o,ids in negative.items()])
    additions.append(f)
    for c in cs: review(c,fid,title,msg,include,typ,['substantial_shared_meal'] if cats and 'grilled' in cats else ['main'],confidence=confidence,lang=lang)
    return fid

core=lambda raw,ko,flag=None:(raw,ko,'core',*([flag] if flag else []))
typical=lambda raw,ko:(raw,ko,'typical')
variant=lambda raw,ko:(raw,ko,'variant_only')

add('삼겹살구이','Samgyeopsal-gui',['KR'],'Samgyeopsal',[core('pork belly','돼지 삼겹살','pork')],'인기 메뉴로 대중화되었고 회식 문화의 고기구이로 설명한다.',cats=['meat','grilled'])
add('소갈비구이','Beef galbi-gui',['KR'],'Galbi',[core('beef short ribs','소갈비','beef'),typical('soy sauce','간장'),typical('garlic','마늘'),typical('sugar','설탕')],'한국 고기구이에서 자주 제공되는 갈비를 소갈비 구성으로 한정한다.',typ='explicit_common',confidence='contextual',cats=['meat','grilled'])
add('돼지갈비구이','Dwaeji galbi',['KR'],'Galbi',[core('pork spare ribs','돼지갈비','pork'),typical('pork shoulder','돼지 어깨살')],'돼지갈비와 어깨살 혼용을 명시하나 일반형의 현지 섭취 빈도는 미확인이다.',False,typ='meal_context',confidence='contextual',cats=['meat','grilled'])
add('제육볶음','Jeyuk-bokkeum',['KR'],'제육볶음',[core('pork','돼지고기','pork'),core('gochujang','고추장'),typical('garlic','마늘'),typical('onion','양파'),typical('scallion','대파')],'음식과 양념 구성은 확인했다. 현지 식사 빈도를 밝힌 문장은 확보하지 못해 대중성은 보류한다.',False,typ='insufficient',confidence='unverified',lang='ko',cats=['meat','stir-fry'])
add('닭갈비','Dak-galbi',['KR'],'Dak-galbi',[core('chicken','닭고기','chicken'),core('gochujang-based sauce','고추장 기반 양념'),typical('sweet potatoes','고구마'),typical('cabbage','양배추'),typical('perilla','깻잎'),typical('spring onion','파'),typical('tteok','떡')],'인기 있는 한국 음식이며 전문점의 식탁 철판에서 조리한다고 명시한다.',cats=['poultry','stir-fry'])
add('안동찜닭','Andong jjimdak',['KR'],'Jjimdak',[core('chicken','닭고기','chicken'),typical('garlic','마늘'),typical('onion','양파'),typical('ginger','생강'),typical('cellophane noodles','당면'),typical('soy sauce','간장'),typical('potato','감자')],'가격 대비 양이 많아 학생·근로자에게 인기 있다고 명시한다.',cats=['poultry','stew'])
add('족발','Jokbal',['KR'],'Jokbal',[core("pig's trotters",'돼지 족','pork'),core('soy sauce','간장'),typical('ginger','생강'),typical('garlic','마늘'),typical('rice wine','쌀술')],'한국의 인기 고기 요리·안주로 명시한다. 여럿이 먹는 고기 식사 후보로 제한한다.',cats=['meat','shared_meal'])
add('부대찌개','Budae-jjigae',['KR'],'Budae-jjigae',[typical('ham','햄'),typical('sausage','소시지'),typical('Spam','스팸'),typical('kimchi','김치'),typical('instant noodles','인스턴트 면'),typical('gochujang','고추장'),typical('American cheese','아메리칸 치즈')],'지속적으로 인기 있고 전문 식당이 많은 공유 냄비 식사라고 명시한다.',cats=['stew','shared_meal'])
add('돼지국밥','Dwaeji-gukbap',['KR'],'Dwaeji-gukbap',[core('pork','돼지고기','pork'),core('bone broth','뼈 육수'),typical('soy sauce','간장'),typical('miso','미소'),typical('rice wine','쌀술'),typical('sesame oil','참기름'),typical('rice','밥')],'부산에서 인기이며 전국으로 퍼져 연중·종일 먹는다고 명시한다.',cats=['soup','rice','meat'])
add('짬뽕','Jjamppong',['KR'],'Jjamppong',[core('noodles','면'),core('gochugaru','고춧가루'),variant('seafood broth','해산물 육수'),variant('pork broth','돼지고기 육수'),typical('squid','오징어'),typical('mussels','홍합'),typical('onion','양파')],'한국 중식당의 인기 면 음식이라고 명시한다.',cats=['noodles','soup'])
add('김치볶음밥','Kimchi-bokkeum-bap',['KR'],'Kimchi_fried_rice',[core('rice','밥'),core('kimchi','김치'),typical('vegetables','채소'),typical('Spam','스팸')],'자취 학생이 선호하고 분식점의 인기 점심 메뉴라고 명시한다.',cats=['rice'])
add('비빔국수','Bibim-guksu',['KR'],'Bibim-guksu',[core('wheat flour noodles','밀가루 국수'),typical('seasonings','양념')],'한국의 인기 전통 면 음식이며 특히 여름에 인기 있다고 명시한다.',cats=['noodles','cold'])
add('닭볶음탕','Dak-bokkeum-tang',['KR'],'Dak-bokkeum-tang',[core('chicken','닭고기','chicken'),typical('potatoes','감자'),typical('carrots','당근'),typical('chili peppers','고추'),typical('onions','양파'),typical('garlic','마늘'),typical('gochujang','고추장')],'음식·재료는 확인했으나 전통성만으로 현재 일상 섭취 빈도를 확정하지 않는다.',False,typ='traditional_only',confidence='unverified',cats=['poultry','stew'])
add('한국식 프라이드 치킨','Korean fried chicken',['KR'],'Korean_fried_chicken',[core('chicken','닭고기','chicken')],'한국에서 대중화된 음식이며 식사로도 먹는다고 명시한다. 튀김옷·소스 종류는 별도 확인한다.',cats=['poultry','fried'])
add('탕수육','Tangsuyuk',['KR'],'Tangsuyuk',[variant('pork loin','돼지 등심'),variant('beef loin','소 등심'),core('sweet and sour sauce','새콤달콤한 소스')],'한국 중식 요리 사실은 확인했다. 이번 채택에서는 참고문헌 제목의 인기 표현만으로 본문 대중성을 확정하지 않는다.',False,typ='meal_context',confidence='unverified',cats=['meat','fried'])
add('해장국','Haejang-guk',['KR'],'Haejang-guk',[typical('napa cabbage','배추'),typical('beef broth','소고기 육수'),typical('offal','내장')],'다양한 해장 국물 요리의 총칭이다. 현재 일반 점심·저녁 대중성은 미확인이다.',False,typ='meal_context',confidence='unverified',cats=['soup'])
add('만둣국','Mandu-guk',['KR'],'Mandu-guk',[core('mandu','만두'),variant('beef broth','소고기 육수'),variant('anchovy broth','멸치 육수'),core('beaten egg','풀어 넣는 달걀','egg')],'만두를 국물에 끓이는 음식 사실은 확인했으나 이번 직접 확인 범위에서 일상성은 미확인이다.',False,typ='meal_context',confidence='unverified',cats=['soup','dumplings'])
add('한국식 돈가스','Korean don-gaseu',['KR'],'돈가스_(한국_요리)',[core('pork','돼지고기','pork'),core('batter','튀김옷')],'한국 경양식에서 발전한 음식임은 확인했다. 현재 일반 식사 빈도 문장은 확보하지 못했다.',False,typ='meal_context',confidence='unverified',lang='ko',cats=['meat','fried'])
add('돼지불고기','Dwaeji bulgogi',['KR'],'Korean_barbecue',[core('pork','돼지고기','pork'),variant('gochujang','고추장'),variant('gochugaru','고춧가루')],'고추장 또는 고춧가루 기반의 인기 고기구이로 명시한다.',cats=['meat','grilled'],family='WP_D152')
add('목살구이','Moksal-gui',['KR'],'Korean_barbecue',[core('pork shoulder','돼지 목·어깨 부위','pork')],'양념하지 않은 한국 고기구이 항목으로 명명한다. 해당 부위의 대중성은 별도 미확인이다.',False,typ='meal_context',confidence='unverified',cats=['meat','grilled'])
add('차돌박이구이','Chadolbaegi-gui',['KR'],'Korean_barbecue',[core('beef brisket','소 차돌박이','beef')],'얇게 썬 비양념 소고기구이로 명시한다. 삼겹살보다 적게 먹는 비교만으로 절대 빈도를 추정하지 않는다.',False,typ='meal_context',confidence='unverified',cats=['meat','grilled'])
add('등심구이','Deungsim-gui',['KR'],'Korean_barbecue',[core('loins','소 등심','beef')],'양념하지 않은 고기구이에서 인기 있는 선택으로 명시한다.',cats=['meat','grilled'])
add('갈빗살구이','Galbisal-gui',['KR'],'Korean_barbecue',[core('boneless ribs','소 갈빗살','beef')],'양념하지 않은 고기구이에서 인기 있는 선택으로 명시한다.',cats=['meat','grilled'])

add('라멘','Ramen',['JP'],'Ramen',[core('alkaline wheat noodles','알칼리성 밀 국수'),variant('meat broth','고기 육수'),variant('fish broth','생선 육수'),typical('vegetables','채소')],'일본의 매우 인기 있는 음식이고 전문점·점심 식당에서 판매한다고 명시한다.',cats=['noodles','soup'])
add('일본식 카레라이스','Japanese curry rice',['JP'],'Japanese_curry',[core('white rice','흰밥'),core('curry sauce','카레 소스'),typical('onion','양파'),typical('carrot','당근'),typical('potato','감자'),variant('beef','소고기'),variant('pork','돼지고기'),variant('chicken','닭고기')],'일본의 매우 인기 있는 음식이며 카레라이스 형태를 매우 흔하다고 명시한다.',cats=['rice','curry'])
add('가케우동','Kake udon',['JP'],'Udon',[core('wheat flour noodles','밀가루 국수'),core('dashi','다시 육수'),core('soy sauce','간장'),core('mirin','미림'),typical('scallions','파')],'우동의 기본 국물 형태로 명시한다. 소바 문서에서 서일본 우동 인기는 확인하지만 가케 형태의 빈도와 구별해 보류한다.',False,typ='meal_context',confidence='contextual',cats=['noodles','soup'])
add('소바','Soba',['JP'],'Soba',[core('buckwheat flour','메밀가루'),typical('wheat flour','밀가루'),variant('dipping sauce','찍는 소스'),variant('soup broth','국물')],'현대 일본에서 인기 있고 직장인이 역에서 사 먹는 저렴한 식사라고 명시한다.',cats=['noodles'])
add('가쓰동','Katsudon',['JP'],'Katsudon',[core('rice','밥'),core('pork cutlet','돼지고기 커틀릿','pork'),core('egg','달걀','egg'),typical('vegetables','채소'),typical('condiments','양념')],'일본의 인기 덮밥 음식으로 명시한다.',local=[dict(text='カツ丼',language='ja')],cats=['rice','meat'])
add('루러우판','Ló͘-bah-pn̄g (minced pork rice)',['TW','CN'],'Lo_bah_png',[core('pork','돼지고기','pork'),core('soy sauce','간장'),core('steamed rice','쌀밥'),typical('shallot','샬롯')],'대만과 중국 남부 푸젠 전역에서 흔히 보이는 밥 요리라고 명시한다. 큰 돼지고기 조각의 콩러우판과 별도 기록한다.',typ='explicit_common',cats=['rice','meat'])
add('양저우 볶음밥','Yangzhou fried rice',['CN'],'Yangzhou_fried_rice',[core('rice','밥'),core('egg','달걀','egg'),typical('mixed vegetables','혼합 채소'),typical('pork','돼지고기'),typical('shrimp','새우'),typical('scallions','파')],'인기 있는 중국 볶음밥으로 명시한다. 돼지고기·새우는 일반적 선택으로만 기록한다.',cats=['rice'])
add('충칭 훠궈','Chongqing hot pot',['CN'],'Chongqing_hot_pot',[typical('beef','소고기'),typical('lamb','양고기'),typical('offal','내장'),typical('tofu','두부'),typical('mushrooms','버섯'),typical('leafy greens','잎채소')],'공유 냄비와 다양한 선택 재료를 확인했다. 유명함을 주민들의 정기 섭취 빈도로 대신하지 않는다.',False,typ='meal_context',confidence='unverified',cats=['hot_pot','shared_meal'])
add('분망빗','Bún măng vịt',['VN'],'Vietnamese_cuisine',[core('bamboo shoots','죽순'),core('duck','오리고기','duck'),core('noodles','면')],'인기 음식 절에 죽순·오리 국수로 명시된다.',confidence='contextual',cats=['noodles','soup'])
add('껌헨','Cơm hến',['VN'],'Vietnamese_cuisine',[core('rice','밥'),core('clams','조개','seafood')],'후에와 인근의 인기 있는 저렴한 조개밥으로 명시된다.',cats=['rice','seafood'])
add('까리가','Cà ri gà',['VN'],'Vietnamese_cuisine',[core('chicken','닭고기','chicken'),core('coconut curry sauce','코코넛 커리 소스'),typical('carrot','당근'),typical('sweet potato','고구마'),typical('peas','완두콩'),variant('rice','밥'),variant('baguette','바게트')],'인기 닭고기 커리이며 밥 또는 바게트와 제공한다고 명시한다.',cats=['curry','poultry'])
add('카오카무','Khao kha mu',['TH'],'Khao_kha_mu',[core('pork leg','돼지 다리','pork'),core('rice','밥')],'태국의 인기 음식으로 명시되며 이름과 식사 표에서 돼지다리 덮밥임을 확인한다.',local=[dict(text='ข้าวขาหมู',language='th')],cats=['rice','meat'])
add('나시파당','Nasi padang',['ID'],'Nasi_padang',[core('steamed rice','쌀밥'),typical('assorted pre-cooked dishes','선택한 미리 조리된 요리')],'식당에서 반찬을 골라 밥과 먹는 구성은 확인했으나 현지 대중성을 명시한 진술은 미확인이다.',False,typ='meal_context',confidence='contextual',cats=['rice','meal_set'])
add('나시칸다르','Nasi kandar',['MY'],'Nasi_kandar',[core('steamed rice','쌀밥'),core('assorted curries','선택한 커리'),typical('gravies','그레이비'),variant('vegetables','채소'),variant('seafood','해산물'),variant('meat','고기')],'말레이시아 북부에서 인기 있는 밥과 커리 식사라고 명시한다.',cats=['rice','meal_set'])
add('돼지갈비 바쿠테','Pork-rib bak kut teh',['MY'],'Bak_kut_teh',[core('pork ribs','돼지갈비','pork'),core('broth','육수'),typical('star anise','팔각'),typical('cinnamon','계피'),typical('cloves','정향'),typical('garlic','마늘')],'말레이시아에서 흔히 먹는 요리로 명시한다. 돼지갈비 기본형을 범위로 고정하고 다른 고기 대체형과 구분한다.',typ='explicit_common',cats=['soup','meat'])
add('키치디','Khichdi',['IN'],'Khichdi',[core('rice','쌀'),core('lentils','렌틸콩'),typical('spices','향신료'),typical('vegetables','채소')],'인도아대륙에서 인기 있는 쌀·콩 식사로 설명한다. 지역별 대체 곡물은 이 기본형에 강제하지 않는다.',cats=['rice','legume'])
add('탈리 식사','Indian thali meal',['IN'],'Thali',[variant('rice','밥'),variant('roti','로티'),typical('dal','달'),typical('vegetables','채소'),typical('yogurt','요구르트'),typical('chutney','처트니')],'여러 음식으로 한 끼를 구성하는 인기 식사 제공 방식이라고 명시한다. 지역·식당별 구성이 다르다.',cats=['meal_set'])
add('스리랑카 라이스 앤 커리','Sri Lankan rice and curry',['LK'],'Rice_and_curry_(Sri_Lanka)',[core('rice','밥'),core('curry','커리'),typical('vegetable curry','채소 커리'),variant('chicken curry','닭고기 커리'),variant('fish curry','생선 커리'),typical('dal','달')],'스리랑카의 인기 조합 식사라고 명시한다. 단일 고정 레시피가 아님을 유지한다.',cats=['rice','meal_set'])

for title in ['Jeyuk_bokkeum','Jeyuk-bokkeum','Sundae-guk','Donkkaseu','Turkey_rice','Pol_roti']:
    sid,url=source(title,note='직접 열기에서 cache miss 또는 404. 다른 읽힌 문서의 근거와 구별하며 이 URL을 검증 근거로 사용하지 않음.')
    sources[-1]['status']='unavailable'

# Explicit common family: Galbi source directly names beef and pork variants.
for f in additions:
    if f['id'] in ['WP5_AS_002','WP5_AS_003']:
        f['familyId']='WP5_AS_002'
        f['relationshipIds']=['AS5_R001']
    if f['id']=='WP5_AS_019': f['relationshipIds']=['AS5_R002']
family_relationships=[dict(id='AS5_R001',foodIds=['WP5_AS_002','WP5_AS_003'],familyId='WP5_AS_002',type='explicit_variant_family',sourceUrls=['https://en.wikipedia.org/wiki/Galbi'],evidenceKo='갈비 문서가 기본 소갈비와 돼지고기 대체형을 명시한다. 재료별 판정은 별도이고 추첨 계열만 공유한다.'),dict(id='AS5_R002',foodIds=['WP_D152','WP5_AS_019'],familyId='WP_D152',type='explicit_variant_family',sourceUrls=['https://en.wikipedia.org/wiki/Korean_barbecue'],evidenceKo='소불고기와 구별되는 돼지불고기를 직접 명명한다. 기존 음식 객체는 수정하지 않았다.')]

report=dict(region='asia',countries=COUNTRIES,date='2026-11-03',baselineSha256=hashlib.sha256(BASE.read_bytes()).hexdigest(),sources=sources,reviews=list(reviews.values()),countryAssociationAdditions=[],policyNotesKo=['include는 Wikipedia의 명시적 대중성/반복 식사 문맥에 근거한 편집상 후보이며 식이 적합성 판정이 아니다.','인구 조사·전수조사가 아니므로 모든 흔한 음식을 확보했다거나 미채택 음식이 드물다고 주장하지 않는다.','현지에서 정착한 타문화 기원 음식도 허용한다. 고유 기원·독점 국가는 요구하지 않는다.','원본 식품·재료·감사 층은 수정하지 않았다. 새 음식은 독립 재감사를 완료한 것으로 표시하지 않는다.'])
(OUT/'asia_review.json').write_text(json.dumps(dict(report,familyRelationships=family_relationships),ensure_ascii=False,indent=2)+'\n')
(OUT/'asia_additions.json').write_text(json.dumps(dict(region='asia',foods=additions,terms=terms),ensure_ascii=False,indent=2)+'\n')

foodids={f['id'] for f in data['foods']}|{f['id'] for f in additions}
srcids={s['id'] for s in sources};termids={t['id'] for t in terms}|{t['id'] for t in data['terms']}
assert len(foodids)==len(data['foods'])+len(additions)
assert all(r['foodId'] in foodids and r['country'] in COUNTRIES for r in reviews.values())
assert all(e['sourceId'] in srcids for r in reviews.values() for e in r['usageEvidence'])
assert all(i['termId'] in termids for f in additions for i in f['ingredients'])
assert all(set(n['ingredientIds'])<={i['id'] for i in f['ingredients']} for f in additions for n in f['negativeFindings'])
assert all(not f['evaluations'] for f in additions)
summary={c:dict(existing=sum(c in f['countries'] for f in data['foods']),added=sum(c in f['countries'] for f in additions),included=sum(r['country']==c and r['include'] for r in reviews.values())) for c in COUNTRIES}
print(json.dumps(dict(foods=len(additions),terms=len(terms),sources=len(sources),reviews=len(reviews),summary=summary),ensure_ascii=False,indent=2))
