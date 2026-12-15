import {makeFood, animal, land, wiki, additions} from './record.mjs';

export const sources={
 nzFritterHaukai:['https://novotelnewplymouth.com/wp-content/uploads/2022/08/FINAL-FINAL-Dinner-Menu-2022.pdf','en/mi','Haukai Bistro & Bar, dinner 2022, To Start, WESTCOAST WHITEBAIT FRITTERS and its corresponding Māori menu heading','뉴플리머스 호텔 메뉴에서 차이브와 레몬 크림을 곁들인 서해안 치어 프리터를 확인했다. 차이브가 반죽 안에 들어가는지는 메뉴가 명시하지 않는다.','Haukai Bistro & Bar, Novotel New Plymouth, own local menu in English and Māori'],
 nzFritterNapier:['https://thethirstywhale.co.nz/all-day-menu/','en','Whitebait Fritters, all-day menu','남섬 치어에 샐러드·치아바타·초리소 마요를 곁들인다. 초리소의 동물 종과 마요의 배합은 표시하지 않는다.','The Thirsty Whale Bar & Restaurant, Napier, New Zealand, own restaurant menu'],
 nzFritterChef:['https://ironcladpan.com/blogs/matariki-recipes/koeke-inanga-kawakawa','en','Nancye, Kōeke Inanga Kawakawa, Whitebait Fritters, fried bread and separate kawakawa aioli','마오리 셰프의 프리터는 달걀·치어·레몬·시치미를 섞고 버터와 기름에 부친다. 빵·카와카와 아이올리는 별도 조리해 함께 낸다.','Ironclad New Zealand culinary collaboration, direct first-person preparation of local Māori chef Nancye'],
 nzWhite:wiki('Whitebait','New Zealand, whitebait fritters','뉴질랜드에서 어린 물고기를 달걀과 함께 부친다.'),
 nzFritterBook:['https://teara.govt.nz/mi/photograph/5100/whitebait','en','Whitebait fritters, David Burton recipe, lines 29–40','달걀·생선·밀가루·소금·후추를 섞고 팬에 버터를 사용한다.','New Zealand Ministry for Culture and Heritage, Te Ara, published recipe from New Zealand food historian David Burton'],
 nzFritterIwi:['https://ngaitahu.iwi.nz/assets/Documents/TeKaraka56.pdf','en','Te Karaka 56, Keri Hulme writing about whitebait and fritter cooking','서해안 식경험에서 쇠기름에 부친 사례를 기술하고 자신의 조리에는 버터나 기름을 사용한다고 기록했다.','Te Rūnanga o Ngāi Tahu, Te Karaka; first-person account from a West Coast whitebait fisher, local cultural practice, provisional for scope'],
 nzRew:wiki('Rēwena_bread','Ingredients and preparation','감자 또는 쿠마라 스타터와 밀가루·물로 굽는 마오리 빵의 반죽.'),
 nzRewGov:['https://teara.govt.nz/en/interactive/40265/making-rewena-bread','en','Making rewena bread, Whiti Hereaka, starter and loaf photographs','감자·밀가루·설탕·물로 스타터를 만들고 반죽에 넣는 조리자의 시연.','New Zealand Ministry for Culture and Heritage, Te Ara, demonstration by Whiti Hereaka'],
 nzWaru:wiki('Kānga_waru','Preparation, wrapped and steamed corn pudding','가루 또는 간 옥수수·밀가루·설탕·버터·우유·간 쿠마라의 찐 반죽.'),
 nzPirau:wiki('Kānga_pirau','Preparation and serving, porridge and baked confection','발효 옥수수죽의 크림과 설탕, 오븐 과자의 달걀·버터·계피.'),
 nzKai:['https://teara.govt.nz/en/maori-foods-kai-maori/print','en','Traditional foods, Toroi; Introduced foods, Boil-up and Kānga','홍합 국물과 푸하, 돼지고기·감자·푸하의 보일업과 지역별 추가 재료, 발효 옥수수를 각각 설명한다.','New Zealand Ministry for Culture and Heritage, Te Ara, Charles Royal and Jenny Kaka-Scott'],
 nzTor:wiki('Toroī','Production','홍합·잎채소를 홍합 국물에 익혀 발효한다. 고추·마늘은 선택 양념.'),
 nzCuisine:wiki('New_Zealand_cuisine','Traditional Māori food and post-contact Māori food','라오포 꽃가루 빵과 돼지고기·푸하 조리형이 마오리 음식으로 명시돼 있다.'),
 nzRaupo:['https://rauropiwhakaoranga.landcareresearch.co.nz/names/431c22a0-5241-4a38-9efb-5e719ecd4515','en','Typha orientalis, Food, Pollen; Makereti 1938','라오포의 노란 꽃가루를 물과 섞어 구우며 뿌리를 먹는 용도는 다른 항목이다.','New Zealand Crown research ethnobotany collection Ngā Rauropi Whakaoranga, Manaaki Whenua (Landcare Research)'],
 nzGoose:wiki('Colonial_goose','Definition and preparation','뉴질랜드에서 양 다리의 뼈를 발라 빵가루·양파·허브·꿀·건살구로 채워 굽는 조리형.'),
 nzRoll:wiki('Cheese_roll','Preparation, three styles observed in Southland and Otago','치즈·빵 기본형에 양파·우스터소스·과일을 넣는 변형과 우유·밀가루를 쓰는 소.'),
 nzSauce:wiki('Worcestershire_sauce','Ingredients, fish and anchovy-free formulations','멸치가 든 우스터소스와 생선을 쓰지 않는 제품이 모두 있다.'),
};
const all='E001 E002 E003 E004 E005 P001 P002 P003 P008';
const v=pairs=>additions('variant_only',pairs);
const c=pairs=>additions('core',pairs);
function read(id,name,country,scope,limits,groups,predicates,unknown,extra={}){
 return makeFood({id,name,country,scope,limits,groups,predicates,unknown,...extra});
}
export const foods=[
 read('WP_D150','Rēwena bread','뉴질랜드 마오리 빵과 테 아라에 실린 마오리 조리자의 스타터 시연.','감자 또는 쿠마라를 발효해 반죽을 부풀리는 빵.','스타터가 어느 덩이줄기로 만들어졌는지에 따라 달라진다. 함께 발라 먹는 재료나 식당 빵의 배합은 미확인이다.',[
 ['nzRew','주재료 표와 Preparation의 감자·쿠마라 스타터 및 반죽.',['potato','flour','water','sugar','salt','sweet potato']],['nzRewGov','감자 스타터의 실제 반죽 시연.',[]]],[],all,{presence:{potato:'typical'}}),
 read('WP_D1079','Kānga waru','뉴질랜드 마오리의 옥수수·쿠마라 찐 푸딩.','버터와 우유가 들어가는 문헌의 카앙가 와루 반죽.','옥수수 껍질과 포일은 찔 때 쓰는 포장이다. 간 옥수수와 옥수수가루는 대안이다. 달걀이나 동물성 육수 사용 여부는 이 배합에서 확인하지 못했다.',[
 ['nzWaru','Preparation의 찐 반죽, 종전 교정에만 있었던 버터 포함.',['cornmeal','sweet potato','butter',...c([['flour','밀가루'],['sugar','설탕'],['milk','우유']]),...v([['grated corn','간 옥수수']])]]],[['E001 E004','core','butter']],'E002 E003 E005 P001 P002 P003 P008',{presence:{cornmeal:'typical'},showExisting:[['R42_WP_D1079_I001','butter','버터','nzWaru']]}),
 read('WP_D1080','Kānga pirau','뉴질랜드 마오리의 발효 옥수수죽, 카휘아 등에서 기록된 음식.','물에 발효한 옥수수죽과 크림을 곁들이거나 달걀과 함께 구운 달콤한 형태.','나무재에 옥수수를 끓이는 카앙가 풍가레후는 별개다. 크림은 흔히 곁들이고 달걀·버터는 구운 형태에서 확인했다.',[
 ['nzPirau','옥수수 발효와 두 가지 제공형.',['maize',...c([['water','물']]),...v([['cream','유크림'],['sugar','설탕'],['egg','달걀'],['butter','버터'],['cinnamon','계피']])]],['nzKai','Kānga와 발효 방식의 문화적 맥락.',[]]],[['E001 E004','possible','cream'],['E003','possible','egg']],'E002 E005 P001 P002 P003 P008'),
 read('WP_D1081','Toroī','뉴질랜드 마오리 홍합·잎채소 발효 음식.','홍합과 국물에 푸하 또는 물냉이를 넣는 토로이.','향신료와 마늘은 발효할 때 넣을 수 있다. 홍합 국물이 일반 육수나 생선 육수와 같다고 추정하지 않았다.',[
 ['nzTor','정의와 Production의 잎채소 대안과 선택 양념.',['mussel','leaf vegetable','mussel broth','puha','watercress','chili','garlic']],['nzKai','Toroi 항목의 푸하·홍합 국물 배합.',[]]],[[animal+' P003','core','mussel'],['P008','possible','garlic']],'E005 P001 P002'),
 read('WP_D1312','Pungapunga bread','뉴질랜드 마오리가 라우포 꽃가루로 구운 역사적 음식.','말린 라우포 꽃가루를 물과 섞어 구운 무발효 빵.','옛 기록이 생강빵과 맛을 비교한 표현을 생강·밀가루 성분으로 옮기지 않았다. 뿌리의 별도 식용 기록도 제외했다.',[
 ['nzCuisine','마오리 음식 전통의 Typha orientalis 꽃가루.',['dried Typha orientalis pollen']],['nzRaupo','Food의 Pollen 문단, Makereti가 기록한 물 반죽.',v([['water','물']])]],[],all),
 read('WP_D1313','Pork and pūhā','뉴질랜드의 마오리 돼지고기·푸하와 이를 감자와 함께 끓이는 보일업.','돼지고기와 방가지똥 잎(푸하)을 끓이는 이름이 명시된 조리형.','감자·베이컨 뼈 등을 쓰는 보일업 조리형을 기록했다. 돼지고기 대신 다른 고기를 쓰는 일반 보일업은 이 이름의 돼지고기형에 합치지 않았다. 경단은 선택이다.',[
 ['nzCuisine','Post-contact Māori food의 pork and pūhā.',['pork','pūhā (sow thistle)']],['nzKai','Boil-up의 돼지고기형과 추가 채소·경단.',v([['potato','감자'],['pork bones','돼지뼈'],['bacon bones','베이컨 뼈'],['pumpkin','호박'],['kūmara','고구마'],['kamokamo','카모카모 호박'],['watercress','물냉이'],['flour (doughboys)','밀가루(선택 경단)'],['water (doughboys)','물(선택 경단)']])]],[[land+' P001','core','pork']],'P002 P003 P008'),
 read('WP_D625','Colonial goose','뉴질랜드 정착민이 양고기로 만들던 구운 요리와 겨울 축제 조리형.','양 다리의 뼈를 발라 소를 채우고 붉은 와인으로 재워 굽는 조리형.','원문은 어린양 또는 어른 양을 명시한다. 타임과 세이지는 소에 넣는 대안이며 이름에 나오는 거위는 이 조리형의 고기가 아니다.',[
 ['nzGoose','정의·조리 문단의 양 다리, 소, 와인 양념.',['honey','dried apricot','breadcrumbs','onion','parsley','red wine',...c([['leg of lamb or mutton','양 다리(어린양 또는 어른 양)']]),...v([['thyme','타임'],['sage','세이지']])]]],[[land,'core','leg of lamb or mutton'],['P008','core','onion']],'P001 P002 P003'),
 read('WP_D620','Cheese roll','뉴질랜드 남섬 오타고·사우스랜드 카페와 지역 조리법.','치즈를 빵에 말아 구운 기본형과 양파·우스터소스·수프 가루를 넣은 소.','우스터소스를 쓰고 그 제품에 멸치가 든 경우 생선 성분이 있다. 치즈 응고제와 수프 가루의 상세 구성은 조리형 자료에서 확인되지 않았다.',[
 ['nzRoll','Preparation의 최소 조합과 세 가지 소.',['bread','cheese','onion','Worcestershire sauce','onion soup mix',...v([['butter','버터'],['milk','우유'],['evaporated milk','무가당 농축유'],['flour','밀가루'],['cornflour','옥수수전분'],['mustard','겨자'],['pineapple','파인애플'],['sweet corn','옥수수'],['coffee liqueur','커피 리큐어']])]],['nzSauce','우스터소스의 생선 성분과 멸치 없는 조성의 대조.',v([['anchovies (some Worcestershire sauces)','멸치(일부 우스터소스)']])]],[['E001 E004','core','cheese'],['E002 E003 P003','possible','anchovies (some Worcestershire sauces)'],['P008','possible','onion']],'E005 P001 P002'),
];

foods.push(read('WP_D627','Whitebait fritter','뉴질랜드의 치어·달걀 프리터와 마오리 조리형, 서해안·네이피어 식당의 곁들임.','뉴질랜드 정부 백과 조리표, 응아이타후 지역의 식경험 기록과 현지 주방 메뉴.','뉴플리머스 메뉴는 차이브를 확인하지만 반죽과 고명을 구분하지 않는다. 쇠기름에 부쳐 먹은 기록을 쇠고기 살코기로 표시하지 않았다. 네이피어의 초리소 마요는 고기 종류와 사용 부위가 불명이라 이와 관련된 조건을 보류한다.',[
 ['nzWhite','New Zealand 문단, 치어 오믈렛형.',['whitebait','egg']],['nzFritterBook','정부 백과의 버터에 부치는 배합.',v([['flour','밀가루'],['salt','소금'],['pepper','후추'],['butter','버터']])],['nzFritterIwi','서해안에서 맛본 쇠기름형과 작성자가 쓰는 기름.',v([['beef fat','쇠기름'],['sunflower oil','해바라기유'],['light olive oil','올리브유'],['cornflour','옥수수전분'],['self-raising flour','팽창제를 넣은 밀가루']])],['nzFritterHaukai','현지 메뉴의 차이브·레몬 크림 배합.',v([['chives','차이브'],['lemon cream','레몬 크림(곁들임)']])],['nzFritterNapier','남섬 치어 프리터 접시의 세 곁들임.',v([['chorizo mayo','초리소 마요(육종·배합 미상)'],['ciabatta','치아바타(곁들임)'],['garden salad','샐러드(곁들임)']])],['nzFritterChef','마타리키 프리터 향신료와 곁들임.',v([['shichimi togarashi','시치미'],['lemon zest and juice','레몬 껍질과 즙'],['fried bread','튀긴 빵(곁들임)'],['kawakawa aioli','카와카와 아이올리(곁들임)']])]],[[animal+' P003','core','whitebait'],['E005 P001 P002','unknown','chorizo mayo'],['P008','possible','chives']],''));
