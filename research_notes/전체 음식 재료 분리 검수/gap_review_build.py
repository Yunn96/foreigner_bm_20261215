"""Transcribe the directly read Wikipedia passages into an additive evidence layer.
No network calls, recipe inference, dietary decisions, or historical mutation.
"""
import json
from pathlib import Path

ROOT = Path(__file__).parent
snap = json.loads((ROOT / 'current-inventory-snapshot.json').read_text())
index = {f['id']: f for f in snap['foods']}
result = {'schemaVersion': 1, 'reviewedAt': '2026-11-04', 'sources': [], 'foods': []}
base = 'https://en.wikipedia.org/wiki/'

def add(fid, page, section, note, groups, gaps='', lang='en'):
    url = page if page.startswith('https://') else base + page
    sid = 'R41_GAP_SRC_' + fid
    result['sources'].append({'id':sid,'url':url,'status':'read','readDate':'2026-11-04','section':section,'paraphraseKo':note,'readScope':'해당 제목·본문의 명시한 절/문단을 web 도구로 직접 판독. 전체 인용문헌의 교차 검증은 아님.'})
    f = {'foodId':fid,'compositionId':index[fid]['compositionId'],'reviewStatus':'partial' if groups else 'unresolved','scopeNoteKo':note,'recipeCompleteness':'not_established','sourceIds':[sid],'assertions':[],'uncertainties':['Wikipedia에 명시된 부분 구성이다. 실제 업소·변형·정량·미기재 재료 부재는 확인하지 않았다.','복합 원료의 세부 배합, 조리유 유래, 교차접촉과 인증은 별도 미확인.'] + ([gaps] if gaps else [])}
    for presence, role, items in groups:
        for item in items.split(';'):
            if not item.strip(): continue
            parts=item.split('|')
            raw,ko=parts[:2]
            en=parts[2] if len(parts)>2 else raw
            form=parts[3] if len(parts)>3 else '원문이 명시한 해당 조리 형태; 추가 가공·세부 원료 미확인'
            f['assertions'].append({'id':f'R41_{fid}_I{len(f["assertions"])+1:03d}','termId':None,'nameKo':ko,'nameEn':en,'raw':raw,'language':lang,'presence':presence,'role':role,'sourceUrls':[url],'sourceIds':[sid],'status':'source_reviewed','evidenceKo':note,'form':form})
    result['foods'].append(f)
    return f

def alt(f, raws, required, exhaustive, note):
    aid=f'R41_{f["foodId"]}_OR{len(f.get("alternativeGroups",[]))+1:02d}'
    ids=[]
    for a in f['assertions']:
        if a['raw'] in raws:
            a['choiceGroupId']=aid; a['choiceOperator']='OR'; ids.append(a['id'])
    assert len(ids)==len(raws), (f['foodId'],raws,ids)
    f.setdefault('alternativeGroups',[]).append({'id':aid,'operator':'OR','required':required,'exhaustive':exhaustive,'assertionIds':ids,'sourceIds':f['sourceIds'][:],'scopeNoteKo':note})

f=add('WP_D018','Liangpi','Preparation; Types (Mianjin, Qinzhen, Hanzhong, Majiang)','기본 면은 밀가루 또는 쌀가루에 물·소금을 넣어 만든다. 고명·소스는 이름을 명시한 지역 변형에만 연결한다.',[
('core','dough','wheat flour|밀가루;rice flour|쌀가루;water|물;salt|소금'),
('variant_only','topping','gluten|밀 글루텐|gluten|Mianjin liangpi;seasonal vegetables|제철 채소|seasonal vegetables|Mianjin liangpi;cucumber|오이|cucumber|Majiang liangpi'),
('variant_only','seasoning','vinegar|식초|vinegar|Mianjin/Majiang;sauce|소스|sauce|Mianjin, 종류 미명시;garlic juice|마늘즙|garlic juice|Mianjin;MSG|글루탐산나트륨|MSG|Mianjin;sesame oil|참기름|sesame oil|Mianjin;chili oil|고추기름|chili oil|Qinzhen/Hanzhong/Majiang;garlic|마늘|garlic|Hanzhong;Chinese sesame paste|중국식 참깨 페이스트|Chinese sesame paste|Majiang')], '기존 감사의 밀/쌀 병합 진술을 자동 복원하지 않고 대안을 새로 기록. 문서의 동물성 부재 단정을 식이 안전 판정으로 전환하지 않음.')
alt(f,['wheat flour','rice flour'],True,False,'문서의 기본 반죽 대안. 두 가루가 언제나 함께 든다는 뜻이 아니다.')
f=add('WP_D531','Taco','Lead, lines 186–203','작은 토르티야에 속을 넣는 음식이다. 옥수수/밀 토르티야와 여러 속·고명을 구분한다.',[
('core','wrapper','corn-based tortilla|옥수수 토르티야;wheat-based tortilla|밀 토르티야'),
('variant_only','filling','beef|소고기;pork|돼지고기;chicken|닭고기;seafood|해산물;beans|콩;vegetables|채소;cheese|치즈'),
('optional','garnish','salsa|살사;guacamole|과카몰레;sour cream|사워크림;lettuce|양상추;coriander|고수;onion|양파;tomatoes|토마토;chiles|고추;lime|라임')], '속 재료는 예시이며 하나의 타코에 모두 들어가지 않는다. 토르티야·소스·치즈의 세부 배합은 미확인.')
alt(f,['corn-based tortilla','wheat-based tortilla'],True,False,'기본 토르티야 대안. 후대의 모든 비전통 타코까지 열거한 목록은 아니다.')
add('WP_D539','Tlacoyo','Lead; Variations, lines 120–132','마사로 만든 두툼한 피 안에 치즈·누에콩·으깬 콩·치차론 등의 서로 다른 속을 넣는다. 전통형은 살사를 곁들이며 다른 토핑은 변형이다.',[
('core','dough','masa|마사 반죽'),('variant_only','filling','cheese|치즈;fava beans|누에콩;cooked ground beans|익혀 으깬 콩;chicharron|치차론'),('typical','garnish','fresh salsa|생 살사')], '원문에 추가 인용 필요 배너. 모든 속을 필수로 묶지 않음. 라드·소금이 없는 경우의 서술을 전 음식의 부재로 일반화하지 않음.')
f=add('WP_D560','Aj%C3%AD_de_gallina','Lead; History, lines 130–142','현재 닭고기 조리형의 소프리토는 적양파·마늘·아히 아마리요를 볶아 만든다. 우유류에 적신 빵, 치즈, 견과류로 농도를 낸다. 칠면조·참치 변형은 별도다.',[
('core','main','chicken|닭고기'),('core','sauce_component','red onion|적양파;garlic|마늘;ají amarillo|아히 아마리요 고추;stock|육수'),
('typical','thickener','bread|빵;milk|우유;evaporated milk|무가당 연유;cheese|치즈;ground nuts|간 견과류'),
('variant_only','thickener','parmesan|파르메산|parmesan|치즈의 예시;pecans|피칸|pecans|견과류 대안;walnuts|호두|walnuts|견과류 대안'),
('typical','accompaniment','boiled potatoes|삶은 감자;white rice|흰쌀밥;black olives|블랙 올리브;hard-boiled egg|완숙 달걀'),
('variant_only','main','turkey|칠면조|turkey|변형으로 명시;canned tuna|통조림 참치|canned tuna|변형으로 명시')], '일반 음식 이름 범위의 닭/칠면조/참치 대체는 열려 있다. 현재 core chicken은 닭 조리형의 중심 재료를 뜻하며 전 변형의 필수는 아니다.')
f['scopeNoteKo'] += ' 대표 구성은 닭 조리형이며 나머지 종은 변형 기록이다.'
alt(f,['milk','evaporated milk'],False,False,'농도를 내는 빵을 적시는 우유 대안; 모든 배합의 필수 선택 범위를 확정하지 않음.')
alt(f,['pecans','walnuts'],False,False,'견과류 예시로 제시된 대안이며 치즈/견과류 자체 전체 레시피를 확정하지 않음.')
f=add('WP_D579','S%C3%A1ndwich_de_miga','Lead, lines 114–120','껍질을 제거한 얇은 빵을 층층이 쌓는 샌드위치다. 속은 여러 종류이며 버터 또는 마요네즈를 사용한다.',[
('core','bread','thinly sliced bread with no crust|껍질 없는 얇은 빵'),('typical','spread','Butter|버터;mayonnaise|마요네즈'),
('variant_only','filling','ham|햄;hard-boiled eggs|완숙 달걀;cheese|치즈;tomatoes|토마토;bell peppers|피망;tuna|참치;lettuce|양상추'),('optional','filling','asparagus|아스파라거스')], '정보상자의 여러 속을 모두 필수로 해석하지 않는다. 빵·마요네즈·햄의 하위 원료는 미확인.')
alt(f,['Butter','mayonnaise'],True,False,'본문이 버터 또는 마요네즈를 중요한 재료로 명시. 둘 다 항상 들어간다는 의미가 아니다.')
add('WP_D967','Ghanaian_cuisine','Breakfast; Sweet foods, lines 213, 222; reference titles','마아사는 breakfast의 koose/akara or maasa 뒤 압축 괄호와 sweet-food 목록에 나타난다. 괄호의 콩·플랜틴·옥수수가 한 마아사 조합인지 대응이 불명확하다.',[], '직접 읽어도 기존 감사에서 지적한 원료 대응 불명확성이 남음. 별도 Maasa 페이지를 열지 못했고 문헌 제목의 millet만으로 재료를 복구하지 않음.')

add('WP7_EU_017','Coddle','Lead, lines 129–134','흔한 코들 조리형은 돼지고기 소시지·등베이컨·감자·양파를 사용하며 소시지와 베이컨을 끓인 육수로 익힌다.',[
('typical','main','pork sausages|돼지고기 소시지;back bacon|등베이컨;potatoes|감자;onion|양파'),('typical','seasoning','salt|소금;pepper|후추;stock|소시지·베이컨 육수'),('optional','main','barley|보리'),('optional','herb','parsley|파슬리')], '남은 음식을 활용하는 변형이 많다. 돼지고기 소시지의 첨가물·결착제는 미확인.')
f=add('WP7_EU_018','Waterzooi','Lead; Varieties, lines 134–153','수프 바탕은 달걀노른자·크림·채소 육수이며 생선 또는 닭고기를 사용한다. 채소와 허브는 본문이 열거한 범위로 기록한다.',[
('core','base','egg yolk|달걀노른자;cream|크림;vegetable broth|채소 육수'),('core','main','fish|생선;chicken|닭고기'),('typical','vegetable','carrots|당근;onions|양파;celery|셀러리;leeks|리크;potatoes|감자'),('optional','herb','parsley|파슬리;thyme|타임;bay-leaves|월계수잎;sage|세이지')], '생선 어종과 채소 육수의 전체 배합·증점제 미확인. 정보상자 사진의 랍스터는 모든 조리형의 재료가 아님.')
alt(f,['fish','chicken'],True,False,'본문이 설명한 생선형과 닭형의 주재료 대안. 두 가지가 동시에 필수는 아니다.')
f=add('WP7_EU_022','Cjarsons','Description, lines 124–125','피는 연질밀 반죽이며 일부 감자 반죽 변형이 있다. 지역마다 속이 달라 열거한 속은 가능한 재료로 분리한다. 익힌 뒤 버터류와 훈제 리코타로 맛낸다.',[
('core','dough','soft wheat|연질밀;potato|감자'),('variant_only','filling','raisins|건포도;dark chocolate|다크 초콜릿;cocoa|코코아;cinnamon|계피;spinach|시금치;chives|차이브;ricotta|리코타;marmelade|마멀레이드;rum|럼;grappa|그라파;parsley|파슬리;biscuits|비스킷;eggs|달걀;milk|우유'),('typical','finishing','butter|버터;smoked ricotta cheese|훈제 리코타;ont|온트 정제 버터')], '정보상자 감자·리코타·계피·건포도를 모든 조리형의 필수 재료로 일반화하지 않음.')
alt(f,['soft wheat','potato'],True,False,'피의 연질밀 기본형/감자 변형 대안.')
alt(f,['butter','ont'],False,False,'마무리 버터 대신 ont를 쓸 수 있다.')
add('WP7_EU_053','Cannelloni','Lead, lines 141–148','파스타 피에 속을 넣고 소스를 덮어 굽는다. 시금치·리코타 속과 다진 소고기 속은 다른 인기 조리형이며 토마토 소스가 흔하다.',[
('core','pasta','Wheat flour (durum)|듀럼 밀가루;water|물'),('typical','pasta','egg|달걀|egg|본문 egg-based 표현, 정보상자에는 미기재'),('variant_only','filling','spinach|시금치|spinach|리코타와 함께 쓰는 조리형;ricotta|리코타|ricotta|시금치와 함께 쓰는 조리형;minced beef|다진 소고기|minced beef|minced beef filling'),('typical','sauce','tomato sauce|토마토 소스')], '정보상자 밀가루·물과 본문 egg-based가 상세 범위상 일치하지 않아 달걀을 모든 건조/생 파스타의 필수로 확정하지 않음.')
add('WP7_EU_082','Weisswurst','Lead, lines 140–141','바이에른 바이스부어스트는 다진 송아지고기·돼지 등지방을 돼지 케이싱에 채운다. 향신료는 보통 사용되는 목록으로 분리한다.',[
('core','sausage','veal|송아지고기;pork fatback|돼지 등지방;pork casings|돼지 케이싱'),('typical','seasoning','parsley|파슬리;lemon|레몬;mace|메이스;onions|양파;ginger|생강;cardamom|카다멈')], '폴란드의 동명 흰 소시지는 별도이며 이 음식에 혼합하지 않음. 추가 인용 필요 배너가 있음.')
add('WP7_EU_086','Potjevleesch','Lead, lines 123–129','세 가지 또는 네 가지 고기를 자연 젤라틴으로 굳히는 음식이다. 고기 종류는 정보상자의 후보를 각각 나누고 전부 동시 필수로 처리하지 않는다.',[
('typical','main','veal|송아지고기;pork|돼지고기;chicken|닭고기;rabbit|토끼고기'),('typical','seasoning','onions|양파;salt|소금;pepper|후추;thyme|타임;bay leaves|월계수잎;water|물'),('optional','liquid','vinegar|식초')], '원문에 독자연구·출처 품질·추가 인용 배너. 3/4육종 조합을 단순 OR 하나로 표현하지 않음. 외부 젤라틴 첨가를 추정하지 않음.')
add('WP7_EU_110','Caparrones','Lead, lines 114–115','카파론 붉은 강낭콩과 초리소를 함께 끓이는 리오하식 스튜다.',[('core','main','red kidney bean|붉은 강낭콩;chorizo|초리소')], '초리소 원료 유래와 육수·조미료는 이 문단에서 확정하지 못함. 추가 인용 필요 배너.')
add('WP7_EU_117','https://pl.wikipedia.org/wiki/Karminadle','Składniki; lead, lines 124–134','전통형은 돼지고기를 간 고기완자이며 재료란에 밀 빵·양파·달걀·소금·후추를 명시한다. 고기 종류와 튀김 지방의 세부 조합은 열려 있다.',[
('typical','main','mięso wieprzowe|돼지고기|pork;bułka pszenna|밀 빵|wheat bread;cebula|양파|onion;jajko|달걀|egg'),('typical','seasoning','sól|소금|salt;pieprz|후추|pepper'),('core','cooking_fat','tłuszcz|조리 지방|cooking fat')], '해당 전통 조리형의 재료이며 모든 카르미나들레 변형에서 돼지고기·밀·달걀을 필수로 단정하지 않음.',lang='pl')
add('WP7_EU_127','Kebab_pizza','Lead; Ingredients, lines 126, 143–150','스웨덴 케밥 피자는 피자에 케밥을 얹는다. 소고기가 보통이며 닭고기·비건 대체형이 있다. 소스 바탕과 추가 채소를 분리했다.',[
('core','base','pizza|피자 베이스'),('typical','main','beef|소고기'),('variant_only','main','chicken|닭고기;seitan|세이탄;soy kebab|콩 케밥'),('typical','topping','onions|양파;friggitelli|프리지텔리 고추;kebab sauce|케밥 소스'),('typical','sauce_component','yogurt|요구르트;sour cream|사워크림;spices|향신료'),('optional','topping','french fries|감자튀김;lettuce|양상추')], '피자 도우·치즈의 필수 사용은 이 문단만으로 확정하지 않음. 일반 스웨덴형과 국가별/football-pizza 특정 변형을 섞지 않음.')
alt(result['foods'][-1],['yogurt','sour cream'],False,False,'가장 흔한 케밥 소스 바탕의 대안. 세부 레시피 미확인.')
add('WP7_EU_132','https://fi.wikipedia.org/wiki/Kaalilaatikko','Lead, line 105','핀란드 본문은 양배추·다진 고기·쌀을 전형적인 구성으로 설명하며 양파·마저럼·소량 시럽을 추가 양념 예로 든다.',[
('typical','main','kaalista|양배추|cabbage;jauhelihasta|다진 고기|ground meat;riisistä|쌀|rice'),('typical','seasoning','sipulista|양파|onion;meiramista|마저럼|marjoram;siirappia|시럽|syrup')], '고기 종·시럽 원료 미확인. 곁들임 문장에는 출처 필요 표시가 있어 보편 재료로 채택하지 않음.',lang='fi')
add('WP7_EU_147','F%C5%91zel%C3%A9k','Lead; Preparation, lines 120–133','채소 중심의 걸쭉한 음식군이다. 채소 종류는 조리형마다 다르고 루·사워크림은 흔한 증점 재료다. 고기·달걀 등은 추가 또는 곁들임이다.',[
('core','main','vegetables|채소'),('variant_only','main','cabbage|양배추;potatoes|감자;sauerkraut|사우어크라우트;tomatoes|토마토;peas|완두콩;carrots|당근;kale|케일;kohlrabi|콜라비;lentils|렌틸콩;pinto beans|핀토빈;squash|스쿼시 호박;spinach|시금치;sorrel|수영 잎;yellow wax beans|노란 깍지콩'),('typical','thickener','roux|루;sour cream|사워크림'),('optional','seasoning','onions|양파;paprika|파프리카 가루;bay leaf|월계수잎;black peppercorn|흑후추;dill|딜;caraway|캐러웨이;garlic|마늘;lemon juice|레몬즙;parsley|파슬리;vinegar|식초'),('optional','accompaniment','bacon|베이컨;spicy sausage|매운 소시지;pörkölt|푀르쾰트;fried eggs|달걀프라이;fasírt|허브 고기완자')], '채소를 모두 동시에 쓰지 않는다. 루와 사워크림의 and/or를 배타적인 OR로 축소하지 않음.')
add('WP7_EU_160','Babi_panggang','Dutch babi panggang, lines 148–151','네덜란드에서 speciaal이라 부르는 현지형은 돼지고기를 토마토 기반 소스와 제공한다.',[('core','main','pork|돼지고기'),('core','sauce','tomato-based sauce|토마토 기반 소스'),('core','sauce_component','tomato|토마토')], '발리의 잎채소·바탁의 피 소스는 이 네덜란드형에 전용하지 않음. 사진의 fried rice를 단품 필수 재료로 붙이지 않음.')
add('WP7_EU_162','Pom_(dish)','History, lines 122–126','브로체 폼은 폼을 bread roll에 넣은 샌드위치다. 같은 문서의 폼 주요 구성은 폼타예르·닭고기·감귤즙이며 이를 샌드위치 속의 명시된 구성으로 구분한다.',[
('core','bread','bread roll|롤빵'),('core','filling','pom|폼'),('typical','filling_component','pomtajer|폼타예르 줄기 구경;chicken|닭고기;citrus juice|감귤즙')], '폼 변형·빵 배합·추가 샌드위치 소스 미확인. 과거 인용의 생선 폼을 현재 모든 샌드위치에 적용하지 않음.')
add('WP7_EU_163','Zrazy','Ingredients, line 135','본문이 묘사하는 classic rolled zrazy는 얇은 소고기를 말아 채소·버섯·달걀·감자 속을 넣고 소금·후추로 맛낸다.',[
('variant_only','wrapper','beef|소고기|beef|classic rolled zrazy'),('variant_only','filling','vegetables|채소; mushrooms|버섯;eggs|달걀;potato|감자'),('variant_only','seasoning','salt|소금;pepper|후추')], '현재 음식의 우크라이나 문맥만으로 classic rolled 형을 유일형으로 단정하지 않음. 감자 피/다진 고기 등 다른 의미의 zrazy와 범위가 일치하는지는 남은 쟁점.')
add('WP7_EU_168','Chebureki','Lead; Preparation, lines 148–158','반죽 안에 다진 고기·양파·후추를 넣어 튀긴다. 고기는 양·소·가금류 등을 쓸 수 있고 반죽은 가루·물·소금·기름이다.',[
('core','dough','flour|가루;water|물;salt|소금;oil|기름'),('core','filling','ground meat|다진 고기;onion|양파;black pepper|후추'),('variant_only','filling','beef|소고기;lamb|양고기;poultry meat|가금류 고기'),('typical','cooking_fat','sunflower oil|해바라기유;corn oil|옥수수유')], '가루 곡종을 문서 표현보다 구체적으로 추정하지 않음. 고기 목록은 예시로 닫힌 대안이 아니다.')
f=add('WP7_EU_169','Lancashire_hotpot','Lead, lines 126–129','양고기와 양파를 감자 슬라이스로 덮어 천천히 굽는 스튜다.',[('core','main','lamb|어린 양고기;mutton|성체 양고기;onion|양파;potatoes|감자')], '역사적 hodgepodge의 소고기·맥주·빵을 현대 Lancashire hotpot 재료로 옮기지 않음.')
alt(f,['lamb','mutton'],True,True,'읽은 기본형에서 양고기의 나이별 대안. 모든 업소 변형의 완전성을 뜻하지 않음.')
f=add('WP7_EU_170','Steak_and_kidney_pudding','Lead, line 130','소고기 스테이크와 신장을 수엣 페이스트리에 넣고 찐다. 신장의 원료 종은 소·송아지·돼지·양 중 선택된다.',[
('core','wrapper','suet pastry|수엣 페이스트리'),('core','filling','beef steak|소고기 스테이크;beef kidney|소 신장;veal kidney|송아지 신장;pork kidney|돼지 신장;lamb kidney|양 신장')], '수엣과 페이스트리 하위 배합은 별도 정의가 필요하며 원문 밖에서 버터나 달걀을 추정하지 않음.')
alt(f,['beef kidney','veal kidney','pork kidney','lamb kidney'],True,False,'신장 한 종류의 선택 대안; 모두 동시에 든다는 뜻이 아님.')
add('WP7_EU_171','Pasty','Lead; Cornish pasty recipe, lines 151–157, 204–205','명시적으로 Cornish pasty인 전통 조리형은 소고기·감자·스위드·양파 속과 페이스트리 껍질을 사용한다.',[
('core','wrapper','pastry|페이스트리'),('core','filling','beef|소고기;potato|감자;swede|스위드 순무;onion|양파'),('typical','seasoning','salt|소금;pepper|후추')], '일반 pasty의 닭·채소·단맛 변형을 이 명시 Cornish 조리형과 섞지 않는다. 페이스트리 종류는 고정되어 있지 않음.')
add('WP7_EU_172','Faggot_(food)','Lead; Preparation; caption, lines 120, 126–137','대표 돼지 내장 완자는 간·심장에 양파·허브·빵가루를 넣고 지방막으로 감싼다. 소고기 변형이 있으며 사진은 완두 곁들임을 명시한다.',[
('typical','main','pork liver|돼지 간;pork heart|돼지 심장;onion|양파;breadcrumbs|빵가루;caul fat|돼지 지방막;herbs|허브'),('variant_only','main','beef|소고기;bacon|베이컨'),('core','accompaniment','marrowfat peas|마른 완두콩')], '내장 부위와 배합은 다양하다. caption의 완두는 이 이름의 and peas 조리형에 연결했으며 모든 faggot 단품의 필수는 아님.')
add('WP7_EU_173','Jellied_eels','Lead; Preparation, lines 120–138','토막 낸 장어를 향신료 육수에 끓여 식혀 굳힌다. 전형적 조리 설명은 물·식초·육두구·레몬즙을 명시하고 젤라틴 추가는 선택이다.',[
('core','main','eel|장어'),('core','liquid','spiced stock|향신료 육수'),('typical','liquid_component','water|물;vinegar|식초;nutmeg|육두구;lemon juice|레몬즙'),('optional','setting_agent','gelatin|젤라틴')], 'with mash의 곁들임은 English cuisine에서 확인되지만 mash의 세부 배합은 이 장어 문서로 확정하지 못함.')
f=add('WP7_EU_174','Korma','Lead; Preparation; In the United Kingdom, lines 165,181–182,213–214','기본 코르마는 고기 또는 채소를 요구르트와 액체·향신료로 조리한다. 영국형은 견과류·코코넛이 흔한 요소이며 세계 변형을 하나의 고정 배합으로 합치지 않는다.',[
('variant_only','main','meat|고기;vegetables|채소'),('typical','base','yogurt|요구르트;spices|향신료'),('typical','liquid','water|물;stock|육수'),('typical','cooking_fat','ghee|기'),('optional','finishing','butter|버터;cream|크림'),('typical','UK_variant','almonds|아몬드;cashews|캐슈너트;other nuts|다른 견과류;coconut|코코넛')], '영국 식당형과 인도·인도네시아·방글라데시형의 우유 대체를 동일 배합으로 강제하지 않음. 고기 종류와 소스의 실제 선택은 미확인.')
alt(f,['water','stock'],False,False,'조리 액체 대안; 원문은 소스 레시피 전체를 열거하지 않음.')
add('WP7_EU_175','Jalfrezi','Lead, lines 123–124','잘프레지는 고기·생선·파니르·채소 같은 주재료를 향신료와 볶으며 고추가 흔하다.',[
('variant_only','main','meat|고기;fish|생선;paneer|파니르;vegetables|채소'),('typical','seasoning','chilli peppers|고추;spices|향신료')], '열거한 주재료는 예시이며 고기·생선·치즈 모두가 필수는 아니다. 과거 남은 고기·양파 조리법을 모든 현대형에 적용하지 않음.')
add('WP7_EU_176','Madras_curry','Lead; Variations, lines 115–117, 133','공통 설명의 소스는 양파·토마토·고추·커리 가루를 쓴다. 문서의 특정 셰프 배합은 이름을 붙인 변형으로 분리한다.',[
('core','sauce','onions|양파;tomatoes|토마토;chili pepper|고추;curry powder|커리 가루'),('variant_only','James_Martin_recipe','black pepper|후추;cinnamon|계피;cloves|정향;coriander|고수씨;cumin|쿠민;fennel seed|펜넬씨;fenugreek|페누그릭;mustard seed|겨자씨;turmeric|강황;bay leaves|월계수잎;garlic|마늘;ginger|생강;tamarind|타마린드')], '주 단백질 종류는 공통 설명에서 고정하지 않음. 특정 셰프의 재료를 보편 필수 재료로 처리하지 않음.')
add('WP7_EU_177','Balti_(food)','Lead, line 125','영국식 발티는 식물성 기름에 빠르게 조리하고 소스는 마늘·양파에 강황·가람 마살라 같은 향신료를 쓴다.',[
('core','cooking_fat','vegetable oil|식물성 기름'),('core','sauce_component','garlic|마늘;onions|양파'),('typical','seasoning','turmeric|강황;garam masala|가람 마살라'),('variant_only','main','meat|고기|meat|고기를 사용하는 경우 뼈 제거')], '고기가 항상 필수라는 의미로 any meat 문구를 해석하지 않음. 발티스탄의 밀·감자 음식은 이름의 기원 논의로서 분리.')
f=add('WP7_EU_178','Bhuna','Cooking technique, lines 121–123','양파·마늘·생강 페이스트를 기름에 볶고 고기 또는 채소를 넣어 오래 졸인다. 토마토와 향신료 목록은 선택 가능한 배합이다.',[
('core','paste','onions|양파;garlic|마늘;ginger|생강;oil|기름'),('core','main','meat|고기;vegetables|채소'),('optional','paste','tomato|토마토'),('optional','seasoning','chili|고추;cumin|쿠민;coriander|고수;cardamom|카다멈;cinnamon|계피;cloves|정향;turmeric|강황;black pepper|흑후추;salt|소금;mustard oil|겨자유;garam masala|가람 마살라;nutmeg|육두구')], '향신료는 can include로 제시되어 모든 성분의 필수·동시 사용을 뜻하지 않음.')
alt(f,['meat','vegetables'],True,False,'고기형/채소형 대안. 두 재료군의 혼합 가능성을 배제하지 않음.')
add('WP7_EU_179','Dopiaza','Lead; Dish, lines 128,133,141–143','양파를 소스와 마무리에 두 번 사용하는 것이 공통 특징이다. 나머지는 양고기·닭·감자·영국식 새우 등의 별도 조리형에 속한다.',[
('core','main','onions|양파'),('variant_only','main','lamb|양고기|lamb|이란/인도 예시;chicken|닭고기|chicken|이란 예시;potatoes|감자|potatoes|Dopiazeh aloo;prawn|새우|prawn|BBC 영국 새우형'),('variant_only','BBC_prawn_recipe','honey|꿀;peas|완두콩;butter|버터'),('variant_only','Madhur_Jaffrey_lamb_recipe','garlic|마늘;ginger|생강;cinnamon|계피;cardamom|카다멈;cloves|정향;coriander|고수;cumin|쿠민;yoghurt|요구르트;cayenne pepper|카옌 고추;garam masala|가람 마살라')], '한 나라를 골랐다는 이유로 BBC 새우형이나 특정 인도 셰프형을 현재 음식 전체에 적용하지 않는다.')
add('WP7_EU_180','Vindaloo','Lead; Restaurant curry, lines 154–159,191–192','현대 영국식 빈달루는 매우 매운 커리이며 여러 고기 선택을 허용한다. 고아의 돼지고기·식초 원형을 영국식 필수로 고정하지 않는다.',[
('typical','seasoning','chili peppers|고추;spices|향신료'),('variant_only','main','meat|고기'),('variant_only','acid','wine vinegar|와인 식초|wine vinegar|일부 영국 레시피;lemon juice|레몬즙|lemon juice|식초를 대체한 일부 영국 레시피')], '이 글의 일반 정보상자 pork를 British vindaloo의 필수로 전용하지 않음. 기본 소스·고기 종류의 현대 식당별 배합은 미확인.')
add('WP7_EU_194','Georgian_cuisine','Adjara, line 191','이아흐니는 코불레티 주변의 스튜이며 하르초와 비슷하다고만 설명된다.',[], '하르초와 유사하다는 말로 소고기·호두를 전용할 수 없다. 조지아어 별도 문서는 열지 못함.')
add('WP7_EU_226','Montreal-style_smoked_meat','Lead; Preparation, lines 123–132','몬트리올식 훈제고기는 향신료로 염지한 소 양지이며 샌드위치는 호밀빵·머스터드와 연결된다.',[
('core','main','beef brisket|소 양지'),('core','bread','rye bread|호밀빵'),('typical','condiment','mustard|머스터드'),('typical','curing','salt|소금;peppercorns|통후추;coriander|고수씨;garlic|마늘;mustard seed|겨자씨')], '염지 첨가제·빵과 머스터드의 세부 배합은 미확인. kosher-style을 인증으로 쓰지 않음.')
add('WP7_EU_227','Montreal_hot_dog','Lead; Variations, lines 118,128–129','핫도그 번을 쓰며 대표 all-dressed형은 머스터드·양파·렐리시와 콜슬로 또는 잘게 썬 양배추를 사용한다.',[
('core','bread','hot dog buns|핫도그 번'),('core','main','hot dog|핫도그 소시지'),('variant_only','all_dressed_topping','mustard|머스터드;onion|양파;relish|렐리시;coleslaw|콜슬로;chopped cabbage|잘게 썬 양배추'),('optional','condiment','ketchup|케첩')], '소시지의 고기 종·빵 배합 미확인. all-dressed에도 양파나 콜슬로가 빠지는 조합을 본문이 설명하므로 전부 필수로 붙이지 않음.')
add('WP7_EU_244','Welsh_rarebit','Lead; Sauce, lines 139–150','토스트에 뜨거운 치즈 소스를 올린다. 에일·머스터드·우스터소스·와인·베샤멜 등은 서로 다른 소스 배합에서 사용된다.',[
('core','main','cheese|치즈;bread|빵'),('optional','sauce','ale|에일;mustard|머스터드;Worcestershire sauce|우스터소스;wine|와인;béchamel sauce|베샤멜 소스'),('optional','garnish','cayenne pepper|카옌 고추;paprika|파프리카 가루')], '이름에 rabbit이 있어도 토끼고기를 넣지 않음. 소스 배합과 치즈 종류는 미확인.')
f=add('WP7_EU_245','https://fr.wikipedia.org/wiki/Poulet_Gaston_G%C3%A9rard','Ingrédients et préparation, lines 142–143','닭고기를 기름 또는 버터에 익히고 육즙·콩테·화이트 와인·디종/부르고뉴 머스터드·파프리카·크렘 프레슈로 소스를 만든다.',[
('core','main','poulet|닭고기|chicken'),('core','cooking_fat','huile|기름|oil;beurre|버터|butter'),('core','sauce','jus de cuisson|닭 조리 육즙|cooking juices;comté|콩테 치즈|Comté;vin blanc|화이트 와인|white wine;moutarde de Dijon|디종 머스터드|Dijon mustard;moutarde de Bourgogne|부르고뉴 머스터드|Burgundy mustard;paprika|파프리카 가루|paprika;crème fraîche|크렘 프레슈|crème fraîche')], '브레스 품종은 권장되지만 보편 필수로 단정하지 않음. 감자 곁들임과 마시는 와인을 소스 재료와 분리.',lang='fr')
alt(f,['huile','beurre'],True,False,'닭을 익히는 지방 대안.')
alt(f,['moutarde de Dijon','moutarde de Bourgogne'],True,False,'소스 머스터드 대안.')
add('WP7_EU_266','Finnish_cuisine','Fish; Examples, lines 207,314','벤다스를 통째로 튀겨 먹으며 마늘 소스나 으깬 감자를 흔히 곁들인다.',[
('core','main','vendace|벤다스 생선'),('typical','accompaniment','garlic sauce|마늘 소스;mashed potatoes|으깬 감자')], 'Paistetut muikut를 fried vendace에 대응. 튀김옷 곡종과 기름·버터 사용은 읽은 문단에서 미확인.')
add('WP7_EU_267','Karelian_hot_pot','Lead; body, lines 124,127','돼지고기와 소고기를 함께 쓰는 구성이 흔하지만 엘크나 양고기도 사용한다. 후추·소금·월계수잎·올스파이스는 전형적 조미이며 채소는 추가 가능하다.',[
('typical','main','pork|돼지고기;beef|소고기'),('variant_only','main','elk|엘크고기;lamb|양고기'),('typical','seasoning','black peppercorns|흑후추;salt|소금;bay leaves|월계수잎;allspice|올스파이스'),('optional','vegetable','carrots|당근;onions|양파;root vegetables|뿌리채소')], '돼지고기+소고기 조합과 엘크/양 변형을 각각 기록. 모든 고기 종 동시 필수나 단순 배타 OR로 표현하지 않음.')
add('WP7_EU_268','Kalakukko','Lead; Preparing; Fish, lines 144–157','호밀가루 빵 속에 생선을 굽는 음식이다. 전통형 속은 생선·돼지고기·베이컨이고 밀가루를 더하기도 한다. 생선 종류와 비생선 변형을 구분한다.',[
('core','bread','rye flour|호밀가루'),('typical','bread','wheat|밀'),('typical','filling','fish|생선;pork|돼지고기;bacon|베이컨'),('optional','seasoning','salt|소금'),('variant_only','fish_species','vendace|벤다스;European perch|유럽농어;salmon|연어'),('variant_only','non_fish_filling','potato|감자|potato|감자+돼지고기 대체형;rutabaga|루타바가|rutabaga|루타바가+돼지고기 대체형')], '생선이 아닌 이름/조리 변형도 본문에 있으므로 식이엔진에 모든형 생선필수로 넘기지 않음. 호밀빵의 추가 반죽 원료 미확인.')
add('WP7_EU_269','Mustamakkara','Lead, lines 125–130','다진 돼지고기·돼지피·으깬 호밀·가루를 섞어 장 케이싱에 넣은 소시지이며 링곤베리 잼을 곁들인다.',[
('core','sausage','ground pork|다진 돼지고기;pig blood|돼지피;crushed rye|으깬 호밀;flour|가루;intestine|장 케이싱'),('typical','accompaniment','lingonberry jam|링곤베리 잼')], '별도로 명시한 flour의 곡종과 장의 종은 이 글만으로 구체화하지 않음. 사진의 우유·도넛을 소시지 성분으로 붙이지 않음.')
add('WP7_EU_273','https://de.wikipedia.org/wiki/Zillertaler_Krapfen','Lead; Herstellung, lines 106,111–112','반죽은 가루·우유·소금이고 속은 조리자에 따라 감자·티롤 회색 치즈·쿼크·차이브로 달라진다. 뜨거운 지방에 튀긴다.',[
('core','dough','Mehl|가루|flour;Milch|우유|milk;Salz|소금|salt'),('typical','dough','Roggenmehl|호밀가루|rye flour'),('typical','filling','Kartoffeln|감자|potatoes;Tiroler Graukäse|티롤 회색 치즈|Tyrolean grey cheese;Bröseltopfen|부스러뜨린 쿼크|quark;Schnittlauch|차이브|chives'),('core','cooking_fat','Fett|조리 지방|cooking fat'),('variant_only','recipe_ingredient','Butter|버터|butter')], '속 치즈·쿼크와 버터는 조리법에 따른다. 튀김 지방의 종과 전체 가루 배합 미확인.',lang='de')
add('WP7_EU_274','Spice_bag','Lead, lines 120–121','흔한 구성은 소금·고추로 맛낸 감자튀김과 닭튀김, 피망·고추·양파·향신료다. 두부 대체형과 곁들이는 커리 소스를 분리했다.',[
('typical','main','salt and chilli chips|소금·고추 감자튀김;salt and chilli chicken|소금·고추 닭튀김;red and green peppers|빨강·초록 피망;chili peppers|고추;fried onions|튀긴 양파;spices|향신료'),('variant_only','main','tofu|두부'),('optional','sauce','curry sauce|커리 소스')], '튀김옷·향신료 혼합물·커리 소스의 세부 성분과 닭/두부별 조리유는 미확인. tofu가 모든 형태의 식이 적합성을 입증하지 않음.')
add('WP7_EU_283','https://ca.wikipedia.org/wiki/Suquet_de_peix','Lead and infobox, lines 142–144','생선 조각과 감자를 냄비에 조리하는 수케트다. 정보상자는 해산물 또는 장어·육수·다른 채소도 허용한다.',[
('core','main','peix|생선|fish;patata|감자|potato'),('typical','liquid','brou|육수|broth'),('variant_only','main','marisc|패류·갑각류|shellfish;anguila|장어|eel;altres verdures|다른 채소|other vegetables')], '생선 어종과 육수·소스 배합 미확인. 정보상자 허용 범위를 모두 동시 필수로 처리하지 않음.',lang='ca')
add('WP7_EU_285','Galician_cuisine','Typical dishes, line 131','Carne ó caldeiro를 고기와 감자로 설명하는 직접 항목을 확인했다.',[('core','main','meat|고기;potatoes|감자')], '고기의 종·부위·양념·지방은 이 근거에 없다. 별도 영문·스페인어·갈리시아어 후보 문서를 열지 못해 추정하지 않음.')
add('WP7_EU_286','Greek_cuisine','Soups, line 351','그리스 파차스 항목은 양·돼지 위를 주요 재료로 들고 머리/발 및 마늘·양파·레몬즙·식초를 설명한다.',[
('core','main','tripe|위 내장'),('variant_only','main','lamb tripe|어린 양 위;sheep tripe|양 위;pork tripe|돼지 위'),('typical','main','head|머리;feet|발'),('typical','seasoning','garlic|마늘;onions|양파;lemon juice|레몬즙;vinegar|식초')], '그리스어 Πατσάς 총론은 소/양 위를 말하므로 종별 범위가 일치하지 않음. 종 선택은 열린 변형이며 특정 종을 필수로 단정하지 않는다.')
add('WP7_EU_288','Greek_cuisine','Meat dishes, lines 410–411','Kontosouvli 이름과 출처는 있지만 해당 줄은 구체 재료를 설명하지 않는다.',[], '이웃 항목 Souvla의 고기를 자동 전용하지 않음. 별도 영어 Kontosouvli 페이지는 429로 읽지 못했고 우회하지 않음.')
add('WP7_EU_293',"https://fr.wikipedia.org/wiki/Poulet_vall%C3%A9e_d'Auge",'Lead; description, lines 115–120','닭을 버터에 굽고 칼바도스로 플람베하여 버섯·크렘 프레슈와 조리한다. 사과·라르동 곁들임을 따로 기록한다.',[
('core','main','poulet|닭고기|chicken'),('core','cooking_fat','beurre|버터|butter'),('core','sauce','calvados|칼바도스|Calvados;champignons|버섯|mushrooms;crème fraîche|크렘 프레슈|crème fraîche'),('typical','garnish','pommes à cidre|사과|cider apples;lardons|라르동|lardons')], '조리 후 잔류 알코올 양은 미확인. 라르동의 첨가제나 구체 원료 배합은 추정하지 않음.',lang='fr')
add('WP7_EU_294','https://fr.wikipedia.org/wiki/Tripes_%C3%A0_la_mode_de_Caen','Lead; Ingrédients, lines 120,142','전통 구성은 소의 네 위와 소 발을 사용하고 당근·양파·리크·허브 묶음·물·소금·후추·정향으로 맛낸다.',[
('core','main','panse|소 반추위|beef rumen;feuillet|소 겹주름위|beef omasum;bonnet|소 벌집위|beef reticulum;caillette|소 주름위|beef abomasum;pied de bœuf|소 발|beef foot'),('typical','seasoning','carottes|당근|carrots;oignon|양파|onion;bouquet garni|허브 묶음|bouquet garni;poireau|리크|leek;eau|물|water;sel|소금|salt;poivre|후추|pepper;clou de girofle|정향|cloves')], '현재 읽은 재료 문단에 없는 사이다/칼바도스를 음식 이름만으로 추가하지 않음. 허브 묶음의 세부 성분은 미확인.',lang='fr')
add('WP7_EU_295','https://fr.wikipedia.org/wiki/Ttoro','Lead; Composition, lines 133,144–145','생선·갑각류·조개를 계절에 따라 조합하며 올리브유·화이트 와인·채소·향신료의 국물에 익힌다. 감자 및 곁들임은 선택이다.',[
('typical','seafood_group','poisson|생선|fish;crustacés|갑각류|crustaceans;coquillages|조개류|molluscan shellfish'),('variant_only','seafood_species','merlu|헤이크|hake;congre|붕장어|conger eel;rouget|붉은 숭어|red mullet;grondin|성대|gurnard;rascasse|쏨뱅이류|scorpionfish;vive|독가시치류|weever;lotte|아귀|monkfish;moule|홍합|mussel;palourde|바지락류|clam;crevette|새우|shrimp;langoustine|노르웨이 바닷가재|langoustine;étrille|꽃게류|velvet crab'),('typical','broth_component',"huile d'olive|올리브유|olive oil;vin blanc|화이트 와인|white wine;oignon|양파|onion;tomate|토마토|tomato;poivron rouge|빨간 피망|red bell pepper;bouquet garni|허브 묶음|bouquet garni;persil|파슬리|parsley;ail|마늘|garlic;sel|소금|salt;poivre|후추|pepper;piment d'Espelette|에스펠레트 고추|Espelette pepper"),('optional','main','pomme de terre|감자|potato'),('optional','accompaniment','croûtons aillés|마늘 크루통|garlic croutons;aïoli|아이올리|aioli')], '나열한 해산물 종은 계절별 예시로 한 그릇에 전부 들어가는 것은 아니다. 국물 하위 성분은 해당 음식 문단이 직접 명시한 것만 연결.',lang='fr')
add('WP7_EU_299','https://es.wikipedia.org/wiki/Pepitoria','Lead; caption, lines 101–103','이 기록은 gallina en pepitoria라는 암탉 조리형이다. 페피토리아 방식은 고기 육즙을 완숙 달걀노른자와 간 아몬드로 농후하게 만든다.',[
('core','main','gallina|암탉고기|hen meat'),('typical','sauce_component','jugos de carnes|고기 육즙|meat juices;yema de huevo duro|완숙 달걀노른자|hard-boiled egg yolk;almendras molidas|간 아몬드|ground almonds')], '페피토리아는 조리 방식 이름이므로 일반 문서의 다른 고기들을 named gallina의 동시 재료로 붙이지 않음.',lang='es')
add('WP7_EU_300','https://es.wikipedia.org/wiki/Rabo_de_toro','Lead, line 110','코르도바식 소꼬리 스튜로 암소 또는 황소 꼬리를 사용한다.',[('core','main','rabo de vaca o toro|소꼬리|oxtail')], '본문은 꼬리 외의 채소·와인·소스 배합을 명시하지 않는다. 꼬리 종류의 성별 대안을 별도 식이 원료로 중복하지 않음.',lang='es')
add('WP7_EU_301','https://es.wikipedia.org/wiki/Callos_a_la_madrile%C3%B1a','Lead; Características, lines 112–125','소 위 중심의 마드리드 내장 스튜다. 초리소·모르시야·햄과 고기 육수·토마토 소스·마늘·향신료를 구분하고 코·발·고추의 변형을 남긴다.',[
('typical','main','tripas de vaca|소 위|beef tripe;chorizo|초리소|chorizo;morcilla|모르시야 피 소시지|morcilla;jamón entreverado|지방이 섞인 햄|streaky ham'),('variant_only','main','carnero|양 위|sheep tripe;morro|주둥이|snout;patas|발|feet'),('typical','sauce','caldo de carne|고기 육수|meat broth;salsa de tomate|토마토 소스|tomato sauce;pimentón|파프리카 가루|paprika;ajo|마늘|garlic'),('typical','seasoning','Clavo de olor|정향|cloves;hoja de laurel|월계수잎|bay leaf;nuez moscada|육두구|nutmeg;tomillo|타임|thyme;romero|로즈메리|rosemary'),('optional','seasoning','guindillas|고추|chili peppers')], '모르시야·초리소·햄의 세부 원료와 코 포함 여부는 일정하지 않다. 양위 대안도 있어 소위만 모든 조리형 필수로 보지 않음.',lang='es')
add('WP9_OT_008','https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica','Cocina sinocostarricense, lines 904–907','코스타리카식 찹수이의 이용은 설명되지만 구체 재료는 제시하지 않는다. 이어지는 달걀·돼지·닭·햄·새우 배합은 arroz cantonés의 문장이다.',[], '인접 볶음밥 배합이나 일반 Chop suey 문서를 현지형의 확정 재료로 전용하지 않음.')
add('WP9_OT_014','Moroccan_cuisine','Snacks and fast food, line 258','칸즈 우브닌은 흔한 저렴한 길거리 샌드위치라는 설명만 확인했다.',[], '해당 이름의 빵·고기·달걀·소스 조합을 Wikipedia에서 직접 확인하지 못함. sandwich라는 분류에서 세부 재료를 추정하지 않음.')
add('WP9_OT_019','Jamaican_pepperpot_soup','Lead; Preparation, lines 118–120,192','자메이카 페퍼팟의 현행 조리 설명을 확인했다. 칼랄루·코코넛밀크·뿌리채소·덤플링·향신료가 있고 육류와 채소 구성은 변형된다. 이탈 무육형도 있다.',[
('typical','base','callaloo|칼랄루 잎; coconut milk|코코넛밀크;spinners|스피너 밀가루 덤플링;soup mix|수프 믹스'),('variant_only','main','beef chuck|소 목심;pigtail|돼지꼬리;salted beef|소금에 절인 소고기;corned pork|염지 돼지고기;ham hock|햄 족;seafood|해산물;spicy sausages|매운 소시지;chicken|닭고기'),('typical','vegetable','Irish potato|감자;sweet potato|고구마;chayote|차요테;coco|말랑가;carrot|당근;yam|얌;dasheen|타로;cassava|카사바;okra|오크라'),('typical','seasoning','thyme|타임;garlic|마늘;onion|양파;Scotch bonnet|스카치 보닛 고추;cayenne pepper|카옌 고추;pimento|올스파이스;scallion|파'),('optional','vegetable','green banana|풋바나나;plantain|플랜틴;kale|케일;spinach|시금치;breadfruit|빵나무 열매')], '열거한 육류·뿌리채소를 전부 동시에 필수로 보지 않는다. 과거 야생동물/대마 배합은 현행 기본 재료에 혼입하지 않음.')
f=add('WP_D004','Samgye-tang','Lead, lines 129–141','현재 영어 본문은 통 어린 닭 또는 메추라기를 채운 수프라고 명시한다. 기존 마늘·쌀·대추·녹두·인삼 기록은 보존하고 빠졌던 가금류 대안을 새로 분리한다.',[
('core','main','whole young chicken|통 어린 닭;quail|메추라기')], '이 source-defined 범위에서는 두 가금류 중 하나를 사용한다. chicken과 quail을 각각 모든 조리형의 필수로 두지 않는다. 실제 대표 일러스트는 닭 조리형을 별도 선택해야 한다.')
alt(f,['whole young chicken','quail'],True,True,'현재 읽은 영어 Wikipedia가 명시한 조리 범위의 가금류 OR. 두 분기 모두 가금류이나 식이엔진 변경은 이 조사에서 하지 않음.')

# Explicit source-level failures are retained alongside the successfully read sources.
unavailable = [
('https://en.wikipedia.org/wiki/Cabbage_casserole','Cache miss; Finnish Kaalilaatikko page was directly read instead.'),
('https://es.wikipedia.org/wiki/Carne_al_caldeiro','Cache miss; only Galician cuisine named-item composition adopted.'),
('https://gl.wikipedia.org/wiki/Carne_ao_caldeiro','Cache miss; only Galician cuisine named-item composition adopted.'),
('https://en.wikipedia.org/wiki/Carne_%C3%B3_caldeiro','Cache miss.'),
('https://ka.wikipedia.org/wiki/%E1%83%98%E1%83%90%E1%83%AE%E1%83%9C%E1%83%98','Cache miss; Georgian cuisine provides identity only.'),
('https://en.wikipedia.org/wiki/Maasa','Cache miss; compressed Ghanaian cuisine wording remains ambiguous.'),
('https://en.wikipedia.org/wiki/Khanz_u-bnin','Cache miss; Moroccan cuisine provides identity only.'),
('https://en.wikipedia.org/wiki/Pepperpot_soup','Cache miss; the specifically named Jamaican pepperpot soup page was read instead.'),
('https://en.wikipedia.org/wiki/Kontosouvli','429 Too Many Requests; no bypass attempted.'),
]
for n,(url,note) in enumerate(unavailable,1):
    result['sources'].append({'id':f'R41_GAP_UNAVAILABLE_{n:02d}','url':url,'status':'unavailable','readDate':'2026-11-04','section':'unread','paraphraseKo':'해당 경로 본문을 확보하지 못함.','readScope':'no semantic read','accessNote':note})

# Add the directly read English-cuisine pairing as a source for the named mash plate.
fid='WP7_EU_173'; f=next(x for x in result['foods'] if x['foodId']==fid)
sid='R41_GAP_SRC_ENGLISH_PAIRING'
url=base+'English_cuisine'
result['sources'].append({'id':sid,'url':url,'status':'read','readDate':'2026-11-04','section':'Stereotypical English dishes, lines 283,288','paraphraseKo':'장어 젤리 요리를 mash 및 liquor와 제공하는 형태, faggots and peas라는 조합을 직접 확인했다.','readScope':'해당 두 목록 행만 직접 판독.'})
f['sourceIds'].append(sid)
f['assertions'].append({'id':f'R41_{fid}_I{len(f["assertions"])+1:03d}','termId':None,'nameKo':'매시 곁들임','nameEn':'mash','raw':'mash','language':'en','presence':'core','role':'named_accompaniment','sourceUrls':[url],'sourceIds':[sid],'status':'source_reviewed','evidenceKo':'English cuisine의 named serving 문구에서 장어 요리와 mash 조합을 명시. 우유·버터 등 배합은 미확인.'})

# This second article was read but does not resolve the species scope conflict.
fid='WP7_EU_286'; f=next(x for x in result['foods'] if x['foodId']==fid)
sid='R41_GAP_SRC_PATSAS_SCOPE'
result['sources'].append({'id':sid,'url':'https://el.wikipedia.org/wiki/%CE%A0%CE%B1%CF%84%CF%83%CE%AC%CF%82','status':'read','readDate':'2026-11-04','section':'Lead, line 128; regional sections','paraphraseKo':'그리스어 총론은 소 또는 양 위를 명시한다. Greek cuisine의 양·돼지 설명과 종 범위가 달라 종 선택은 미확정으로 둔다.','readScope':'총론과 표시된 지역별 설명을 직접 판독. 다른 나라의 조리 성분을 그리스형에 전용하지 않음.'})
f['sourceIds'].append(sid)

historical = {
 'WP_D004':'기존 감사는 닭/메추라기 병합을 choice_required로 교정했다. 새 OR 기록은 이 취지를 보존하며 원본 재료를 복구하거나 삭제하지 않는다.',
 'WP_D018':'기존 감사는 밀/쌀가루 병합을 choice_required로 교정했다. 밀 필수로 되살리지 않고 명시 OR로 보완한다.',
 'WP_D531':'기존 검토 표시 범위에 토르티야 재료 문장이 없었다. 새 본문 판독으로 토르티야 대안과 가능한 속을 분리한다.',
 'WP_D539':'기존 검토는 masa만 확인하고 corn 수식은 읽은 범위에서 확인하지 못했다. 새 보완은 masa를 직접 구성으로 기록하며 원료 하위 정의를 임의 상속하지 않는다.',
 'WP_D560':'기존 검토는 generally-used 항목을 core로 보기 어려웠고 나머지는 표시 범위가 부족했다. 새 본문 판독은 주요/흔한/변형 재료를 나눴다.',
 'WP_D579':'기존 검토에서는 껍질 제거한 빵 형태를 직접 확인하지 못했다. 이번 본문에서 확인하되 다양한 속을 필수로 합치지 않았다.',
 'WP_D967':'기존 검토의 압축 괄호 해석 불명확성을 재확인했다. 원재료 세 가지를 그대로 되살리지 않는다.',
}
for f in result['foods']:
    if f['foodId'] in historical: f['historicalReviewNoteKo']=historical[f['foodId']]

# Remove whitespace artifacts, but never invent or fuzzy-normalize concepts.
for f in result['foods']:
    for a in f['assertions']:
        for k in ('raw','nameEn','nameKo'): a[k]=a[k].strip()
    f['provenance']='fresh_wikipedia_section_review_2026_11_04'
    f['dietaryEffect']='none'

expected={f['id'] for f in json.loads((Path(__file__).parents[2]/'outputs/food-illustration-styles/retro-refinement/ingredient-coverage-check.json').read_text())['foodsWithoutActiveIngredientRecords']}
assert {f['foodId'] for f in result['foods']} == expected|{'WP_D004'}
assert len(result['foods'])==58
assert len({a['id'] for f in result['foods'] for a in f['assertions']}) == sum(len(f['assertions']) for f in result['foods'])
result['meta']={'assignedFoods':58,'previouslyEmptyFoods':57,'foodsDirectlyReviewed':58,'foodsWithDefensibleCompositionAdditions':53,'foodsReadButCompositionUnresolved':5,'previouslyEmptySupplemented':sum(bool(f['assertions']) and f['foodId'] in expected for f in result['foods']),'previouslyEmptyStillUnresolved':sum(not f['assertions'] for f in result['foods']),'additionalMainIngredientGapFoods':1,'newAssertions':sum(len(f['assertions']) for f in result['foods']),'alternativeGroups':sum(len(f.get('alternativeGroups',[])) for f in result['foods']),'requiredAlternativeGroups':sum(g['required'] for f in result['foods'] for g in f.get('alternativeGroups',[])),'readSourceRecords':sum(s['status']=='read' for s in result['sources']),'unavailableSourceRecords':len(unavailable),'historicalAssertionsMutated':0,'dietaryEffect':'none','scope':'57 empty active arrays plus Samgye-tang; named sections only; not complete recipes or independent assurance of venue suitability'}
(ROOT/'gap_review_additions.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
(ROOT/'gap_review_source_ledger.json').write_text(json.dumps({'reviewedAt':result['reviewedAt'],'sources':result['sources']},ensure_ascii=False,indent=2)+'\n')
print(json.dumps(result['meta'],ensure_ascii=False,indent=2))
