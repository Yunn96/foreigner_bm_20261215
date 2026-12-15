import json, hashlib
from pathlib import Path
from datetime import datetime, timezone

HERE = Path(__file__).parent
PACKET = json.loads((HERE.parent/'reader_a_packet.json').read_text())
AT = '2026-11-10T14:07:17Z'
S = {}
def src(sid, title, url, section, paraphrase, revision=None, status='read', note=None):
    S[sid] = dict(sourceId=sid, title=title, url=url, status=status, accessedAt=AT,
        accessTimePrecision='session timestamp recorded after reads, not individual HTTP request time',
        section=section, readScope=section, paraphrase=paraphrase,
        revisionId=revision, revisionNote='Revision unknown unless visible in returned page text.',
        accessMethod='web tool public Wikipedia article text; not local prior excerpts')
    if note: S[sid]['limitations']=note
    return sid

src('A01','Tonkatsu','https://en.wikipedia.org/wiki/Tonkatsu','Lead; Preparation and serving; Variations, lines 153–199',
    'Pork cutlet defines the dish. Egg coating is usual; cheese stuffing is a variation. Sauces and soup are serving accompaniments. Historical beef cutlets and other katsu are not tonkatsu.')
src('A02','Tabbouleh','https://en.wikipedia.org/wiki/Tabbouleh','Lead; History; Regional variations, lines 154–177',
    'The salad includes onion with parsley, grain, tomato and mint. Listed alternatives affect grain or vegetables; these paragraphs do not establish an exhaustive recipe.')
src('A03','Shiro (food)','https://en.wikipedia.org/wiki/Shiro_(food)','Lead and Preparation, lines 133–160',
    'Legumes form the base. Onion and garlic are often added. Named forms include butter-containing preparations and bozena with unspecified meat; the general dish is described as vegan.', '1363629216')
src('A04','Kānga waru','https://en.wikipedia.org/wiki/K%C4%81nga_waru','Lead; Preparation, lines 106–140',
    'Preparation explicitly mixes corn, flour, sugar, butter, milk and sweet potato before wrapping and steaming. The short page cites one contemporary recipe; traditional universality is not established.')
src('A05','Bún ốc','https://en.wikipedia.org/wiki/B%C3%BAn_%E1%BB%91c','Lead; Introduction; textual lead caption, lines 111–132',
    'Snails, noodles, broth and tofu are described components. Bones in broth lack a species. Shrimp paste is optional. A caption explicitly labels added pork ribs and scallions; this is a particular serving, not image inference.')
src('A06','Куліш (страва)','https://uk.wikipedia.org/wiki/%D0%9A%D1%83%D0%BB%D1%96%D1%88_(%D1%81%D1%82%D1%80%D0%B0%D0%B2%D0%B0)','Ukrainian definition; historical preparation, lines 117–145',
    'Ukrainian millet kulish uses meat broth or water and salo with onion and garlic. Historical additions include fish; regional millet forms use milk, whey or buttermilk. Belarusian flour preparation is a separate scope.')
src('A07','Ghanaian cuisine','https://en.wikipedia.org/wiki/Ghanaian_cuisine','Street foods in Ghana, lines 234–241',
    'Kosua ne meko is identified as eggs with pepper. This single entry does not disclose the full relish composition.')
src('A08','Tteokguk','https://en.wikipedia.org/wiki/Tteokguk','Lead; History; Ingredients and varieties, lines 146–165',
    'Rice cakes in broth define the dish. Animal-protein broth is described as general, with beef, chicken, pork, pheasant or seafood examples. Egg, meat and spring-onion garnish vary. Gim is seaweed, not a seafood conflict.')
src('A09','Chikhirtma','https://en.wikipedia.org/wiki/Chikhirtma','Infobox and lead, lines 117–125',
    'The short description specifies chicken broth thickened with whole beaten eggs or yolks. The infobox also lists turkey/chicken meat. Vegetable detail is sparse.', '1341972771', note='Wikipedia rewrite-quality warning visible.')
src('A10','Mpoto mpoto','https://en.wikipedia.org/wiki/Mpoto_mpoto','Infobox and lead, lines 110–118',
    'Yam or cocoyam pottage explicitly includes fish and onion. The page calls Nigerian asaro an alternative name, without separately documenting its Nigerian recipe variations.')
src('A11','Sosatie','https://en.wikipedia.org/wiki/Sosatie','Lead and Preparation, lines 120–134',
    'Skewered meat defines sosatie; lamb is usual, while beef and chicken are examples among varying recipes. Onion and garlic appear in the described marinade. Other-meat wording leaves species open.')
src('A12','Tiradito','https://en.wikipedia.org/wiki/Tiradito','Complete substantive lead, lines 110–112',
    'Raw fish defines tiradito; scallops occur in stylized variants. The article says an onion-free characterization is not universal. Spicy sauce composition is not detailed.', '1368979793')
src('A13','Mala xiang guo','https://en.wikipedia.org/wiki/Mala_xiang_guo','Lead; Description and ingredients; History and origins, lines 118–144',
    'Ingredients are selected by customers. Animal flesh and seafood are possible; named examples include chicken, beef and pork. The text also describes vegetable preparations and unspecified seasoning mixtures.')
src('A14','Burmese cuisine','https://en.wikipedia.org/wiki/Burmese_cuisine','Noodle soups entry, lines 269–275',
    'Ohn-no khauk swè is identified as wheat noodles with curried chicken in coconut broth. Other neighboring noodle dishes are not its ingredients.')
src('A15','Swiss cuisine','https://en.wikipedia.org/wiki/Swiss_cuisine','National dishes: Rösti, lines 200–204',
    'Rösti is a potato cake. Cheese, onion, cold meat or eggs are described as usual main-course accompaniments, separate from the cake.')
src('A16','Sabich','https://en.wikipedia.org/wiki/Sabich','Infobox; lead; Ingredients and description, lines 128–135 and 161–168',
    'Eggplant and hard-boiled eggs characterize the sandwich. Onion is generally used. Condiments vary; egg cooking in hamin is mentioned but its composition and transfer are not established.')
src('A17','Maeun-tang','https://en.wikipedia.org/wiki/Maeun-tang','Infobox and complete descriptive lead, lines 115–135',
    'Fish soup is prepared with onion and garlic. Other shellfish can be added. Generic meat in the infobox has no species. Sauces are not fully decomposed.',note='Article more-citations warning visible.')
src('A18','Belgian cuisine','https://en.wikipedia.org/wiki/Belgian_cuisine','Typical dishes: Waterzooi entry, line 243',
    'Waterzooi is described as chicken or fish soup/stew with vegetables, cream and eggs.')
src('A19','Hungarian cuisine','https://en.wikipedia.org/wiki/Hungarian_cuisine','Typical Hungarian dishes: Main courses, row at line 298',
    'Paprikás krumpli is described with potatoes, red pepper and kolbász, sometimes partially replaced by frankfurter. The row is not a full recipe.')
src('A20','Dominican Republic cuisine','https://en.wikipedia.org/wiki/Dominican_Republic_cuisine','Spaghetti a la Dominicana entry, line 202',
    'The named spaghetti dish explicitly contains Dominican salami. Adjacent sazón and guisado recipes cannot be transferred into this entry.')
src('A21','Cuisine algérienne','https://fr.wikipedia.org/wiki/Cuisine_alg%C3%A9rienne','Pasta discussion: Dwida, lines 401–402',
    'Dwida denotes thin pasta. Jijel preparation includes chicken and kadid; Annaba preparation is a milk soup, sometimes with fresh cheese. No city is specified by the packet.')
src('A22','Shawarma','https://en.wikipedia.org/wiki/Shawarma','Lead; Africa/Nigeria, lines 197–202 and 233–238',
    'Nigeria has distinct chicken, beef and combined forms. Nigerian preparation includes garlic and onion powder, sausage/hot dog, bouillon and creamy condiments. The packet selects chicken, not the beef or combined forms.')
src('A23','Manchurian (dish)','https://en.wikipedia.org/wiki/Manchurian_(dish)','Lead; History; Variations and Manchurian with gravy, lines 125–152',
    'Gobi is the cauliflower form. Common ingredients include spring onion and garlic in both dry and gravy forms. Thickened gravy and rice accompaniments are described without complete sauce or batter composition.', '1371145420')
src('A24','Rösti','https://en.wikipedia.org/wiki/R%C3%B6sti','Lead; Preparation; Classic dishes, lines 151–188',
    'Basic rösti is potato. Fat choices include oil, butter or cheese; bacon and onion are regional additions. Eggs and veal sausage appear in separate serving combinations.', '1355776417')
src('A25','Waterzooi','https://en.wikipedia.org/wiki/Waterzooi','Lead and all Varieties subsections, lines 129–153',
    'The article explicitly says every version shares egg yolk, cream and vegetable broth. Fish or chicken is the required main alternative; onion and leek are listed vegetables.')
src('A26','Сало','https://uk.wikipedia.org/wiki/%D0%A1%D0%B0%D0%BB%D0%BE','Definition paragraph, lines 147–163',
    'Salo is animal subcutaneous fat, most often pig. Rendered beef or sheep fat is separately named tallow. The generic salo term alone does not identify the animal in kulish.')
src('A27','Hungarian sausages','https://en.wikipedia.org/wiki/Hungarian_sausages','Preparation and Kolbász, lines 119–140',
    'Hungarian sausages have differing meat and seasoning formulations. Kolbász is described with garlic; examples include pork and mixed beef/pork forms. Optional additions across the broader sausage category include egg and dairy.',note='More-citations warning; general sausage formulations are not a mandatory recipe for a named dish.')
src('A28','Salami','https://en.wikipedia.org/wiki/Salami','Lead and Ingredients, lines 184–192 and 215–228',
    'General salami is meat-based, often pork; other meats and typical garlic are described. This general definition is not used to override the narrower Dominican formulation.',note='Read for comparison of ingredient identity; not used as proof of Dominican garlic.')
src('A29','Sausage','https://en.wikipedia.org/wiki/Sausage','Lead, line 251',
    'Sausage is described as a meat product often using pork, beef or poultry, with other ingredients and seasonings. Those species are possibilities, not compulsory in Nigerian sausage.')
src('A30','Mayonnaise','https://en.wikipedia.org/wiki/Mayonnaise','Infobox and lead, lines 204–216',
    'Mayonnaise normally contains egg yolk, oil and acid; eggless commercial versions are explicitly noted. Nigerian mayo formulation remains unidentified.')
src('A31','Israeli cuisine','https://en.wikipedia.org/wiki/Israeli_cuisine','Sabich salad, haminados and street foods entries, lines 256, 358, 470',
    'Sabich salad includes egg. Haminados sometimes replace the usual egg in sabich. No detailed sandwich meat or broth transfer is stated.')
src('A32','Ohn no khao swè','https://en.wikipedia.org/wiki/Ohn_no_khao_sw%C3%A8','Infobox and lead, lines 119–139',
    'Chicken broth, eggs, onions and fish sauce are stated. Some versions replace coconut milk with evaporated milk. Nearby descriptions of related international dishes are outside the named scope.',note='Visible warning of suspected large-language-model text, tied to 2024 edits; added details are retained with this source-quality limitation, not independently confirmed.')
src('A33','Paprikás krumpli','https://fr.wikipedia.org/wiki/Paprik%C3%A1s_krumpli','Lead, lines 124–125',
    'The French page describes a potato stew with onion, garlic and smoked kolbász; it does not discuss sausage-free scope.')
src('A34','Картофельный паприкаш','https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D1%80%D1%82%D0%BE%D1%84%D0%B5%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%BF%D0%B0%D0%BF%D1%80%D0%B8%D0%BA%D0%B0%D1%88','Entire substantive description, lines 8–10',
    'The Russian page identifies paprikás krumpli as a potato side dish; sausage transforms it into a main course. It specifies onion and garlic, and an unspecified cooking fat.', '139033094')
src('A35','Salami dominicano','https://es.wikipedia.org/wiki/Salami_dominicano','Infobox and lead, lines 107–115',
    'Dominican salami uses pork and beef, with chicken and turkey variants. The recipe of the salami in a particular spaghetti dish remains unidentified.', '174855239')
src('A36','Salami (Spanish)','https://es.wikipedia.org/wiki/Salami','En la República Dominicana, lines 217–224',
    'Dominican formulations include pork, beef and poultry; some companies additionally use herring. This supports a possible fish ingredient in the named composite, not universal fish content.')
src('A37','Bacon','https://en.wikipedia.org/wiki/Bacon','Lead, lines 200–213',
    'Unqualified bacon is defined as cured pork. Separately named imitations from other animals and plants exist; the rösti text does not specify these substitutes.')
src('A38','Fish sauce','https://en.wikipedia.org/wiki/Fish_sauce','Definition and use, lines 249–252',
    'The condiment is made from fish or krill. Both named origins meet P003; ingredient-level definitions do not verify a restaurant brand.')
src('A39','Paprikás krumpli (Hungarian)','https://hu.wikipedia.org/wiki/Paprik%C3%A1s_krumpli','Lead and Elkészítési módjai, lines 115–133',
    'The Hungarian article lists potato, onion and sausage/frankfurter, with bacon and dumpling variants; sour-cream cucumber salad may accompany it. This is narrower than the Russian side-dish description.',note='Displayed reviewed-version date: 2026-02-25; not asserted as latest edit time.')
src('A40','Relish','https://en.wikipedia.org/wiki/Relish','Varieties: Meko entry, line 175',
    'Meko is described as tomato, onion and pepper relish typically eaten in kosua ne meko. The typical association supports possible onion, not a compulsory full recipe.', '1382517285',note='Visible last edited timestamp: 2026-10-29 02:09 UTC.')
src('A41','Ohn no khao swe (unaccented URL)','https://en.wikipedia.org/wiki/Ohn_no_khao_swe','Attempted article open',
    'No article text returned: web tool Cache miss.',status='unavailable')
src('A42','On no khauk swe (linked alias)','https://en.wikipedia.org/wiki/On_no_khauk_swe','Attempted linked article open',
    'No article text returned: web tool Cache miss.',status='unavailable')

AN = ['E001','E002','E003','E004']
LAND = AN+['E005']
PIG = LAND+['P001']
BEEF = LAND+['P002']
SEA = AN+['P003']
DAIRY = ['E001','E004']
EGG = ['E001','E003']
ALLIUM = ['P008']
CASE = {}

def begin(fid, ids, desc, variants=(), status='resolved', uncertainties=()):
    c=next(c for c in PACKET['cases'] if c['foodId']==fid)
    o={k:c[k] for k in ['caseId','foodId','assignmentRole','nameEn']}
    o.update(scopeResolution=dict(status=status,description=desc,namedVariants=list(variants)),
        sources=[S[x] for x in ids],ingredients=[],options=[],uncertainties=list(uncertainties))
    o['uncertainties'].append('읽은 설명은 완전 재료표가 아니다. 언급되지 않은 충돌은 성분 부재나 안전을 뜻하지 않는다.')
    CASE[fid]=o
    return o

def ing(c, raw, presence, sid, mapping=(), scope='named dish', reason=None, choice=None, parent=None, defs=None):
    iid=f"{c['caseId']}_I{len(c['ingredients'])+1:02}"
    v=dict(id=iid,raw=raw,presence=presence,sourceIds=[sid] if isinstance(sid,str) else sid,
        scope=scope,choiceGroup=choice,excludedOptionIds=list(mapping),
        mappingRationale=reason or ('직접 명명한 재료를 해당 제외 대상에 연결한다.' if mapping else '명명 재료 자체로는 9개 제외 대상에 연결하지 않는다. 복합 내부는 별도 미확인이다.'))
    if parent: v['parentIngredientId']=parent
    if defs: v['definitionSourceIds']=defs
    c['ingredients'].append(v)
    return iid

def plants(c, terms, presence, sid, scope='named dish'):
    for x in terms.split('|'): ing(c,x,presence,sid,scope=scope)

def group(gid, branch, required=False, exhaustive=False):
    return dict(id=gid,required=required,exhaustive=exhaustive,branchId=branch)

c=begin('WP_D010',['A01'],'Pork tonkatsu; other meats in the katsu family are excluded.', ['cheese-stuffed tonkatsu','katsudon serving'],uncertainties=['소스·panko·별도 된장국의 내부 구성과 기름 기원은 미확인이다. 역사적 소고기 katsu를 현재 tonkatsu로 옮기지 않았다.'])
ing(c,'pork fillet / loin','core','A01',PIG,reason='두 직접 명명한 부위 모두 돼지고기다.'); ing(c,'egg','typical','A01',EGG)
ing(c,'cheese','variant','A01',DAIRY,scope='cheese-stuffed form'); plants(c,'panko|cooking oil','core','A01')
ing(c,'tonkatsu sauce / miso soup','typical','A01',scope='separate serving accompaniments')

c=begin('WP_D093',['A02'],'General tabbouleh; the country does not select a grain variant.', ['semolina substitution','lettuce addition'])
ing(c,'onion','core','A02',ALLIUM); plants(c,'parsley|bulgur|tomato|mint|olive oil|lemon juice','core','A02')

c=begin('WP_D105',['A03'],'General shiro includes named non-vegan variants; they are not required in plain shiro.', ['tegabino','bozena','fit-fit'],status='partial',uncertainties=['meat의 종·육상 여부는 미기재다. 자주 쓰인다는 선행 표현과 unhedged Preparation 문장의 차이를 보존해 양파·마늘은 typical로 둔다.'])
plants(c,'chickpeas|broad bean meal','core','A03')
for term in ['onions','garlic']: ing(c,term,'typical','A03',ALLIUM)
ing(c,'butter / niter kibbeh','variant','A03',DAIRY,scope='tegabino or butter variant')
ing(c,'meat','variant','A03',AN,scope='bozena shiro',reason='동물 살은 명시되지만 종·육상 여부를 추정하지 않는다.')

c=begin('WP_D1079',['A04'],'The described wrapped-and-steamed preparation is identified; historical universality remains unverified.',uncertainties=['짧은 Preparation의 현대 recipe 출처를 직접 다시 읽지는 않았다.'])
ing(c,'butter','core','A04',DAIRY); ing(c,'milk','core','A04',DAIRY)
plants(c,'corn|flour|sugar|kūmara','core','A04')

c=begin('WP_D1120',['A05'],'Snail-noodle dish with hot/cold service; caption additions remain optional scope.', ['hot broth','separate cold broth','added pork ribs'],uncertainties=['뼈 육수의 동물 종은 알 수 없다. 사진은 분석하지 않았고 pork ribs/scallions는 원문의 캡션 텍스트만 사용했다.'])
ing(c,'snails','core','A05',SEA,reason='달팽이는 연체동물이며 원문은 육상 사촌과 구별한 식용 달팽이를 설명한다.')
ing(c,'bones','core','A05',AN,scope='broth',reason='동물 뼈 육수; 돼지·소·육상 종은 지정되지 않았다.')
ing(c,'shrimp paste','optional','A05',SEA)
ing(c,'pork ribs','variant','A05',PIG,scope='caption-described added-ribs serving')
ing(c,'scallions','variant','A05',ALLIUM,scope='caption-described topping')
plants(c,'rice noodles|tofu|tomatoes','core','A05')

c=begin('WP_D1220',['A06','A26'],'Ukrainian millet form; Belarusian flour form is excluded.', ['water base','meat-broth base','historical fish addition','regional milk/whey/buttermilk'],uncertainties=['salo의 음식 내 종은 미기재다. 정의의 가장 흔한 돼지를 필수 돼지로 바꾸지 않았다. 별도로 이름 붙은 rendered tallow 설명은 이 음식의 소 지방 확정 근거가 아니다.'])
sid=ing(c,'сало','core','A06',AN,reason='A26은 동물 피하 지방으로 정의하므로 도축 유래 몸 재료에 해당한다. 종은 미지정.',defs=['A26'])
ing(c,'pig fat','typical',['A06','A26'],['E005','P001'],scope='common origin of salo; dish origin unspecified',reason='정의의 가장 흔한 기원만 연결해 possible로 유지한다.',parent=sid,defs=['A26'])
for term in ['цибуля','часник']: ing(c,term,'core','A06',ALLIUM,reason='우크라이나어 직접 재료명은 각각 양파·마늘이다.')
ing(c,'meat broth','optional','A06',AN,choice=group('kulish_liquid','meat',True,True))
ing(c,'water','core','A06',choice=group('kulish_liquid','water',True,True))
ing(c,'fish','variant','A06',SEA,scope='historical addition')
for term in ['milk','whey','buttermilk']: ing(c,term,'variant','A06',DAIRY,scope='regional millet form')
ing(c,'millet','core','A06')

c=begin('WP_D1285',['A07','A40'],'Egg-and-pepper dish identified; typical meko is separately sourced.',status='partial',uncertainties=['기본 음식 설명은 한 문장이다. Meko 연계는 typical이라는 출처 표현대로 가능 수준이다.'])
ing(c,'eggs','core','A07',EGG); ing(c,'pepper','core','A07')
rid=ing(c,'meko','typical','A40',scope='relish normally associated with the egg dish')
ing(c,'onions','typical','A40',ALLIUM,scope='meko relish',parent=rid,defs=['A40'])
plants(c,'tomato|spicy pepper','typical','A40','meko relish')

c=begin('WP_D163',['A08'],'Generic tteokguk, with general broth examples and variable garnish; no specific variant selected.', ['beef','chicken','pork','pheasant','seafood broth'],status='partial',uncertainties=['generally로 시작한 동물성 육수 예시는 필수·완결 OR 목록으로 판정하지 않는다. 육수·간장·만두 변형을 완전 분석한 것이 아니다.'])
ing(c,'rice cakes','core','A08')
for term,mp in [('beef',BEEF),('chicken',LAND),('pork',PIG),('pheasant',LAND),('seafood',SEA)]:
    ing(c,term,'typical','A08',mp,scope='general broth examples',choice=group('tteokguk_protein',term,False,False))
ing(c,'eggs','typical','A08',EGG,scope='variable garnish'); ing(c,'spring onions','typical','A08',ALLIUM,scope='variable garnish')
ing(c,'gim','typical','A08',scope='garnish',reason='해조류이므로 P003 대상이 아니다.')

c=begin('WP_D403',['A09'],'Named Georgian egg-thickened poultry soup.',uncertainties=['야채가 거의 없다는 진술은 마늘·양파의 부재를 보증하지 않는다. 짧고 rewrite warning이 있는 음식 설명이다.'])
ing(c,'chicken broth','core','A09',LAND); ing(c,'egg / yolk','core','A09',EGG)
ing(c,'turkey','variant','A09',LAND,scope='infobox meat alternative')

c=begin('WP_D486',['A10'],'Source explicitly equates mpoto mpoto and Nigerian asaro; separately scoped Nigerian recipes remain unverified.',status='partial',uncertainties=['Ghanaian 기본 설명을 국가별 모든 Asaro 조리형으로 일반화하지 않는다. 이 판정은 직접 문서화된 동일명 구성에 한한다.'])
ing(c,'fish','core','A10',SEA); ing(c,'onion','core','A10',ALLIUM)
plants(c,'yam / cocoyam|palm oil|tomatoes|pepper|water','core','A10')

c=begin('WP_D516',['A11'],'General meat skewer; specific meat species and marinade vary.',status='partial',uncertainties=['generic meat는 동물 살만 확정한다. 열거된 육상 고기 목록은 완결 OR이라고 진술되지 않았다.'])
ing(c,'meat','core','A11',AN,reason='동물 살 확정, 종과 육상 여부는 포괄하지 않는다.')
ing(c,'lamb / mutton','typical','A11',LAND); ing(c,'beef','variant','A11',BEEF); ing(c,'chicken','variant','A11',LAND)
for term in ['onions','garlic']: ing(c,term,'typical','A11',ALLIUM,scope='described marinade; recipes vary')

c=begin('WP_D571',['A12'],'Raw-fish tiradito; stylized mollusc and onion variants remain separate.',uncertainties=['양파 부재 주장이 universal하지 않다는 원문은 possible만 지지한다. spicy sauce 내부는 미확인이다.'])
ing(c,'raw fish','core','A12',SEA); ing(c,'scallops','variant','A12',SEA)
ing(c,'onions','variant','A12',ALLIUM,reason='양파를 넣지 않는다는 설명이 보편적이지 않다고 원문이 한정한다.')
ing(c,'spicy sauce','core','A12')

c=begin('WP_D656',['A13'],'Customer-selected mixed stir-fry; no fixed protein recipe.',status='partial',uncertainties=['재료 선택에 따라 동물성 재료가 달라진다. 마라 소스·소시지·미트볼 내부는 별도 완전 분석하지 않았다.'])
for term,mp in [('chicken',LAND),('beef',BEEF),('pork',PIG),('seafood',SEA)]: ing(c,term,'optional','A13',mp,scope='customer-selected ingredients')
plants(c,'tofu|vegetables','optional','A13'); plants(c,'Szechuan peppercorn|dry chili','core','A13')
ing(c,'seasonings','unknown','A13')

c=begin('WP5_ASX_024',['A14','A32','A38','A41','A42'],'Burmese coconut chicken noodle dish; aliases resolved through accented article title.', ['evaporated-milk substitution','shwe taung dry variation'],uncertainties=['A32에 LLM-text 경고가 보였다. A14의 chicken 설명은 별도로 일치하지만 fish sauce·onion 세부는 같은 수준의 별도 확인이 없다. 두 alias 접근은 Cache miss였다.'])
ing(c,'chicken','core',['A14','A32'],LAND); ing(c,'eggs','core','A32',EGG)
ing(c,'onions','core','A32',ALLIUM)
fs=ing(c,'fish sauce','core','A32',SEA,reason='A38의 fish/krill 두 기원 모두 어류·갑각류 제외에 해당한다.',defs=['A38'])
ing(c,'fish / krill','core',['A32','A38'],SEA,scope='fish sauce definition',parent=fs,defs=['A38'])
ing(c,'evaporated milk','variant','A32',DAIRY,scope='some versions substituting coconut milk')
plants(c,'wheat noodles|coconut milk','core','A32')

c=begin('WP5_EUX_012',['A15','A24','A37'],'Potato rösti, with additions and separately served meal combinations distinguished.', ['plain','bacon or cheese additions','egg or veal-sausage serving'],uncertainties=['별도 곁들임은 감자 패티의 필수 재료가 아니다. 지방 기원과 가공육 구성은 고정되지 않는다.'])
ing(c,'potato','core','A24')
for term in ['butter','cheese']: ing(c,term,'optional','A24',DAIRY)
bid=ing(c,'bacon','variant','A24',PIG,scope='regional addition',reason='A37의 unqualified bacon은 돼지고기; 추가형이므로 가능 충돌만.',defs=['A37'])
ing(c,'onion','variant','A24',ALLIUM,scope='regional addition')
ing(c,'eggs','typical',['A15','A24'],EGG,scope='separate accompaniment')
ing(c,'veal sausage','variant','A24',BEEF,scope='separate named serving combination',reason='veal은 명시된 소고기 성분이며 패티의 필수 재료가 아니다.')
ing(c,'cold meat','typical','A15',AN,scope='separate accompaniment')

c=begin('WP5_OTX_037',['A16','A31'],'Egg-and-eggplant sabich sandwich; salad form is separately named.', ['haminados egg','bread-free salad'],uncertainties=['함께 조리한 hamin/tbit의 내부와 계란으로의 재료 이동은 확인되지 않아 육류로 연결하지 않는다. Condiments 전체 성분은 미확인이다.'])
ing(c,'hard-boiled eggs','core','A16',EGG); ing(c,'onion','typical','A16',ALLIUM)
plants(c,'eggplant|pita / laffa|salad|amba|tahini sauce','core','A16')
ing(c,'hummus / zhug','optional','A16')

c=begin('WP7_AS_005',['A17'],'Fish maeun-tang; additional shellfish and undefined infobox meat are separated.',uncertainties=['infobox meat는 종 미상이며 육상 동물로 자동 연결하지 않는다. 고추장·간장의 하위 성분은 미확인이다.'])
ing(c,'fish','core','A17',SEA)
for term in ['onion','garlic']: ing(c,term,'core','A17',ALLIUM)
for term in ['crabs','clams','oysters']: ing(c,term,'optional','A17',SEA)
ing(c,'meat','typical','A17',AN,scope='infobox generally used, species not stated')
plants(c,'gochujang|soy sauce','core','A17')

c=begin('WP7_EU_018',['A18','A25'],'Waterzooi fish/chicken alternative; source expressly states shared base across versions.', ['fish','chicken'])
for term,mp in [('fish',SEA),('chicken',LAND)]: ing(c,term,'core','A25',mp,choice=group('waterzooi_protein',term,True,True))
ing(c,'egg yolk','core','A25',EGG); ing(c,'cream','core','A25',DAIRY)
for term in ['onions','leeks']: ing(c,term,'core','A25',ALLIUM)
ing(c,'vegetable broth','core','A25')

c=begin('WP7_EU_146',['A19','A27','A33','A34','A37','A39'],'Shared identity but sources differ on sausage-free side versus sausage main-course form; no form qualifier in packet.', ['sausage main course','potato side dish','bacon variant','sour-cream salad accompaniment'],status='partial',uncertainties=['영문·프랑스어·헝가리어는 소시지를 기본으로, 러시아어는 추가 시 주식이 되는 형태로 설명한다. 한 쪽만 선택해 필수로 합치지 않았다. 조리용 fat와 미지정 소시지의 정확한 원료는 미확인이다.'])
ing(c,'onion','core',['A33','A34','A39'],ALLIUM)
ing(c,'garlic','core',['A33','A34'],ALLIUM)
sa=ing(c,'kolbász / frankfurter','variant',['A19','A33','A34','A39'],AN,scope='sausage-containing main course',reason='확인된 조리형에서만 소시지 동물 살; 전체 명명 범위에는 추가형도 있다.',defs=['A27'])
for term,mp in [('pork',PIG),('beef',BEEF)]:
    ing(c,term,'variant','A27',mp,scope='possible kolbász formulation',parent=sa,defs=['A27'],reason='서로 다른 kolbász 정의 예시이므로 이 음식의 필수 종으로 승격하지 않는다.')
ing(c,'bacon','variant','A39',PIG,scope='smoked-szalonna form',reason='명명된 smoked szalonna는 베이컨형 변형이며 A37은 베이컨을 돼지고기로 정의한다. 모든 조리형에 요구되지 않는다.',defs=['A37'])
ing(c,'sour cream','optional','A39',DAIRY,scope='separate cucumber salad accompaniment')
ing(c,'egg / dairy','optional','A27',EGG+['E004'],scope='broad sausage definition possibilities; exact kolbász unknown',parent=sa,defs=['A27'],reason='넓은 소시지 범주의 가능 첨가이며 현재 제품 확인은 아니다.')
plants(c,'potato|paprika','core','A39')

c=begin('WP7_OT_047',['A20','A28','A35','A36'],'Spaghetti with explicitly Dominican salami; narrower national ingredient definition used.',status='partial',uncertainties=['살라미 제품/종이 미지정이다. 일반 유럽 salami의 typical garlic은 Dominican garlic 확정으로 옮기지 않았다. 소스·파스타 성분은 미확인이다.'])
sl=ing(c,'Dominican salami','core','A20',AN,reason='A35는 고기 가공품으로 정의한다. 돼지·소·닭·칠면조 예시는 육상 기원을 지지하나 완결 OR이라고 선언되지 않아 E005는 각 변형의 가능 근거로만 연결한다.',defs=['A35'])
for term,mp in [('pork',PIG),('beef',BEEF),('chicken / turkey',LAND)]:
    ing(c,term,'variant','A35',mp,scope='alternative salami formulations',parent=sl,defs=['A35'])
ing(c,'herring','optional','A36',SEA,scope='some Dominican manufacturers',parent=sl,defs=['A36'])
ing(c,'spaghetti','core','A20')

c=begin('WP7_OT_099',['A21'],'Dwida names pasta and distinct Jijel/Annaba meals; packet selects neither.', ['Jijel chicken/kadid','Annaba milk soup'],status='partial',uncertainties=['두 설명은 완결된 필수 OR이라고 선언되지 않았다. kadid의 종·파스타 성분은 미확인이다. 나라 문맥은 도시 조리형을 정하지 않는다.'])
ing(c,'thin pasta','core','A21')
ing(c,'chicken','variant','A21',LAND,scope='Jijel')
ing(c,'kadid','variant','A21',scope='Jijel',reason='명명 복합 재료이나 이 판독에서 정의 페이지를 읽지 않아 종·성분을 추가 확정하지 않는다.')
ing(c,'concentrated milk','variant','A21',DAIRY,scope='Annaba soup')
ing(c,'fresh cheese','optional','A21',DAIRY,scope='Annaba soup')

c=begin('WP8_OT_002',['A22','A29','A30'],'Precisely Nigerian chicken shawarma; beef/combo main meats excluded from this named scope.',uncertainties=['소시지·핫도그 종, bouillon 원료, salad cream·mayo 제품은 미지정이다. beef 가능성은 beef shawarma에서 전용하지 않고 소시지 정의에서만 온다.'])
ing(c,'chicken','core','A22',LAND)
for term in ['garlic','onion powder']: ing(c,term,'core','A22',ALLIUM)
ss=ing(c,'hot dog / sausage','core','A22',AN,reason='A29의 육류 가공품 정의; 정확한 종은 미지정.',defs=['A29'])
for term,mp in [('pork',PIG),('beef',BEEF)]: ing(c,term,'typical','A29',mp,scope='possible sausage origin',parent=ss,defs=['A29'])
my=ing(c,'mayo','core','A22')
ing(c,'egg yolk','typical','A30',EGG,scope='ordinary mayo definition; eggless alternatives exist',parent=my,defs=['A30'])
plants(c,'salad cream|bouillon cubes|ketchup','core','A22')

c=begin('WP9_AS_019',['A23'],'Cauliflower gobi with gravy; chicken/prawn/paneer Manchurian are different named forms.',uncertainties=['common ingredients 표현은 필수 보장이 아니므로 마늘·파는 typical이다. 볶음밥 곁들임 내부를 이 음식 재료로 추정하지 않는다.'])
ing(c,'cauliflower','core','A23')
for term in ['spring onion','garlic']: ing(c,term,'typical','A23',ALLIUM)
plants(c,'corn flour|maida flour|soy sauce|chili sauce','typical','A23')
ing(c,'rice dishes','typical','A23',scope='separate accompaniment')

# Derive statuses from independently authored source/presence decisions, with explicit
# handling of required exhaustive OR groups. This code never loads application data.
OPTIONS=[x['optionId'] for x in PACKET['options']]
for c in CASE.values():
    for opt in OPTIONS:
        matches=[i for i in c['ingredients'] if opt in i['excludedOptionIds']]
        definite=[i for i in matches if i['presence']=='core' and not i['choiceGroup']]
        groups={i['choiceGroup']['id'] for i in matches if i['choiceGroup']}
        for gid in groups:
            branches=[i for i in c['ingredients'] if i['choiceGroup'] and i['choiceGroup']['id']==gid]
            if branches and all(i['presence']=='core' and i['choiceGroup']['required'] and i['choiceGroup']['exhaustive'] and opt in i['excludedOptionIds'] for i in branches):
                definite += branches
        status='definite_conflict' if definite else 'possible_conflict' if matches else 'no_documented_conflict'
        ev=definite or matches
        sids=sorted({s for i in ev for s in i['sourceIds']+i.get('definitionSourceIds',[])})
        if not sids: sids=[s['sourceId'] for s in c['sources'] if s['status']=='read']
        why={'definite_conflict':'위 근거의 core 재료 또는 필수·완결 OR의 모든 가지가 이 제외 대상이다. 식당 전체 적합 판정은 아니다.',
             'possible_conflict':'위 근거의 typical/optional/variant 또는 일부 OR 가지에서 충돌한다. 전체 명명 범위의 필수로 승격하지 않는다.',
             'no_documented_conflict':'읽은 범위에 이 제외 대상의 직접 확인 근거가 없다. 미기재와 성분 부재는 다르며 안전·허용 판정이 아니다.'}[status]
        c['options'].append(dict(optionId=opt,status=status,evidenceIngredientIds=[i['id'] for i in ev],sourceIds=sids,rationale=why))

assert len(CASE)==23
assert set(CASE)=={c['foodId'] for c in PACKET['cases']}
for c in CASE.values():
    assert len(c['options'])==9 and {o['optionId'] for o in c['options']}==set(OPTIONS)
    ids={i['id'] for i in c['ingredients']}
    sourceids={s['sourceId'] for s in c['sources']}
    for i in c['ingredients']:
        assert set(i['sourceIds'])<=sourceids, (c['foodId'],i)
        assert set(i.get('definitionSourceIds',[]))<=sourceids
        assert not i.get('parentIngredientId') or i['parentIngredientId'] in ids
    for o in c['options']:
        assert set(o['evidenceIngredientIds'])<=ids
        assert set(o['sourceIds'])<=sourceids

now=datetime.now(timezone.utc).isoformat()
result=dict(auditId=PACKET['auditId'],reader='reader_a',completedAt=now,
    independence='Read only assigned packet, blind protocol/schema, researcher skill, public sources and own outputs. No application, historical audit, private comparator or other reader access.',
    cases=[CASE[c['foodId']] for c in PACKET['cases']])
(HERE/'reference.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
ledger=dict(auditId=PACKET['auditId'],reader='reader_a',recordedAt=now,sources=list(S.values()),
    searchNotes=[
        dict(query='site:en.wikipedia.org Ohn no khauk swe',result='Accented-title article discovered, then opened directly.'),
        dict(query='site:en.wikipedia.org Kosua ne meko',result='No standalone article selected.'),
        dict(query='site:en.wikipedia.org Dominican salami',result='Spanish national ingredient page discovered and directly opened.'),
        dict(query='site:hu.wikipedia.org paprikás krumpli',result='French and Russian pages discovered, directly opened; Hungarian linked page also opened.'),
        dict(query='Kosua ne meko site:gov.gh',result='No eligible government source secured.'),
        dict(query='Kosua ne meko Wikipedia',result='Mirrors suggested Relish; mirrors were not opened or used. Official Wikipedia Relish was opened directly.')],
    limitations=['Web tool page text may come from its crawl cache; this is a fresh independent source read, not a guarantee of a new server fetch for every URL.',
                 'Some source versions have quality/citation warnings. No institution recipe supplement was secured or relied on.',
                 'Incidental neighboring entries visible in returned pages were not transferred into assigned foods.',
                 'All paraphrases are independent summaries; no long quotations are included.'])
(HERE/'source_ledger.json').write_text(json.dumps(ledger,ensure_ascii=False,indent=2)+'\n')
counts={s:sum(o['status']==s for c in result['cases'] for o in c['options']) for s in ['definite_conflict','possible_conflict','no_documented_conflict','unassessed']}
(HERE/'validation.json').write_text(json.dumps(dict(caseCount=len(CASE),primaryCount=sum(c['assignmentRole']=='primary' for c in CASE.values()),overlapCount=sum(c['assignmentRole']=='overlap_quality_check' for c in CASE.values()),optionCount=sum(len(c['options']) for c in CASE.values()),sources=len(S),statusCounts=counts),ensure_ascii=False,indent=2)+'\n')
print(json.dumps(counts))
