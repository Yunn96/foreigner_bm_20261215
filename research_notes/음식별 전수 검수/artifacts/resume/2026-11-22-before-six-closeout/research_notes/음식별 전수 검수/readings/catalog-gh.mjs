import {makeFood, animal, land, wiki, additions} from './record.mjs';
export const sources={
 ghCuisine:wiki('Ghanaian_cuisine','Staple foods, breakfast, other savoury foods and street foods, each named entry','가나에서 쓰는 명칭과 곡물·덩이줄기·수프·간식의 구성·곁들이는 음식.'),
 ghBraise:wiki('Braised_rice','Opening and Ingredients','앙와 무에 넣는 선택 소고기 또는 틸라피아, 함께 내기도 하는 달걀과 통조림 생선.'),
 ghTZ:wiki('Ugali','Ghana: Sagtulga or tuo zaafi','가나 북부 투오 자피의 옥수수·카사바형 및 전통 기장형. 국은 따로 낸다.'),
 ghAkple:wiki('Akple','Ghanaian banku and akple; Ingredients and preparation','옥수수로 만드는 에웨 음식과 카사바를 섞는 조리형.'),
 ghFufu:wiki('Fufu','Introductory paragraphs, expressly Ghana, Ivory Coast and Liberia','삶은 카사바와 풋플랜틴 또는 코코얌을 찧거나 가루에 물을 섞는 가나의 조리 방식.'),
 ghEtor:wiki('Etor','Infobox, definition and regional use','가나의 으깬 얌·플랜틴에 훈제 생선·양파를 쓰는 형태, 가당메 행사와 다른 상차림.'),
 ghPeanut:wiki('Nkatie_cake','Definition and Ingredients','가나의 볶은 땅콩과 녹인 설탕 사탕, 한 레시피의 식물성 기름.'),
 ghKube:wiki('Kube_Cake','Ingredients and preparation','간 코코넛·설탕·물과 레몬즙을 쓰는 가나 사탕.'),
 ghGarri:wiki('Garri','Definition and preparation','카사바로 만드는 가리 가루의 원료와 팜유를 넣어 만드는 변형.'),
 ghRelish:wiki('Relish','Types, Meko entry','가나 메코 소스의 토마토·양파·매운 고추 및 삶은 달걀 요리 사용.'),
 ghAgbeli:wiki('Agbeli_Kaklo','Definition; Ingredients; Preparation','카사바 반죽 튀김의 양파·소금·기름·고추 및 복수 조미 변형.'),
 ghGBC:['https://www.gbcghanaonline.com/features/chopology/agbeli-kaklo-ghana/2022/4/','en','Chopology: Agbeli Kaklo Special, introduction','볼타 지역의 에웨어 Agbeli Kaklo와 아칸어 Bankye Krakro가 같은 간식이고 익은 코코넛은 곁들임이라는 설명.','Ghana Broadcasting Corporation, regional dish identity corroboration'],
 ghLight:wiki('Light_soup','Definition; Ingredients; Preparation','가나의 얇은 토마토 수프, 해안의 생선형과 육류 선택, 향신 채소.'),
 ghKont:wiki('Abunuabunu','Opening; Main ingredients','가나 브롱아하포 지역의 코코얌 잎 수프에서 달팽이·훈제 생선·터키베리 등.'),
 ghGround:wiki('Groundnut_soup','Introduction; Ghana-specific name and serving','가나식 땅콩 페이스트 수프의 명칭·곁들임. 나이지리아에서 명시한 채소류는 분리했다.'),
 ghOkra:wiki('Okra_soup','Ghana section','가나의 잎/꼬투리를 쓴 역사적 명칭, 투오 자피와 마른 오크라 수프.'),
 ghSoups:['https://ugspace.ug.edu.gh/server/api/core/bitstreams/8574a78b-210d-42d3-84c8-8eb807527180/content','en','Appiah et al. (2020), cooking method and Table 1, PDF pages 14–15, LS1–4 / GS1–2 / KS1–2','가나에서 직접 조리한 토마토·땅콩·코코얌 잎 수프 각각의 배합과 닭·훈제 메기를 넣은 비교 조리형을 확인했다.','KNUST and University of Ghana nutrition departments, controlled recipes'],
 ghNorth:['https://www.researchgate.net/publication/287995539_Traditional_Recipes_from_the_Northern_Region_of_Ghana','en','Traditional Recipes from the Northern Region of Ghana, pp. 25, 28–30; attribution and local names','가나 북부의 생선 땅콩 수프, 아요요(황마 잎) 수프, 건조·생오크라 수프별 재료 표와 조리 단계.','World Vegetable Center with University for Development Studies, Tamale; author-hosted book full text'],
 ghTatale:['https://www.researchgate.net/publication/400106178_Nutritional_Sensory_and_Caking_Characteristics_of_Tatale_Mix_A_Plantain-Based_Convenient_Food_Tatale_mix_a_plantain_convenient_food_product','en','Komlaga and Akonor, opening description of traditional Tatale before experimental mix and materials','전통 타탈레 배합의 가루 대안·생강·고추·양파·소금·기름을 실험용 첨가제와 구별했다.','Council for Scientific and Industrial Research–Food Research Institute, Food Technology Research Division, Accra, Ghana'],
 ghMaasa:['https://www.researchgate.net/publication/255988386_Applicability_of_Nixtamalization_in_the_Processing_of_Millet-based_Maasa_a_Fermented_Food_in_Ghana','en','Abstract; Methods, non-nixtamalized traditional preparation, Figure 1','가나 전통 기장 마사의 물·발효·기름 조리와 실험용 석회 처리의 차이.','Ghanaian university food researchers, published primary cooking study']
};
const c=x=>additions('core',x),t=x=>additions('typical',x),v=x=>additions('variant_only',x),o=x=>additions('optional',x);
const all='E001 E002 E003 E004 E005 P001 P002 P003 P008',sea=animal+' P003';
function gh(id,name,country,scope,limits,groups,predicates,unknown,extra={}){
 return makeFood({id,name,country,scope,limits,groups,predicates,unknown,refs:['ghCuisine'],...extra});
}
export const foods=[
 gh('WP_D495','Angwa moo','가나 아칸·가어권의 기름밥.','양파를 기름에 볶고 쌀·물을 넣어 익히는 앙와 무와 조리 중 고기나 생선을 넣는 배합.','함께 내는 달걀·정어리는 밥 자체의 재료와 분리했다. 소시지의 육종은 특정할 수 없다.',[
 ['ghCuisine','Rice 항목의 조리 순서, 넣기도 하는 다진 고기·채소.',['rice','onion','oil',...c([['water','물']]),...o([['minced meat','다진 고기'],['vegetables','채소']])]],
 ['ghBraise','Ingredients에 직접 명시된 보조 재료.',['sunflower oil','tomatoes','pepper','salt','salted beef','salted tilapia','sausage','spaghetti','carrot'].map((raw,i)=>[raw,['해바라기유','토마토','고추','소금','염장 소고기','염장 틸라피아','소시지','스파게티','당근'][i],'variant_only'])]],[[land+' P002','possible','salted beef'],['P003','possible','salted tilapia'],['P008','core','onion']],'P001'),
 gh('WP_D496','Abolo','가나 에웨의 찐 옥수수 반죽 음식.','가나의 음식 목록이 특정한 옥수수 반죽·설탕형 아볼로.','에웨 지역에서 내는 수프·소스는 반죽 성분과 분리했다. 이 판독에서 발효제 종류나 다른 나라 쌀빵과의 배합 일치는 확인되지 않았다.',[
 ['ghCuisine','Corn dishes와 Ewe 음식 설명에서 찌는 조리와 두 성분을 확인했다.',['corn dough','sugar']]],[],all),
 gh('WP_D497','Tuo zaafi','가나 북부 다가바 등 여러 공동체의 주식.','기장·수수·옥수수 반죽 중 하나를 익힌 투오 자피와 카사바를 섞는 배합.','오크라·아요요 수프나 고기 스튜는 반죽과 따로 낸다. 서로 다른 곡물을 모두 필수로 간주하지 않았다.',[
 ['ghCuisine','Corn dishes에서 grain의 구체 대안을 열거한다.',['grain',...v([['millet','기장'],['sorghum','수수'],['maize','옥수수']])]],['ghTZ','Ghana 지역 절에서 옥수수형의 카사바 반죽과 물.',[...v([['cassava dough','카사바 반죽']]),...t([['water','물']])]]],[],all),
 gh('WP_D498','Nkyekyeraa','가나 보노·보노이스트·아하포 지역 음식.','마른 옥수수와 땅콩을 옥수수 잎에 싸서 부드러워질 때까지 삶은 조리형.','옥수수 잎은 포장 역할이다. 소금과 추가 조미료는 문서에서 특정하지 않는다.',[
 ['ghCuisine','Corn dishes의 Nkyekyeraa 행에서 두 성분과 포장 방식을 대조했다.',['dried corn','groundnut']]],[],all),
 gh('WP_D499','Yakayake','가나 에웨의 찐 카사바 음식.','갈아 놓은 카사바를 찐 야카야케.','문서가 따로 내는 것으로 적은 여러 스튜·수프를 카사바 본체에 합치지 않았다. 양념과 발효 여부는 미확인.',[
 ['ghCuisine','Cassava dishes와 에웨 식사 단락에 조리법과 주재료가 나온다.',['grated cassava']]],[],all),
 gh('WP_D959','Akple','가나 에웨 공동체의 옥수수 주식.','옥수숫가루형 아크플레와 카사바 반죽을 섞는 기록.','함께 내는 청어 스튜·오크라 수프를 반죽 재료로 분류하지 않았다. 반쿠 조리법 전체를 아크플레의 필수 성분으로 옮기지 않았다.',[
 ['ghCuisine','Corn dishes의 Akple 행.',['corn flour']],['ghAkple','Banku 및 Akple 공통 정의와 비슷한 재료라는 조리 설명.',v([['cassava dough','카사바 반죽'],['water','물'],['salt','소금']])]],[],all),
 gh('WP_D960','Yoroyoro','가나 다그본과 북부에서 먹는 삶은 옥수수.','옥수수를 부드럽게 삶은 요로요로 본체.','고추와 양파는 함께 먹는다고 적혀 있다. 분리 가능한 곁들임이므로 삶은 옥수수 내부의 파류로 판정하지 않았다.',[
 ['ghCuisine','Corn dishes의 Yoroyoro 단일 행.',['maize']]],[],all),
 gh('WP_D961','Fufu (Ghanaian preparation)','가나 아칸 및 다른 지역의 찧은 주식.','카사바+플랜틴, 얌+플랜틴 또는 코코얌 등으로 만드는 가나식 푸푸.','나이지리아의 발효 카사바형과 디아스포라 대체 가루, 완성 후 더하는 수프의 재료는 이 반죽과 분리했다.',[
 ['ghCuisine','Root and tuber 목록의 명시된 여러 조합.',['cassava','plantain','yam','cocoyam']],['ghFufu','가나를 명시한 가루 반죽형의 물.',v([['water','물']])]],[],all),
 gh('WP_D962','Ampesie','가나에서 스튜와 함께 먹는 삶은 덩이줄기·플랜틴 음식.','일반적인 얌형과 플랜틴·코코얌·감자·카사바를 각각 사용하는 암페시에.','토마토·기름·향신료와 생선을 넣은 스튜는 이 기록의 삶은 본체에 넣었다는 근거가 없다.',[
 ['ghCuisine','Yam dishes의 Ampesie 행과 상차림 설명.',['yam','plantain','cocoyam','potato','cassava']]],[],all),
 gh('WP_D963','Etor','가나 남부와 가당메 행사의 에토르.','삶은 플랜틴 또는 얌을 으깨 팜유와 섞고 고명을 올리는 요리.','땅콩·달걀 고명과 훈제 생선·양파를 쓰는 형태를 기록했다. 다른 행사 메뉴의 토마토 스튜나 켈레웰레는 별개다.',[
 ['ghCuisine','기본 조리와 고명의 구분.',['palm oil','plantain','yam','peanut','egg']],
 ['ghEtor','Main ingredients에 있는 훈제 생선·향신 채소형.',v([['smoked fish','훈제 생선'],['onion','양파'],['pepper','고추'],['salt','소금']])]],[[sea,'possible','smoked fish'],['P008','possible','onion']],'E005 P001 P002'),
 gh('WP_D964','Tatale (plantain fritter)','가나의 익은 플랜틴 팬케이크.','익은 플랜틴에 가루와 양념을 섞어 얕은 기름에서 굽는 타탈레.','콩은 함께 낼 수 있다. 실험용 전분·고결 방지제 및 깊이 튀기는 카클로는 전통 타탈레 배합에 합치지 않았다.',[
 ['ghCuisine','Fried foods의 ripe plantain fritter.',['ripe plantain']],
 ['ghTatale','도입부 전통형의 가루 대안·일반 양념과 굽는 기름.',[...v([['fermented maize flour','발효 옥수수가루'],['roasted maize flour','볶은 옥수수가루'],['potato flour','감자 가루'],['wheat flour','밀가루']]),...t([['ginger','생강'],['pepper','고추'],['onion','양파'],['salt','소금'],['vegetable oil','식물성 기름']])]]],[['P008','possible','onion']],'E001 E002 E003 E004 E005 P001 P002 P003'),
 gh('WP_D965','Nkate cake','가나에서 판매하는 땅콩 사탕.','볶은 땅콩과 녹인 설탕을 굳힌 은카테 케이크.','밀가루로 굽는 케이크와 다르다. 기니·세네갈의 다른 이름이나 변형을 가나 재료로 전용하지 않았다.',[
 ['ghCuisine','기존 음식명과 땅콩.',['peanut']],['ghPeanut','정의의 설탕 및 Ingredients와 요약표에 명시된 다른 재료.',[...c([['sugar','설탕']]),...v([['water','물'],['vegetable oil','식물성 기름']])]]],[],all),
 gh('WP_D966','Kube cake','가나 현지 코코넛 사탕.','간 코코넛과 갈색으로 녹인 설탕을 뭉치는 쿠베 케이크.','레몬즙은 풍미용이며 이름만으로 밀가루·달걀·우유를 넣는 제과류로 해석하지 않았다.',[
 ['ghCuisine','기존 단것 목록의 주재료.',['coconut']],['ghKube','Ingredients와 Preparation의 설탕, 물, 레몬즙.',[...c([['sugar','설탕']]),...t([['water','물'],['lemon juice','레몬즙']])]]],[],all),
 gh('WP_D967','Maasa','가나의 아침 또는 간식용 튀김. 가나 연구진이 기장형을 전통 조리법으로 재현했다.','가나의 마사 중 따로 식별되는 전통 발효 기장 튀김형.','국가 음식 목록의 콩·플랜틴·옥수수가루라는 묶음 표현은 인접한 튀김을 함께 설명해 이 특정 조리형의 재료로 확정하기 어렵다. 실험형에만 쓰는 석회는 제외했다.',[
 ['ghMaasa','방법의 전통 대조 조리형에서 물에 불린 기장과 튀김 기름.',c([['millet','기장'],['water','물'],['frying oil','튀김유']])]],[],all),
 gh('WP_D968','Gari soakings','가나에서 먹는 카사바 가리 간식.','설탕·땅콩·우유를 섞는 가나의 가리 소킹스.','이 레코드는 우유를 직접 열거한 배합이다. 가리 가루 제조에 쓰이는 팜유는 선택 변형이며, 다른 나라의 우유 없는 가리 음식은 별도다.',[
 ['ghCuisine','Other savoury foods의 끝 두 문장에 나온 재료.',['gari','sugar','peanut','milk']],
 ['ghGarri','가리의 카사바와 가공 단계의 팜유 변형.',[...c([['cassava','카사바']]),...v([['palm oil','팜유']])]]],[['E001 E004','core','milk']],'E002 E003 E005 P001 P002 P003 P008'),
 gh('WP_D1285','Kosua ne meko','가나의 길거리 삶은 달걀과 고추 소스 간식.','삶은 달걀과 매운 고추를 곁들인 메뉴 및 메코 소스형.','직접 문서의 기본 설명은 달걀과 고추이며 메코 소스 정의에서 토마토·양파를 확인했다. 모든 판매자가 같은 배합인지는 미확인이다.',[
 ['ghCuisine','거리 음식 목록의 eggs with pepper.',['eggs','pepper']],['ghRelish','Meko 행: 달걀 요리에 보통 쓰는 토마토·양파·고추 양념.',['onions',...t([['tomato','토마토']])]]],
 [['E001 E003','core','eggs'],['P008','possible','onions']],'E002 E004 E005 P001 P002 P003',{showExisting:[['R42_WP_D1285_I002','onions','양파','ghRelish']]}),
 gh('WP_D1286','Kofi Brokeman','가나의 길거리에서 구워 파는 플랜틴과 땅콩.','구운 플랜틴과 땅콩을 함께 판매하는 코피 브로크먼.','국가 목록은 숙도를 특정하지 않고, 아크라 보도기관이 직접 적은 조리형은 반쯤 익은 플랜틴을 쓴다. 기존 ripe 표기는 숙도를 확정할 수 없어 미확인으로 두었다.',[
 ['ghCuisine','Street food 단락의 구운 플랜틴과 땅콩 제공 조합. 숙도는 본문에 명시되지 않았다.',['ripe plantain','groundnuts',...c([['plantain','플랜틴']])]],['ghKofi','현지 판매 조리에서 명시한 숙도.',v([['semi-ripe plantain','반쯤 익은 플랜틴']])]],[],all,{presence:{'ripe plantain':'unknown'}}),
 gh('WP_D1287','Bankye krakro','가나 볼타 남부의 에웨명 아그벨리 카클로와 아칸명 방키에 크라크로.','간 카사바에 양파를 넣어 튀긴 공 모양 간식.','코코넛·생선·페퍼소스는 곁들임이다. 옥수수가루와 생강·마늘은 지역·가정에 따른 추가 재료다.',[
 ['ghCuisine','Snacks에 있는 카사바 재료.',['cassava']],['ghAgbeli','Preparation에 적힌 반죽·조미 및 가정별 대안.',[...c([['onion','양파']]),...t([['water','물'],['oil','튀김유'],['salt','소금'],['pepper','고추']]),...o([['corn flour','옥수수가루'],['spices','향신료'],['ginger','생강'],['garlic','마늘']])]]],[['P008','core','onion']],'E001 E002 E003 E004 E005 P001 P002 P003',{refs:['ghCuisine','ghGBC']}),
 gh('WP7_OT_007','Ghanaian groundnut soup','가나의 아칸·에웨 이름이 기록된 땅콩 수프.','갈거나 으깬 땅콩으로 만든 가나식 수프와 쿠마시·북부에서 명명된 조리 배합.','소고기 등 축종을 지정하지 않은 내장형은 축종을 추정하지 않았다. 기관 연구의 동물성 원료 미첨가 배합을 모든 식당에 적용하지 않는다.',[
 ['ghCuisine','일반 식사 설명 및 코콘테에 곁들이는 내장·양고기 예.',['groundnuts',...v([['tripe','위 내장'],['lamb','양고기']])]],
 ['ghSoups','Table 1 GS1–2와 methods의 국물에 양파, 토마토, 고추, 소금과 선택 닭.',['peanut paste','water','onion','tomato','powdered pepper','salt','chicken thigh'].map((raw,i)=>[raw,['땅콩 페이스트','물','양파','토마토','고춧가루','소금','닭다리살'][i],'variant_only'])],
 ['ghNorth','p. 25 Fish groundnut soup에 직접 들어가는 생선 재료·양념.',v([['smoked fish','훈제 생선'],['fish powder','생선 가루'],['ginger','생강'],['bouillon tablet','부용 큐브']])]],
 [[land,'possible','lamb'],['P003','possible','smoked fish'],['P008','possible','onion']],'P001 P002',{refs:['ghCuisine','ghGround']}),
 gh('WP7_OT_008','Ghanaian light soup','가나 아칸과 아크라 해안의 묽은 토마토 수프.','토마토와 향채로 만든 맑은 수프의 육류·생선·채소 조리형.','기관 레시피에서 닭이나 가지를 쓰지 않는 형태도 따로 조리했다. 포괄적인 이름 전체에 생선·닭·소고기·양파를 모두 필수로 처리하지 않았다.',[
 ['ghCuisine','Soups에서 식별한 토마토 수프.',['tomatoes']],
 ['ghLight','정의와 Ingredients/Preparation의 조미·육류·해산물 예.',[...t([['tomato paste','토마토 페이스트'],['chili peppers','고추'],['onion','양파'],['garlic','마늘'],['ginger','생강'],['salt','소금'],['water','물']]),...v([['garden eggplant','아프리카 가지'],['dried fish','건어물'],['salted fish','염장 생선'],['goat meat','염소고기'],['lamb','양고기'],['beef','소고기']])]],
 ['ghSoups','LS2·LS4에만 넣은 닭다리살.',v([['chicken thigh','닭다리살']])]],
 [[land+' P002','possible','beef'],['P003','possible','dried fish'],['P008','possible','onion']],'P001'),
 gh('WP7_OT_009','Ghanaian kontomire soup','가나의 코코얌 잎 수프와 브롱아하포 지역의 아부누아부누.','타로 잎을 사용한 국물형. 제시된 채소 조리와 훈제 메기형, 달팽이를 보탠 지역 수프.','기름에 볶는 kontomire stew와 구분했다. 달팽이·생선은 지역 및 레시피 선택이다.',[
 ['ghCuisine','Soups 행에 명명된 taro leaves.',['taro leaves']],
 ['ghKont','브롱아하포의 재료표·첫 문단.',['snails','smoked fish','onion','tomatoes','green pepper','turkey berries','salt'].map((raw,i)=>[raw,['달팽이','훈제 생선','양파','토마토','풋고추','터키베리','소금'][i],'variant_only'])],
 ['ghSoups','KS1–2 배합 및 KS2에만 사용하는 생선.',v([['powdered pepper','고춧가루'],['water','물'],['smoked catfish','훈제 메기']])]],
 [[sea,'possible','smoked fish'],['P008','possible','onion']],'E005 P001 P002'),
 gh('WP7_OT_010','Ghanaian ayoyo soup','가나 북부의 황마 잎 수프. 타말레 현지 대학이 참여한 조리책에서 ayoyo 명칭을 식별했다.','아요요 잎으로 만든 수프에 생선 가루와 양파를 넣는 북부형.','육수 큐브의 내용물은 제품별 미확인이다. 투오 자피 반죽과 나이지리아 에웨두 조리법은 따로 구분했다.',[
 ['ghCuisine','Soups의 ayoyo 수프와 잎.',['ayoyo leaves']],['ghNorth','p. 28 Fish jute mallow leaves soup 재료와 현지명.',v([['dawadawa','다와다와'],['tomato','토마토'],['hot pepper','고추'],['onion','양파'],['fish powder','생선 가루'],['bouillon tablet','부용 큐브'],['saltpetre','초석'],['water','물'],['salt','소금']])]],
 [[sea,'possible','fish powder'],['P008','possible','onion']],'E005 P001 P002'),
 gh('WP7_OT_011','Ghanaian okra soup','가나 북부 및 아산테·판테 지역 기록의 오크라 수프.','오크라 꼬투리로 끓인 수프와 북부의 마른/신선한 오크라 생선 수프 두 가지.','역사적으로 잎만 쓰는 수프도 별도의 이름이 있다. 다른 나라 고기 수프의 재료를 가나 조리형으로 전용하지 않았다.',[
 ['ghCuisine','Soups의 okra 수프.',['okra']],['ghNorth','pp. 29–30 두 조리형의 재료, 형태에 따라 선택되는 생선·조미 재료.',v([['dawadawa','다와다와'],['tomato','토마토'],['onion','양파'],['hot pepper','고추'],['bouillon tablet','부용 큐브'],['fish powder','생선 가루'],['dried onion leaves','말린 양파 잎'],['water','물'],['salt','소금'],['smoked fish','훈제 생선'],['palm oil','팜유'],['saltpetre','초석']])]],
 [[sea,'possible','fish powder'],['P008','possible','onion']],'E005 P001 P002',{refs:['ghCuisine','ghOkra']})
];

sources.ghAccra=['https://www.academia.edu/17572520/Balancing_nurturance_cost_and_time_complementary_feeding_in_Accra_Ghana','en','Pelto and Armar-Klemesu, porridge descriptions; Table 6 footnote for Koko+ and home-processed Tom Brown+','발효 옥수수 흰 코코와 볶은 옥수수 톰브라운, 기장 하우사 코코를 구분했다. 두 옥수수 죽의 가정 보강 배합에서 생선 가루·땅콩·콩가루·기름이 선택된다.','University of Ghana Noguchi Memorial Institute for Medical Research, Nutrition Department, and Cornell; primary Accra household study'];
sources.ghFom=['https://ugspace.ug.edu.gh/server/api/core/bitstreams/b9e87c05-0bbc-415e-a38a-ef5c69b5c755/content','en','Fomfom subsection, preceding Kenkey, and Figure 1','가나 서부의 껍질 벗긴 옥수수 반죽에 물과 이전 발효 반죽을 넣는다. 두 차례 삶고 찧은 뒤 잎에 싼다.','University of Ghana institutional repository, traditional processing description'];
sources.ghKofi=['https://www.gbcghanaonline.com/features/roast-plantain/2022/','en','Ghana Broadcasting Corporation, Roasted Plantain: The Kofi Brokeman of our Time, paragraphs describing vendors and ripeness','아크라에서 숯불에 굽는 반숙도(semi-ripe) 플랜틴과 땅콩 배합을 명시했다.','Ghana Broadcasting Corporation, own public food feature'];
sources.ghEmoLead=['https://listserv.linguistlist.org/pipermail/ads-l/2004-January/035751.html','en','Contents transcription, Ghanaian Favourite Dishes (1995), p. 16','조리책 목차의 삶은 음식 항목에 Emo Dokon이 나온다. 본문의 재료와 조리 단계는 열람되지 않았다.','American Dialect Society list archive, bibliographic lead only'];
foods.push(
 gh('WP_D1283','Tombrown','가나의 아침 죽과 아크라 가정의 보강형.','볶은 옥수수가루로 만든 톰브라운과 아크라 조사에서 특정한 가정 보강형.','기본형과 보강형을 구분한다. PLUS라는 표시는 생선 가루·볶은 땅콩·콩가루·기름 중 선택을 뜻한다. 기장 죽에 넣은 우유를 이 음식에 옮기지 않았다.',[
 ['ghCuisine','Breakfast의 roasted maize.',['roasted maize']],['ghAccra','죽 종류 표와 Table 6의 home plus 각주.',v([['fish powder','생선 가루'],['roasted groundnuts','볶은 땅콩'],['soy flour','콩가루'],['oil','기름']])]],
 [[sea,'possible','fish powder']],'E005 P001 P002 P008'),
 gh('WP_D1284','Kooko','가나 아침 식사와 아크라 가정에서 먹는 발효 옥수수 흰 코코.','옥수수 코코와 아크라의 가정 보강 조리형.','기장 하우사 코코와 이 기록의 발효 옥수수 죽은 다르다. 보강 재료는 선택이고 상업용 보완 식품의 배합과도 구별했다.',[
 ['ghCuisine','Breakfast 절이 옥수수 코코와 북부 기장 죽을 따로 설명한다.',['fermented maize']],['ghAccra','흰 옥수수 코코 정의, 식사 기록의 콩 첨가, Table 6 Koko+ 각주.',v([['fish powder','생선 가루'],['roasted groundnuts','볶은 땅콩'],['soy flour','콩가루'],['oil','기름']])]],
 [[sea,'possible','fish powder']],'E005 P001 P002 P008'),
 gh('WP7_OT_012','Fonfom','가나 남서부·서부 지역 주민의 옥수수 음식.','껍질을 벗긴 옥수수를 갈아 물·발효 반죽을 섞고 삶아 찧는 폰폼.','최종 포장재 바나나 잎과 함께 먹는 양념·생선은 본체에서 분리했다. 가 켄키의 소금과 옥수수 껍질을 전용하지 않았다.',[
 ['ghCuisine','Corn dishes의 Fonfom 음식명·지역·옥수수.',['maize']],['ghFom','Fomfom 조리 문단 및 Figure 1, 물과 발효 시간을 단축하는 이전 반죽.',[...c([['water','물']]),...t([['previous fermented dough','이전 발효 반죽']])]]],[],all)
);
export const pending=[{
 id:'WP_D1288',name:'Emo dokonu',scope:'가나 음식 목록에 쌀떡으로 명시된 에모 도코누.',
 sources:['ghCuisine','ghEmoLead'],priorities:['source_scope_pending'],add:[],decisions:[],
 gap:'목록에서 쌀과 찌거나 삶는 음식이라는 점을 확인했다. 1995년 Ghanaian Favourite Dishes의 Emo Dokon 16쪽 조리법은 목차만 확인됐다. 에모 투오(쌀 경단) 및 옥수수 켄키와의 동일성·추가 재료·9조건은 미확정이다.'
}];
