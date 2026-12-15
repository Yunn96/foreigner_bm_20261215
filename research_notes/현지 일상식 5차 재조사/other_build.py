import json
from pathlib import Path

ROOT = Path('/Users/jeongyun_shin/foreigner_bm')
OUT = Path(__file__).parent
base = json.loads((ROOT/'mvp/food-roulette/public/data/catalog.json').read_text())
countries = 'LB IR MA ET NG GH EG ZA MX BR PE AR US AU NZ'.split()
foods = {f['id']: f for f in base['foods']}
sources = []

def source(title, path=None, note='Wikipedia 본문 중 해당 주장에 필요한 부분 직접 확인. 전체 문서 전수 검독이나 원 인용자료 독립 검증은 아님.', status='read'):
    url = 'https://en.wikipedia.org/wiki/' + (path or title.replace(' ', '_'))
    sid = 'OT5_S%03d' % (len(sources)+1)
    sources.append(dict(id=sid,url=url,title=title,accessed='2026-11-03',status=status,notesKo=note))
    return sid

cuisines = ['Lebanese cuisine','Iranian cuisine','Moroccan cuisine','Ethiopian cuisine','Nigerian cuisine','Ghanaian cuisine','Egyptian cuisine','South African cuisine','Mexican cuisine','Brazilian cuisine','Peruvian cuisine','Argentine cuisine','American cuisine','Australian cuisine','New Zealand cuisine']
cs = {c:source(t) for c,t in zip(countries,cuisines)}
extra = {}
for title,path in [
    ('Manakish',None),('Falafel',None),('Shawarma',None),('Kibbeh',None),
    ('Ghormeh sabzi',None),('Jujeh kabab',None),('Shiro (food)','Shiro_(food)'),
    ('Egusi','Egusi_soup'),('Eba',None),('Amala (food)','Amala_(food)'),('Moin moin',None),('Ewa aganyin',None),
    ('Waakye',None),('Red red',None),('Koshary',None),('Hawawshi',None),
    ('Gatsby (sandwich)','Gatsby_(sandwich)'),('Vetkoek',None),('Bunny chow',None),
    ('Torta',None),('Feijoada (Brazilian dish)','Feijoada_(Brazilian_dish)'),
    ('Picanha',None),('Ají de gallina','Aj%C3%AD_de_gallina'),('Ceviche',None),
    ('Choripán','Chorip%C3%A1n'),('Milanesa',None),('Hamburger',None),('Hot dog',None),
    ('Fried chicken',None),('New York–style pizza','New_York%E2%80%93style_pizza'),
    ('Cheesesteak',None),('Clam chowder',None),('Red beans and rice',None),('Chicken and dumplings',None),
    ('Chicken parmesan','Chicken_parmigiana'),('Tagine',None),('Harira',None),('Bissara',None),
    ('Baghali polo',None),('Zereshk polo',None),('Couscous',None),('Kenkey',None),
]: extra[title] = source(title,path)
for title,path,why in [
    ('Prato feito','Prato_feito','영문 문서 Cache miss. 포르투갈어 공개 문서도 Cache miss. 명칭·레시피 신규 입장 보류.'),
    ('Adas polo','Adas_polo','404. 현재 일상식 근거 미확인.'),
    ('Ampesi','Ampesi','429. 우회하지 않음. Ghanaian cuisine의 별도 공개 문서 내용만 사용.'),
    ('Djaj mqalli','Djaj_mqalli','Cache miss. 일반 닭 타진 문구를 이 명명 변형의 빈도로 대체하지 않음.'),
    ('Sopa de fideo','Sopa_de_fideo','Timeout. 현재 일상식 근거 미확인.'),
]: source(title,path,why,'unavailable')

def evidence(sid, text, kind='explicit_popular'):
    return dict(sourceId=sid,url=next(s['url'] for s in sources if s['id']==sid),paraphraseKo=text,shortQuote='',evidenceType=kind)

reviews = {}
for f in foods.values():
    for c in f['countries']:
        if c not in countries: continue
        cats=set(f['categories'])
        tier='usage_unverified'
        reason='5차에서 일상 점심·저녁 이용 근거를 확보하지 못함. 희귀하거나 현지인이 먹지 않는 음식이라는 판정은 아님.'
        if cats & {'dessert','confection','cookie','biscuit','cake','sweet','meringue','iced','frozen'}:
            tier='snack_dessert_breakfast';reason='기존 감사 데이터의 과자·디저트 분류. 단독 점심·저녁 기본 후보에서 분리; 현재 인기도는 미판정.'
        elif cats & {'condiment','dip','sauce','relish','spread','side','side dish','vegetable_side','starter'}:
            tier='side_or_component';reason='기존 감사 데이터의 소스·곁들임·전채 분류. 완성 식사로서의 별도 이용 근거 미확보.'
        elif cats & {'ceremonial','festival','festive','religious_tradition'}:
            tier='regional_specialty';reason='기존 감사의 행사·특정 전통 맥락. 평상시 점심·저녁 빈도는 별도 미확인.'
        reviews[c,f['id']]=dict(country=c,foodId=f['id'],include=False,tier=tier,mealRoles=[],usageEvidence=[],reasonKo=reason,confidence='unverified')

def accept(c,fid,sid,text,kind='explicit_popular',roles=None,confidence='explicit',serving=None):
    reviews[c,fid]=dict(country=c,foodId=fid,include=True,tier='everyday_meal',mealRoles=roles or ['lunch','dinner','main'],usageEvidence=[evidence(sid,text,kind)],reasonKo='일반 식사 후보로 채택. 명시된 문화권·이용 맥락에 한정하며 개인별·지역별 실제 섭취 빈도 수치는 아님.',confidence=confidence)
    if serving: reviews[c,fid]['servingNoteKo']=serving

def reject(c,fid,sid,text,tier='side_or_component',kind='meal_context'):
    reviews[c,fid].update(include=False,tier=tier,mealRoles=['side'] if tier=='side_or_component' else [],usageEvidence=[evidence(sid,text,kind)],reasonKo='이용 맥락은 확인했으나 일반 점심·저녁의 독립 메뉴 기준과 구별함.',confidence='explicit')

# Lebanese dishes: meal-size street food and substantial shared plates; dips stay separate.
accept('LB','WP_D094',cs['LB'],'인기 있는 렌틸·쌀 요리로, 샐러드나 레바논 빵과 함께 먹는다고 명시.')
accept('LB','WP_D096',extra['Manakish'],'레반트에서 인기 있고 아침 또는 점심에 제공한다고 명시.',roles=['lunch','main'])
accept('LB','WP_D414',extra['Falafel'],'중동 전역에서 인기 있는 길거리 음식으로 설명하며 레반트 조합을 구분.',roles=['lunch','dinner','substantial_shared_meal'],confidence='contextual',serving='빵·채소와 곁들인 식사 또는 충분한 양의 공동 식사로 선택. 낱개 튀김이 완전한 한 끼라는 뜻은 아님.')
accept('LB','WP_D417',cs['LB'],'레반트에서 가장 인기 있는 음식 중 하나라고 명시하며 빵·요구르트 등의 접시 구성을 설명.',roles=['lunch','dinner','main'],confidence='contextual')
accept('LB','WP_D1247',extra['Shawarma'],'인기 길거리 음식이라는 범위에 기존 감사된 레바논 샌드위치형을 연결.',confidence='contextual')
accept('LB','WP_D095',extra['Kibbeh'],'레바논에서 인기 있는 구운형·요구르트형을 명시. 일반 음식군의 모든 변형 빈도를 뜻하지 않음.',roles=['lunch','dinner','substantial_shared_meal'],confidence='contextual')
for fid in ['WP_D093','WP_D415','WP_D413','WP_D421']:
    reject('LB',fid,cs['LB'],'전형적인 메제의 샐러드·딥 구성으로 명시. 단독 한 끼로 승격하지 않음.')

# Iran: ordinary national lunch patterns alone cannot prove each named stew frequent.
accept('IR','WP_D097',extra['Ghormeh sabzi'],'매우 흔히 제공되는 이란 스튜라고 직접 명시.',kind='explicit_common')
accept('IR','WP_D434',cs['IR'],'이란에서 가장 흔한 음식 중 하나라고 명시하며 쌀·빵을 곁들인 케밥 식사로 설명.',kind='explicit_common')
reject('IR','WP_D429',extra['Baghali polo'],'결혼식과 노루즈 음식 맥락을 명시. 그 사실만으로 평일 섭취 빈도를 확정하지 않음.','regional_specialty','traditional_only')
reject('IR','WP_D893',extra['Zereshk polo'],'전국적 확산·인기와 함께 가족 축하·격식 식사의 주식이라고 명시. 평상시 점심·저녁 빈도는 별도 미확인.','regional_specialty','traditional_only')
reject('MA','WP_D102',extra['Harira'],'인기 전채·가벼운 간식이며 주로 라마단에 제공한다고 명시. 연중 조리 가능과 일상 본식 빈도를 구별.','side_or_component')

# Ethiopian shared platter counts as a meal; standalone injera remains a component.
accept('ET','WP_D105',extra['Shiro (food)'],'에티오피아·에리트레아의 주식이며 점심·저녁에 인제라 또는 키차 위에 먹는 스튜라고 명시.',kind='staple')
accept('ET','WP_D1267',cs['ET'],'인제라와 여러 와트로 구성한 전형적 에티오피아 식사라고 명시.',kind='explicit_common',roles=['lunch','dinner','substantial_shared_meal'],confidence='contextual')
reject('ET','WP_D101',cs['ET'],'스튜·반찬을 집어 먹는 주식 빵. 베야이네투 등 완성 식사와 별개 추첨권으로 중복하지 않음.')
reject('ET','WP_D107',cs['ET'],'종교 단식을 끝낼 때 인기 있는 요리라는 맥락. 평상시 섭취 빈도의 근거로 사용하지 않음.','regional_specialty','traditional_only')
reject('ET','WP_D464',cs['ET'],'현대에도 특별한 행사·휴일을 기념해 준비한다는 맥락. 흔한 육류 종류라는 문구와 음식 자체의 빈도를 구별.','regional_specialty','traditional_only')

accept('NG','WP_D478',extra['Egusi'],'서아프리카에서 매우 인기 있는 수프이고 나이지리아 전역의 이용을 설명. 별도 나이지리아 문서의 아말라·에바 등 곁들임 식사와 연결.',confidence='contextual',serving='에바·아말라·얌 등과 먹는 식사; 곁들임의 추가 재료는 미확인.')
accept('NG','WP_D951',cs['NG'],'남서부 요루바인들에게 인기 있는 수프로 명시. 기존 국·주식 조합 맥락에 한정.',confidence='contextual',serving='아말라·스튜 등을 곁들인 식사로 주문 여부 확인.')
accept('NG','WP_D483',extra['Eba'],'나이지리아의 주식이며 진한 국·스튜와 자주 먹는다고 명시.',kind='staple',roles=['lunch','dinner','staple'],serving='에바 단독이 아니라 국·스튜와 곁들여 먹는 식사. 국의 식이조건을 별도로 확인해야 함.')
accept('NG','WP_D482',extra['Amala (food)'],'에웨두·그베기리 등 국과 먹는 인기 주식 곁들임이라고 명시.',roles=['lunch','dinner','staple'],serving='아말라와 국의 조합으로 안내. 국은 원본 재료에 합성하지 않음.')
accept('NG','WP_D112',cs['NG'],'바비큐 꼬치로 설명하며 전국에서 쉽게 찾을 수 있다고 명시.',kind='explicit_common',roles=['lunch','dinner','substantial_shared_meal'],confidence='contextual')
reject('NG','WP_D113',extra['Moin moin'],'널리 먹지만 확인 위치는 볶음밥·생선과 곁들인 콩 푸딩. 단독 점심·저녁 메뉴 근거는 따로 미확인.')
reject('NG','WP_D475',extra['Ewa aganyin'],'여러 주의 주식이지만 특히 아침 식사로 설명. 점심·저녁 우선 목록의 빈도 근거는 미확인.','snack_dessert_breakfast')
reject('NG','WP_D476',cs['NG'],'흔한 아침 식사라고 명시. 점심·저녁 기본 목록과 분리.','snack_dessert_breakfast')

accept('GH','WP_D115',extra['Waakye'],'아침이나 점심으로 흔히 먹는다고 명시.',kind='explicit_common',roles=['lunch','main'])
accept('GH','WP_D492',cs['GH'],'인기 있는 콩·생선 스튜로 튀긴 플랜틴 등과 먹는다고 명시.')
accept('GH','WP_D497',cs['GH'],'북부 다가바 사람들의 주식이라고 명시.',kind='staple',roles=['lunch','dinner','staple'],serving='국·소스와 곁들인 주식 선택. 반주식의 재료는 별도 확인.')
accept('GH','WP_D960',cs['GH'],'다그본과 북부 여러 지역에서 널리 먹으며 고추·양파와 먹는다고 명시.',kind='explicit_common',roles=['lunch','dinner','staple'])
for fid,text in [
 ('WP_D122','주식 항목에서 국·스튜와 먹는 가의 식사로 설명.'),
 ('WP_D959','주식 항목에서 국·스튜와 먹는 에웨의 식사로 설명.'),
 ('WP_D493','주식 항목에서 고기를 넣은 땅콩 수프와 보통 제공한다고 설명.'),
 ('WP_D477','주식 항목에서 땅콩·팜넛 수프와 자주 먹는 쌀볼로 설명.'),
 ('WP_D495','주식 항목에서 고추·정어리 또는 달걀을 곁들이는 밥으로 설명.'),
]: accept('GH',fid,cs['GH'],text,kind='staple',roles=['lunch','dinner','staple'],confidence='contextual',serving='본문이 설명한 국·소스·반찬과 먹는 식사 맥락. 주식 원본의 재료표에 곁들임을 확정 재료로 합치지 않음.')
reject('GH','WP_D961',cs['GH'],'본문이 명시적으로 side dish라 부르며 항상 국을 곁들인다고 설명. 완성 식사의 별도 재료 모델 필요.')
reject('GH','WP_D962',cs['GH'],'생선 스튜를 곁들이는 side dish로 설명. 단독 메뉴보다 조합 식사 모델을 우선.')

accept('EG','WP_D104',extra['Koshary'],'이집트의 널리 인기 있는 길거리 음식·주식이라고 명시.',kind='staple')
accept('EG','WP_D117',cs['EG'],'이집트 주식이며 빵과 함께 먹는다고 명시. 아침으로만 제한된다고 추정하지 않음.',kind='staple',roles=['lunch','dinner','staple'],serving='빵을 곁들이는 식사. 빵 재료는 실제 선택을 확인.')
accept('EG','WP_D501',cs['EG'],'인기 있는 요리이며 쌀과 닭고기를 곁들이는 예를 명시.',serving='쌀·단백질 반찬을 실제로 곁들이는지 확인.')
accept('EG','WP_D118',extra['Hawawshi'],'가정에서 흔히 만들고 식당에서 테이크아웃으로도 제공한다고 명시.',kind='explicit_common')
reject('EG','WP_D449',extra['Bissara'],'주로 빵 딥·아침·메제로 먹고 점심·저녁은 드문 경우라고 명시.','snack_dessert_breakfast')
reject('EG','WP_D975',cs['EG'],'이드 알 아드하 등 축제 식사로 설명.','regional_specialty','traditional_only')
reject('EG','WP_D504',cs['EG'],'샴 엔네심 축제의 음식으로 설명.','regional_specialty','traditional_only')

accept('ZA','WP_D997',cs['ZA'],'모든 주에서 인기 있는 길거리 식사라고 명시.')
accept('ZA','WP_D526',extra['Gatsby (sandwich)'],'웨스턴케이프에서 인기 있고 여럿이 나누어 먹는 큰 샌드위치라고 명시.',roles=['lunch','dinner','substantial_shared_meal'])
accept('ZA','WP_D517',extra['Vetkoek'],'남아공의 많은 사람들에게 인기 있는 식사이며 노점·테이크아웃점에서 판매한다고 명시.',serving='속을 채운 식사형 여부 확인. 단맛 소를 포함한 모든 변형을 동일하게 보지 않음.')

accept('MX','WP_D531',cs['MX'],'최상위 인기 길거리 음식으로 설명하며 주로 정오 이전이나 늦은 저녁에 먹는다고 명시.',roles=['dinner','main'],serving='여러 개를 먹는 늦은 저녁 식사 후보. 문서는 정오의 주된 comida와 구별함.')

accept('BR','WP_D128',extra['Feijoada (Brazilian dish)'],'인기 있는 브라질 요리로 명시하고 쌀·채소 등 곁들임을 설명.')
for fid,text in [
 ('WP_D559','Popular dishes 절에서 남부의 아로스 카헤테이루를 명명하고 고기·밥 조합을 설명.'),
 ('WP_D1017','Popular dishes 절에서 여러 주의 갈리냐다를 명명하고 닭·밥 구성을 설명.'),
 ('WP_D1018','Popular dishes 절에서 상파울루 비라두의 한 접시 구성을 설명.'),
 ('WP_D1023','Popular dishes 절에서 파라나 바헤아두 고기 스튜를 설명.'),
]: accept('BR',fid,cs['BR'],text,confidence='contextual')
reject('BR','WP_D551',cs['BR'],'카사바 가루 accompaniment/condiment로 명시. 단독 점심·저녁 메뉴와 구별.')

accept('PE','WP_D133',cs['PE'],'현지 주식이라고 명시하며 쌀을 곁들인 볶음 요리로 설명.',kind='staple')
accept('PE','WP_D1035',cs['PE'],'페루에서 가장 많이 소비되는 음식 중 하나이며 감자·샐러드와 제공한다고 명시.',kind='explicit_common')
accept('PE','WP_D570',cs['PE'],'페루에서 인기 있는 볶음밥이라고 명시.')
accept('PE','WP_D560',extra['Ají de gallina'],'인기 있는 페루 컴포트 푸드인 닭 스튜라고 명시.')
accept('PE','WP_D562',cs['PE'],'리마에서 인기 있는 카우사 리메냐라고 명시.',confidence='contextual',serving='차가운 감자 요리의 실제 속과 제공량 확인. 전채 크기일 수 있음.')
accept('PE','WP_D561',cs['PE'],'길거리 상인들이 흔히 판매하고 식당에서도 찾을 수 있는 꼬치로 설명.',kind='explicit_common',roles=['lunch','dinner','substantial_shared_meal'],confidence='contextual')
accept('PE','WP_D132',extra['Ceviche'],'짧게 재운 현대 페루형이 페루와 해외에서 인기를 얻었다고 명시. 독점적 기원 주장과 분리.',confidence='contextual')
reject('PE','WP_D134',cs['PE'],'여러 계층에 인기 있는 감자 요리라는 근거는 있으나 이번 위치로 독립 점심·저녁의 제공량을 확정하지 않음.')

for fid,text in [
 ('WP_D577','점심에 인기 있는 식당의 흔한 minutas로 밀라네사를 명시.'),
 ('WP_D582','Popular short-order dishes 절의 빠른 식사 메뉴로 레부엘토 그라마호를 명시.'),
 ('WP_D579','점심 식당의 흔한 샌드위치에 판 데 미가를 명시.'),
 ('WP_D1051','가장 흔한 샌드위치 중 밀라네사형을 명시.'),
 ('WP_D1339','Popular short-order dishes 절의 빠른 식사 메뉴로 완두콩 오믈렛을 명시.'),
]: accept('AR',fid,cs['AR'],text,kind='explicit_common',confidence='contextual')
accept('AR','WP_D575',extra['Choripán'],'아르헨티나에서 인기 있는 구운 초리소 샌드위치라고 명시.')
reject('AR','WP_D1340',cs['AR'],'인기 있지만 between-meals 접시 모음으로 명시.','snack_dessert_breakfast')

accept('US','WP_D143',extra['Clam chowder'],'미국 전역 식당에서 흔히 제공한다고 명시.',kind='explicit_common',serving='그릇 크기·빵·곁들임 등 식사 제공 형태는 확인 필요.')
accept('US','WP_D592',extra['Red beans and rice'],'가정과 식당 모두 흔하며 월요일 점심·저녁 메뉴로 계속 제공한다고 명시.',kind='explicit_common')
accept('US','WP_D1352',extra['Chicken and dumplings'],'미국 남부·중서부에서 흔한 인기 컴포트 푸드라고 명시.')
accept('US','WP_D589',cs['US'],'루이지애나의 새우 검보가 인기 케이준·크레올 요리라고 명시. 일반 검보군의 모든 변형 빈도로 확대하지 않음.',confidence='contextual')

for fid,text in [
 ('WP_D147','미트파이가 베이커리·밀크바·주유소에서 흔히 보이는 테이크아웃이라고 명시.'),
 ('WP_D606','대표 테이크아웃인 딤심을 피시앤칩스점에서 찾는다고 명시.'),
 ('WP_D1072','소시지롤이 여러 일상 판매처에서 흔히 보인다고 명시.'),
 ('WP_D1073','호주식 버거를 피시앤칩스점의 통상 메뉴로 설명.'),
 ('WP_D1074','스테이크 샌드위치를 피시앤칩스점의 통상 메뉴로 설명.'),
 ('WP_D1308','대표 테이크아웃 치코롤을 피시앤칩스점에서 찾는다고 명시.'),
]: accept('AU',fid,cs['AU'],text,kind='explicit_common',confidence='contextual')
accept('AU','WP_D607',cs['AU'],'호주 케밥점에서 흔한 고기·칩·소스 접시라고 명시.',kind='explicit_common')
accept('AU','WP_D615',extra['Chicken parmesan'],'호주 전역에서 정기적으로 본식으로 제공되며 펍 음식의 주식이라고 명시.',kind='staple')
accept('AU','WP_D614',cs['AU'],'지역 행사에서 흔한 소시지 시즐이며 가벼운 점심으로도 먹는다고 명시.',kind='explicit_common',roles=['lunch','main'],confidence='contextual')
accept('AU','WP_D1071',cs['AU'],'테이크아웃의 통상 판매처인 피시앤칩스점과 대표 음식 맥락.',kind='explicit_common',confidence='contextual')
accept('NZ','WP_D147',cs['NZ'],'전국적으로 여전히 인기 있는 전통 테이크아웃 요리로 미트파이를 명시.')

association_additions=[]
for c,sid,text in [('NZ',cs['NZ'],'뉴질랜드의 주식 테이크아웃 식사이며 수십 년간 인기라고 직접 명시.'),('ZA',cs['ZA'],'피시앤칩스가 남아공에서도 인기 있고 노점·차량 판매를 포함한다고 명시.')]:
    accept(c,'WP_D1071',sid,text,kind='staple' if c=='NZ' else 'explicit_popular')
    association_additions.append(dict(foodId='WP_D1071',country=c,sourceId=sid,url=next(s['url'] for s in sources if s['id']==sid),paraphraseKo=text,scopeCheckKo='기존 감사 구성은 일반 생선·튀김 반죽·칩이며 호주 고유 생선종이나 양념을 필수로 삼지 않는다. 새 국가 근거만 추가하고 재료·과거 보류 상태는 변경하지 않는다.'))

newfoods=[]
terms=[]
termmap={}
def term(raw,ko):
    if raw not in termmap:
        tid='WP5_OT_T%03d'%(len(terms)+1);termmap[raw]=tid
        terms.append(dict(id=tid,nameKo=ko,nameEn=raw,raw=raw,language='en',groupIds=[],conflict=False,translationPending=False))
    return termmap[raw]

def newfood(ko,en,c,sids,ingredients,usage,kind='explicit_popular',family=None,roles=None,scope='',confidence='explicit'):
    num=len(newfoods)+1;fid='WP5_OT_%03d'%num;cid='WP5_OT_C%03d'%num
    urls=[next(s['url'] for s in sources if s['id']==sid) for sid in sids]
    rows=[];neg={}
    for raw,k,presence,exclude in ingredients:
        iid='WP5_OT_I%04d'%(sum(len(f['ingredients']) for f in newfoods)+len(rows)+1)
        rows.append(dict(id=iid,termId=term(raw,k),nameKo=k,nameEn=raw,raw=raw,language='en',presence=presence,role='article-described component',form='기사에 명시된 수준; 미기재 하위 성분 미확인',status='new_source_supported_not_independently_reaudited',sourceUrls=urls))
        if presence=='core':
            for oid in exclude: neg.setdefault(oid,[]).append(iid)
    f=dict(id=fid,compositionId=cid,nameKo=ko,nameEn=en,localNames=[],countries=[c],categories=['main'],scope=scope or 'Wikipedia가 기술한 명명 조리형의 부분 구성. 전체 음식군·모든 업소 레시피를 뜻하지 않음.',ingredients=rows,uncertainties=['미기재 조리유·소스·반죽·육수·복합재료 하위 구성','종류·대체재·곁들임·실제 주문 구성과 양','교차접촉·인증·임상 조건·실제 식당 판매와 지도 검색 결과 미검증'],sourceUrls=urls,mapQuery=en,identityStatus='new_source_supported',familyId=family or fid,relationshipIds=[],evaluations={},negativeFindings=[dict(optionId=o,ingredientIds=ids,reasonKo='이 기록의 명시된 핵심 동물성 재료와 제외 조건의 충돌만 기록. 전체 적합·부재·안전 판정 아님.') for o,ids in neg.items()])
    newfoods.append(f);accept(c,fid,sids[0],usage,kind,roles,confidence)
    return fid

meat=['E001','E002','E003','E004','E005'];beef=meat+['P002'];dairy=['E001','E004'];egg=['E001','E003']
newfood('모로코 양고기·채소 타진','Moroccan lamb and vegetable tagine','MA',[cs['MA'],extra['Tagine']],[('lamb','양고기','core',meat),('vegetables','채소','core',[])],'전형적 점심은 타진이며 양고기를 보통 채소와 타진으로 먹는다고 명시.','explicit_common',scope='Moroccan cuisine가 기술한 양고기+채소형. 모든 타진을 양고기 포함으로 처리하지 않는다.')
newfood('모로코 닭고기 타진','Moroccan chicken tagine','MA',[cs['MA'],extra['Tagine']],[('chicken','닭고기','core',meat),('vegetables','채소','typical',[])],'전형적 점심 타진에 닭을 흔히 사용한다고 명시.','explicit_common',scope='일반 닭고기 타진형. 기존 Djaj mqalli의 고정 양념·명칭과 동일하다고 단정하지 않음.')
newfood('피카냐 구이','Picanha barbecue','BR',[extra['Picanha'],cs['BR']],[('beef','소고기','core',beef)],'브라질에서 인기를 얻은 소고기 부위이며 슈하스카리아·호지지우 식당에서 인기라고 명시.',scope='피카냐를 제공하는 바비큐 식사 선택. 소금·기름·양념을 출처 없이 채우지 않음.')
newfood('아르헨티나 소갈비 아사도','Argentine beef rib asado','AR',[cs['AR']],[('beef ribs','소갈비','core',beef)],'구운 고기가 주식이고 소갈비가 특히 흔하며 일요일 가족 점심의 주요 메뉴라고 명시.','staple',roles=['lunch','dinner','substantial_shared_meal'],scope='아르헨티나 아사도 중 명시된 소갈비 조리형. 모든 아사도의 고기종을 동일하게 하지 않음.')
newfood('미국식 고기 햄버거','Hamburger','US',[extra['Hamburger'],cs['US']],[('ground meat','다진 고기','core',meat),('bread roll','빵 롤','core',[]),('beef','소고기','typical',[]),('lettuce','양상추','optional',[]),('tomato','토마토','optional',[]),('cheese','치즈','optional',[])],'가정에서 흔히 만들고 패스트푸드 주식인 고기 패티 버거로 명시.','staple',scope='본문의 고기 패티형 hamburger. 채식 버거·생선 버거 등 별도 조리형까지 이 핵심 고기 구성을 강제하지 않음.')
newfood('미국식 핫도그','Hot dog','US',[extra['Hot dog']],[('sausage','소시지','core',meat),('bun','번','core',[]),('mustard','머스터드','optional',[]),('ketchup','케첩','optional',[])],'미국에서 인기 길거리 음식으로 발전해 전국적으로 보편화되었다고 명시.','explicit_common',scope='돼지·소·닭·칠면조 또는 그 조합의 고기 소시지를 든 번이라는 본문 구성. 특정 고기종은 확정하지 않으며 식물성 대체 소시지형은 포함하지 않음.')
newfood('미국 남부 프라이드치킨','Southern fried chicken','US',[extra['Fried chicken']],[('chicken','닭고기','core',meat),('seasoned flour or batter','양념 가루 또는 튀김 반죽','core',[])],'미국 남부의 일상식으로 정착했고 일요일 저녁의 선호 메뉴로 계속 꼽힌다고 명시.','explicit_common',scope='Southern fried chicken 문서의 닭 조각 튀김. 가루/반죽은 대안 문구 그대로이며 모두 동시에 포함한다고 해석하지 않음.')
newfood('뉴욕식 피자','New York-style pizza','US',[extra['New York–style pizza']],[('pizza dough','피자 반죽','core',[]),('tomato sauce','토마토 소스','core',[]),('mozzarella','모차렐라','core',dairy)],'뉴욕권에서 주류로 먹고 미국 전역에서 인기 있는 테이크아웃 조각 피자라고 명시.',scope='문서의 토마토 소스·모차렐라 기본 토핑형. 모든 추가 토핑이나 치즈 없는 변형을 합산하지 않음.')
newfood('필리 치즈스테이크','Philly cheesesteak','US',[extra['Cheesesteak']],[('beefsteak','소고기 스테이크','core',beef),('cheese','치즈','core',dairy),('hoagie roll','호기 롤 빵','core',[])],'필라델피아의 인기 지역 패스트푸드이자 본식 샌드위치라고 명시.')
newfood('멕시코 토르타 샌드위치','Mexican torta sandwich','MX',[extra['Torta'],cs['MX']],[('white sandwich roll','흰 샌드위치 롤빵','core',[]),('avocado','아보카도','optional',[]),('chili pepper','고추','optional',[]),('tomato','토마토','optional',[]),('onion','양파','optional',[])],'멕시코 전역에서 인기 있고 점심 휴식·점심·저녁에 먹을 수 있다고 명시.',scope='Torta의 Mexico sandwich 절만 사용. 속재료는 여러 명명 변형으로 갈리므로 고기·햄·달걀을 모든 토르타의 필수 재료로 합산하지 않음.')
newfood('호주식 스시 핸드롤','Australian sushi hand roll','AU',[cs['AU']],[('nori','김','typical',[]),('teriyaki chicken','데리야키 닭고기','optional',[]),('tuna','참치','optional',[]),('salmon','연어','optional',[]),('avocado','아보카도','optional',[])],'널리 먹는 테이크아웃이며 저렴한 점심으로 대중화된 큰 핸드롤이라고 명시.','explicit_common',roles=['lunch','main'],scope='호주 현지화된 크고 자르지 않은 핸드롤. 본문에 열거된 속은 대안 예시이며 전부 동시 포함 아님. 쌀·스시밥의 세부 배합은 이번 문단에서 확인하지 않았음.')
newfood('비피 아 카발루','Bife a cavalo','BR',[cs['BR']],[('steak','스테이크 고기','core',meat),('fried egg','프라이한 달걀','core',egg),('French fries','감자튀김','typical',[])],'Popular dishes 절에 달걀을 얹고 감자튀김을 곁들이는 스테이크 식사로 명시.',confidence='contextual',scope='스테이크 고기종은 이 인용 문구만으로 확정하지 않음.')
newfood('비피 아 파르메지아나','Bife à parmegiana','BR',[cs['BR']],[('meat','육류','core',meat),('wheat flour','밀가루','core',[]),('eggs','달걀','core',egg),('cheese','치즈','core',dairy),('tomato sauce','토마토 소스','core',[])],'Popular dishes 절에서 브라질의 전형적 빵가루 고기 식사로 명시.',confidence='contextual',scope='밀가루·달걀을 입힌 고기와 치즈·토마토 소스형. 파르메산/모차렐라 문구가 대안이므로 포괄 치즈 외 특정 종류는 확정하지 않음.')
newfood('페루 생선 추페','Chupe de pescado','PE',[cs['PE']],[('fish','생선','core',['E001','E002','E003','E004','P003'])],'리마와 해안에서 인기 있는 생선 수프라고 명시.',scope='Peruvian cuisine의 fish cioppino 설명에 한정. 육수·유제품·계란 등 원문 미기재 성분은 미확인.')
newfood('페루 아로스 콘 포요','Peruvian arroz con pollo','PE',[cs['PE']],[('rice','쌀밥','core',[]),('chicken','닭고기','core',meat)],'풍미 있는 밥과 닭을 함께 즐겨 먹는 요리라고 설명. 정량 빈도 대신 즐김 맥락만 확인.',confidence='contextual',scope='페루 문서의 밥·닭 조합. 스페인·중남미 다른 나라의 고정 배합을 수입하지 않음.')

# Narrow E005 to a directly named terrestrial animal; generic meat/steak is unresolved.
for f in newfoods:
    if f['id'] in {'WP5_OT_005','WP5_OT_012','WP5_OT_013'}:
        moved=[n for n in f['negativeFindings'] if n['optionId']=='E005']
        f['negativeFindings']=[n for n in f['negativeFindings'] if n['optionId']!='E005']
        f['unresolvedNegativeFindings']=[dict(n,reasonKo='고기/스테이크의 종을 핵심 재료 수준에서 확정하지 않아 E005 제외 판정 보류.') for n in moved]
    if f['id']=='WP5_OT_006':
        for n in f['negativeFindings']:
            if n['optionId']=='E005': n['scopeEvidenceKo']='Hot dog 본문의 돼지·소·닭·칠면조 또는 혼합 소시지형으로 범위를 한정했다. 포괄 sausage 단어만으로 육상동물을 추정하지 않음.'

review_data=dict(region='other',countries=countries,sources=sources,reviews=list(reviews.values()),countryAssociationAdditions=association_additions,policy=dict(sourcePolicy='Wikipedia only',defaultInclude=False,meaningOfContextual='인기·주식·통상 식사라는 직접 문구를 읽었으나 문화권·음식군 또는 인기 음식 절의 맥락이 일부 포함됨. 전국 인구의 정량 섭취 빈도 판정 아님.',reviewScope='감사된 기존 국가 연결은 전부 판정행 생성. 개별 Wikipedia 문서를 모두 새로 연 것은 아니며 미확보는 usage_unverified로 남김.',heldPolicy='기존 정체성 보류 음식은 재활성화하지 않음. 쿠스쿠스·켄케이·엠파나다 등은 발견 근거가 있어도 기존 감사 해소 전 보류.'))

assert len({(x['country'],x['foodId']) for x in review_data['reviews']}) == len(review_data['reviews'])
allids=set(foods)|{f['id'] for f in newfoods}
allterms={t['id'] for t in terms}
assert all(r['foodId'] in allids for r in review_data['reviews'])
assert all(i['termId'] in allterms for f in newfoods for i in f['ingredients'])
assert all(r['usageEvidence'] for r in review_data['reviews'] if r['include'])
assert all(next(s for s in sources if s['id']==e['sourceId'])['status']=='read' for r in review_data['reviews'] for e in r['usageEvidence'])
for f in newfoods:
    ids={i['id'] for i in f['ingredients'] if i['presence']=='core'}
    assert all(set(n['ingredientIds'])<=ids for n in f['negativeFindings'])
    assert not f['evaluations']
(OUT/'other_review.json').write_text(json.dumps(review_data,ensure_ascii=False,indent=2)+'\n')
(OUT/'other_additions.json').write_text(json.dumps(dict(foods=newfoods,terms=terms),ensure_ascii=False,indent=2)+'\n')
print(json.dumps(dict(existingCountryLinks=sum(1 for f in foods.values() for c in f['countries'] if c in countries),reviewRows=len(reviews),newFoods=len(newfoods),newTerms=len(terms),newCountryAssociations=len(association_additions),included={c:sum(r['include'] for r in reviews.values() if r['country']==c) for c in countries}),ensure_ascii=False))
