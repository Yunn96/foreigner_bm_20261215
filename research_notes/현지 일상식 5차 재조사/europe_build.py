"""Build the manually reviewed fifth-sample Europe delta. Never edits baseline."""
import json
from pathlib import Path
from collections import Counter

ROOT=Path(__file__).resolve().parents[2]
OUT=Path(__file__).resolve().parent
baseline=json.loads((ROOT/'mvp/food-roulette/public/data/catalog.json').read_text())
COUNTRIES=['IT','FR','ES','PT','DE','GR','PL','UA','TR','GE']
sources=[]
def source(title, slug=None, lang='en', status='read', note='Wikipedia 본문의 관련 부분 직접 열람. 요약은 한국어 번역·의역이며 섭취율 조사가 아님.'):
    url=f'https://{lang}.wikipedia.org/wiki/'+(slug or title.replace(' ','_'))
    old=next((s for s in sources if s['url']==url),None)
    if old:return old['id']
    sid=f'EU5_S{len(sources)+1:03}'
    sources.append(dict(id=sid,url=url,title=title,accessed='2026-11-03',status=status,notesKo=note))
    return sid
CU={c:source(t) for c,t in zip(COUNTRIES,['Italian cuisine','French cuisine','Spanish cuisine','Portuguese cuisine','German cuisine','Greek cuisine','Polish cuisine','Ukrainian cuisine','Turkish cuisine','Georgian cuisine'])}
pages={}
for title in ['Steak frites','Croque monsieur','Quiche','Pot-au-feu','French tacos','Amatriciana','Pizza Margherita','Bratwurst','Spaghetti alla puttanesca','Lasagna','Minestrone','Jambon-beurre','Steak tartare','Cassoulet','Doner kebab','Schnitzel','Käsespätzle','Maultasche','Francesinha','Bacalhau à Brás','Fasolada','Moussaka','Pierogi','Ukraine','Kuru fasulye','Lahmacun','Khachapuri','Lentil soup','Patatas bravas','Salmorejo','Fabada asturiana','Cocido madrileño','Bocadillo de calamares','Pastitsio','Gemista','Spanakorizo','Risotto','Cacio e pepe','Ribollita','Pasta alla Norma','Chashushuli','Shashlik','Pasta al pomodoro','Varenyky','Cabbage roll']:
    pages[title]=source(title)
pages['Pizza it']=source('Pizza','Pizza','it')
source('Fasolakia',status='unavailable',note='영어 단독 문서 URL은 404. Greek cuisine 관련 절을 대신 열람했으며 단독 문서를 확인 완료로 세지 않음.')
source('Prego',note='検索候補URLは米国のソースブランドを指した。ポルトガルのサンドイッチ根拠には不採用。Portuguese cuisineのprego説明のみ使用。')
sd={s['id']:s for s in sources}
def ev(sid,text,typ='explicit_common'):
    return dict(sourceId=sid,url=sd[sid]['url'],paraphraseKo=text,shortQuote='',evidenceType=typ)
reviews=[]
for c in COUNTRIES:
    for f in baseline['foods']:
        if c not in f['countries']:continue
        categories=set(f.get('categories',[]))
        tier='usage_unverified'; roles=[]
        reason='기존 감사 적용 음식의 국가 연결은 보존. 이번 열람에서 이 음식의 대중적 점심·저녁 이용을 충분히 확인하지 못해 기본 후보에서는 보류. 드물게 먹는다는 뜻이 아님.'
        if categories & {'dessert','breakfast','festival','ceremonial'}:
            tier='snack_dessert_breakfast'
            reason='기존 감사 적용 분류상 디저트·아침·의례 범주. 점심·저녁 기본 후보와 분리하며, 음식 사실이나 인기도를 부정하지 않음.'
        elif categories & {'dip','spread','side','side dish','appetizer','meze'}:
            tier='side_or_component';roles=['side']
            reason='기존 감사 적용 분류상 반찬·전채·소스에 해당. 한 끼 본식의 기본 후보와 분리. 함께 먹는 식사 구성 여부는 추후 별도 연결.'
        reviews.append(dict(country=c,foodId=f['id'],include=False,tier=tier,mealRoles=roles,usageEvidence=[],reasonKo=reason,confidence='unverified'))
by={(r['country'],r['foodId']):r for r in reviews}
def set_review(c,fid,evidence,include=True,tier='everyday_meal',roles=None,confidence='explicit',reason=None):
    fid=f'WP_D{fid:03}' if isinstance(fid,int) else fid
    r=by.get((c,fid))
    if r is None:
        r={'country':c,'foodId':fid};reviews.append(r);by[c,fid]=r
    if not include and tier=='everyday_meal':tier='usage_unverified'
    r.update(include=include,tier=tier,mealRoles=roles if roles is not None else ['lunch','dinner','main'],usageEvidence=evidence,confidence=confidence,
        reasonKo=reason or '대중성 또는 보편적 이용 문맥과 식사 형태를 함께 확인한 후보. 전국 모든 지역·주민의 일별 섭취 빈도나 실제 업소 안전성 보장은 아님.')

# Explicitly named widespread meals and conservatively scoped contextual inclusions.
set_review('IT',53,[ev(CU['IT'],'북부 이탈리아에서 폴렌타와 리소토가 인기 있는 곡물 음식으로 설명됨.','explicit_popular')],roles=['lunch','dinner','staple'],confidence='contextual',reason='북부의 인기 곡물 요리라는 범위에서 수록. 단독 한 끼 또는 반찬 제공은 업소별 확인 필요.')
set_review('IT',277,[ev(CU['IT'],'카르보나라와 아마트리치아나 파스타가 라치오에서 흔히 보인다고 명시.')])
set_review('IT',285,[ev(pages['Risotto'],'이탈리아에서 쌀을 조리하는 가장 흔한 방식 중 하나이며 프리모 코스라고 명시.')])
set_review('IT',276,[ev(pages['Pizza it'],'이탈리아의 피자 판매 기반과 일상적 피자 명칭의 대표 형태인 마르게리타를 설명.','explicit_common'),ev(pages['Pizza Margherita'],'접시에 또는 접어 제공하는 나폴리 피자 형태.','meal_context')],confidence='contextual',reason='피자 전체의 광범위한 소비와 그 대표 형태 설명을 연결한 문맥 판정. 마르게리타만의 현지 섭취율은 없음.')

for n in [60,61,301]:set_review('ES',n,[ev(CU['ES'],'스페인 전역에서 흔한 기본 음식 목록에 해당 요리가 명시됨.','staple')])
set_review('ES',62,[ev(pages['Fabada asturiana'],'전국에서 널리 구할 수 있고 특히 겨울 점심의 큰 식사로 먹는다고 명시.')],roles=['lunch','main'])
set_review('ES',1183,[ev(pages['Bocadillo de calamares'],'마드리드 대부분의 바에서 찾을 수 있는 인기 오징어 샌드위치.','explicit_popular')],reason='마드리드 중심의 보편적 간편식 후보. 스페인 전체 일상 빈도로 일반화하지 않음.')
set_review('ES',306,[ev(pages['Patatas bravas'],'스페인 전역 식당·바에서 흔히 타파스로 제공.')],include=False,tier='side_or_component',roles=['side'],reason='인기 근거는 있으나 감자 타파스 자체를 한 끼 본식으로 확대하지 않음.')
set_review('ES',308,[ev(pages['Cocido madrileño'],'과거 노동자 식당에서 인기였으나 이후 대중적 인기가 감소했다고 명시.','traditional_only')],include=False,tier='regional_specialty',confidence='contextual',reason='과거 인기를 현재의 잦은 식사로 바꾸지 않음. 마드리드 향토 음식 후보로 보존.')

set_review('PT',64,[ev(CU['PT'],'점심·저녁에 보통 수프를 포함하며 칼두 베르드를 흔한 수프로 명시.')],roles=['lunch','dinner'])
set_review('PT',318,[ev(CU['PT'],'주로 겨울에 먹는 흔한 포르투갈 요리라고 명시.')])
set_review('PT',320,[ev(CU['PT'],'돼지고기와 조개 요리를 인기 음식으로 명시.','explicit_popular')])
set_review('PT',325,[ev(CU['PT'],'인기 샌드위치이며 오늘날 그 자체로 점심이 될 수 있다고 명시.','explicit_popular')],roles=['lunch','main'])
set_review('PT',317,[ev(pages['Francesinha'],'인기를 얻었고 현재 포르투갈 전역에서 찾을 수 있는 샌드위치.','explicit_popular')])
set_review('PT',65,[ev(CU['PT'],'염장 대구 요리는 광범위하게 먹는다고 설명.','explicit_common'),ev(pages['Bacalhau à Brás'],'대구·감자·달걀을 사용하는 해당 이름의 요리를 설명.','meal_context')],include=False,confidence='contextual',reason='대구 음식군의 보편성을 특정 à Brás 변형의 빈도 증명으로 자동 전이하지 않음.')

set_review('DE',335,[ev(CU['DE'],'베를린·함부르크·루르의 인기 소시지 메뉴로 설명.','explicit_popular')])
# Other German dishes have traditional / restaurant context but insufficient dish-specific frequency evidence.
set_review('DE',835,[ev(pages['Käsespätzle'],'독일 남부와 인접 문화권의 전통 치즈 슈페츨레이며 곁들임과 제공을 설명.','traditional_only')],include=False,tier='regional_specialty',confidence='contextual',reason='남부 지역 식사 형태는 확인. 현재 자주 먹는 정도는 이번 문서로 확정하지 않음.')
set_review('DE',838,[ev(pages['Schnitzel'],'독일에서는 버섯 소스 슈니첼과 동독 소시지 변형을 구분.','meal_context')],include=False,confidence='contextual',reason='기존 classic veal 범위의 실제 흔함이 확인되지 않음. 일반 슈니첼의 인기를 이 송아지고기 변형에 전이하지 않음.')

for n in [347,348]:set_review('GR',n,[ev(CU['GR'],'그리스의 흔한 길거리 식사로 수블라키와 기로스를 명시.')])
set_review('GR',346,[ev(pages['Pastitsio'],'흔한 음식이며 샐러드를 곁들인 메인으로 자주 제공한다고 명시.')])
set_review('GR',345,[ev(pages['Moussaka'],'발칸·중동에 흔한 요리이며 그리스의 층진 뜨거운 식사 형태를 별도로 설명.')],confidence='contextual',reason='문화권의 보편성과 그리스 형태를 결합. 그리스만의 빈도 수치나 독점 기원 주장이 아님.')
for n in [870,871]:set_review('GR',n,[ev(CU['GR'],'라데라가 전형적 가정식이며 파솔라키아·브리암을 그 범주의 요리로 설명.','explicit_common')],confidence='contextual',reason='같은 문서의 전형적 가정식 범주와 명시된 구성원을 연결. 개별 음식의 섭취율은 없음.')
set_review('GR',866,[ev(pages['Spanakorizo'],'그리스 시금치·쌀 본식이며 전형적인 시골 음식으로 설명.','meal_context')],include=False,confidence='contextual',reason='본식 여부는 확인했으나 전형적 향토 음식이라는 말만으로 현재 빈도를 확정하지 않음.')
for n in [354,359]:set_review('GR',n,[ev(CU['GR'],'그리스식 아침 메뉴의 예시에 등장.','meal_context')],include=False,tier='snack_dessert_breakfast',roles=[],confidence='contextual',reason='확보한 이용 근거가 아침 식사 맥락이라 점심·저녁 기본 후보와 분리.')

for n in [76,77,78,360,361,363,364,366,880,1212]:set_review('PL',n,[ev(CU['PL'],'폴란드의 인기 국민 음식 목록에 명시됨.','explicit_popular')],roles=['lunch','dinner'] if n in [78,363,364,366,880,1212] else ['lunch','dinner','main'])
set_review('PL',370,[ev(CU['PL'],'현재까지 인기 있는 길거리 샌드위치라고 명시.','explicit_popular')])
set_review('PL',362,[ev(CU['PL'],'공공 식당이 보급한 인기 요리의 역사와 현재 패티 구성을 설명.','traditional_only')],include=False,confidence='contextual',reason='역사적 보급 서술만으로 현재의 섭취 빈도를 확정하지 않음.')
for n in [80,808,845]:set_review('UA',n,[ev(pages['Ukraine'],'우크라이나의 인기 전통 음식 목록에 명시됨.','explicit_popular'),ev(CU['UA'],'현지 수프·본식 목록에서 같은 음식을 설명.','meal_context')],roles=['lunch','dinner'])

set_review('TR',86,[ev(pages['Lahmacun'],'튀르키예에서 흔한 변형이며 현지 음식 문화에 인기 있다고 명시.','explicit_popular')])
set_review('TR',88,[ev(CU['TR'],'콩류와 곡물을 결합한 가정 식사가 전형적이라고 설명.','explicit_common'),ev(pages['Kuru fasulye'],'쌀·불구르와 함께 자주 제공되는 콩 스튜라고 설명.','meal_context')],confidence='contextual',reason='전형적 가정식 형태와 자주 제공되는 콩 스튜의 구성으로 연결. 국민 음식이라는 명칭만으로 선택하지 않음.')
for n in [391,856,857,1230]:set_review('TR',n,[ev(CU['TR'],'식사는 보통 수프로 시작하며 가장 흔한 수프 목록에 해당 이름을 수록.')],roles=['lunch','dinner'])
for n in [389,859]:set_review('TR',n,[ev(CU['TR'],'많은 전문 식당이 제공하는 음식 예시에 해당 메뉴가 포함.','explicit_common')],confidence='contextual',reason='흔한 외식과 전문 식당 문맥의 후보. 전국 가정에서의 섭취 빈도는 확인하지 않음.')
set_review('TR',395,[ev(pages['Moussaka'],'비교 음식으로 카르느야르크를 튀르키예에서 인기 있는 요리라고 명시.','explicit_popular')])
set_review('TR',852,[ev(CU['TR'],'크스르는 매우 인기 있는 메제·사이드로 명시.','explicit_popular')],include=False,tier='side_or_component',roles=['side'],reason='인기여도 메제·반찬이라는 용도를 유지하고 단독 점심·저녁 후보와 분리.')
set_review('TR',396,[ev(CU['TR'],'칠브르는 튀르키예 아침 특선으로 설명.','meal_context')],include=False,tier='snack_dessert_breakfast',roles=[],confidence='contextual',reason='이번에 확인한 근거는 아침 식사 맥락.')

set_review('GE',89,[ev(pages['Khachapuri'],'조지아의 주식이며 식당과 길거리 모두에서 인기가 있다고 명시.','staple')])
set_review('GE',91,[ev(CU['GE'],'로비오는 서부 조지아에서 인기 있는 콩 스튜라고 명시.','explicit_popular')],reason='서부 조지아 범위의 인기 식사 후보. 모든 지역에 동일하게 일반화하지 않음.')
for n in [90,399,400,401,402,403,404,408,412,789,790,794]:set_review('GE',n,[ev(CU['GE'],'가장 인기 있는 조지아 고기 요리 목록에 해당 음식이 포함.','explicit_popular')],reason='문서의 인기 고기 요리 목록에 근거. 계절·지역·행사별 편차와 일별 빈도는 미확인.')

# New composition statements. Optional ingredients and alternatives never become universal core facts.
newfoods=[]; newterms=[]
exact={t['raw']:t for t in baseline['terms'] if t.get('language')=='en' and not t.get('conflict') and not t.get('translationPending')}
termcache={}
def term(raw,ko):
    if raw in exact:return exact[raw]['id']
    if raw not in termcache:
        tid=f'WP5_EU_T{len(newterms)+1:03}'
        newterms.append(dict(id=tid,nameKo=ko,nameEn=raw,raw=raw,language='en',groupIds=[],conflict=False,translationPending=False));termcache[raw]=tid
    return termcache[raw]
all_ingredient_num=0
def add(n,ko,en,country,local,lang,categories,sids,items,usage,*,include=True,confidence='explicit',reason=None,scope=None,family=None,notes=None):
    global all_ingredient_num
    fid=f'WP5_EU_{n:03}'; comp=f'WP5_EU_C{n:03}'; ingredients=[]; findings=[]
    for raw,korean,presence,excludes in items:
        all_ingredient_num+=1;iid=f'WP5_EU_I{all_ingredient_num:04}'
        ingredient=dict(id=iid,termId=term(raw,korean),nameKo=korean,nameEn=raw,raw=raw,language='en',presence=presence,role='ingredient',form='Wikipedia가 명시한 재료 형태; 세부 원료·가공 미확인',status='new_source_supported_not_independently_reaudited',sourceUrls=[sd[s]['url'] for s in sids])
        if presence=='variant_only':ingredient['choiceGroupId']=f'{comp}_ALTERNATIVES'
        ingredients.append(ingredient)
        if presence=='core':
            for op in excludes:findings.append(dict(optionId=op,ingredientIds=[iid],reasonKo=f'이 명시적 구성의 {korean} 포함 진술에 한정한 제외 근거. 모든 변형·업소의 판정이 아님.'))
    food=dict(id=fid,compositionId=comp,nameKo=ko,nameEn=en,localNames=[dict(text=local,language=lang)],countries=[country],categories=categories,
      scope=scope or '명시한 Wikipedia 조리 형태의 부분 구성. 나라 전체의 모든 레시피와 실제 업소에 적용하지 않음.',ingredients=ingredients,
      uncertainties=(notes or [])+['전체 레시피·소스 세부 원료·정량·가공 보조제·교차접촉·인증·업소 실제 제공 미확인','새 표본은 출처 대조만 수행했으며 독립 2차 정확성 감사 전'],
      sourceUrls=[sd[s]['url'] for s in sids],mapQuery=en,identityStatus='new_source_supported',familyId=family or fid,relationshipIds=[],evaluations={},negativeFindings=findings)
    newfoods.append(food)
    set_review(country,fid,usage,include=include,tier='everyday_meal' if include else 'usage_unverified',confidence=confidence,reason=reason)
    return fid
LAND=['E001','E002','E003','E004','E005']; DAIRY=['E001','E004']; FISH=['E001','E002','E003','E004','P003']; ALLIUM=['P008']
add(1,'부카티니 알라마트리치아나',"Bucatini all'amatriciana",'IT',"Bucatini all'amatriciana",'it',['pasta'],[pages['Amatriciana']],
    [('bucatini','부카티니','core',[]),('guanciale (cured pork cheek)','관찰레(염장 돼지 볼살)','core',LAND+['P001']),('tomatoes','토마토','core',[]),('pecorino cheese','페코리노 치즈','core',DAIRY),('black pepper','후추','typical',[]),('extra virgin olive oil','엑스트라 버진 올리브유','typical',[]),('dry white wine','드라이 화이트 와인','typical',[])],
    [ev(CU['IT'],'아마트리치아나 파스타가 라치오에서 흔히 발견된다고 명시.')],scope='Amatriciana 문서의 부카티니 제공 형태. 소스를 독립 본식으로 세지 않음.')
add(2,'스파게티 알라 푸타네스카','Spaghetti alla puttanesca','IT','Spaghetti alla puttanesca','it',['pasta'],[pages['Spaghetti alla puttanesca']],
    [('spaghetti','스파게티','core',[]),('tomatoes','토마토','typical',[]),('olives','올리브','typical',[]),('capers','케이퍼','typical',[]),('anchovies','멸치류(앤초비)','typical',[]),('garlic','마늘','typical',[]),('extra virgin olive oil','엑스트라 버진 올리브유','typical',[])],
    [ev(CU['IT'],'캄파니아 부분에서 푸타네스카를 인기 있는 파스타 요리로 설명.','explicit_popular')],notes=['앤초비 등은 전형적 구성으로 기록하며 모든 변형의 필수 성분으로 단정하지 않음'])
add(3,'파스타 알 포모도로','Pasta al pomodoro','IT','Pasta al pomodoro','it',['pasta'],[pages['Pasta al pomodoro']],
    [('pasta','파스타','core',[]),('tomatoes','토마토','core',[]),('extra virgin olive oil','엑스트라 버진 올리브유','typical',[]),('garlic','마늘','typical',[]),('basil','바질','typical',[])],
    [ev(CU['IT'],'토마토 파스타는 이탈리아 전역에서 흔하다고 명시.'),ev(pages['Pasta al pomodoro'],'빠르고 가벼운 파스타 음식으로 설명.','meal_context')],confidence='contextual',reason='흔한 토마토 파스타 범주와 이 명칭의 식사 구성을 연결. 개별 업소 조리 내용은 미확인.')
add(4,'라사냐 알 포르노','Lasagne al forno','IT','Lasagne al forno','it',['pasta','baked dish'],[pages['Lasagna']],
    [('lasagne sheets','라사냐 면','core',[]),('meat','고기','variant_only',[]),('dairy','유제품','variant_only',[]),('vegetables','채소','variant_only',[]),('sauces','소스','variant_only',[]),('grated cheese','간 치즈','typical',[])],
    [ev(pages['Lasagna'],'이탈리아 전역에 지역 변형이 있는 겹겹이 쌓아 굽는 본식.','meal_context')],include=False,confidence='contextual',scope='면 자체가 아닌 층진 오븐 본식. 속은 상호 대안 또는 조합이므로 하나의 고정 레시피로 합산하지 않음.',reason='흔한 메뉴의 누락 후보로 음식 사실을 수록하되, 이번 확보 문구만으로 현재 대중적 식사 빈도를 확정하지 않음.')
add(5,'스테이크 프리트','Steak frites','FR','Steak frites','fr',['meat','potato'],[pages['Steak frites']],
    [('beefsteak','소고기 스테이크','core',LAND+['P002']),('fried potatoes','튀긴 감자','core',[]),('sauces','소스','optional',[])],
    [ev(pages['Steak frites'],'프랑스와 벨기에 브라세리에서 흔히 제공하는 소고기·감자튀김 본식.')])
add(6,'프렌치 타코','French tacos','FR','Tacos français','fr',['sandwich','main'],[pages['French tacos']],
    [('flour tortilla','밀가루 토르티야','core',[]),('French fries','감자튀김','typical',[]),('cheese','치즈','typical',[]),('meat','고기','typical',[]),('sauce','소스','typical',[])],
    [ev(pages['French tacos'],'론알프 청년층의 인기가 프랑스 다른 지역으로 확산된 현지 패스트푸드 본식.','explicit_popular')],notes=['기본 설명의 usually를 유지해 고기·치즈를 모든 제품의 필수로 고정하지 않음','멕시코 타코와 다른 프랑스 현지 형태'])
add(7,'잠봉뵈르','Jambon-beurre','FR','Jambon-beurre','fr',['sandwich'],[pages['Jambon-beurre']],
    [('baguette','바게트','core',[]),('butter','버터','core',DAIRY),('ham','햄','core',LAND)],
    [ev(pages['Jambon-beurre'],'프랑스에서 매일 대량 판매되는 햄·버터 샌드위치라고 명시.','explicit_common')],notes=['기사 판매량 수치를 현재 2026년 실측치로 전용하지 않음','햄의 구체 종·첨가물은 별도 검증 전'])
add(8,'브라트부르스트','Bratwurst','DE','Bratwurst','de',['sausage','main'],[pages['Bratwurst']],
    [('meat','고기','core',LAND),('pork','돼지고기','typical',[]),('beef','소고기','variant_only',[]),('veal','송아지고기','variant_only',[])],
    [ev(CU['DE'],'가장 인기 있고 흔한 독일 소시지 종류 중 하나로 명시.','explicit_popular'),ev(pages['Bratwurst'],'독일 소시지 본식이며 지역별 접시·빵 제공을 설명.','meal_context')],notes=['돼지·소·송아지고기를 전부 동시에 포함한다고 단정하지 않음'])
add(9,'베를린식 되네르 샌드위치','Berlin-style döner kebab sandwich','DE','Döner im Brot','de',['sandwich','meat'],[pages['Doner kebab']],
    [('meat','고기','core',LAND),('pita bread','피타 빵','core',[]),('salad','샐러드','typical',[]),('vegetables','채소','typical',[]),('sauces','소스','typical',[]),('beef','소고기','variant_only',[]),('veal','송아지고기','variant_only',[]),('chicken','닭고기','variant_only',[]),('lamb','양고기','variant_only',[])],
    [ev(pages['Doner kebab'],'현대 샌드위치가 베를린과 연결되며 독일 여러 도시에서 인기 패스트푸드라고 설명.','explicit_popular')],scope='독일 부분에서 설명한 피타 빵에 고기·채소·소스를 넣는 형태. 터키 원형과 독점 기원을 혼동하지 않음.',notes=['실제 매장의 빵·고기·소스 선택에 따라 달라짐','채식 대안은 이 meat sandwich 구성과 별개'])
add(10,'독일식 슈니첼 비너 아트','Schnitzel Wiener Art','DE','Schnitzel Wiener Art','de',['meat','cutlet'],[pages['Schnitzel']],
    [('meat cutlet','고기 커틀릿','core',LAND),('breading','빵가루 옷','core',[]),('pork','돼지고기','typical',[]),('veal','송아지고기','variant_only',[]),('lemon','레몬','typical',[]),('French fries','감자튀김','typical',[])],
    [ev(CU['DE'],'베를린 음식 설명에서 슈니첼이 인기가 있다고 명시.','explicit_popular'),ev(pages['Schnitzel'],'독일 식당의 비너 아트 형태와 흔한 돼지고기 사용·감자튀김 제공을 설명.','meal_context')],confidence='contextual',reason='인기 슈니첼 범주와 독일 식당의 해당 형태를 결합. classic veal Jägerschnitzel와 별개.',notes=['튀김옷의 달걀·우유는 이 문구만으로 추정하지 않음'])
add(11,'도네르 케밥','Döner kebap','TR','Döner kebap','tr',['meat','main'],[pages['Doner kebab']],
    [('meat','고기','core',LAND),('lamb','양고기','variant_only',[]),('beef','소고기','variant_only',[]),('chicken','닭고기','variant_only',[])],
    [ev(CU['TR'],'많은 음식점이 전문으로 하는 메뉴에 도네르를 명시.','explicit_common'),ev(pages['Doner kebab'],'터키의 수직 회전구이 고기 요리로 설명.','meal_context')],confidence='contextual',scope='터키 도네르 회전구이 고기 형태. 샌드위치·곁들임을 필수로 합치지 않음.',family='WP5_EU_009')
add(12,'메르지메크 초르바스','Mercimek çorbası','TR','Mercimek çorbası','tr',['soup','legumes'],[pages['Lentil soup'],CU['TR']],
    [('lentils','렌틸콩','core',[])],
    [ev(CU['TR'],'가장 흔한 수프 중 렌틸 수프를 명시하고 일반 식사 시작 코스로 설명.')],scope='터키 렌틸 수프. 공통 주재료만 확인했으며 전체 레시피는 미확인.',notes=['육수·버터·양파·가루·토핑 부재를 뜻하지 않음'])
add(13,'바레니키(짭짤한 속)','Varenyky (savory fillings)','UA','Вареники','uk',['dumpling'],[pages['Varenyky'],pages['Pierogi'],CU['UA']],
    [('unleavened dough','무발효 반죽','core',[]),('flour','가루','core',[]),('potato','감자','variant_only',[]),('cabbage','양배추','variant_only',[]),('meat','고기','variant_only',[]),('curd cheese','커드 치즈','variant_only',[]),('sour cream','사워크림','typical',[]),('butter','버터','typical',[])],
    [ev(pages['Pierogi'],'우크라이나에서 인기 국민 음식이자 흔한 일상 식사로 명시.','explicit_common')],scope='우크라이나 바레니키의 짭짤한 속 범위. 과일 디저트 속과 폴란드 피에로기를 동일 음식으로 병합하지 않음.',notes=['속 재료는 대안. 반죽의 물·우유·달걀 선택 및 실제 속은 추가 확인 필요'])
add(14,'홀루브치(양배추말이)','Holubtsi (cabbage rolls)','UA','Голубці','uk',['vegetables','stuffed dish'],[CU['UA']],
    [('cabbage leaves','양배추 잎','core',[]),('rice','쌀','variant_only',[]),('millet','기장','variant_only',[]),('oil','기름','core',[]),('onions','양파','core',ALLIUM),('minced beef','다진 소고기','optional',[]),('bacon','베이컨','optional',[]),('tomato soup','토마토 수프','optional',[]),('cream','크림','optional',[]),('sour cream','사워크림','optional',[])],
    [ev(CU['UA'],'국민적 선호 음식이며 전통 우크라이나 식당의 흔한 식사라고 명시.')],scope='Ukrainian cuisine의 양배추 잎 형태. 포도 잎 대안은 별도이고 고기·소스는 선택 가능.')
add(15,'프레구(소고기 샌드위치)','Prego (Portuguese beef sandwich)','PT','Prego no pão','pt',['sandwich','meat'],[CU['PT']],
    [('beef steak','소고기 스테이크','core',LAND+['P002']),('bread roll','롤빵','core',[])],
    [ev(CU['PT'],'인기 소고기 롤빵이며 그 자체로 점심이 될 수 있다고 설명.','explicit_popular')],scope='Portuguese cuisine의 prego 샌드위치. 미국 Prego 소스 브랜드와 무관.',notes=['버터·마늘·양념·소스는 이번 문장에 없으므로 부재 또는 포함을 추정하지 않음'])
add(16,'사르디냐스 아사다스','Sardinhas assadas','PT','Sardinhas assadas','pt',['fish','main'],[CU['PT']],
    [('sardines','정어리','core',FISH)],
    [ev(CU['PT'],'인기 해산물로 정어리, 특히 sardinhas assadas를 명시.','explicit_popular')],scope='Portuguese cuisine에 특정한 sardinhas assadas. 정어리 이외 양념·곁들임 미확인.')
add(17,'차슈슐리(소고기 형태)','Chashushuli (beef form)','GE','ჩაშუშული','ka',['meat','stew'],[pages['Chashushuli'],CU['GE']],
    [('beef','소고기','core',LAND+['P002']),('tomatoes','토마토','core',[]),('onions','양파','core',ALLIUM),('garlic','마늘','core',ALLIUM),('sweet pepper','피망','optional',[])],
    [ev(CU['GE'],'인기 고기 요리 목록에 토마토 기반 소고기 스튜를 명시.','explicit_popular')],scope='Georgian cuisine의 소고기·토마토 형태. 개별 Chashushuli 문서의 송아지·양·토마토 페이스트 대안과 분리.',notes=['소고기 사용이 늘었다는 문맥이며 모든 차슈슐리가 소고기라는 뜻은 아님'])
add(18,'므츠바디','Mtsvadi','GE','მწვადი','ka',['meat','grill'],[CU['GE']],
    [('meat','고기','core',LAND)],
    [ev(CU['GE'],'인기 고기 요리 목록에 불에 익힌 고기인 므츠바디를 명시.','explicit_popular')],notes=['고기 종·양념·마리네이드·곁들임은 이 출처 문구로 확인하지 못함'])
add(19,'페가토 알라 베네치아나','Fegato alla veneziana','IT','Fegato alla veneziana','it',['meat','offal'],[CU['IT']],
    [('veal liver','송아지 간','core',LAND+['P002']),('onions','양파','core',ALLIUM)],
    [ev(CU['IT'],'양파와 볶은 송아지 간을 베네치아에서 특히 인기 있는 요리로 설명.','explicit_popular')],scope='Italian cuisine의 베네치아 지역 형태.',notes=['지역 인기라는 한계를 유지하고 전국 일상 빈도로 일반화하지 않음'])
add(20,'아라카스(완두콩 라데라)','Arakas (Greek pea ladera)','GR','Αρακάς','el',['legumes','vegetables'],[CU['GR']],
    [('peas','완두콩','core',[]),('olive oil','올리브유','core',[]),('artichokes','아티초크','variant_only',[])],
    [ev(CU['GR'],'전형적 가정식 라데라의 채소로 완두콩을 들고 아라카스를 해당 요리로 명시.','explicit_common')],confidence='contextual',reason='전형적 가정식 범주와 명시된 요리의 연결. 독립적인 섭취 빈도 수치는 없음.',notes=['Arakas me Agkinares의 아티초크는 변형에 한정'])
add(21,'바미에스(오크라 라데라)','Bamies (Greek okra ladera)','GR','Μπάμιες','el',['vegetables'],[CU['GR']],
    [('okra','오크라','core',[]),('olive oil','올리브유','core',[])],
    [ev(CU['GR'],'전형적 가정식 라데라의 채소로 오크라를 들고 바미에스를 그 범주로 명시.','explicit_common')],confidence='contextual',reason='전형적 가정식 범주와 명시된 요리의 연결. 개별 음식의 실제 주문 빈도는 미확인.')

# E005 requires an explicitly land-animal scoped source, not the bare word meat/ham.
land_scope = {
 'WP5_EU_008':'Bratwurst 도입부는 pork 또는 beef/veal 조합을 명시한다. 해당 고기 형태의 대안은 육상동물이며 특정 종 하나를 필수로 만들지는 않는다.',
 'WP5_EU_009':'Doner kebab 독일 절은 양 대신 beef/veal/chicken 및 turkey 사용을 명시한다. 이 레코드는 meat core 샌드위치이며 vegetarian 별도 형태는 범위 밖이다.',
 'WP5_EU_010':'Schnitzel 독일 절은 Schnitzel Wiener Art를 pork가 veal보다 흔한 빵가루 커틀릿으로 명시한다. 양 대안 모두 육상동물이다.',
 'WP5_EU_011':'Doner kebab 정보상자와 도입부의 고기 대안은 lamb/beef/chicken 및 드문 pork이다. 육류 도네르 범위에 한정하며 채식 대체형을 포함하지 않는다.'
}
for food in newfoods:
    if food['id'] in land_scope:
        for finding in food['negativeFindings']:
            if finding['optionId']=='E005': finding['scopeEvidenceKo']=land_scope[food['id']]
    if food['id'] in {'WP5_EU_007','WP5_EU_018'}:
        unresolved=[n for n in food['negativeFindings'] if n['optionId']=='E005']
        for n in unresolved: n['reasonKo']='ham/meat 일반명만 확인되어 육상동물 범위 E005 확정 충돌을 보류. 원문에 종 직접 명시 추가 필요.'
        food['unresolvedNegativeFindings']=unresolved
        food['negativeFindings']=[n for n in food['negativeFindings'] if n['optionId']!='E005']

review=dict(region='europe',countries=COUNTRIES,metadata={'reviewDate':'2026-11-03','baseline':'mvp/food-roulette/public/data/catalog.json','scope':'Existing audited country associations, plus sourced additions; no raw held-food resurrection','notPopulationFrequencySurvey':True,'defaultIncludeRequiresUsageEvidence':True,'unknownIsNotRare':True},sources=sources,reviews=reviews,countryAssociationAdditions=[])
additions=dict(foods=newfoods,terms=newterms,metadata={'coreIsScopedComposition':True,'allRecipesPartial':True,'independentReauditComplete':False,'noTrueDietaryEvaluations':True,'usageSelectionSeparateFromDietaryEligibility':True})
for filename,obj in [('europe_review.json',review),('europe_additions.json',additions)]:
    (OUT/filename).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')

# Structural validation and non-mutation of existing assertions by construction.
assert len(by)==len(reviews)
validfoods={f['id'] for f in baseline['foods']}|{f['id'] for f in newfoods}
validterms={t['id'] for t in baseline['terms']}|{t['id'] for t in newterms}
assert all(r['foodId'] in validfoods for r in reviews)
assert all(r['usageEvidence'] for r in reviews if r['include'])
assert all(e['sourceId'] in sd for r in reviews for e in r['usageEvidence'])
assert all(i['termId'] in validterms for f in newfoods for i in f['ingredients'])
assert len({i['id'] for f in newfoods for i in f['ingredients']})==sum(len(f['ingredients']) for f in newfoods)
assert not ({f['id'] for f in baseline['foods']}&{f['id'] for f in newfoods})
assert all(not f['evaluations'] for f in newfoods)
for f in newfoods:
    core={i['id'] for i in f['ingredients'] if i['presence']=='core'}
    assert all(set(n['ingredientIds'])<=core for n in f['negativeFindings'])
summary={'countries':len(COUNTRIES),'existingAssociationReviews':len(reviews)-len(newfoods),'newFoods':len(newfoods),'newTerms':len(newterms),'newIngredientStatements':sum(len(f['ingredients']) for f in newfoods),'included':sum(r['include'] for r in reviews),'excludedOrUnverified':sum(not r['include'] for r in reviews),'sourceRecords':len(sources),'byCountry':{c:{'reviewed':sum(r['country']==c for r in reviews),'included':sum(r['country']==c and r['include'] for r in reviews),'newFoods':sum(c in f['countries'] for f in newfoods)} for c in COUNTRIES},'tierCounts':dict(Counter(r['tier'] for r in reviews)),'validation':'passed'}
(OUT/'europe_validation.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(summary,ensure_ascii=False,indent=2))
