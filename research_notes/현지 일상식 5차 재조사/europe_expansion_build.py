"""Manually reviewed Wikipedia facts; writes only this region's fifth-sample files."""
import json
from pathlib import Path
from collections import Counter
OUT=Path(__file__).parent
BASE=json.loads((OUT.parents[1]/'mvp/food-roulette/public/data/catalog.json').read_text())
EU=json.loads((OUT/'europe_additions.json').read_text())
COUNTRY_ROWS=[('GB','영국','United Kingdom','🇬🇧'),('IE','아일랜드','Ireland','🇮🇪'),('BE','벨기에','Belgium','🇧🇪'),('NL','네덜란드','Netherlands','🇳🇱'),('CH','스위스','Switzerland','🇨🇭'),('AT','오스트리아','Austria','🇦🇹'),('HU','헝가리','Hungary','🇭🇺'),('CZ','체코','Czechia','🇨🇿'),('RO','루마니아','Romania','🇷🇴'),('SE','스웨덴','Sweden','🇸🇪'),('NO','노르웨이','Norway','🇳🇴'),('DK','덴마크','Denmark','🇩🇰'),('FI','핀란드','Finland','🇫🇮'),('HR','크로아티아','Croatia','🇭🇷'),('RS','세르비아','Serbia','🇷🇸'),('BA','보스니아 헤르체고비나','Bosnia and Herzegovina','🇧🇦')]
countries=[r[0] for r in COUNTRY_ROWS]
sources=[]; sm={}; foods=[]; terms=[]; reviews=[]; links=[]
def source(title,notes='해당 국가 음식·식사 문단 또는 개별 음식 본문을 직접 읽음.'):
    url='https://en.wikipedia.org/wiki/'+title.replace(' ','_')
    sid=f'EUX5_S{len(sources)+1:03}'
    sources.append(dict(id=sid,url=url,title=title,accessed='2026-11-03',status='read',notesKo=notes));sm[sid]=sources[-1]
    return sid
CU={c:source(t) for c,t in zip(countries,['British cuisine','Irish cuisine','Belgian cuisine','Dutch cuisine','Swiss cuisine','Austrian cuisine','Hungarian cuisine','Czech cuisine','Romanian cuisine','Swedish cuisine','Norwegian cuisine','Danish cuisine','Finnish cuisine','Croatian cuisine','Serbian cuisine','Bosnia and Herzegovina cuisine'])}
P={t:source(t) for t in ['Fish and chips','Bangers and mash',"Shepherd's pie",'Irish stew','Boxty','Kapsalon','Pannenkoek','Moules-frites','Wiener schnitzel','Chicken paprikash','Smažený sýr','Lohikeitto','Macaroni casserole','Ćevapi','Börek','Svíčková','Mititei',"Fisherman's soup",'Meatball','Pljeskavica','Smørrebrød','Shawarma','Frikadelle','Pea soup']}
sm[P['Bangers and mash']]['notesKo']='일시적 UnexpectedStatusCode 후 동일 문서 본문 읽기에 성공. 인기는 2009년 조사라는 시점을 보존.'
def ev(s,text,kind='explicit_common'):
    return dict(sourceId=s,url=sm[s]['url'],paraphraseKo=text,shortQuote='',evidenceType=kind)
def review(c,fid,yes,evidence,reason='',tier=None,roles=None,confidence=None):
    reviews.append(dict(country=c,foodId=fid,include=yes,tier=tier or ('everyday_meal' if yes else 'usage_unverified'),mealRoles=roles or ['lunch','dinner','main'],usageEvidence=evidence,reasonKo=reason or ('식사 맥락과 인기·흔함 근거를 함께 확인. 실제 섭취빈도 조사와는 다름.' if yes else '음식 사실은 확인했지만 이 자료에서 현재의 일상 식사 빈도까지 확인하지 못함. 드문 음식이라는 뜻이 아님.'),confidence=confidence or ('explicit' if yes else 'unverified')))
term_lookup={(t['raw'],t.get('language','en')):t['id'] for t in BASE['terms'] if not t.get('conflict') and not t.get('translationPending')}
def term(raw,ko):
    key=(raw,'en')
    if key not in term_lookup:
        tid=f'WP5_EUX_T{len(terms)+1:03}';term_lookup[key]=tid
        terms.append(dict(id=tid,nameKo=ko,nameEn=raw,raw=raw,language='en',groupIds=[],conflict=False,translationPending=False))
    return term_lookup[key]
ANIMAL=['E001','E002','E003','E004']; LAND=ANIMAL+['E005']; BEEF=LAND+['P002']; PORK=LAND+['P001']; FISH=ANIMAL+['P003']; DAIRY=['E001','E004']; EGG=['E001','E003']; ALLIUM=['P008']
def ing(raw,ko,p='core',opts=None):return (raw,ko,p,opts or [])
def add(ko,en,cs,local,lang,s,ingredients,evidence,yes=True,reason='',tier=None,scope='',uncertainties=None,roles=None,land_scope=None):
    num=len(foods)+1; fid=f'WP5_EUX_{num:03}'; rows=[]; nf={}
    for raw,k,p,opts in ingredients:
        iid=f'WP5_EUX_I{sum(len(f["ingredients"]) for f in foods)+len(rows)+1:04}'
        rows.append(dict(id=iid,termId=term(raw,k),nameKo=k,nameEn=raw,raw=raw,language='en',presence=p,role='ingredient',form='출처에 명시된 형태; 완전 레시피 아님',status='new_source_supported_not_independently_reaudited',sourceUrls=[sm[s]['url']]))
        if p=='core':
            for op in opts:nf.setdefault(op,[]).append(iid)
    finds=[dict(optionId=op,ingredientIds=ids,reasonKo='이름에 한정한 구성의 명시 core 재료와 충돌. 다른 변형·실제 업소 적합성은 별도 확인.') for op,ids in nf.items()]
    if land_scope:
        for n in finds:
            if n['optionId']=='E005':n['scopeEvidenceKo']=land_scope
    srcs=list(dict.fromkeys([sm[s]['url']]+[e['url'] for e in evidence]))
    f=dict(id=fid,compositionId=f'WP5_EUX_C{num:03}',nameKo=ko,nameEn=en,localNames=[dict(text=local,language=lang)],countries=cs,categories=['meal'],scope=scope or '이 문서의 해당 지역·이름에 적은 형태만. 대안·곁들임은 필수로 합산하지 않는 부분 구성 모델.',ingredients=rows,uncertainties=['완전한 재료 목록이나 성분 부재 확인이 아님. 독립 재감사 전 수집 사실.']+(uncertainties or []),sourceUrls=srcs,mapQuery=local+' '+next(r[2] for r in COUNTRY_ROWS if r[0]==cs[0]),identityStatus='new_source_supported',familyId=fid,relationshipIds=[],evaluations={},negativeFindings=finds)
    foods.append(f)
    for c in cs:review(c,fid,yes,evidence,reason,tier,roles)
    return fid
def assoc(fid,c,s,text,scope,yes=True,kind='explicit_common',reason=''):
    links.append(dict(foodId=fid,country=c,sourceId=s,url=sm[s]['url'],paraphraseKo=text,scopeCheckKo=scope))
    review(c,fid,yes,[ev(s,text,kind)],reason)

# UK / Ireland: generic fish-and-chips composition is unchanged, not an Australian-only recipe.
assoc('WP_D1071','GB',P['Fish and chips'],'영국 문화의 주요 식사이며 해변 여행 가족의 인기 점심으로 설명.','기존 fish+batter+chips 구성과 동일. 호주 특정 어종을 고정하지 않은 레코드.',True,kind='explicit_popular')
assoc('WP_D1071','IE',P['Fish and chips'],'아일랜드의 피시앤칩스 판매·일상 명칭·독립 테이크아웃 업소를 직접 설명.','기존 생선·튀김옷·감자튀김 공통 구성과 일치. 아일랜드 별도 어종·배합을 추정하지 않음.',False,kind='meal_context',reason='아일랜드 문화권 음식 연결은 직접 확인. 현재 인기/흔함을 나라에 특정한 문장이 부족해 기본 추첨은 보류.')
add('뱅어스 앤 매시','Bangers and mash',['GB'],'Bangers and mash','en',P['Bangers and mash'],[ing('sausages','소시지'),ing('mashed potato','으깬 감자'),ing('onion gravy','양파 그레이비','typical')],[ev(P['Bangers and mash'],'집과 펍에서 먹는 식사이며 2009년 영국 comfort food 인기 조사에 등장.','explicit_popular')],reason='인기 근거는 2009년 조사로 날짜 한계가 있음. 현재 전국 주문빈도로 해석하지 않음.')
add('셰퍼즈 파이(고기 형태)','Shepherd’s pie (meat form)',['GB'],"Shepherd's pie",'en',P["Shepherd's pie"],[ing('minced meat','다진 고기','core',ANIMAL),ing('mashed potato','으깬 감자')],[ev(P["Shepherd's pie"],'영국의 다진 고기·으깬 감자 구이이며 소고기/양고기 명칭 구분이 일관되지 않음.','meal_context')],False,uncertainties=['고기 종은 이 공통형에서 고정하지 않음. 별도 채식 변형은 이 meat form 범위 밖.'])
add('아일랜드 해산물 차우더','Irish seafood chowder',['IE'],'Seafood chowder','en',CU['IE'],[ing('seafood','해산물','core',FISH)],[ev(CU['IE'],'해산물 차우더가 아일랜드, 특히 해안에서 인기 있다고 명시.','explicit_popular')],uncertainties=['해산물 외 크림·우유·육수·밀가루 등은 이 문구에서 확인하지 않았음.'])
add('아이리시 스튜','Irish stew',['IE'],'Stobhach Gaelach','ga',P['Irish stew'],[ing('root vegetables','뿌리채소'),ing('lamb or mutton','양고기','typical'),ing('beef','소고기','variant_only')],[ev(P['Irish stew'],'아일랜드 주식사 스튜이며 오늘날 소고기형도 흔히 만들어진다고 명시.','meal_context')],False,reason='흔한 것은 소고기 조리 변형이라는 문맥. 음식 자체의 식사 빈도를 별도로 확인하지 못함.')
add('복스티(감자 팬케이크)','Boxty (potato pancake)',['IE'],'Boxty','en',P['Boxty'],[ing('potatoes','감자'),ing('flour','가루'),ing('milk','우유','typical'),ing('egg yolk','달걀노른자','optional')],[ev(P['Boxty'],'인기가 늘고 식당 메뉴에도 등장. 아침·차와 함께 먹는 맥락 및 짭짤한 속 변형도 있음.','explicit_popular')],False,tier='snack_dessert_breakfast',reason='주요 확인 맥락이 아침·차·간식. 고기/채소 속 식사 형태는 별도 조사 필요.')

# Belgium / Netherlands
assoc('WP5_EU_005','BE',CU['BE'],'벨기에 메뉴에서 스테이크 프리트를 매우 흔하고 인기 있는 브라스리 요리로 명시.','앞선 EU005의 steak+fries와 동일한 형태. 프랑스 독점 기원으로 취급하지 않음.',kind='explicit_popular')
add('홍합과 감자튀김','Moules-frites',['BE'],'Moules-frites','fr',P['Moules-frites'],[ing('mussels','홍합','core',FISH),ing('potatoes','감자'),ing('white wine','백포도주','variant_only'),ing('butter','버터','variant_only'),ing('cream','크림','variant_only')],[ev(P['Moules-frites'],'벨기에의 홍합·감자튀김 주식사이며 여러 나라에서 인기인 요리라고 설명.','explicit_popular')],reason='벨기에 국가 연결은 명시적. 인기 표현의 범위는 여러 나라이며 벨기에 자체 섭취빈도 수치는 쓰지 않음.')
add('치킨·프리트·콩포트','Chicken, fries and compote (Brussels)',['BE'],'Kip met frieten en appelmoes','nl',CU['BE'],[ing('chicken','닭고기','core',LAND),ing('fries','감자튀김'),ing('compote','콩포트')],[ev(CU['BE'],'닭고기·프리트·콩포트 조합을 브뤼셀과 주변에서 매우 흔한 요리로 설명.')],reason='브뤼셀 주변 지역 근거. 벨기에 전국 빈도로 확대하지 않음.')
add('카르보나드 플라망드','Carbonade flamande',['BE'],'Carbonade flamande','fr',CU['BE'],[ing('beef','소고기','core',BEEF),ing('Belgian beer','벨기에 맥주'),ing('bread','빵','typical'),ing('fries','감자튀김','typical'),ing('mustard','겨자','typical')],[ev(CU['BE'],'맥주로 끓인 벨기에 소고기 스튜를 국민 요리로 설명.','traditional_only')],False)
add('부런콜 스탐폿','Boerenkoolstamppot',['NL'],'Boerenkoolstamppot','nl',CU['NL'],[ing('potatoes','감자'),ing('kale','케일'),ing('bacon','베이컨','typical'),ing('rookworst','훈제 소시지','typical'),ing('gravy','그레이비','typical')],[ev(CU['NL'],'인기 있는 네덜란드 요리이자 추운 겨울날 인기 식사로 명시.','explicit_popular')],reason='겨울 식사라는 계절 범위를 보존.')
add('캅살론','Kapsalon',['NL'],'Kapsalon','nl',P['Kapsalon'],[ing('fries','감자튀김'),ing('döner meat','도네르 고기','core',ANIMAL),ing('Gouda cheese','고다 치즈','core',DAIRY),ing('iceberg lettuce','아이스버그 양상추'),ing('garlic sauce','마늘 소스'),ing('sambal','삼발')],[ev(P['Kapsalon'],'로테르담에서 인기를 얻어 인근 가게의 수요와 네덜란드 전역 확산으로 이어진 현대 패스트푸드.','explicit_popular')],reason='지역 인기를 출발점으로 전국 확산이 확인됨. 독점적 민족 기원이 아닌 현지 다문화 음식.')
add('파넨쿠크(식사 팬케이크)','Pannenkoek (meal pancake)',['NL'],'Pannenkoek','nl',P['Pannenkoek'],[ing('flour','가루'),ing('eggs','달걀','core',EGG),ing('milk','우유','typical'),ing('soy milk','두유','variant_only'),ing('bacon','베이컨','optional'),ing('cheese','치즈','optional')],[ev(P['Pannenkoek'],'주요리로 자주 먹고 네덜란드의 전문 팬케이크 식당이 흔하다고 설명.')],uncertainties=['우유 대체 두유가 명시되어 우유를 모든 형태의 core로 고정하지 않음.'])

# Switzerland: source explicitly separates convivial fondue/raclette from staple meals.
add('뢰스티','Rösti',['CH'],'Rösti','de',CU['CH'],[ing('potatoes','감자'),ing('cheese','치즈','typical'),ing('onions','양파','typical'),ing('cold meat','차가운 고기','optional'),ing('eggs','달걀','optional')],[ev(CU['CH'],'전국적으로 인기 있는 국가 음식 절에 포함. 주식사 또는 사이드로 먹음.','explicit_popular')],roles=['lunch','dinner','main','side'])
assoc('WP_D285','CH',CU['CH'],'리소토를 이탈리아어권 티치노의 인기 음식으로 설명.','쌀+육수 중심 기존 일반 리소토와 동일. 버섯·사프란·소시지는 별도 필수가 아님.',kind='explicit_popular',reason='티치노 지역 식사 선택지. 스위스 전역의 빈도로 확대하지 않음.')
assoc('WP_D053','CH',CU['CH'],'폴렌타를 티치노의 인기 음식으로 명시하고 소시지와 함께 먹는 맥락을 제공.','기존 cornmeal 공통형이며 스위스 별도 양념·소시지를 core에 합산하지 않음.',kind='explicit_popular',reason='티치노의 식사 기반으로 포함. 단독 완전 식사인지 실제 제공 형태는 확인 필요.')
add('치즈 퐁뒤','Swiss cheese fondue',['CH'],'Käsefondue','de',CU['CH'],[ing('cheese','치즈','core',DAIRY),ing('white wine','백포도주'),ing('bread','빵')],[ev(CU['CH'],'인기 있지만 주식이 아니라 특별한 모임의 친교 음식이라고 명시.','explicit_popular')],False,tier='regional_specialty',reason='원문이 특별한 모임 음식이라고 명시하므로 일상 식사 기본값에서는 분리.',roles=['dinner','substantial_shared_meal'])
add('라클레트','Raclette',['CH'],'Raclette','fr',CU['CH'],[ing('cheese','치즈','core',DAIRY),ing('potatoes','감자','typical'),ing('mixed pickles','혼합 피클','typical')],[ev(CU['CH'],'겨울에 인기이지만 일상 주식보다는 특별한 모임 음식으로 구분.','explicit_popular')],False,tier='regional_specialty',reason='계절·모임 목적을 별도로 유지. 흔한 일상 점심/저녁이라는 일반화는 하지 않음.',roles=['dinner','substantial_shared_meal'])

# Austria / Hungary / Czechia
add('타펠슈피츠','Tafelspitz',['AT'],'Tafelspitz','de',CU['AT'],[ing('beef','소고기','core',BEEF),ing('broth','육수'),ing('horseradish','서양고추냉이','typical')],[ev(CU['AT'],'비엔나 인기 음식 목록의 육수에 삶은 소고기 요리.','explicit_popular')],reason='비엔나 인기 범위. 전체 국가 소비빈도는 미확인.')
add('자프트굴라시','Saftgulasch',['AT'],'Saftgulasch','de',CU['AT'],[ing('lean beef','살코기 소고기','core',BEEF),ing('onions','양파','core',ALLIUM)],[ev(CU['AT'],'비엔나 인기 음식 절의 소고기·많은 양파를 오래 끓이는 굴라시.','explicit_popular')],reason='비엔나 인기 목록에 근거. 헝가리 수프형과 같은 레코드로 합치지 않음.')
add('비너 슈니첼(송아지고기)','Wiener schnitzel (veal)',['AT'],'Wiener Schnitzel','de',P['Wiener schnitzel'],[ing('veal','송아지고기','core',BEEF),ing('flour','가루'),ing('eggs','달걀','core',EGG),ing('bread crumbs','빵가루'),ing('lard','라드','variant_only'),ing('clarified butter','정제 버터','variant_only')],[ev(CU['AT'],'오스트리아의 잘 알려진 고기 요리라고 설명.','traditional_only')],False,reason='인지도·국가연결·구성은 확인. 송아지형 자체의 일상 빈도는 이번 원문에서 별도 확보 못함.')
add('치르케파프리카시','Chicken paprikash',['HU'],'Paprikás csirke','hu',CU['HU'],[ing('chicken','닭고기','core',LAND),ing('paprika','파프리카 가루'),ing('cream','크림','variant_only'),ing('sour cream','사워크림','typical')],[ev(P['Chicken paprikash'],'헝가리 식탁에서 흔한 파프리카 요리 중 인기 있는 닭고기 요리로 명시.','explicit_popular')],uncertainties=['유제품 없는 유대식 조리도 개별 문서가 명시하므로 크림은 core로 고정하지 않음.'])
add('헐라슬레','Halászlé (fisherman’s soup)',['HU'],'Halászlé','hu',P["Fisherman's soup"],[ing('fish','생선','core',FISH),ing('paprika','파프리카 가루'),ing('red onions','붉은 양파','core',ALLIUM),ing('green peppers','녹색 피망'),ing('tomatoes','토마토')],[ev(CU['HU'],'인기 있는 어부의 수프를 민물생선 요리 맥락에서 명시.','explicit_popular')])
add('요커이 콩수프','Jókai bean soup',['HU'],'Jókai bableves','hu',CU['HU'],[ing('beans','콩'),ing('vegetables','채소'),ing('smoked pork hock','훈제 돼지 발목살','core',PORK),ing('noodles','면'),ing('sour cream','사워크림','typical')],[ev(CU['HU'],'콩·채소·훈제 돼지고기·면 수프 자체가 점심이나 저녁이 된다고 명시.','meal_context')],False)
add('스마제니 시르','Smažený sýr',['CZ'],'Smažený sýr','cs',P['Smažený sýr'],[ing('cheese','치즈','core',DAIRY),ing('flour','가루'),ing('eggs','달걀','core',EGG),ing('bread crumbs','빵가루')],[ev(P['Smažený sýr'],'체코에서 널리 먹는 길거리 음식이자 학생 급식의 저렴한 주식이라고 명시.')])
add('스비치코바','Svíčková na smetaně',['CZ'],'Svíčková na smetaně','cs',P['Svíčková'],[ing('beef','소고기','core',BEEF),ing('carrots','당근'),ing('parsley root','파슬리 뿌리'),ing('celeriac','셀러리악'),ing('onions','양파','core',ALLIUM),ing('sour double cream','고지방 사워크림','core',DAIRY)],[ev(P['Svíčková'],'체코의 가장 인기 있는 식사 중 하나라고 직접 설명.','explicit_popular')])
add('베프쇼 크네들로 젤로','Vepřo knedlo zelo',['CZ'],'Vepřo knedlo zelo','cs',CU['CZ'],[ing('pork','돼지고기','core',PORK),ing('dumplings','덤플링'),ing('cabbage','양배추')],[ev(CU['CZ'],'구운 돼지고기·덤플링·양배추를 가장 전형적인 체코 음식으로 설명.','traditional_only')],False)

# Romania / Sweden
add('미치','Mititei (mici)',['RO'],'Mici','ro',P['Mititei'],[ing('ground meat','다진 고기','core',LAND),ing('beef','소고기','variant_only'),ing('lamb','양고기','variant_only'),ing('pork','돼지고기','variant_only'),ing('garlic','마늘','typical'),ing('sodium bicarbonate','탄산수소나트륨','typical')],[ev(P['Mititei'],'루마니아 전역에서 매우 인기 있고 집·식당·펍에서 먹는다고 명시.','explicit_popular')],land_scope='문서는 beef/lamb/pork 조합과 현대의 pork 대체를 명시. 이 고기 형태의 대안은 육상동물이며 종 하나를 필수로 확정하지 않음.')
add('샤오르마(루마니아 샤와르마)','Șaormă (Romanian shawarma association)',['RO'],'Șaormă','ro',P['Shawarma'],[ing('meat','고기','core',LAND),ing('bread','빵','typical'),ing('vegetables','채소','typical'),ing('condiments','양념·소스','typical')],[ev(CU['RO'],'현지명 șaormă의 샤와르마를 나라에서 가장 인기 있는 길거리 음식 중 하나로 명시.','explicit_popular')],scope='루마니아의 샤와르마 문화연결과 일반 회전구이 육류형. 루마니아식 특정 소스·감자튀김 배합은 검증되지 않음.',land_scope='Shawarma 원문 고기 대안은 lamb/mutton/chicken/turkey/beef/veal. 육류형에 한정하여 E005 근거로 사용.')
add('사르말레(고기 속)','Sarmale (meat filling)',['RO'],'Sarmale','ro',CU['RO'],[ing('ground meat','다진 고기','core',ANIMAL),ing('rice','쌀'),ing('onions','양파','core',ALLIUM),ing('herbs','허브'),ing('sour cabbage leaves','절인 양배추 잎','variant_only'),ing('grape leaves','포도 잎','variant_only')],[ev(CU['RO'],'루마니아 음식으로 고기·쌀·양파 속 양배추/포도잎말이를 설명.','meal_context')],False,uncertainties=['비건 변형도 있으므로 이름에 meat filling을 한정. 잎 종류는 대안.'])
add('에르초파','Ärtsoppa (Swedish yellow pea soup)',['SE'],'Ärtsoppa','sv',P['Pea soup'],[ing('yellow peas','노란 완두콩'),ing('pork','돼지고기','typical'),ing('onions','양파','typical'),ing('thyme','타임','typical'),ing('marjoram','마조람','typical')],[ev(CU['SE'],'목요일마다 많은 식당과 가정에서 여전히 먹는 걸쭉한 식사 수프라고 명시.')])
add('셰트불라르','Köttbullar (Swedish meatballs)',['SE'],'Köttbullar','sv',P['Meatball'],[ing('ground beef','다진 소고기','core',BEEF),ing('ground pork','다진 돼지고기','optional'),ing('eggs','달걀','core',EGG),ing('breadcrumbs','빵가루'),ing('milk','우유','core',DAIRY),ing('onions','양파','core',ALLIUM)],[ev(P['Meatball'],'스웨덴 국민 요리와 식당 제공을 설명하나 인기 확대 시점은 19세기로 서술.','meal_context')],False,scope='Meatball 스웨덴 절의 통상 beef 또는 beef+pork 형태. 조리법 전체를 고정하는 판정이 아님.')
add('코르브 스트로가노프','Korv Stroganoff',['SE'],'Korv Stroganoff','sv',CU['SE'],[ing('sausage','소시지'),ing('creamy tomato sauce','크림 토마토 소스')],[ev(CU['SE'],'스웨덴의 소시지·크림 토마토 소스 요리로 명시.','meal_context')],False,uncertainties=['복합 소스 성분을 분해 추정하지 않음.'])

# Norway / Denmark / Finland
add('노르웨이 오픈 샌드위치','Norwegian open sandwich',['NO'],'Smørbrød','no',CU['NO'],[ing('bread','빵'),ing('butter','버터','typical')],[ev(CU['NO'],'버터를 바른 오픈 샌드위치를 아침과 점심으로 규칙적으로 먹는다고 명시.')],roles=['lunch','main'],uncertainties=['토핑 미확인. 광범위한 종류여서 실제 고기·생선·치즈는 별도 확인.'])
add('포리콜','Fårikål',['NO'],'Fårikål','no',CU['NO'],[ing('mutton','양고기','core',LAND),ing('cabbage','양배추'),ing('black pepper','후추'),ing('potatoes','감자','typical'),ing('wheat flour','밀가루','optional')],[ev(CU['NO'],'가을에 인기인 양고기를 흔히 사용하는 양배추 스튜이며 감자와 함께 제공.','explicit_popular')],reason='가을 식사 근거이며 연중 빈도·전국 매일 식사라고 확장하지 않음.')
add('피스케수페','Fiskesuppe (Norwegian milk-based fish soup)',['NO'],'Fiskesuppe','no',CU['NO'],[ing('fish','생선','core',FISH),ing('milk','우유','core',DAIRY),ing('vegetables','채소'),ing('carrots','당근','typical'),ing('onions','양파','typical'),ing('potatoes','감자','typical')],[ev(CU['NO'],'크림을 넣는 해산물 수프가 해안을 따라 흔하며 피스케수페를 우유 기반 생선수프로 설명.')],reason='해안 지역 수프 범주와 개별 음식 연결. 특정 식당 레시피와 일치한다는 뜻은 아님.')
add('스뫼레브뢰','Smørrebrød (Danish open sandwich)',['DK'],'Smørrebrød','da',CU['DK'],[ing('rye bread','호밀빵'),ing('butter','버터','typical'),ing('cold cuts','콜드컷','variant_only'),ing('fish','생선','variant_only'),ing('cheese','치즈','variant_only'),ing('hard-boiled egg','삶은 달걀','variant_only')],[ev(CU['DK'],'보통 점심은 간단한 스뫼레브뢰 몇 조각으로 구성된다고 명시.')],roles=['lunch','main'],uncertainties=['토핑은 대안. 모두 포함한 혼합 샌드위치가 아님.'])
add('프리카델러(육류 형태)','Frikadeller (Danish meat form)',['DK'],'Frikadeller','da',P['Frikadelle'],[ing('ground meat','다진 고기','core',LAND),ing('onions','양파','core',ALLIUM),ing('eggs','달걀','core',EGG),ing('milk','우유','optional'),ing('bread crumbs','빵가루','variant_only'),ing('oatmeal','오트밀','variant_only'),ing('flour','가루','variant_only')],[ev(CU['DK'],'흔한 저녁 선택지 절에서 프리카델러를 제시. 전통 요리 일부 쇠퇴 경고도 있음.'),ev(P['Frikadelle'],'감자와 소스로 먹는 주요리 및 인기 있는 감자샐러드 조합을 설명.','meal_context')],reason='저녁의 흔한 선택지 범주와 주요리 제공 맥락을 결합. 구체 최신 소비량은 미확인.',land_scope='덴마크 절의 육류형은 ground veal/pork/beef 조합. 생선형 fiskefrikadeller는 별도 요리로 제외.')
add('하케뵈프','Hakkebøf',['DK'],'Hakkebøf','da',CU['DK'],[ing('ground beef','다진 소고기','core',BEEF),ing('onions','양파','typical'),ing('brown sauce','브라운 소스','typical'),ing('potatoes','감자','typical')],[ev(CU['DK'],'흔한 저녁 선택지 범주에 다진 소고기 스테이크와 감자·소스 제공을 명시.')],reason='개별 인기 수치가 아닌 흔한 저녁 요리 목록 맥락. 전통식 일부 쇠퇴 경고를 유지.')
add('로히케이토','Lohikeitto',['FI'],'Lohikeitto','fi',P['Lohikeitto'],[ing('salmon','연어','core',FISH),ing('potatoes','감자'),ing('carrots','당근'),ing('leeks','리크','core',ALLIUM),ing('cream','크림','variant_only'),ing('whole milk','전유','variant_only'),ing('dill','딜','typical')],[ev(P['Lohikeitto'],'핀란드에서 흔한 연어 수프라고 명시.'),ev(CU['FI'],'생선수프를 충분한 양의 점심 또는 저녁으로 먹는다고 설명.','meal_context')],uncertainties=['cream/whole milk 대안은 동시에 core로 합산하지 않음. 이 공통형은 유제품 부재를 뜻하지 않음.'])
add('마카로닐라티코','Makaronilaatikko',['FI'],'Makaronilaatikko','fi',P['Macaroni casserole'],[ing('macaroni','마카로니'),ing('eggs','달걀','core',EGG),ing('milk','우유','core',DAIRY),ing('minced meat','다진 고기','typical')],[ev(P['Macaroni casserole'],'핀란드에서 인기 있는 음식이며 2010년 설문에서 일상 저녁 음식으로 평가.','explicit_popular')],reason='일상 저녁 근거는 2010년 설문. 현재 순위·빈도로 재사용하지 않음.')
add('헤르네케이토','Hernekeitto (Finnish green pea soup)',['FI'],'Hernekeitto','fi',P['Pea soup'],[ing('green peas','초록 완두콩'),ing('pork','돼지고기','typical'),ing('onions','양파','typical'),ing('herbs','허브','typical')],[ev(CU['FI'],'일상 주식의 예로 완두콩수프를 직접 들며 수프도 점심·저녁이 된다고 설명.','staple')],uncertainties=['돼지고기는 통상 조리 또는 별도 곁들임으로 원문이 설명하여 core로 고정하지 않음.'])

# Croatia / Serbia / Bosnia: shared culture does not establish exclusive national origins.
add('마니스트라 나 포메','Manistra na pome',['HR'],'Manistra na pome','hr',CU['HR'],[ing('pasta','파스타'),ing('tomato sauce','토마토 소스')],[ev(CU['HR'],'달마티아에서 특히 인기인 파스타 중 토마토 소스 파스타를 주식으로 명시.','staple')],reason='달마티아 지역 근거. 파스타 전체나 국가 독점 기원을 주장하지 않음.')
add('가금류와 믈린치','Poultry with mlinci',['HR'],'Piletina s mlincima','hr',CU['HR'],[ing('poultry','가금류','core',LAND),ing('mlinci','믈린치')],[ev(CU['HR'],'가금류와 믈린치 조합을 크로아티아 내륙에서 인기 있는 음식으로 명시.','explicit_popular')],scope='Croatian cuisine 캡션의 poultry with mlinci 일반형. 닭·칠면조 중 한 종을 확정하지 않음.',reason='내륙 지역 인기 범위. 현지 검색명은 가금류 조합을 좁히지 않도록 영문 병기.',uncertainties=['mlinci의 가루·달걀·지방 구성은 이번 출처 문구로 확인하지 못함.'])
foods[-1]['localNames']=[];foods[-1]['mapQuery']='poultry with mlinci Croatia'
add('플레스카비차','Pljeskavica',['RS','HR','BA'],'Pljeskavica','sr',P['Pljeskavica'],[ing('minced meat','다진 고기','core',LAND),ing('pork','돼지고기','variant_only'),ing('beef','소고기','variant_only'),ing('lamb','양고기','variant_only'),ing('onions','양파','typical')],[ev(P['Pljeskavica'],'세르비아 주요리이며 보스니아와 크로아티아에서도 인기 있다고 명시.','explicit_popular'),ev(CU['RS'],'세르비아에서 가장 인기 있는 고기 요리 중 하나로 명시.','explicit_popular')],land_scope='본문은 pork/beef/lamb 혼합, 인용 근거에는 lamb+beef 형태를 설명한다. 이 meat form의 대안은 모두 육상동물.',uncertainties=['고기 종 비율·조합은 변형이 있으므로 pork/beef/lamb 각각을 모든 형태의 core로 단정하지 않음.'])
# Serbian and Bosnian ćevapi composition is kept separate: sources disagree on Bosnian universal meat mix.
add('체바피(세르비아 육류 형태)','Ćevapi (Serbian meat form)',['RS'],'Ćevapi','sr',P['Ćevapi'],[ing('minced meat','다진 고기','core',LAND),ing('beef','소고기','variant_only'),ing('lamb','양고기','variant_only'),ing('pork','돼지고기','variant_only'),ing('onions','양파','typical')],[ev(CU['RS'],'가장 인기 있는 세르비아 고기 요리 중 하나로 명시.','explicit_popular')],land_scope='Ćevapi 본문의 Serbian ćevapčići 대안은 beef/lamb/pork 또는 조합.')
add('도마차 수파','Domaća supa (Serbian home soup)',['RS'],'Domaća supa','sr',CU['RS'],[ing('broth','육수'),ing('chicken','닭고기','variant_only'),ing('beef','소고기','variant_only'),ing('noodles','면','variant_only'),ing('dumplings','덤플링','variant_only')],[ev(CU['RS'],'점심 전식으로 수프를 거의 항상 먹고 간단한 소고기·가금류 수프가 가장 흔하다고 설명.')],False,tier='side_or_component',reason='흔한 음식이지만 주로 점심 전식으로 명시. 단독 한 끼 기본 추첨에서 분리.',roles=['lunch','side'])
add('보스니아 체바피','Ćevapi (Bosnian meat form)',['BA'],'Ćevapi','bs',P['Ćevapi'],[ing('minced beef','다진 소고기','core',BEEF),ing('lamb','양고기','variant_only'),ing('onions','양파','typical'),ing('somun','소문빵','typical')],[ev(P['Ćevapi'],'구유고슬라비아 문화권에서 인기인 구이이며 보스니아 국민 음식으로 명시.','explicit_popular')],uncertainties=['개별 Ćevapi 문서는 보스니아형을 beef로, 국가 요리 문서는 lamb+beef로 설명. beef 공통만 고정하고 lamb는 변형으로 보존.'])
add('부레크(보스니아 고기 속)','Bosnian burek (meat filling)',['BA'],'Burek','bs',P['Börek'],[ing('yufka','유프카 반죽'),ing('meat','고기','core',ANIMAL)],[ev(P['Börek'],'구유고 문화권에서 매우 흔한 부레크이며 보스니아에서는 고기 속 형태를 어느 끼니에도 먹음.')],scope='Bosnia 절의 고기 속 나선형 burek. cheese sirnica·spinach zeljanica와 같은 레코드로 합치지 않음.')
add('베고바 초르바','Begova čorba',['BA'],'Begova čorba','bs',CU['BA'],[ing('meat','고기','core',ANIMAL),ing('vegetables','채소')],[ev(CU['BA'],'고기와 채소로 만드는 인기 있는 보스니아 수프로 명시.','explicit_popular')],uncertainties=['고기 종·닭고기·오크라 등 세부 구성은 이 문구에서 미확인.'])

# Distinguish direct individual popularity from regional/category linkage.
for r in reviews:
    if r['include'] and r['foodId'] in {'WP5_EUX_006','WP5_EUX_012','WP5_EUX_031','WP5_EUX_032','WP5_EUX_034','WP5_EUX_035','WP_D053'}:
        r['confidence']='contextual'

review_doc=dict(region='europe_expansion',countries=countries,newCountries=[dict(code=c,nameKo=k,nameEn=e,flag=f) for c,k,e,f in COUNTRY_ROWS],sources=sources,reviews=reviews,countryAssociationAdditions=links,metadata=dict(reviewDate='2026-11-03',scope='User-authorized expansion beyond original 35 countries; bounded Wikipedia sample, not census',unknownIsNotRare=True,independentReauditComplete=False))
addition_doc=dict(foods=foods,terms=terms,metadata=dict(coreIsScopedComposition=True,allRecipesPartial=True,independentReauditComplete=False,noTrueDietaryEvaluations=True))
for filename,obj in [('europe_expansion_review.json',review_doc),('europe_expansion_additions.json',addition_doc)]:
    (OUT/filename).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
allids={f['id'] for f in BASE['foods']+EU['foods']+foods};allterms={t['id'] for t in BASE['terms']+terms}
assert len({f['id'] for f in foods})==len(foods)
assert all(r['foodId'] in allids and r['country'] in countries for r in reviews)
assert len({(r['country'],r['foodId']) for r in reviews})==len(reviews)
assert all(i['termId'] in allterms for f in foods for i in f['ingredients'])
assert len({i['id'] for f in foods for i in f['ingredients']})==sum(len(f['ingredients']) for f in foods)
assert all(r['usageEvidence'] and any(e['evidenceType'] in ['explicit_common','explicit_popular','staple'] for e in r['usageEvidence']) for r in reviews if r['include'])
assert all(e['sourceId'] in sm for r in reviews for e in r['usageEvidence'])
assert all(not f['evaluations'] for f in foods)
for f in foods:
    core={i['id'] for i in f['ingredients'] if i['presence']=='core'}
    assert all(set(n['ingredientIds'])<=core for n in f['negativeFindings'])
summary=dict(countries=len(countries),newFoods=len(foods),countryAssociationAdditions=len(links),totalReviews=len(reviews),included=sum(r['include'] for r in reviews),sourceRecords=len(sources),newIngredientStatements=sum(len(f['ingredients']) for f in foods),newTerms=len(terms),byCountry={c:dict(reviewed=sum(r['country']==c for r in reviews),included=sum(r['country']==c and r['include'] for r in reviews)) for c in countries},validation='passed')
(OUT/'europe_expansion_validation.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(summary,ensure_ascii=False,indent=2))
