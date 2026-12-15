import json
import hashlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent
BASE = ROOT / 'mvp/food-roulette/public/data/catalog.json'
FIFTH = ROOT / 'mvp/food-roulette/public/data/meal-scope.json'
base = json.loads(BASE.read_text())
fifth = json.loads(FIFTH.read_text())
foods = {f['id']: f for f in base['foods'] + fifth['foods']}
old = {(r['country'], r['foodId']): r for r in fifth['reviews']}
countries = 'KR JP CN TW VN TH ID MY IN LK SG PH KH LA MM NP BD PK MN BT'.split()
sources, reviews, links, additions, terms = [], [], [], [], []

def source(title, slug=None, notes='', lang='en', status='read'):
    url = f'https://{lang}.wikipedia.org/wiki/{slug or title.replace(" ", "_")}'
    existing = next((s for s in sources if s['url'] == url), None)
    if existing:
        return existing
    s = dict(id=f'AS6_S{len(sources)+1:03d}', url=url, title=title, accessed='2026-11-03', status=status,
             notesKo=notes or '본문의 해당 단락을 직접 읽었다. 문서 전체·인구 섭취 빈도에 대한 전수 검증은 아니다.')
    sources.append(s)
    return s

def review(country, food_id, s, text, etype='explicit_common', include=True, tier='everyday_meal', confidence='contextual', roles=None):
    previous = old.get((country, food_id))
    row = dict(country=country, foodId=food_id, include=include, tier=tier,
               mealRoles=roles if roles is not None else (['lunch', 'dinner', 'main'] if include else []),
               usageEvidence=[dict(sourceId=s['id'], url=s['url'], paraphraseKo=text, shortQuote='', evidenceType=etype)],
               reasonKo=text + (' 국가 전체의 섭취 횟수를 확인한 것은 아니며, 문서가 밝힌 식사·외식 맥락에 한정한다.' if include else ''),
               confidence=confidence, previousInclude=previous['include'] if previous else None,
               previousTier=previous['tier'] if previous else None)
    reviews.append(row)
    return row

gamja = source('Gamja-tang')
review('KR','WP_D1084',gamja,'감자탕 본문은 밥과 함께 내며 점심 또는 저녁으로 먹고 야식으로도 먹는다고 직접 설명한다. 역사적 인기 서술만으로 현재 빈도를 추정하지 않고 명시된 식사 역할을 채택했다.')
jeyuk = source('제육볶음',lang='ko',notes='조리 절의 대학가·기사식당 판매 문장을 직접 읽음. 성별 선호에 관한 무출처 일반화는 채택하지 않음.')
review('KR','WP5_AS_004',jeyuk,'본문이 제육볶음을 대학가 주변과 기사식당에서 많이 판매한다고 명시한다. 돼지고기 볶음의 일상 외식 맥락을 채택하며 술안주로도 먹는다는 설명을 함께 남긴다.')
tonkatsu = source('Tonkatsu')
review('JP','WP_D010',tonkatsu,'돈카츠를 일본의 인기 요쇼쿠로 설명하고, 보통 밥·미소국·절임과 함께 내는 식사라고 명시한다.','explicit_popular')
okono = source('Okonomiyaki')
review('JP','WP_D008',okono,'정보상자에서 주식으로 분류하고 본문에서 일본 전역에 널리 판매된다고 설명한다. 히로시마·간사이 변형의 지역 차이는 유지한다.')
yakisoba = source('Yakisoba')
review('JP','WP_D650',yakisoba,'현재 서두가 일본 전역에 오래된 야키소바·오코노미야키 식당이 많다고 설명한다. 지역별 볶음면의 일반 외식 맥락을 채택한다.')
mapo = source('Mapo tofu')
review('CN','WP_D014',mapo,'서두가 쓰촨에서 유래한 인기 중국 요리라고 직접 명시하며, 본문이 다른 중국 성의 음식점에서도 판매된다고 설명한다.','explicit_popular')
mala = source('Mala xiang guo')
review('CN','WP_D656',mala,'본문이 가격 접근성과 풍미로 중국 전역에서 인기라고 명시하고, 음식점에서 고객이 재료를 고른 뒤 볶아 주는 방식을 설명한다.','explicit_popular')
hotpot = source('Chongqing hot pot')
review('CN','WP5_AS_031',hotpot,'문화 절은 가족·친구의 공동 식사와 충칭의 대규모 훠궈 음식점 분포를 설명한다. 2019년 식당 수를 현재 수치로 인용하지 않고 지역의 확립된 외식 맥락으로만 사용한다.')
turkey = source('Chiayi turkey rice')
review('TW','WP_D182',turkey,'조리 절이 칠면조를 얹은 밥을 파는 음식점을 현재 대만 전역에서 볼 수 있다고 설명한다. 자이 유래 지역 음식이면서 널리 판매되는 밥 메뉴이므로 기본 후보에 포함한다.')
taiwan = source('Taiwanese cuisine',notes='일반 요리·지역 요리·현대 만두 이용의 관련 단락을 읽었다. 전체 음식 목록을 재감사하지 않았다.')
review('TW','WP_D1114',taiwan,'지역 음식 표는 타이난 기름밥을 인기 있는 밥 요리로 명시한다. 타이난 지역의 식사 후보로 해석하며 대만 전체의 고빈도 소비라고 확대하지 않는다.','explicit_popular')
miquang = source('Mì Quảng','M%C3%AC_Qu%E1%BA%A3ng')
review('VN','WP_D681',miquang,'본문은 중부의 인기 음식이고 이제 전국에서 판매되며 하루 어느 때든 먹는다고 명시한다. 행사 음식만으로 제한하지 않는 식사 근거가 추가 확인됐다.','explicit_popular')
thai = source('Thai cuisine')
review('TH','WP_D228',thai,'한 접시 식사 절에서 카오팟을 태국에서 가장 흔한 밥 요리 중 하나라고 직접 설명한다. 재료별 변형은 기존 부분 구성에 남긴다.')
padang = source('Nasi padang')
review('ID','WP5_AS_036',padang,'본문이 도시 인도네시아 노동자의 점심시간에서 중요한 음식이라고 직접 명시하고, 작은 식당에서 반찬을 골라 주문하는 일상 이용을 설명한다.',confidence='explicit')
soto = source('Soto (food)','Soto_(food)')
review('ID','WP_D035',soto,'본문은 인도네시아 전역의 와룽·노천 식당부터 고급 식당까지 폭넓게 판매되며 보통 밥이나 떡과 함께 먹는다고 명시한다. 일부 지역의 아침식사 역할도 공존한다.')
laksa = source('Laksa')
for country in ['ID','MY','SG']:
    review(country,'WP_D039',laksa,'서두가 인도네시아·말레이시아·싱가포르에서 흔히 제공된다고 명시하며 정보상자는 아침·점심·저녁을 모두 식사 역할로 제시한다.',confidence='explicit')
links.append(dict(foodId='WP_D039',country='SG',sourceId=laksa['id'],url=laksa['url'],paraphraseKo='서두가 싱가포르에서도 흔히 제공되는 락사라고 명시한다.',scopeCheckKo='기존 락사는 특정 국가만의 고정 토핑이 아닌 일반 면·국물의 부분 구성이다. 싱가포르 연결만 추가하며 새 재료나 통과 판정을 추정하지 않는다.'))
chana = source('Chana masala')
for country in ['IN','PK']:
    review(country,'WP_D043',chana,'서두가 인도(특히 북부)와 파키스탄 요리의 주식 메뉴라고 명시하며, 여러 빵과 함께 먹는다고 설명한다.','staple',confidence='explicit')
links.append(dict(foodId='WP_D043',country='PK',sourceId=chana['id'],url=chana['url'],paraphraseKo='문서가 파키스탄에서도 주식 메뉴라고 직접 명시한다.',scopeCheckKo='기존 차나 마살라는 병아리콩·토마토 기반의 일반 구성으로 파키스탄과 모순되는 인도 한정 재료가 없다. 국가 연결만 추가한다.'))
kottu = source('Kottu')
review('LK','WP_D047',kottu,'스리랑카에서 저렴한 한 끼로 발달한 음식이며 현재도 패스트푸드로 자주 만들어 제공한다고 본문이 설명한다. 값싼 식사의 역사와 현재 제공 맥락을 구별해 함께 채택한다.')

# New identities are deliberately few: one everyday Nepalese noodle dish and
# the named pork-chop version of Taiwan's railway boxed meal.
nepal = source('Nepalese cuisine')
chow = source('Chow mein')
bento = source('Taiwan Railway Bento',notes='서두의 철도 도시락 분포·판매량과 재료/배식 단락을 읽음. 재료/배식 절의 인용 부족 경고를 보존한다. 수치는 현재 판매량으로 갱신해 주장하지 않음.')

def ingredient(comp, n, raw, ko, presence, url):
    term_id=f'WP6_AS_T{len(terms)+1:03d}'
    terms.append(dict(id=term_id,nameKo=ko,nameEn=raw,raw=raw,language='en',groupIds=[],conflict=False,translationPending=False))
    return dict(id=f'{comp}_I{n:03d}',termId=term_id,nameKo=ko,nameEn=raw,raw=raw,language='en',presence=presence,role='component',form='문서에 명명된 부분 구성; 세부 원료·배합 미확인',status='new_source_supported_not_independently_reaudited',sourceUrls=[url])

def food(n, ko, en, country, source_urls, components, note, local_names=None):
    fid=f'WP6_AS_{n:03d}'; comp=f'WP6_AS_C{n:03d}'
    ins=[ingredient(comp,i,*args) for i,args in enumerate(components,1)]
    f=dict(id=fid,compositionId=comp,nameKo=ko,nameEn=en,localNames=local_names or [],countries=[country],categories=['noodles'] if country=='NP' else ['rice','meat'],scope=note,ingredients=ins,uncertainties=['완전한 레시피가 아니다. 미기재 재료의 부재나 실제 업소 적합성을 추정하지 않는다.','양념·면/밥 가공제품·반찬 변경·교차접촉·정량·인증 미확인.'],sourceUrls=source_urls,mapQuery=en,identityStatus='new_source_supported',familyId=fid,relationshipIds=[],evaluations={},negativeFindings=[])
    additions.append(f); foods[fid]=f
    return f

f=food(1,'네팔식 차우멘','Nepalese chow mein','NP',[nepal['url'],chow['url']],
       [('noodles','면','core',nepal['url']),('onion','양파','typical',chow['url']),('vegetables','채소','typical',chow['url']),('water buffalo meat','물소고기','typical',chow['url'])],
       '네팔에서 먹는 차우멘의 부분 구성. 물소고기·양파·채소는 often이라고 서술되어 typical로 남기며 모든 변형의 필수 재료로 쓰지 않는다.')
review('NP',f['id'],nepal,'본문이 네팔 가정에서 즐기는 일상 점심 주식으로 차우멘을 직접 설명한다. 별도 차우멘 문서도 네팔의 인기 패스트푸드라고 설명한다.','staple',confidence='explicit')
reviews[-1]['usageEvidence'].append(dict(sourceId=chow['id'],url=chow['url'],paraphraseKo='네팔 절은 차우멘을 현지의 인기 패스트푸드라고 명시한다.',shortQuote='',evidenceType='explicit_popular'))
f=food(2,'대만 철도 돼지고기 도시락','Taiwan Railway pork-chop bento','TW',[bento['url']],
       [('pork chop','포크찹(돼지고기)','core',bento['url']),('rice','쌀밥','core',bento['url']),('braised eggs','조린 달걀','typical',bento['url']),('dried tofu','말린 두부','typical',bento['url']),('dried white radish','말린 흰무','typical',bento['url'])],
       'Taiwan Railway Bento 중 문서가 명시한 pork chop and rice 형태. 모든 철도 도시락이나 모든 대만 도시락의 고정 구성이 아니다.',[dict(text='臺鐵便當',language='zh')])
f['mapQuery']='Taiwan Railway Bento'
f['uncertainties'].append('Wikipedia 재료/배식 단락에 인용 부족 경고가 있다. 독립 재감사를 거친 완전 구성으로 표시하지 않는다.')
for option in ['E001','E002','E003','E004','E005','P001']:
    f['negativeFindings'].append(dict(optionId=option,ingredientIds=[f['ingredients'][0]['id']],reasonKo='문서가 명시한 돼지고기 포크찹 버전의 핵심 돼지고기가 해당 제외 범위와 충돌한다. 일반 도시락 전체에 적용하지 않는다.',scopeEvidenceKo='pork chop은 문서에 명시된 돼지고기이며 육상동물 돼지의 고기이다.'))
review('TW',f['id'],bento,'주요 철도역과 열차에서 제공되는 도시락이며, 본문에 점심·저녁 시간의 배식이 설명된다. 판매량 수치는 과거 문헌의 규모 근거로만 보고 현재 수치로 재인용하지 않는다.',confidence='contextual')

# Sharpen already excluded roles when the source explicitly says breakfast/snack.
danzai = source('Tàⁿ-á-mī','Danzai_noodles',notes='본문은 snack, 정보상자는 main course로 충돌한다. 본문의 간식 설명을 우선하고 점심·저녁 빈도는 미확인으로 보존한다.')
review('TW','WP_D189',danzai,'본문이 타이난에서 먹는 간식으로 명시한다. 정보상자의 주식 표기만으로 일상 점심·저녁이라고 승격하지 않는다.','explicit_snack',False,'snack_dessert_breakfast')
review('TW','WP_D188',taiwan,'지역 음식 표가 밀크피시 죽을 아침식사로 명시한다. 점심·저녁의 별도 근거는 이번 범위에서 확보하지 못했다.','explicit_breakfast',False,'snack_dessert_breakfast')
khaopiak=source('Khao piak sen')
review('LA','WP5_ASX_018',khaopiak,'본문은 흔히 아침식사로 먹는다고 명시한다. 단체 식사로 조리한다는 사실만으로 점심·저녁 기본 후보에 넣지 않는다.','explicit_breakfast',False,'snack_dessert_breakfast')
nangyi=source('Nan gyi thoke')
review('MM','WP5_ASX_026',nangyi,'본문은 아침식사와 낮 간식으로 인기 있다고 설명한다. 점심·저녁에 자주 먹는다는 근거로 바꾸지 않는다.','explicit_snack',False,'snack_dessert_breakfast')

# Prioritized gap checks, retained as evidence of the bounded scan (not full audit).
scan = {}
def audit(country, ids, srcs, reason):
    scan[country]=(ids,srcs,reason)
audit('KR',['WP_D159','WP_D161','WP_D156','WP5_AS_004','WP_D1084'],[source('Sundubu-jjigae'),source('Seolleongtang'),source('Kal-guksu'),jeyuk,gamja], '제육볶음·감자탕을 보강했다. 순두부찌개·설렁탕·칼국수는 식사 형태와 역사·해외 인기·계절성은 읽었으나 이번 읽기만으로 국내 현대 빈도를 포괄하지 않는다. 희귀 죽은 자동 승격하지 않았다.')
audit('JP',['WP_D008','WP_D010','WP_D650','WP_D167','WP_D1096'],[okono,tonkatsu,yakisoba,source('Oyakodon'),source('Hiyashi chūka','Hiyashi_ch%C5%ABka')],'전국 외식 맥락 3개를 보강했다. 오야코돈·히야시추카의 이름과 구성만으로 인기를 보충하지 않았다.')
audit('CN',['WP_D014','WP_D656','WP5_AS_031','WP_D198','WP_D659'],[mapo,mala,hotpot,source('Kung Pao chicken'),source('Red braised pork belly')],'마파두부·마라샹궈·충칭 훠궈의 현재 외식 맥락을 보강했다. 궁바오지딩·홍소육은 탐색 중 명시적 이용 근거를 추가 확보하지 못했다.')
audit('TW',['WP_D182','WP_D1114','WP_D189','WP_D188','WP_D199','WP6_AS_002'],[turkey,taiwan,bento,danzai,source('Xiaolongbao')],'칠면조밥·기름밥을 보강하고 철도 도시락을 추가했다. 샤오룽바오는 대만의 인기 근거가 있어도 개별 문서의 아침·소식 역할과 조율되지 않아 이번에는 새 국가 연결/한 끼 승격을 만들지 않았다.')
audit('VN',['WP_D681','WP_D209'],[miquang,source('Bún chả','B%C3%BAn_ch%E1%BA%A3')],'미꽝은 하루 언제든 먹고 전국 판매된다는 근거를 확보했다. 분짜는 하노이 역사·구성만으로 현재 빈도를 확대하지 않았다.')
audit('TH',['WP_D228'],[thai,source('Thai fried rice')],'카오팟의 흔한 한 접시 식사 서술을 보강했다. 나머지 태국 전체 항목을 재감사하지 않았다.')
audit('ID',['WP5_AS_036','WP_D035','WP_D039'],[padang,soto,laksa],'미확인으로 빠져 있던 나시파당·소토·락사의 식사 근거를 보강했다.')
audit('MY',['WP_D039'],[laksa],'기존 락사의 말레이시아 식사 근거를 보강했다. 새 락사 변형 수를 부풀리지 않았다.')
audit('IN',['WP_D043','WP_D260','WP_D261','WP_D270'],[chana,source('Dal makhani'),source('Palak paneer'),source('Hyderabadi biryani')],'차나 마살라의 주식 진술을 보강했다. 다른 커리·비리야니의 전통/유명함만으로 일상식을 단정하지 않았다.')
audit('LK',['WP_D047','WP_D247','WP_D736'],[kottu,source('Sri Lankan cuisine')],'코투의 저렴한 식사·패스트푸드 제공 맥락을 보강했다. 람프라이스는 큰 모임, 폴로티는 빵/곁들임 역할이 남아 기본 후보로 확대하지 않았다.')
audit('SG',['WP_D039'],[laksa],'락사가 싱가포르에서도 흔히 제공된다는 명시적 근거로 기존 기록의 국가 연결만 추가했다.')
audit('PH',['WP5_ASX_011'],[source('Tinola'),source('Filipino cuisine')],'티놀라 본문은 보통 흰밥과 함께 main course(메인 요리)로 제공한다고 설명한다. 이는 제공 형태이며 staple(일상 주식) 또는 현지에서 흔히 먹는다는 진술은 아니다. 주식이라는 번역은 부정확해 수정하고, 일반 이용 근거 미확인 상태를 유지했다.')
audit('KH',['WP5_ASX_012','WP5_ASX_013','WP5_ASX_014','WP5_ASX_015'],[source('Cambodian cuisine')],'이미 포함된 인기 커리·국수 범위를 재확인했다. 일반 soup-pot 식당이 흔하다는 설명만으로 새로운 특정 요리를 선정하지 않았다.')
audit('LA',['WP5_ASX_018','WP_D229'],[khaopiak,source('Lao cuisine'),source('Larb')],'카오피악센의 아침 역할을 명확히 했다. 라프의 국민 음식·문화적 상징만으로 점심·저녁 빈도를 확정하지 않았다.')
audit('MM',['WP5_ASX_024','WP5_ASX_026'],[source('Burmese cuisine'),nangyi],'난지토의 아침/간식 역할을 분명히 했다. 온노카우스웨는 국가 요리 문서의 구성만 확인됐고 개별 문서 경로가 읽히지 않아 유지했다.')
audit('NP',['WP6_AS_001','WP5_ASX_030'],[nepal,chow],'네팔 가정의 일상 점심과 현지 패스트푸드라는 직접 근거가 있는 차우멘 1개만 추가했다. 네팔 투크파의 섭취 빈도는 추가 확정하지 않았다.')
audit('BD',['WP5_ASX_032'],[source('Bangladeshi cuisine'),source('Machher jhol')],'마체르 졸이 밥과 먹는 생선 커리이고 방글라데시 문화권에 속한다는 사실을 확인했다. 가정용 생선 종류 설명을 음식의 전국적 인기와 혼동하지 않아 변경하지 않았다.')
audit('PK',['WP_D043','WP5_ASX_034','WP5_ASX_035'],[chana,source('Pakistani cuisine')],'차나 마살라를 주식으로 직접 명명한 근거로 기존 음식의 파키스탄 연결을 추가했다. 일반 스튜/커리류의 설명만으로 새 음식 여러 개를 만들지 않았다.')
audit('MN',['WP5_ASX_037','WP5_ASX_038','WP5_ASX_039','WP5_ASX_040'],[source('Mongolian cuisine')],'농촌 삶은 양고기·도시 부즈의 일반 이용은 이미 반영돼 있다. 빵·유제품을 점심·저녁 완성 메뉴로 부풀리지 않았다.')
audit('BT',['WP5_ASX_042','WP5_ASX_043','WP5_ASX_044','WP5_ASX_045'],[source('Bhutanese cuisine')],'자샤마루·팍샤파 등 명명과 구성은 읽었으나 각 음식의 빈도 근거가 부족하다. 에마다치·달밧의 이미 포함된 보편성을 다른 음식에 전이하지 않았다.')
source('Turkey rice',status='unavailable',notes='영문 Turkey_rice 경로는 cache miss. 이후 별도 Chiayi_turkey_rice 문서의 실제 본문으로 대체 확인했다.')
source('Ohn no khao swe',status='unavailable',notes='개별 문서 경로 cache miss. 국가 요리 문서의 구성 설명으로 식사 빈도를 추정하지 않았다.')
source('Ohn no khaukswe',status='unavailable',notes='대체 영문 경로 역시 cache miss. 미확인 유지.')
for s in sources:
    if s['title'] in {'Oyakodon','Hiyashi chūka','Kung Pao chicken','Red braised pork belly','Dal makhani','Palak paneer'}:
        s['status']='relevant_text_not_verified'
        s['notesKo']='문서 열기/문서 내 검색은 했으나 이번 반환 결과에서 채택할 일상식 관련 본문을 직접 읽지 못했다. 확인된 사실 출처나 완독 건수로 세지 않는다.'

audits=[]
for country in countries:
    ids, srcs, reason=scan[country]
    changed=[r for r in reviews if r['country']==country]
    prior=[r for r in fifth['reviews'] if r['country']==country]
    audits.append(dict(country=country,scope='prioritized_candidate_scan_not_full_reaudit',consideredFoodIds=ids,sourceIds=[s['id'] for s in srcs],
                       previousAll=len(prior),previousEveryday=sum(r['include'] for r in prior),
                       changedFoodIds=[r['foodId'] for r in changed],
                       promotedExisting=sum(r['include'] and r['previousInclude'] is False for r in changed),
                       newIncludedAssociations=sum(r['include'] and r['previousInclude'] is None for r in changed),
                       reasonKo=reason))

data=dict(region='Asia final everyday meal enrichment',date='2026-11-03',countries=countries,
          baselineSha256=hashlib.sha256(BASE.read_bytes()).hexdigest(),fifthOverlaySha256=hashlib.sha256(FIFTH.read_bytes()).hexdigest(),
          sources=sources,reviews=reviews,countryAssociationAdditions=links,countryAudit=audits,familyRelationships=[],
          policyNotesKo=['Wikipedia의 전통·국민 음식·유래만으로 일상 점심/저녁에 넣지 않는다.','전국 공통 인기와 지역의 확립된 외식 이용은 구분하고 후자는 contextual로 남긴다.','기존 식이·재료·감사 보류는 수정하지 않는다. 새 기록의 typical·선택 원료로 제외 판정을 만들지 않는다.','이번은 20개국 우선 후보 탐색 1회이며 전체 음식의 전수 재감사가 아니다.'])
(OUT/'asia_review.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
(OUT/'asia_additions.json').write_text(json.dumps(dict(region='Asia final everyday meal enrichment',foods=additions,terms=terms),ensure_ascii=False,indent=2)+'\n')
print(json.dumps(dict(reviews=len(reviews),promotedExisting=sum(r['include'] and r['previousInclude'] is False for r in reviews),newIncludedAssociations=sum(r['include'] and r['previousInclude'] is None for r in reviews),newFoods=len(additions),newCountryLinks=len(links),roleClarifications=sum(not r['include'] for r in reviews),sources=len(sources),countries=len(audits)),ensure_ascii=False))
