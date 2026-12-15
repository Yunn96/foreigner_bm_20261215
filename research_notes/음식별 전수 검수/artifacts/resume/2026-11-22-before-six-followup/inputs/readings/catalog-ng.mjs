import {makeFood, animal, land, wiki, additions} from './record.mjs';
const descriptions=[
 ['ngCuisine','Nigerian_cuisine','Named food entries in rice, bean, meat, soup, breakfast and snack sections','나이지리아의 지역·민족별 항목에 적힌 조리형·재료·곁들임을 구별했다.'],
 ['nTuwo','Tuwon_masara','Opening; Method of preparation','북부 하우사·풀라니의 옥수수 반죽에 끓는 물을 쓰는 두 방법과 곁들이는 수프.'],
 ['nGbeg','Gbegiri','Definition; Ingredients','요루바 콩 수프의 훈제 생선·가재를 넣는 조리 예.'],
 ['nAbul','Abula_(soup)','Definition; Ingredients, by component','세 수프 구성과 각 구성의 조리 재료·선택 양파, 함께 내는 아말라를 구분했다.'],
 ['nAdal','Adalu_(food)','Definition; Ingredients; Preparation','콩 종류와 옥수수, 요리할 때 취향대로 보태는 양념.'],
 ['nKili','Kilishi','Preparation, labu paragraph','말린 육류·고기 선택, 땅콩 코팅·향신료·감미료.'],
 ['nAsun','Asun','Definition and preparation','염소고기와 다른 고기 변형, 직화구이의 양념 및 곁들임.'],
 ['nDamb','Dambu_nama','Definition; Preparation; Variations','쇠·염소·닭·숫양 고기를 말려 가늘게 찢으며 양파와 조미 지방을 쓰는 조리형.'],
 ['nEwed','Ewedu_soup','Opening; Production','황마 잎 수프이며 쇠고기 및 생선 스튜와 함께 쓰기도 한다.'],
 ['nOgbo','Ogbono_soup','Definition; first composition paragraphs','오그보노 씨앗으로 걸쭉하게 하는 수프의 고기·생선·채소 선택.'],
 ['nNsal','Nsala_soup','Opening; Recipe','메기와 얌 또는 코코얌을 쓰는 동남부의 흰 수프. 염소·닭·내장 추가형.'],
 ['nOnug','Ofe_onugbu','Main ingredients; Origin','비터리프와 서로 다른 걸쭉하게 하는 재료·기름과 발효 조미료.'],
 ['nEbir','Ebiripo','Opening; Overview','레모 지역에서 잎으로 싸서 찐 코코얌 반죽과 함께 먹는 소스.'],
 ['nLafu','Amala_(food)','Types, Cassava flour (àmàlà láfún)','별개 얌·플랜틴형과 구분한 카사바 가루형.'],
 ['nOgi','Ogi_(food)','Opening; Overview; Ingredients','곡물별 변형과 나이지리아 옥수수형의 물·감미료 및 우유를 함께 먹는 예.'],
 ['nKoko','Kokoro_(snack_food)','Opening; experimental composition paragraph','요루바 코코로의 카사바/얌 가루 대안과 설탕. 영양 실험용 조성은 별도다.'],
 ['nAadu','Aadun','Definition; preparation','요루바 간식과 코기 주 오쿤 사람들의 간 콩 첨가형.'],
 ['nOj','Ojojo','Definition, batter and additions','물얌 반죽에 넣는 양파·마늘·가재 가루와 말린 생선 선택.'],
 ['nKuli','Kuli-kuli','Nigerian preparation; Ghanaian kuli-kuli','땅콩 페이스트를 짜고 튀기는 방법과 조미료·때때로 쓰는 설탕.'],
 ['nSina','Sinasir','Opening, ingredients in cooked/soaked rice batter','북부 쌀전의 조리형에 추가할 수 있는 달걀·우유·양파.'],
 ['nIkok','Ikokore','Definition; Ingredients','이제부 물얌죽에서 생선·가재·폰모·발효 양념을 확인했다.'],
 ['nPon','Ponmo','Opening definition of cow skin','나이지리아 수프의 폰모가 가공한 소가죽인 조리형.'],
 ['nMarg','Marghi_special','Opening; Main ingredients','북동부 마르기 생선 수프의 타마린드 국물·채소·양파와 마늘 고명.'],
 ['nEdo','Edo_traditional_food','Corn soup','에도 주 아페마이의 오미 우크포카에 들어가는 잎채소와 훈제 생선.'],
 ['nEka','Eka_soup','Definition; History','베누에·크로스리버·코기 지역의 참깨·구운 땅콩·팜 커널 수프.'],
 ['nOha','Oha_soup','Definition; Main ingredients','오하 잎과 지역별 농후제, 고기·생선·가재를 쓰는 수프.']
];
export const sources=Object.fromEntries(descriptions.map(([k,title,section,para])=>[k,wiki(title,section,para)]));
const c=x=>additions('core',x),t=x=>additions('typical',x),v=x=>additions('variant_only',x),o=x=>additions('optional',x);
const all='E001 E002 E003 E004 E005 P001 P002 P003 P008',sea=animal+' P003';
function ng(id,name,country,scope,limits,groups,predicates,unknown,extra={}){
 return makeFood({id,name,country,scope,limits,groups,predicates,unknown,refs:['ngCuisine'],...extra});
}
export const foods=[
 ng('WP_D944','Tuwo masara','나이지리아 북부 하우사·풀라니 주식.','옥수숫가루에 끓는 물을 섞어 반죽하는 투워.','함께 내는 수프의 고기·생선을 반죽의 성분으로 세지 않았다. 다른 나라의 유사 음식은 별개다.',[
 ['nTuwo','정의와 두 가지 조리법.',['corn flour',...c([['water','물']])]]],[],all),
 ng('WP_D945','Gbegiri','나이지리아 남서부 요루바의 콩 수프.','갈색콩 및 동부콩을 사용하는 수프와 생선·가재를 넣는 변형.','아불라 안에서도 생선 없이 서술한 배합이 있어 모든 그베기리에 생선이 필수인지 미확인이다.',[
 ['ngCuisine','콩 수프의 정의.',['bean']],['nGbeg','재료표의 한 배합.',['brown beans','smoked fish','crayfish','palm oil','salt','pepper'].map((raw,i)=>[raw,['갈색콩','훈제 생선','가재','팜유','소금','고추'][i],'variant_only'])],
 ['nAbul','Ingredients 중 Gbegiri의 선택 양파와 다른 콩·조미형.',[...v([['black-eyed peas','동부콩'],['water','물'],['seasoning','조미료'],['potash','포타시']]),...o([['onions','양파'],['Scotch bonnet','스카치 보닛 고추']])]]],[[sea,'possible','smoked fish'],['P008','possible','onions']],'E005 P001 P002'),
 ng('WP_D946','Abula soup','나이지리아 남서부 요루바, 오요와 오그보모쇼에서 식사로 먹는다.','그베기리·에웨두·오베 아타를 함께 내는 아불라 수프 부분.','아말라는 함께 내는 주식이다. 소스마다 레시피가 달라 가재와 양파는 전체 음식 이름의 필수로 두지 않았다.',[
 ['ngCuisine','Bean-based 항목에서 세 구성의 이름을 확인했다.',['gbegiri','ewedu soup','stew']],
 ['nAbul','Ingredients에서 세 구성 각각에 붙은 재료, 때로 쓰는 가재·양파.',[...c([['black-eyed peas','동부콩'],['jute leaves','황마 잎'],['tomato','토마토'],['pepper','고추']]),...t([['crayfish','가재'],['water','물'],['palm oil','팜유'],['seasoning','조미료'],['salt','소금'],['potash','포타시'],['locust beans','아프리카 로커스트콩']]),...o([['onions','양파'],['Scotch bonnet','스카치 보닛 고추']])]],
 ['nGbeg','구성 수프 가운데 그베기리의 별도 훈제 생선형.',v([['smoked fish','훈제 생선']])]],[[sea,'possible','crayfish'],['P008','possible','onions']],'E005 P001 P002'),
 ng('WP_D947','Adalu','나이지리아 남서부 요루바의 콩·옥수수죽.','스위트콘과 콩을 삶아 한데 섞은 죽.','갈색콩 또는 동부콩을 선택한다. 양념을 취향에 따라 보태고 조미 큐브의 제품별 내용은 미확인.',[
 ['ngCuisine','Bean-based 행의 두 가지 기본 재료.',['bean','sweetcorn']],
 ['nAdal','Ingredients와 Preparation의 대안 및 양념.',[...v([['black-eyed peas','동부콩'],['brown beans','갈색콩']]),...t([['palm oil','팜유'],['onion','양파'],['Scotch bonnet','스카치 보닛 고추'],['seasoning cube','조미 큐브'],['vegetables','채소'],['salt','소금']]),...o([['garlic','마늘'],['ginger','생강']])]]], [['P008','possible','onion']],'E001 E002 E003 E004 E005 P001 P002 P003'),
 ng('WP_D948','Kilishi','북부 나이지리아를 포함한 하우사 지역의 육포.','육상 동물 고기를 얇게 말려 칠리·허브·향신료와 땅콩 페이스트를 바른 킬리시.','사용 고기가 달라 모든 배합이 소고기인지 미확인이다. 꿀과 대추야자는 일부 코팅에 쓰인다.',[
 ['ngCuisine','Meat 항목의 얇은 고기와 양념.',['meat','chili pepper','spices','herbs']],
 ['nKili','Preparation과 labu 코팅의 고기와 양념.',[...t([['peanut paste','땅콩 페이스트'],['water','물'],['onion','양파'],['salt','소금'],['beef','소고기']]),...v([['mutton','양고기'],['goat','염소고기'],['camel','낙타고기']]),...o([['honey','꿀'],['dates','대추야자']])]]],[[land,'core','meat'],['P002','possible','beef'],['P008','possible','onion']],'P001 P003'),
 ng('WP_D949','Asun','나이지리아 남서부 온도 요루바의 식당·행사·길거리 음식.','기존 목록에서 특정한 염소고기·양파·마늘·고추 직화구이.','개별 문서에는 다른 고기 변형도 나오지만 종류를 특정하지 않는다. 이 행은 명명된 염소고기형에 한정한다.',[
 ['ngCuisine','Asun 행에서 직접 지목한 고기와 조미 채소.',['goat meat','onion','habanero','garlic','bell pepper']],
 ['nAsun','개별 문서에 적힌 다른 양념. 함께 먹는 쌀요리 제외.',t([['black pepper','후추'],['shombo pepper','숌보 고추'],['cloves','정향'],['vegetable oil','식물성 기름'],['ginger','생강'],['smoked paprika','훈제 파프리카 가루']])]],[[land,'core','goat meat'],['P008','core','onion']],'P001 P002 P003'),
 ng('WP_D950','Dambu nama','북부 나이지리아와 하우사어권의 고기 간식.','육상 동물 고기를 삶아 잘게 찢고 튀기거나 말린 담부 나마.','고기는 소·염소·닭·숫양 중에서 쓰며 가정별 조미·기름 차이가 있다. 부용의 배합은 미확인.',[
 ['ngCuisine','북부의 meat floss.',['meat']],['nDamb','개별 정의·조리·변형 절의 조미와 육종.',[...t([['beef','소고기'],['spices','향신료']]),...v([['goat','염소고기'],['chicken','닭고기'],['ram','숫양고기'],['chili powder','고춧가루'],['onions','양파'],['bouillon','부용 조미료'],['oil','기름']])]]],[[land,'core','meat'],['P002','possible','beef'],['P008','possible','onions']],'P001 P003'),
 ng('WP_D953','Ofe nsala','나이지리아 동부 이그보의 흰 수프.','메기와 우타지 잎, 얌 또는 코코얌으로 걸쭉하게 하는 조리형.','내장의 축종과 지역별 소고기·돼지고기 여부는 미확인이다. 함께 내는 푸푸 종류는 수프의 재료에서 분리했다.',[
 ['ngCuisine','수프 목록에 명시된 우타지.',['utazi leaves']],
 ['nNsal','도입 및 Recipe의 메기 필수형, 조미와 육류의 선택.',[...c([['catfish','메기']]),...v([['yam','얌'],['cocoyam','코코얌'],['uziza leaves','우지자 잎'],['uziza seeds','우지자 씨'],['snails','달팽이'],['ogiri','오기리'],['iru','이루'],['crayfish','가재'],['salt','소금'],['seasoning','조미료'],['stockfish','말린 생선'],['dry fish','건어물'],['negro pepper','셀림 후추']]),...o([['goat','염소고기'],['chicken','닭고기'],['tripe','위 내장']])]]],[[sea,'core','catfish'],['E005','possible','goat']],'P001 P002 P008'),
 ng('WP_D954','Ofe onugbu','나이지리아 남동부 이그보 지역, 특히 아남브라와 연관된 비터리프 수프.','비터리프·코코얌·팜유·고기·생선 조리형.','다른 지역형에서는 아치나 팜 열매즙을 대신 쓰며 발효 양념도 선택한다. 고기 축종은 미확인.',[
 ['ngCuisine','이 레코드의 코코얌·팜유·생선·고기형.',['cocoyam','palm oil','fish','meat','seasonings']],['nOnug','재료표와 Origin의 주재료·변형.',['bitterleaf','stockfish','crayfish','achi','palm fruit juice','ogiri'].map((raw,i)=>[raw,['비터리프','건어물','가재','아치','팜 열매즙','오기리'][i],i===0?'core':'variant_only'])]],[[sea,'core','fish'],['E005','possible','meat']],'P001 P002 P008'),
 ng('WP_D1271','Masa (Nigerian rice cake)','나이지리아 북부의 아침·점심 쌀 음식.','불린 쌀을 갈아 발효시켜 전용 틀에서 익히는 마사.','요구르트를 넣거나 효모·설탕을 쓰는 방식이 있고, 다른 설명의 양파·향신료 배합도 있다. 함께 내는 호박 스튜·꿀은 반죽 성분과 분리했다.',[
 ['ngCuisine','Rice-based와 Breakfast 두 Masa 문단의 상이한 배합.',['rice','yogurt','yeast','sugar','onions','spices']]], [['E001 E004','possible','yogurt'],['P008','possible','onions']],'E002 E003 E005 P001 P002 P003'),
 ng('WP_D1272','Sinasir','나이지리아 북부의 하우사 쌀전.','불린 쌀과 익힌 쌀을 갈아 평평하게 지지는 시나시르.','넓은 이름은 쌀 반죽만 명시할 때도 있다. 우유·달걀·양파를 쓴 배합이 있어 이 재료의 부재는 확정할 수 없다.',[
 ['ngCuisine','Breakfast에서 prepared rice paste를 확인했다.',['prepared rice paste']],['nSina','조리 절의 두 상태의 쌀과 부가 재료.',[...c([['rice','쌀']]),...v([['sugar','설탕'],['salt','소금'],['milk','우유'],['egg','달걀'],['onion','양파'],['vegetable oil','식물성 기름']])]]], [['E001 E004','possible','milk'],['E003','possible','egg'],['P008','possible','onion']],'E002 E005 P001 P002 P003'),
 ng('WP_D1273','Alkubus','나이지리아의 하우사·풀라니 찐빵.','밀과 가루·효모·물을 반죽해 틀에 쪄 낸 빵.','기존의 밀과 가루 표기는 같은 원료·가공 상태를 가리킬 수 있다. 함께 내는 호박 스튜를 빵의 재료로 옮기지 않았다.',[
 ['ngCuisine','Breakfast의 Alkubus 행에서 원료와 찜 조리를 확인했다.',['wheat','flour','yeast','water']]],[],all),
 ng('WP_D1274','Ebiripo','나이지리아 남서부 오군 주 레모 요루바의 찐 코코얌.','갈아 놓은 코코얌에 소금과 땅콩기름을 넣어 잎에 싸서 찐 배합.','싸는 잎은 포장재다. 곁들이는 에구시 수프·페퍼 소스·에포 리로는 반죽에 넣지 않았다.',[
 ['ngCuisine','Yam-based의 Ebiripo 행에 명시된 반죽의 세 재료.',['cocoyam','salt','groundnut oil']]],[],all,{refs:['ngCuisine','nEbir']}),
 ng('WP_D1276','Lafun','나이지리아 남서부 요루바의 카사바형 아말라.','카사바를 말려 가루 낸 라푼 조리형.','다른 아말라의 얌과 플랜틴 및 곁들임 수프는 별도다. 같은 문서의 얌 가루 조리 설명은 이 카사바 배합으로 단정하지 않았다.',[
 ['ngCuisine','Cassava-based 행의 카사바.',['cassava']],['nLafu','Types의 카사바형에 명시한 건조 가루.',c([['cassava flour','카사바 가루']])]],[],all),
 ng('WP_D1277','Ogi','나이지리아에서 아침·저녁에 먹는 옥수수 죽, 이그보어로 아카무.','기존 목록이 선택한 옥수수형 오기의 곡물과 조리수.','일반명은 수수·기장형도 포함한다. 우유·꿀을 죽에 섞어 먹는 형태가 있고 곁들이는 콩튀김·빵은 따로다.',[
 ['ngCuisine','Breakfast의 옥수수형.',['corn']],['nOgi','도입·Overview의 감미·우유형, Ingredients의 물.',[...c([['water','물']]),...o([['sugar','설탕'],['honey','꿀'],['milk','우유']])]]], [['E001 E004','possible','milk']],'E002 E003 E005 P001 P002 P003 P008'),
 ng('WP_D1278','Mosa','나이지리아 요루바의 아침 음식.','잘 익은 플랜틴 또는 옥수수에 달걀·고추·향신료를 넣는 목록의 모사.','플랜틴과 옥수수는 대안이다. 식용유의 종류나 이 이름을 쓰는 다른 튀김 반죽은 확인되지 않았다.',[
 ['ngCuisine','Breakfast의 Mosa 행에 명시한 대안과 공통 재료.',['very ripe plantains','corn','eggs','peppers','spices']]], [['E001 E003','core','eggs']],'E002 E004 E005 P001 P002 P003 P008'),
 ng('WP_D1279','Kokoro','요루바의 튀긴 간식, 나이지리아 오군 주에서 판매.','옥수수 반죽의 카사바 가리형 코코로.','일반 음식명에는 얌 가루형도 있다. 콩·양파 등을 넣은 영양 실험 및 코코로에서 파생한 간식은 이 조리형의 재료에서 분리했다.',[
 ['ngCuisine','Snacks의 옥수수와 가리형.',['corn','garri']],['nKoko','도입부가 설명하는 설탕을 섞은 튀김 반죽.',t([['sugar','설탕']])]],[],all),
 ng('WP_D1280','Aadun','나이지리아 요루바 지역의 길거리·행사 간식.','옥수숫가루·칠리·팜유 배합의 아둔과 코기 지역의 추가 재료.','바나나 잎은 싸는 재료다. 코기 지역의 콩을 모든 배합에 적용하지 않았다.',[
 ['ngCuisine','Snacks의 기본 배합.',['cornflour','chilli pepper','palm oil']],['nAadu','기본 조미와 코기 주 Okun 변형.',[...t([['salt','소금']]),...v([['ground beans','간 콩']])]]],[],all),
 ng('WP_D1281','Ojojo','나이지리아 남서부 이제부 요루바의 튀김.','양파·고추로 간을 한 물얌 반죽, 가재 가루·생선이 들어가는 변형.','해산물은 국가 목록의 기본 행에서 특정하지 않는다. 큐브와 튀김유의 구체 조성은 미확인이다.',[
 ['ngCuisine','Snacks 행의 반죽에 투입하는 재료.',['water yam','peppers','onions','seasoning']],
 ['nOj','개별 음식의 반죽과 선택 가능한 말린 생선.',[...t([['oil','튀김유']]),...v([['crayfish powder','가재 가루'],['garlic','마늘'],['bouillon cube','부용 큐브'],['spices','향신료']]),...o([['dried fish','말린 생선']])]]],[[sea,'possible','crayfish powder'],['P008','core','onions']],'E005 P001 P002'),
 ng('WP_D1282','Kuli-kuli','나이지리아 누페에서 유래한 땅콩 간식.','땅콩 페이스트에서 기름을 짜고 반죽을 빚어 튀기는 쿨리쿨리.','가리·우유 음료 등 함께 먹는 조합과 다른 나라의 조미 관습은 분리했다. 향신료의 상세 구성은 미상.',[
 ['ngCuisine','Snacks 항목의 간 땅콩.',['ground peanuts']],['nKuli','Preparation의 기름과 반죽·조미. 포타시는 튀김유에 추가하는 방법.',[...t([['peanut oil','땅콩기름'],['water','물'],['salt','소금'],['spices','향신료']]),...o([['ground pepper','간 후추'],['sugar','설탕'],['potash (frying oil)','포타시(튀김유)']])]]],[],all),
 ng('WP7_OT_003','Margi special','나이지리아 북동부 마르기인의 생선 요리.','생선과 소렐, 채소를 타마린드 맛 국물에 익힌 수프.','지역 배합에 따라 마늘과 허브를 고명으로 쓴다. 곁들이는 밥·얌은 본체에서 구분한다.',[
 ['ngCuisine','Soups의 마르기 생선·소렐형.',['fish','sorrel']],['nMarg','도입부·재료표의 채소·국물과 선택 고명.',[...t([['spinach','시금치'],['onion','양파'],['tomatoes','토마토'],['bean sprouts','콩나물'],['tamarind-flavored broth','타마린드 맛 국물']]),...v([['taro','토란'],['garlic','마늘'],['herbs','허브']])]]],[[sea,'core','fish'],['P008','possible','onion']],'E005 P001 P002'),
 ng('WP7_OT_004','Omi ukpoka','나이지리아 에도 주 북부 아페마이와 아게네보데의 옥수수 수프.','마른 옥수수를 갈아 훈제 생선과 함께 끓이는 조리형.','에도 문서의 잎채소 종류는 특정되지 않는다. 인접한 Bini owo 수프의 포타시와 팜유를 가져오지 않았다.',[
 ['ngCuisine','Soups의 현지 음식명과 두 기본 재료.',['corn','smoked fish']],['nEdo','Corn soup 단락이 명시한 추가 잎채소.',t([['leafy vegetables','잎채소']])]],[[sea,'core','smoked fish']],'E005 P001 P002 P008'),
 ng('WP7_OT_006','Nigerian pate','나이지리아 북서부 등의 목록에 기록된 곡물·채소 요리.','옥수수·쌀·아차 중 하나를 갈고 채소 등을 넣는 파테.','곡물 셋을 동시에 넣는다는 근거는 없다. 다진 고기와 연골의 축종 및 매 배합의 사용 여부도 미확인이다.',[
 ['ngCuisine','Rice-based의 Pate 행에 명시된 곡물 대안·흔한 채소와 육류 배합.',['corn','rice','acha','spinach','tomatoes','onions','peppers',...t([['garden egg (eggplant)','아프리카 가지'],['locust beans','로커스트콩'],['groundnuts','땅콩'],['biscuit bones (cartilage)','연골'],['minced meat','다진 고기']])]]],[[land,'possible','minced meat'],['P008','possible','onions']],'P001 P002 P003',{presence:{corn:'variant_only',rice:'variant_only',acha:'variant_only'}})
];

sources.nDiaspora=['https://nidcom.gov.ng/wp-content/uploads/2025/03/NIDCOM-NEWSLETTER-2024-FEBRUARY-VOL.-25.pdf','en','Food Corner, Ewedu ingredients and method','나이지리아 디아스포라위원회가 수록한 황마 잎·물·포타시·로커스트콩·오기리·조미료 배합.','Nigerians in Diaspora Commission, official agency newsletter'];
sources.nEmbassy=['https://www.nigeriaembromania.gov.ng/nigerias-culinary/','en','Nigeria’s Culinary, Amala and Ewedu','주루마니아 나이지리아 대사관이 소개하는 육류·소가죽 고명 및 토마토·고추 소스 변형.','Embassy of Nigeria in Romania, official culinary feature'];
sources.nKwara=['https://hrcak.srce.hr/en/file/308837','en','Raji et al., Croatian Journal of Food Science and Technology, Table 1, Ewedu and Ogbono columns','나이지리아 크와라 주립대 식품과학 및 이바단대 식품기술 연구진이 직접 조리한 황마 잎 수프의 에구시·가재, 오그보노 수프의 훈제 생선·고둥 등. 각 열을 따로 읽었다.','Kwara State University and University of Ibadan, Nigerian public university food technology departments, primary experimental recipe'];
foods.push(
 ng('WP_D951','Ewedu soup','나이지리아 남서부 요루바의 황마 잎 수프.','황마 잎을 갈아 조리하는 기본과, 에구시·가재를 넣는 배합 및 고기를 얹는 제공형.','국가기관 조리법의 도구인 빗자루·블렌더는 제외했다. 대사관의 고명은 따로 표시하고 단독으로 곁들이는 다른 스튜의 모든 성분을 이 수프에 합치지 않았다.',[
 ['nEwed','도입의 황마 잎 수프 정의.',['jute leaves']],
 ['nDiaspora','Food Corner의 해당 기관 조리형. 장비를 제외한 성분.',v([['water','물'],['potash','포타시'],['salt','소금'],['seasoning cube','조미 큐브'],['locust beans','로커스트콩'],['ogiri','오기리']])],
 ['nKwara','Table 1, Ewedu 열에서 실제로 수프에 넣은 별도 배합.',v([['egusi','에구시 씨'],['crayfish','가재']])],
 ['nEmbassy','Amala and Ewedu의 직접 얹는 고기 고명, 선택 소스.',v([['cow skin garnish','소가죽 고명'],['meat garnish','고기 고명'],['tomato-pepper sauce','토마토 고추 소스']])]],[[sea,'possible','crayfish'],['E005 P002','possible','cow skin garnish']],'P001 P008'),
 ng('WP_D952','Ogbono soup','나이지리아 각지의 오그보노 씨앗 수프.','기존 목록이 명명한 고기·오그보노·잎채소 조리형과 이 수프의 조미 변형.','다른 배합은 고기 대신 생선만 쓰기도 한다. 지역 이름 전체에 육상 고기나 소고기 필수를 적용하지 않는다. 큐브 속 재료와 곁들임은 별도다.',[
 ['ngCuisine','기존 기록의 고기·채소형.',['ogbono seed','leafy greens','vegetables','seasonings','meat']],
 ['nOgbo','도입에서 직접 구분한 조리 액체, 조미와 선택 가능한 종·채소.',[...t([['water','물'],['palm oil','팜유'],['chili pepper','고추'],['salt','소금'],['onions','양파'],['bouillon cube','부용 큐브'],['iru','이루']]),...v([['fish','생선'],['crayfish','가재'],['shrimp','새우'],['beef','소고기'],['goat','염소고기'],['chicken','닭고기'],['bushmeat','야생동물 고기'],['bitterleaf','비터리프'],['celosia','맨드라미 잎'],['ogiri','오기리'],['tomatoes','토마토'],['okra','오크라'],['egusi','에구시 씨']])]],
 ['nKwara','Table 1의 Ogbono 실험 배합에서 확인한 두 구체 성분.',v([['smoked fish','훈제 생선'],['periwinkle','고둥']])]],[[animal,'core','meat'],['E005 P002','possible','beef'],['P003','possible','fish'],['P008','possible','onions']],'P001'),
 ng('WP_D956','Ofe oha','나이지리아 남동부 이그보의 오하 잎 수프.','코코얌·팜유형 오하 수프와 문서에 명시된 고기·생선·가재 배합.','개별 문서는 고기 또는 생선을 들지만 기존 코코얌형과 모든 배합의 육류 사용을 같은 필수 명제로 보는 데 충분한 근거가 없다. 우투루크파 잎은 다른 요리다.',[
 ['ngCuisine','기존 목록의 코코얌을 쓴 형.',['cocoyam','palm oil','seasonings']],
 ['nOha','정의의 오하 잎, 재료 표 및 본문의 추가 배합.',[...c([['oha leaves','오하 잎']]),...v([['meat','고기'],['fish','생선'],['crayfish','가재'],['uziza','우지자'],['achi','아치'],['salt','소금']])]]],[[animal+' P003','possible','fish'],['E005','possible','meat']],'P001 P002 P008'),
 ng('WP_D1275','Ikokore','나이지리아 남서부 이제부 요루바의 물얌죽.','국가 목록에 명명된 생선과 팜유를 넣은 이제부식, 폰모를 넣는 조리형 포함.','폰모는 소가죽을 쓰는 배합의 재료다. 업소마다 달라 일반명 전체에 소 필수를 적용하지 않았다. 차갑게 낸 에바는 곁들임이다.',[
 ['ngCuisine','Yam-based에 명시된 재료와 불특정 조미료.',['water yam','pepper','palm oil','fish','condiments']],
 ['nIkok','Ingredients와 도입의 명명된 조미료·폰모·해산물.',v([['onions','양파'],['ponmo','폰모'],['salt','소금'],['ogiri','오기리'],['crayfish','가재'],['spices','향신료']])],
 ['nPon','같은 이름의 폰모 재료 정의.',v([['cow skin','소가죽']])]],[[sea,'core','fish'],['E005 P002','possible','cow skin'],['P008','possible','onions']],'P001')
);

sources.nAgric=['https://naerls.gov.ng/wp-content/uploads/2022/11/Benisees-Production-and-Utilisation-in-Nigeria.pdf','en','Beniseed Production and Utilisation in Nigeria, printed p. 20 / PDF page 21, section iii(a), Beniseed Soup','참깨 수프에 원하는 채소를 보탤 수 있다는 조리 설명이다. 같은 페이지의 참깨 잎 수프는 다른 항목이다.','National Agricultural Extension and Research Liaison Services, Nigeria'];
sources.nEkaLead=['https://guardian.ng/life/eka-soup-beniseed-soup-recipe/','en','Njideka Agbo, Ingredients and Method','요리 이름을 특정하여 쇠고기·가재·양파를 넣는 조리법을 소개한다. 일반 언론의 레시피로 승인된 재료 출처의 추가 대조가 필요하다.','Guardian Nigeria; unresolved lead only'];
sources.nBenueStudy=['https://pdfs.semanticscholar.org/5b05/0ab45feef18fb542d044f0b9041e315534c6.pdf','en','Agiang et al., 2010, printed pp. 316–317, Discussion, regional preparation and variable ingredients','크로스리버 오고자·오부두와 베누에 티브의 참깨 수프에서 소고기·훈제 생선·가재·발효 로커스트콩·고추를 사용하며 배합이 가정 사정에 따라 달라진다고 설명한다.','University of Calabar, Nigerian public university, regional food study by its biochemistry and food researchers'];
sources.nObudu=['https://scialert.net/fulltext/?doi=pjbs.2010.1011.1015','en','Materials and Methods, Bette preparation from Obudu and discussion of the palm oil used','크로스리버주 오부두 베테족 조리법으로 직접 수프를 조리했고 사용한 팜유를 설명한다. 팜 커널 퓌레와 팜유는 따로 기록했다.','University of Calabar, Nigeria; researchers’ own published preparation'];
sources.nAfrolemsSoup=['https://lagosmums.com/recipe-of-the-week-how-to-make-beniseed-soup/','en','Recipe credited and linked to Afrolems, ingredients and steps 1–9','아프로렘스의 조리표에서 큼직한 양파를 잘라 팜유에 볶고, 고추·토마토·쇠고기·소가죽·가재·잎채소 등을 더하는 순서를 확인했다.','Published full recipe explicitly credited to Afrolems, the Lagos culinary business of chef Atim Ukoh. The linked original is unavailable; the credited reproduction includes both ingredient list and method.'];
sources.nAfrolemsKitchen=['https://somethingcurated.com/2024/06/12/nigerian-snack-culture-afrolems-atim-ukoh/','en','Interview at Atim Ukoh’s Lagos kitchen, Shop Afrolems and catering','레시피 발행 주체가 나이지리아 라고스에서 요리·케이터링을 운영하고 있음을 확인했다.','Interview with chef Atim Ukoh in her Lagos kitchen, qualified-source provenance only.'];
foods.push(ng('WP7_OT_002','Eka soup','나이지리아 베누에·크로스리버·코기의 참깨 수프와 라고스 조리팀이 공개한 남부·중부형.','참깨를 갈아 끓인 수프와 지역별 땅콩·팜 커널·고기·잎채소 배합.','양파는 셰프 아팀 우코의 조리법에서 팜유에 직접 볶는다. 추출 기름과 으깬 팜 커널을 구분했다. 양념 큐브의 세부 원료는 미확인이다.',[
 ['nEka','도입부 에카/베니시드 명칭과 팜 커널·땅콩·참깨, 함께 먹는 음식.',['sesame seeds','groundnuts','palm kernel puree',...v([['eba (side)','에바(곁들임)'],['pounded yam (side)','찧은 얌(곁들임)'],['fufu (side)','푸푸(곁들임)']])]],
 ['nAgric','국립 농업지도기관의 참깨 수프 선택 채소.',o([['vegetables','채소']])],
 ['nBenueStudy','오고자·티브 지역 사례의 가변 재료.',v([['beef','쇠고기'],['smoked fish','훈제 생선'],['crayfish','가재'],['fermented locust beans','발효 로커스트콩'],['pepper','고추']])],
 ['nObudu','오부두 베테 조리형에서 사용한 기름.',v([['palm oil','팜유']])],
 ['nAfrolemsSoup','귀속된 레시피의 재료표와 1~9단계.',v([['onion','양파'],['red bell pepper','붉은 피망'],['tomato','토마토'],['Scotch bonnet pepper','스카치보닛 고추'],['kpomo (cow skin)','폰모(소가죽)'],['seasoning cubes','조미 큐브(원료 미상)'],['ground crayfish','가재 가루'],['bitter leaves','비터리프'],['scent leaves','향잎']])]],
 [[land+' P002','possible','beef'],['P003','possible','smoked fish'],['P008','possible','onion']],'P001',{refs:['nAfrolemsKitchen','nEkaLead','ngCuisine'],presence:{groundnuts:'variant_only','palm kernel puree':'variant_only'}}));
