import {makeFood,animal,land,wiki,additions} from './record.mjs';
const pages=[
 ['puCan','Puchero_canario','도입부의 소·돼지·닭 배합과 채소, 으깬 마늘 양념.'],
 ['mont','Cocido_montañés','칸타브리아 콩 스튜와 고기 모둠 compango의 구성.'],
 ['cach','Cachuela','바다호스·카세레스의 돼지간·라드와 양념.'],
 ['lacon','Lacón_con_grelos','갈리시아식 염지 돼지 앞다리와 함께 익히는 순무잎·초리소·감자.'],
 ['chorES','Chorizo','스페인 초리소에 쓰는 마늘과 파프리카. 해외의 다른 육류 소시지와 구별한다.'],
 ['chorRio','Chorizo_riojano','Composición의 돼지 등심·창자와 마늘·파프리카.'],
 ['boc','Bocadillo_de_calamares','재료, 마드리드 기본형, 사라고사의 매운 토마토·마늘 마요네즈 소스.'],
 ['magras','Magras_con_tomate','햄·토마토 소스 조리형과 우유에 담그는 방법, 나바라의 달걀 추가.'],
 ['fabes','Fabes_con_almejas','도입부·특징의 콩 및 조개를 각각 익혀 합치는 방법.'],
 ['gober','Carne_gobernada','오비에도 주변의 느리게 익힌 쇠고기·채소즙·백포도주형.'],
 ['brut','Arroz_brut','마요르카 국물밥의 원래 육류·사냥고기 형태와 가금·토끼 간·버섯·향신료.'],
 ['txang','Txangurro','게 종을 뜻하기도 하는 바스크어 명칭과 이 게를 주재료로 하는 음식 의미.'],
 ['cochi','Cochinillo_asado','카스티야 새끼돼지 구이와 선택 향채·조리 지방·와인.'],
 ['chule','Chuletón_de_Ávila','아빌라 소고기 찹의 지역 품종과 소량 조미, 감자 등의 곁들임.'],
 ['mar','Caldero_(plato_típico)','무르시아 마르메노르 생선육수 쌀 요리와 별도 제공되는 생선.'],
 ['escri','Arroz_de_escribano','무르시아·발렌시아의 병아리콩 쌀국물밥과 채소 퓌레.'],
 ['viud','Arroz_viudo','무르시아·발렌시아의 고기 없는 쌀 요리명 및 근대·병아리콩·토마토·고추 변형.'],
 ['navTrout','Trucha_a_la_navarra','나바라의 햄을 채운 송어와 베이컨 대체형.'],
 ['serrano','Jamón_serrano','염지해 건조시킨 돼지 뒷다리 햄의 정의.'],
 ['chil','Cordero_en_chilindrón','나바라식과 아라곤식의 차이, 말린 고추·양파·마늘과 토마토 논쟁.'],
 ['bacala','Bacalao_al_ajoarriero','나바라·북부의 대구·채소 볶음과 갑각류 추가형, 쿠엥카식.'],
 ['pebre','All_i_pebre','발렌시아 알부페라의 생선·마늘·파프리카 스튜 및 변형.'],
 ['rioPat','Patatas_a_la_riojana','정의·조리법의 감자·리오하 초리소·파프리카.'],
 ['caparr','Caparrón_pinto','리오하 강낭콩 이름과 같은 이름을 쓰는 지역 초리소 스튜.']
];
export const sources=Object.fromEntries(pages.map(([key,title,summary])=>[key,wiki(title,'Definition, named region and composition or preparation paragraphs',summary,'es')]));
sources.esCuisine=wiki('Spanish_cuisine','Regional subsections, individual named entry or caption','스페인 각 자치지역별 음식명과 해당 문단에 실제 적힌 조리형을 대조했다.');
function tourism(slug,section,summary){return ['https://www.spain.info/es/receta/'+slug+'/','es',section,summary,'TURESPAÑA, Spain’s official national tourism portal; public recipe for the named preparation'];}
sources.esTxRecipe=tourism('txangurro','Ingredientes and Preparación','거미게 안에 넣는 양파·리크·토마토·브랜디, 빵가루·버터를 얹어 굽는 구체형.');
sources.esCalRecipe=tourism('arroz-caldero','Ingredientes and Preparación','쌀을 생선 국물에 익히는 예, 마늘·뇨라 고추·향채와 따로 내는 아이올리.');
sources.esTrRecipe=tourism('truchas-navarra','Ingredients and preparation','소금 간한 송어에 세라노 햄을 채운 다음 밀가루를 묻히고 올리브유에 굽는다.');
sources.esCapRecipe=tourism('caparrones-con-tropiezos','Ingredientes and Preparación','초리소·돼지 귀·발·꼬리·갈비 등을 콩과 함께 끓이고 고기는 마지막에 분리하여 제공하는 음식.');
sources.esFabRecipe=['https://www.turismoasturias.es/descubre/gastronomia/recetas/fabes-con-almejas-eutimio','es','Fabes con almejas, Eutimio, ingredient list and cooking steps','아스투리아스 제출 레시피에서 조개와 콩에 돼지비계·양파·리크를 같이 끓이고 마늘과 포도주 양념을 더한다.','Turismo Asturias, official regional tourism portal, attributed Eutimio recipe'];
const c=x=>additions('core',x),t=x=>additions('typical',x),v=x=>additions('variant_only',x),o=x=>additions('optional',x);
const pork=land+' P001',beef=land+' P002',sea=animal+' P003',all='E001 E002 E003 E004 E005 P001 P002 P003 P008';
function es(id,name,country,scope,limits,groups,predicates,unknown,extra={}){
 return makeFood({id,name,country,scope,limits,groups,predicates,unknown,refs:['esCuisine'],...extra});
}
export const foods=[
 es('WP_D1177','Puchero canario','스페인 카나리아 제도의 고기·채소 스튜.','기존 여러 육류·채소·병아리콩형과 스페인어 문서에서 이름을 명시한 육종·양념.','기존 포괄 음식명에는 육류 종류별 필수 여부가 없다. 여기서 확인한 소·돼지·닭과 양념은 해당 배합에서 사용한다.',[
 ['esCuisine','카나리아 사진 설명에서 확인한 세 재료군.',['meats','vegetables','chickpeas']],
 ['puCan','도입부에 육종과 흔한 채소·양념을 개별 열거한다.',v([['beef','소고기'],['pork','돼지고기'],['chicken','닭고기'],['chorizo','초리소'],['pork belly','돼지 뱃살'],['sweet potato','고구마'],['pumpkin','호박'],['zucchini','주키니'],['carrot','당근'],['cabbage','양배추'],['green beans','풋강낭콩'],['corn on the cob','옥수수'],['garlic','마늘'],['saffron','사프란'],['paprika','파프리카 가루']])]],
 [[land,'core','meats'],['P001','possible','pork'],['P002','possible','beef'],['P008','possible','garlic']],'P003'),
 es('WP_D1180','Cocido montañés','칸타브리아 내륙의 전통 겨울 스튜.','흰콩·잎양배추와 돼지고기 가공품 모둠을 함께 끓인 스튜.','검은순대나 초리소 상품별 향신료·결착재는 달라질 수 있다. 마늘은 스페인 초리소를 쓰는 문헌상 배합에 해당한다.',[
 ['esCuisine','칸타브리아 표기의 기본 재료.',['white beans','collard greens','pork products']],
 ['mont','전통 compango에 포함되는 육류 가공품.',t([['chorizo','초리소'],['pork rib','돼지갈비'],['morcilla','모르시야 피 소시지'],['pork fatback','돼지비계']])],
 ['chorES','스페인 초리소 양념의 정의.',v([['garlic','마늘'],['paprika','파프리카 가루']])]],[[pork,'core','pork products'],['P008','possible','garlic']],'P002 P003'),
 es('WP_D1181','Cachuela','스페인 에스트레마두라 바다호스와 카세레스 지역에서 먹는 스프레드.','돼지간을 돼지 지방에 익히고 마늘·파프리카로 간하여 으깬 카추엘라.','빵과 함께 먹지만 빵은 스프레드 조리의 재료가 아니다. 개별 향신료는 배합에 따라 달라진다.',[
 ['esCuisine','기존 명명형의 간·향신료.',['pork liver','paprika','garlic','spices']],['cach','도입부의 지방과 선택 양념.',[...c([['pork lard','돼지 라드']]),...v([['cumin','커민'],['black pepper','후추'],['bay leaf','월계수잎']])]]],[[pork,'core','pork liver'],['P008','core','garlic']],'P002 P003'),
 es('WP_D1182','Lacón con grelos','스페인 갈리시아의 겨울·카니발 음식으로 식당 판매도 기록되어 있다.','염지 돼지 앞다리·순무잎과 초리소·감자를 한 솥에서 익히는 기록형.','초리소와 감자가 보통 곁들이는 것이라고도 서술된다. 기존에 명명된 함께 끓인 배합의 성분으로 범위를 한정한다.',[
 ['lacon','기본 재료와 함께 삶는 초리소·감자.',['cured pork shoulder','turnip greens','chorizo','potatoes']],
 ['chorES','스페인 초리소 정의에서 마늘·파프리카를 확인했다.',c([['garlic','마늘'],['paprika','파프리카 가루']])]],[[pork,'core','cured pork shoulder'],['P008','core','garlic']],'P002 P003'),
 es('WP_D1183','Bocadillo de calamares','마드리드에서 판매하는 오징어 샌드위치 및 사라고사 양념형.','오징어 링을 가루에 묻혀 튀겨 빵에 넣은 조리형.','맥주는 곁들이는 음료다. 마늘 마요네즈는 사라고사식 양념이며 모든 마드리드식에 필수라고 보지 않았다.',[
 ['esCuisine','Madrid 단락의 오징어 링과 바게트.',['fried squid rings','baguette']],['boc','조리 설명의 튀김옷·기름 및 지역별 소스.',[...c([['flour','가루'],['frying oil','튀김유']]),...t([['olive oil','올리브유'],['baking powder','베이킹파우더']]),...v([['spicy tomato sauce','매운 토마토소스'],['mayonnaise','마요네즈'],['garlic','마늘'],['lemon juice','레몬즙']])]]],[[sea,'core','fried squid rings'],['P008','possible','garlic']],'E005 P001 P002'),
 es('WP7_EU_089','Asado de ternasco','스페인 아라곤 지역의 어린 양 구이.','마늘·소금·올리브유·월계수·타임·파슬리를 쓰는 기존 아라곤식 어린 양 구이.','조리 설명에서 소금과 월계수가 빠져 있어 추가했다. 함께 내는 다른 음식과 불특정 육수는 추정하지 않았다.',[
 ['esCuisine','Aragon의 특정 asado de ternasco 배합.',['lamb','garlic','olive oil','thyme','parsley',...c([['salt','소금'],['bay leaf','월계수잎']])]]],[[land,'core','lamb'],['P008','core','garlic']],'P001 P002 P003'),
 es('WP7_EU_090','Magras con tomate','스페인 아라곤에서 유래해 나바라 등에서 먹는 햄과 토마토.','기존의 돼지고기·토마토형, 마늘 양념과 달걀을 쓰는 나바라형.','염지 햄을 우유에 미리 담그는 조리법은 선택이다. 피카토스테는 같은 팬에 조리하는 곁들임이며 소스에 넣었다고 단정하지 않았다.',[
 ['esCuisine','아라곤 돼지고기 요리와 원래 기록의 토마토.',['pork','tomato']],['magras','햄·토마토 소스·재료와 담금법, 나바라 변형.',[...t([['cured ham','염지 햄'],['garlic','마늘'],['oil','기름'],['tomato sauce','토마토소스']]),...v([['milk','우유'],['egg','달걀']])]]],[[pork,'core','pork'],['P008','possible','garlic']],'P002 P003'),
 es('WP7_EU_092','Fabes con almejas','스페인 아스투리아스의 콩과 조개 스튜.','파베스 콩과 조개를 끓인 음식과 아스투리아스 지역 관광청 Eutimio 조리형.','돼지비계와 파류는 Eutimio의 한 배합에서 확인했다. 콩을 다른 육류·문어와 조리는 인접 목록 음식과는 구분한다.',[
 ['fabes','정의와 콩·조개를 따로 익혀 합치는 방법.',['beans','clams']],['esFabRecipe','재료표와 조리 순서에서 실제 국물에 투입.',v([['pork fatback','돼지비계'],['onion','양파'],['leek','리크'],['garlic','마늘'],['parsley','파슬리'],['oil','기름'],['chili','고추'],['paprika','파프리카 가루'],['saffron','사프란'],['white wine','백포도주'],['salt','소금'],['water','물']])]],[[sea,'core','clams'],['P001 E005','possible','pork fatback'],['P008','possible','onion']],'P002'),
 es('WP7_EU_095','Carne gobernada','스페인 아스투리아스 오비에도 일대 전통 요리. 스페인어 개별 문서는 오늘날 이 느린 조리형을 식당에서 보기 드물다고 명시한다.','송아지고기를 천천히 익힌 기록형 및 쇠고기·수소고기형.','음식 정체성과 현재 식당에서의 흔함을 구분해야 한다. 채소즙을 쓰지만 채소 종류를 특정하지 않았다. 현지 한 끼 빈도 근거는 재점검 대상이다.',[
 ['esCuisine','Asturias의 roasted veal 조리형.',['veal']],['gober','Características의 소 또는 수소 살코기, 채소즙과 백포도주.',[...v([['beef','소고기'],['ox meat','수소고기']]),...t([['vegetable juices','채소즙'],['white wine','백포도주']])]]],[[beef,'core','veal']],'P001 P003 P008'),
 es('WP7_EU_096','Arroz brut','스페인 마요르카섬의 전통 국물밥.','쌀·향신료 국물에 채소와 육류를 넣는 조리형과 버섯 변형.','닭 또는 토끼 간을 다져 쓰며 그 밖의 사냥고기 축종은 불특정이다. 마탄사스라는 이름만으로 돼지고기의 필수성을 주장하지 않았다.',[
 ['esCuisine','Balearic Islands에 있는 쌀 요리.',['rice']],['brut','원전의 채소·사냥고기와 계절별 배합, 국물·간 다짐.',[...t([['broth','국물'],['vegetables','채소'],['cinnamon','계피'],['saffron','사프란'],['pepper','후추'],['paprika','파프리카 가루']]),...v([['game meat','사냥고기'],['chicken liver','닭 간'],['rabbit liver','토끼 간'],['saffron milk cap mushroom','적유버섯류']])]]],[[land,'possible','chicken liver']],'P001 P002 P003 P008'),
 es('WP7_EU_097','Txangurro','스페인 바스크 지방에서 먹는 거미게 요리.','게를 주재료로 한 바스크 조리형과 속을 소스에 섞어 껍데기에 채워 굽는 형.','같은 말로 게 동물 자체를 지칭할 수 있다. 버터와 양파는 명시된 속 채운 레시피에 한정한다.',[
 ['txang','해당 어휘의 요리와 게 정의.',['crab']],['esTxRecipe','국가 관광청의 채운 거미게 레시피.',v([['onion','양파'],['leek','리크'],['tomato','토마토'],['butter','버터'],['breadcrumbs','빵가루'],['water','물'],['olive oil','올리브유'],['brandy','브랜디'],['pepper','후추'],['salt','소금']])]],[[sea,'core','crab'],['P008','possible','leek']],'E005 P001 P002'),
 es('WP7_EU_098','Lechazo asado','스페인 카스티야이레온의 젖먹이 어린 양 구이.','기존 지역 목록이 양고기로 특정한 소금·물·올리브유 조리형.','lechal은 어린 동물이 젖을 먹고 자랐다는 뜻이다. 유제품을 조리에 넣었다는 근거로 쓰지 않았다. 새끼돼지 구이는 별도 음식이다.',[
 ['esCuisine','Castile and León의 양고기 구이 사진 설명 및 본문.',['lamb','olive oil',...c([['salt','소금'],['water','물']])]]],[[land,'core','lamb']],'P001 P002 P003 P008'),
 es('WP7_EU_099','Cochinillo asado','스페인 카스티야·아라곤의 새끼돼지 구이.','새끼돼지를 구운 음식과 지방·향채를 바르는 조리 변형.','와인은 일부 지역에서 조리에 사용하고 식사 때 곁들이기도 한다. 장식용 사과를 본체 요리 재료로 보지 않았다.',[
 ['esCuisine','Castile and León의 roast piglet.',['pork']],['cochi','재료표와 Preparación의 선택 재료.',[...t([['salt','소금'],['water','물']]),...v([['olive oil','올리브유'],['pork lard','라드'],['garlic','마늘'],['lemon','레몬'],['vinegar','식초'],['parsley','파슬리'],['thyme','타임'],['rosemary','로즈메리'],['bay leaf','월계수잎'],['white wine','백포도주']])]]],[[pork,'core','pork'],['P008','possible','garlic']],'P002 P003'),
 es('WP7_EU_100','Chuletón de Ávila','스페인 아빌라의 지역 소 품종을 쓰는 스테이크.','아빌레냐 소의 두꺼운 갈비 부위 스테이크.','원문은 양념이 적다고만 설명한다. 감자·상추·타임 꽃은 함께 내는 음식이며 버터·마늘은 미확인이다.',[
 ['chule','정의·Características의 송아지/소 품종.',['beef']]],[[beef,'core','beef']],'P001 P003 P008'),
 es('WP7_EU_101','Caldero','스페인 무르시아 카르타헤나·마르메노르 해안 식당의 생선 국물 쌀 요리.','생선으로 낸 육수에 쌀을 익히는 해안 칼데로.','생선을 따로 접시에 내도 육수는 쌀에 들어간다. 졸인 국물용 생선과 제공 생선, 선택 아이올리의 달걀노른자는 별도로 기록했다.',[
 ['esCuisine','무르시아 쌀 요리 항목.',['rice']],['mar','따로 내는 생선과 밥에도 실제로 든 국물, 지역별 어종.',[...c([['fish stock','생선 육수']]),...v([['mullet','숭어'],['sea bream','도미'],['scorpionfish','쏨뱅이류'],['sea bass','농어']])]],
 ['esCalRecipe','국가 관광청 조리법의 쌀·국물 양념과 선택 제공 소스.',v([['tomato','토마토'],['garlic','마늘'],['ñora pepper','뇨라 고추'],['olive oil','올리브유'],['parsley','파슬리'],['salt','소금'],['potato (aioli)','감자(아이올리)'],['egg yolk (aioli)','달걀노른자(아이올리)']])]],[[sea,'core','fish stock'],['P008','possible','garlic']],'E005 P001 P002'),
 es('WP7_EU_103','Arroz de escribano','스페인 발렌시아·무르시아의 겨울 쌀 요리.','병아리콩과 쌀을 국물 있게 익히는 아로스 데 에스크리바노.','셀러리와 당근을 같이 으깨는 예가 있고 고기를 뜻하는 이름이 아니다. 실제 업소의 육수 성분이나 동물성 성분 부재는 미확인이다.',[
 ['esCuisine','무르시아 쌀 요리명.',['rice']],['escri','조리 설명의 병아리콩·채소·색을 내는 향신료.',[...c([['chickpeas','병아리콩']]),...v([['celery','셀러리'],['carrot','당근'],['paprika','파프리카 가루']])]]],[],all),
 es('WP7_EU_104','Arroz viudo','스페인 무르시아 및 발렌시아의 채소 쌀 요리.','고기를 넣지 않는다고 문헌에서 설명하는 넓은 음식명과 근대·병아리콩 변형.','문헌의 명칭 설명만으로 업소의 육수·고명까지 비건 적합이라고 확정하지 않는다. 채소와 조리 선택은 레시피별로 다르다.',[
 ['esCuisine','무르시아 쌀 요리명.',['rice']],['viud','Características에서 구별한 지역 조리형의 채소.',v([['chard','근대'],['chickpeas','병아리콩'],['tomatoes','토마토'],['peppers','고추']])]],[],all),
 es('WP7_EU_105','Trucha a la navarra','스페인 나바라의 전통 햄 속 송어.','송어에 세라노 햄을 채우거나 감싸 튀기는 조리와 베이컨을 쓰는 변형.','동일한 돼지 유래 재료가 햄을 속에 넣거나 생선 주위에 감는 형태에 모두 사용된다. 밀가루옷에 달걀을 넣었는지는 미확인.',[
 ['navTrout','전통 햄과 베이컨 대체형.',['trout',...t([['Serrano ham','세라노 햄']]),...v([['bacon','베이컨']])]],['serrano','명명된 햄의 염지 돼지고기 정의. 수록형과 베이컨형 모두 돼지 유래.',c([['pork','돼지고기']])],
 ['esTrRecipe','송어 조리 단계에서 실제 들어가는 튀김옷·유지·소금.',v([['flour','밀가루'],['olive oil','올리브유'],['salt','소금']])]],[[sea,'core','trout'],['E005 P001','core','pork']],'P002 P008'),
 es('WP7_EU_106','Cordero en chilindrón','스페인 나바라·아라곤·라리오하 등에서 먹는 양고기 스튜.','양고기와 말린 초리세로 고추로 조리는 칠린드론.','토마토 소스는 지역에 따라 쓰거나 쓰지 않는다. 초리세로는 고추 이름이며 초리소 돼지고기를 뜻하지 않는다.',[
 ['esCuisine','나바라의 양고기 요리명.',['lamb']],['chil','도입·조리 설명의 필수 고추와 지역별 양념.',[...c([['choricero pepper','초리세로 고추']]),...v([['lamb leg','양 뒷다리'],['tomato','토마토'],['green pepper','풋고추'],['red pepper','붉은 고추'],['onion','양파'],['garlic','마늘'],['olive oil','올리브유'],['water','물'],['parsley','파슬리'],['lemon peel','레몬 껍질'],['salt','소금']])]]],[[land,'core','lamb'],['P008','possible','garlic']],'P001 P002 P003'),
 es('WP7_EU_107','Bacalao al ajoarriero','스페인 나바라·북부 및 쿠엥카의 대구 조리형.','염장 대구와 마늘을 조리한 아호아리에로, 지역별 채소 및 갑각류 추가형.','마늘을 으깨거나 써는 조리법과 구체적인 채소 선택이 달라진다. 언급된 다른 음식과 함께 먹는 경우까지 본체에 포함하지 않았다.',[
 ['esCuisine','나바라의 대구 음식 행.',['cod']],['bacala','조리·Variantes의 마늘 및 지역별 재료.',[...c([['garlic','마늘']]),...t([['water','물']]),...v([['tomato','토마토'],['tomato sauce','토마토소스'],['onion','양파'],['piquillo pepper','피키요 고추'],['potato','감자'],['choricero pepper','초리세로 고추'],['ñora pepper','뇨라 고추'],['chili','고추'],['wine','포도주'],['paprika','파프리카 가루'],['prawns','새우'],['langoustines','랑구스틴'],['crab','게'],['olive oil','올리브유'],['crustless bread','껍질 제거한 빵']])]]],[[sea,'core','cod'],['P008','core','garlic']],'E005 P001 P002'),
 es('WP7_EU_108','All i pebre','스페인 발렌시아 알부페라·우에르타 지역의 생선 스튜.','마늘과 파프리카로 양념한 생선 스튜. 장어형이 대표적이고 숭어·아귀형도 있다.','감자와 육수 사용이 달라지며 국물 원료는 별도 확인이 필요하다. 이름의 단어만으로 판정하지 않고 조리도 대조했다.',[
 ['esCuisine','발렌시아의 생선 요리.',['fish']],['pebre','기본 양념과 구체 조리 및 변형.',[...c([['garlic','마늘'],['paprika','파프리카 가루']]),...t([['potato','감자'],['olive oil','올리브유']]),...v([['water','물'],['broth','국물'],['eel','장어'],['mullet','숭어'],['monkfish','아귀'],['chili','고추'],['herbs','허브']])]]],[[sea,'core','fish'],['P008','core','garlic']],'E005 P001 P002'),
 es('WP7_EU_109','Patatas a la riojana','스페인 라리오하의 감자·초리소 스튜.','리오하식 초리소와 파프리카를 감자에 넣어 끓이는 조리형.','초리세로 고추와 소시지를 개별 성분으로 분리했다. 별도 이름의 토끼·양고기 칼데레테는 원 배합으로 옮기지 않았다.',[
 ['esCuisine','La Rioja의 감자 요리.',['potato']],['rioPat','정의의 초리소·파프리카 및 조리 단락의 향채.',[...c([['Rioja chorizo','리오하 초리소'],['paprika','파프리카 가루']]),...t([['onion','양파'],['choricero pepper','초리세로 고추'],['bay leaf','월계수잎']])]],['chorRio','리오하 초리소의 Composición에서 확인한 하위 성분.',c([['pork','돼지고기'],['garlic','마늘'],['pork casing','돼지 소장 케이싱']])]],[[pork,'core','pork'],['P008','core','garlic']],'P002 P003'),
 es('WP7_EU_110','Caparrones','스페인 라리오하의 붉은콩과 같은 이름을 쓰는 초리소 스튜.','해당 지역 초리소를 넣는 카파로네스 콩 스튜와 돼지 부속을 함께 끓이는 배합.','콩 품종 자체는 별개다. 추가 돼지 부위는 모든 배합의 필수로 확대하지 않았다.',[
 ['caparr','라리오하 강낭콩 품종과 지역 초리소를 넣은 조리 이름.',['red kidney bean','chorizo']],['chorRio','해당 지역 초리소의 재료.',c([['pork','돼지고기'],['garlic','마늘'],['paprika','파프리카 가루'],['pork casing','돼지 소장 케이싱']])],['esCapRecipe','con tropiezos형에 구체적으로 사용한 추가 돼지 부위.',v([['pork fatback','돼지비계'],['pig foot','돼지발'],['pig ear','돼지 귀'],['pig tail','돼지 꼬리'],['pork ribs','돼지갈비'],['salt','소금'],['water','물']])]],[[pork,'core','pork'],['P008','core','garlic']],'P002 P003')
];
// Additional local recipes clarify the composition of four regional entries.

sources.esEmpPastry=wiki('Empanada','España, Canarias: sweet and savoury fillings','카나리아 페이스트리의 고구마·카베요 데 앙헬·아몬드·우유 쌀죽·노른자·건포도·아니스 선택을 구분한다.','es');
sources.esCanSchool=['https://www3.gobiernodecanarias.org/medusa/wiki/index.php?title=Trucha_de_Batata','es','Ingredientes, Tradición, Preparación','고구마·아몬드 소와 다른 속 재료. 반죽의 만테카 또는 마가린을 대안으로 적고 올리브유와 함께 반죽하는 단계를 명시한다.','Gobierno de Canarias, Consejería de Educación, CanariWiki teaching resource'];
sources.esCanReyes=['https://www.rtve.es/play/noticias/20201229/dulces-espanoles-son-pura-navidad/2061375.shtml','es','Truchas – Gran Canaria, Rubén Reyes of Pastelería Reyes describing his own dough and filling','제과점에서 직접 밝힌 그란카나리아 배합은 반죽에 돼지기름, 소에 고구마·아몬드·건포도·레몬·아니스·설탕을 넣는다.','RTVE, Spain’s public broadcaster, direct recipe testimony from the confectioner who makes this preparation'];
sources.esCanButter=['https://maspalomas.com/images/stories/documents/Turismo/Guias/TUR_GUIA_Gastronomia_es.pdf','es','Truchas de batata, p. 58–59, Ingredients and mixing the dough','산바르톨로메데티라하나의 조리 안내서에서 버터와 만테카를 반죽에 함께 넣는다.','Municipal tourism recipe booklet, San Bartolomé de Tirajana'];
sources.esPalma=['https://visitlapalma.es/experiencias/bienmesabe-y-otras-delicias-de-la-palma/','es','Postres con nombre propio, Príncipe Alberto paragraph','라팔마의 초콜릿·아몬드·스펀지케이크 디저트와 선택 휘핑크림.','La Palma official tourism portal, island tourism board'];
sources.esBiz=wiki('Bizcocho','Definition and ingredients, including eggs and flour','스펀지케이크의 달걀 거품·밀가루·설탕과 배합에 따라 쓰는 버터.','es');
sources.esMigas=wiki('Migas','Clases de migas, Migas aragonesas specifically','아라곤식의 묵은 빵·론가니사·돼지비계·양파·마늘·파프리카·소금·돼지 지방 그리고 함께 내는 포도.','es');
sources.esMigasLocal=['https://aragonalimentos.es/wp-content/uploads/2024/02/COMER-EN-EL-ALTO-ARAGON-2023-XXIX-CONCURSO-GASTRONOMICO-LIBRO-INTERACTIVO.pdf','es','Printed pp. 61–62, Isabel García, Migas de pastor con setas de carretera','양 콩팥 주위의 지방을 녹이고 돼지 턱비계·버섯·마늘·양파를 넣어 만드는 빵 요리. 달걀은 따로 익혀 얹는다.','Aragón Alimentos, Government of Aragón food promotion programme, attributed Huesca recipe'];
sources.esEmpMur=['https://www.turismoregiondemurcia.es/sabores/receta/?post=220','es','Arroz empedrao, household additions and güertano variant','무르시아 가정의 쌀·콩·파프리카 조리와 선택 햇마늘·대구·아티초크·잠두, 제안한 강황·바질.','Instituto de Turismo de la Región de Murcia, official regional gastronomy portal'];
sources.esEmpCast=wiki('Arroz_empedrado','Definition of the Castellón Alto Palancia dish','카스테욘 알토팔란시아의 쌀·콩·말린 대구·마늘·파프리카형. 무르시아의 모든 조리법으로 전용하지 않았다.','es');

foods.push(
 es('WP_D1178','Truchas (Canarian pastries)','스페인 카나리아 제도의 크리스마스 과자, 그란카나리아의 구체 조리형.','고구마나 호박 소를 넣고 접어 튀기는 트루차스 및 문서에 명명된 다른 단맛의 소.','같은 고구마 소에도 반죽에 마가린, 돼지기름, 버터를 쓰는 배합이 있다. 구체 업체의 기름을 전체 배합에 일반화하지 않았다. 초콜릿·크림의 미기재 하위 성분과 수록하지 않은 짠맛형은 미확인이다.',[
 ['esCuisine','Canary Islands에서 언급한 페이스트리와 서로 다른 두 소.',['pastry','sweet potato','pumpkin']],
 ['esCanSchool','고구마·아몬드형의 조리재료와 명시한 대안.',v([['flour','밀가루'],['peeled almonds','껍질 벗긴 아몬드'],['sugar','설탕'],['lemon zest','레몬 껍질'],['margarine','마가린'],['olive oil','올리브유'],['cinnamon','계피'],['salt','소금'],['water','물'],['aniseed','아니스 씨'],['anise liqueur','아니스 리큐르'],['pumpkin preserve','호박잼'],['cream filling (unspecified)','종류 미상의 크림 소'],['chocolate','초콜릿']] )],
 ['esCanReyes','제과사가 본인 반죽의 돼지기름과 고구마 소의 건포도를 직접 설명했다.',v([['pork lard','돼지기름'],['raisins','건포도']])],
 ['esCanButter','반죽에 넣는 버터, 레몬즙 및 마무리용 슈거파우더.',v([['butter','버터'],['lemon juice','레몬즙'],['icing sugar','슈거파우더']])],
 ['esEmpPastry','카나리아의 달콤한 소에서 확인한 다른 배합.',v([['milk rice pudding','우유 쌀죽'],['egg yolks','달걀노른자']])]],[[pork,'possible','pork lard']],'P002 P003 P008'),
 es('WP_D1179','Príncipe Alberto','스페인 카나리아 라팔마 디저트.','아몬드·커피·초콜릿을 쓰는 무스 같은 디저트와 스펀지케이크를 넣고 생크림을 선택하는 라팔마형.','일반 스펀지케이크형에서 달걀 성분이 확인된다. 모든 제조사의 케이크 배합이나 초콜릿의 우유·고형 지방 원료는 미확인이다. 옆 문단의 비엔메사베 조리법은 제외했다.',[
 ['esCuisine','카나리아 단락의 아몬드·커피·초콜릿.',['almonds','coffee','chocolate']],
 ['esPalma','해당 디저트 한 문단의 비스코초와 선택 휘핑크림.',v([['sponge cake','스펀지케이크'],['whipped cream','휘핑크림']])],
 ['esBiz','해당 스펀지케이크가 통상 포함하는 하위 재료.',v([['egg (sponge cake)','달걀(스펀지케이크)'],['flour (sponge cake)','밀가루(스펀지케이크)'],['sugar (sponge cake)','설탕(스펀지케이크)'],['butter (sponge cake)','버터(일부 스펀지케이크)']])]],
 [['E001 E003','possible','egg (sponge cake)'],['E004','possible','whipped cream']],'E002 E005 P001 P002 P003 P008'),
 es('WP7_EU_091','Migas de pastor','스페인 아라곤의 양치기 빵 요리, 우에스카 조리 사례.','묵은 빵을 잘게 썰어 볶는 아라곤식 미가스와 버섯을 넣은 우에스카형.','고기와 지방은 확인된 배합에 한정한다. 함께 내는 포도와 위에 얹는 달걀은 기본 빵 반죽과 구별했다. 다른 지역의 생선 곁들임은 옮기지 않았다.',[
 ['esCuisine','아라곤의 양치기 빵 요리.',['bread']],['esMigas','Migas aragonesas 단락의 구체 지방·향신·고기.',v([['pork fatback','돼지비계'],['pork fat','돼지 지방'],['longaniza','론가니사'],['onion','양파'],['garlic','마늘'],['sweet paprika','단맛 파프리카 가루'],['salt','소금']])],
 ['esMigasLocal','Migas de pastor con setas de carretera 조리절의 선택 배합.',v([['lamb suet','양 콩팥 지방'],['pork jowl','돼지 턱비계'],['potato','감자'],['tomato sauce','토마토소스'],['fairy-ring mushroom','선녀낙엽버섯'],['water','물'],['olive oil','올리브유'],['egg topping','달걀 고명']])]],[[pork,'possible','pork fatback'],['P008','possible','garlic']],'P002 P003'),
 es('WP7_EU_102','Arroz empedrado','스페인 무르시아에서 연중 가정식으로 먹는 쌀·콩 요리. 카스테욘에는 별도의 동명 조리형이 있다.','무르시아의 쌀·콩 요리와 바칼라오를 넣는 지역 변형.','카스테욘의 기본형에는 말린 대구가 있으나 무르시아 지역 기관은 이를 가정별 변형의 하나로 적었다. 업소 육수의 원료는 미확인이다.',[
 ['esCuisine','무르시아의 조리 이름·쌀.',['rice']],['esEmpMur','무르시아 쌀·콩·파프리카, 가정별 선택 재료 및 저자의 제안.',[...c([['beans','콩']]),...t([['paprika','파프리카 가루']]),...v([['cod','대구'],['young garlic','햇마늘'],['artichokes','아티초크'],['fava beans','잠두'],['turmeric','강황'],['basil','바질']])]]],[[sea,'possible','cod'],['P008','possible','young garlic']],'E005 P001 P002',{refs:['esCuisine','esEmpCast']})
);
