import {makeFood, animal, land, wiki, additions} from './record.mjs';

const entries=[
 ['egCuisine','Egyptian_cuisine','19th century cuisine, ingredients, appetizers, main dishes and desserts','이집트 음식 목록에서 각 음식에 해당하는 설명 및 명명된 끼니·행사·지역을 확인했다.'],
 ['egMac','Macarona_bil-bechamel','Definition and preparation','고기 소스, 베샤멜의 우유·밀가루·버터, 선택 모차렐라와 향신료.'],
 ['egMaz','Mazalika','Definition and ingredient listing','닭 간·모래주머니형과 기·커민·고수·풋고추 양념.'],
 ['egEggplant','Stuffed_eggplant','Egypt, specifically the bedengan mekhalel paragraph','이집트 가지절임의 소와 식초·레몬즙 절임물. 쌀소를 넣는 마흐시는 별도 음식이다.'],
 ['egSalata','Salata_baladi','Preparation and serving','토마토·오이·양파·파슬리의 기본 채소, 라임·올리브유 드레싱과 허브 변형.'],
 ['egBamia','Bamia','History and regional variations, Egypt','이집트식 양 힘줄 오크라 스튜와 함께 내는 마늘 소스, 다른 나라의 고기 없는 조리와 구별했다.'],
 ['egFatta','Fatteh','Regional variants, Egypt','이집트 잔치형의 마늘·식초 고기국과 마늘 토마토소스, 별도 족발형.'],
 ['egGoll','Gollash','Description and preparation','고기형의 소고기 또는 양고기·향신료·양파와 층 사이 유제품, 굽기 전 달걀·우유를 붓는 배합.'],
 ['egKam','Kamounia','Lead and country scope','여러 국가의 소고기·간·커민 요리와 추가 육수·마늘 등의 광역 묘사. 모든 재료의 이집트 내 필수성은 미확인이다.'],
 ['egTrot','Kaware‘','Egyptian dish, preparation and serving','소 족발을 양파와 향신료와 함께 오래 삶고 선택 레몬즙을 넣은 국물.'],
 ['egKers','Kersha','Definition, preparation and variations','소 위 부위, 양파·마늘 볶음, 물 또는 육수, 토마토, 선택 병아리콩과 고추.'],
 ['egKesh','Kashk','Egypt, separate regional and fasting forms','곡물과 유제품 조리, 발효 호박을 쓰는 콥트 금식형, 마트루흐의 염소젖·보리, 사이드의 발효 우유와 밀.'],
 ['egKoft','Koftet_rozz','Preparation, including three methods','소·낙타 고기, 잘게 썬 양파·마늘·허브, 소스와 닭육수 가루·감자 변형.'],
 ['egRozz','Rozz_me‘ammar','Preparation and variations','유제품과 쌀을 굽는 이집트 음식. 우유 배합과 고기·닭 추가, 향신료를 우유에 우려내는 변형.'],
 ['egSab','Sabanekh','Preparation, Egyptian methods','이집트식 시금치·양파·토마토 조리, 채소 육수, 양고기·소고기 추가와 별도 제공 밥·빵.'],
 ['egSay','Sayadiya','Regional variations, Egypt','알렉산드리아·포트사이드의 생선국과 별도 밥, 일반적으로 생선 옆에 내는 양파밥.'],
 ['egLentil','Lentil_soup','Preparation, Egyptian winter purée','이집트에서는 겨울철에 갈아서 먹는 조리형. 주변국의 고명과 가공육 정보를 이식하지 않았다.'],
 ['egQol','Qolqas','Lead and preparation','토란·마늘 국물, 소고기 또는 채소 육수, 녹색 잎을 쓰는 배합과 볶은 고수 향신료.'],
 ['egFinger','Asabe_Zainab','Contemporary variations, Egypt','이집트식 튀긴 과자의 아니스와 오렌지꽃수. 오만의 크림치즈 필로 형태와 구분했다.'],
 ['egQata','Qatayef','Preparation and Egypt serving context','반죽을 한 면만 굽고 접는 방법과 크림·견과류·치즈 소, 향 시럽 또는 꿀.'],
 ['egAbaza','Abaza_family','Abazy lentil dish linked to the family','아바자 가문의 렌틸 음식명에 대한 추가 근거이며 닭 배합은 이집트 음식 문서에서 확인했다.']
];
export const sources=Object.fromEntries(entries.map(([key,title,section,summary])=>[key,wiki(title,section,summary)]));
sources.egCoconut=wiki('حلاوة_المولد','حلاوة جوز الهند أو اللديدة أو الجوزية 단락','이집트 마울리드 과자 중 라디다의 코코넛·우유·꿀·건포도. 옆 문단의 다른 과자 재료는 제외했다.','ar');
sources.egFino=wiki('Eish_fino','Definition and fillings','이집트 밀가루 롤빵 에이시 피노와 튀긴 소 간 샌드위치 구성.');
sources.egLiver=wiki('كبدة_إسكندراني','تعريف ومكونات وطريقة التحضير','알렉산드리아식 소 또는 물소 간, 마늘·레몬즙·기름·식초와 선택 토마토.','ar');
sources.egAlexRecipe=['https://www.bibalex.org/alexmed/gastronomy/CommunityRecipes/RecipeDetails.aspx?id=%2BpNzCVdF5YaNaTICbo59RQ%3D%3D','en','Alexandrian Liver, country Egypt, ingredient list and directions','알렉산드리아식 송아지 간을 레몬·향신료에 재워 양파·고추·마늘과 지지고 빵과 함께 내는 구체형.','Bibliotheca Alexandrina, Alexandria and Mediterranean Research Center, community recipe archive'];
sources.egAlexSandwich=['https://www.bibalex.org/alexmed/gastronomy/Eateries/Details.aspx?id=09606zK2ZDy7AVYmdt6Xqw%3D%3D','en','Abu Gharib, history and preparation at the shop','알렉산드리아 가게에서 파는 간 샌드위치의 고추·커민·타임, 보통 레몬과 함께 제공.','Bibliotheca Alexandrina, Alexandria and Mediterranean Research Center, account of the local sandwich shop'];
sources.egAdsGov=['https://blogs.realestate.gov.eg/cozy-egyptian-dishes-to-warm-you-up-this-winter/','en','Lentil Soup (Shorbet Ads), ingredient list and cooking steps','적색 렌틸·양파·당근·감자·마늘·커민·소금·후추·올리브유. 육수는 채소 또는 닭이다.','Egyptian national real estate platform, official .gov.eg site, specifically published Egyptian winter recipe'];
const c=items=>additions('core',items), v=items=>additions('variant_only',items), t=items=>additions('typical',items);
const sea=animal+' P003', beef=land+' P002', milk='E001 E004';
function eg(id,name,country,scope,limits,groups,predicates,unknown,presence={}){
 return makeFood({id,name,country,scope,limits,groups,predicates,unknown,presence,refs:['egCuisine']});
}
export const foods=[
 eg('WP_D511','Macarona bil-bechamel','이집트 가정에 자리 잡은 오븐 파스타.','펜네에 고기 소스와 베샤멜을 얹어 굽는 이집트식 파스타.','쇠고기·달걀물은 원자료의 전형적 배합이다. 개별 문서에는 달걀물 없이 굽는 방법과 선택 모차렐라도 있다. 쇠고기 육종을 모든 고기 소스에 일반화하지 않았다.',[
 ['egCuisine','주요리 표의 기존 대표 배합.',['penne pasta','bechamel sauce','ground beef','onion','tomato paste','egg']],
 ['egMac','정의와 조리 문단의 소스와 향신료.',[...c([['minced meat','다진 고기'],['milk (béchamel)','우유(베샤멜)']]),...t([['butter','버터'],['flour','밀가루']]),...v([['garlic','마늘'],['tomato sauce','토마토소스'],['salt','소금'],['black pepper','후추'],['thyme','타임'],['white pepper','백후추'],['nutmeg','육두구'],['mozzarella','모차렐라']])]]],[[animal,'core','minced meat'],['E005 P002','possible','ground beef'],['P008','possible','onion']],'P001 P003'),
 eg('WP_D512','Mazalika','이집트식 내장 볶음.','내장을 양파·마늘·고추·토마토로 볶는 마잘리카와 닭 간·모래주머니형.','큰 분류의 내장에 대해 모든 육종을 단정하지 않았다. 하위 부위 중 닭은 직접 명명됐다. 기는 별도로 문서화된 닭내장 배합에 해당한다.',[
 ['egCuisine','내장 및 전형적인 부위·볶음 채소.',['offal','onion','garlic','green bell pepper','tomato','chicken gizzard','liver','heart']],
 ['egMaz','닭 간으로 특정한 조리와 양념표.',v([['chicken liver','닭 간'],['ghee','기'],['green chili','청고추'],['tomato sauce','토마토소스'],['cumin','커민'],['coriander','고수']])]],[[animal,'core','offal'],['E005','possible','chicken gizzard'],['P008','core','onion']],'P001 P002 P003'),
 eg('WP_D971','Bedengan mekhalel','이집트의 절인 가지 곁들임.','작은 가지에 향신료·마늘 소를 넣고 절이는 베덴간 메할렐.','같은 페이지의 쌀·채소 속 마흐시와는 음식명이 다르다. 이 절임에는 쌀·고기 소를 연결하지 않았다.',[
 ['egCuisine','Appetizers 절의 가지와 소.',['eggplant','garlic','chili pepper','coriander','spices']],
 ['egEggplant','Bedengan mekhalel 단락의 소 재료와 절임물.',t([['cumin','커민'],['salt','소금'],['vinegar','식초'],['lemon juice','레몬즙']])]], [['P008','core','garlic']],'E001 E002 E003 E004 E005 P001 P002 P003'),
 eg('WP_D972','Salata baladi','이집트에서 구이와 스튜에 곁들이는 샐러드.','토마토·오이·양파·파슬리를 잘게 썰어 드레싱을 넣는 샐러드.','고추·커민·고수·식초는 목록 배합이다. 개별 조리법에서는 라임 드레싱과 선택 허브를 명시해 각 향신료가 필수라는 기존 표기를 좁혔다. 곁들이는 구이 재료는 미포함이다.',[
 ['egCuisine','채소와 드레싱에 열거된 재료.',['tomato','cucumber','onion','chili','parsley','cumin','coriander','vinegar','oil']],
 ['egSalata','기본 배합과 허브 변형.',[...t([['lime juice','라임즙'],['olive oil','올리브유'],['salt','소금'],['black pepper','후추']]),...v([['mint','민트']])]]],[['P008','core','onion']],'E001 E002 E003 E004 E005 P001 P002 P003',{chili:'variant_only',cumin:'variant_only',coriander:'variant_only',vinegar:'variant_only'}),
 eg('WP_D974','Bamia','이집트의 양고기 오크라 스튜.','양고기·오크라·토마토로 끓이는 수록형과 양 힘줄을 익히는 사례.','마늘 소스는 이집트에서 흔히 함께 내는 소스다. 별도 제공될 수 있어 모든 스튜의 마늘을 확정하지 않았다. 다른 나라의 고기 없는 오크라 요리는 구별했다.',[
 ['egCuisine','양고기를 쓰는 주요리 표.',['lamb','okra','tomato']],['egBamia','Egypt 지역 설명과 ta’aleya.',v([['lamb tendon','양 힘줄'],['garlic (ta’aleya accompaniment)','마늘(곁들임 타알레야)']])]],[[land,'core','lamb'],['P008','possible','garlic (ta’aleya accompaniment)']],'P001 P002 P003'),
 eg('WP_D975','Fatta (Egyptian preparation)','이집트 명절과 가족 행사에서 먹는 파타.','쌀과 구운 에이시 발라디에 양고기와 소스를 올리는 수록형.','이집트 명절 배합에서는 마늘·식초를 넣은 고기국을 쓰며 마늘 토마토소스로 마무리한다. 레반트의 요구르트·병아리콩을 이 배합에 옮기지 않았다.',[
 ['egCuisine','이집트식 쌀·양고기·빵 및 소스 대안.',['rice','lamb','eish baladi','tomato sauce','vinegar sauce']],['egFatta','Egypt 절의 고기 국물 및 마늘·식초.',t([['meat broth','고기 국물'],['garlic','마늘'],['vinegar','식초']])]],[[land,'core','lamb'],['P008','possible','garlic']],'P001 P002 P003'),
 eg('WP_D976','Gollash','이집트 가족 모임의 필로 파이.','필로 반죽 안에 다진 고기 또는 치즈를 넣는 이집트식 파이.','고기형의 소고기·양고기, 층 사이 유지, 굽기 전 우유·달걀 배합을 분리했다. 광범위한 음식명에서 개별 속 재료의 필수성을 단정하지 않았다.',[
 ['egCuisine','고기 또는 치즈의 속 대안.',['phyllo dough','minced meat','cheese']],['egGoll','고기형의 소·양념·층 사이에 바르는 유지 및 굽기 전 배합.',v([['ground beef','다진 쇠고기'],['ground lamb','다진 양고기'],['onion','양파'],['allspice','올스파이스'],['cinnamon','계피'],['butter','버터'],['ghee','기'],['milk','우유'],['egg','달걀'],['salt','소금'],['black pepper','후추']])]],[[land,'possible','ground beef'],['P002','possible','ground beef'],['P008','possible','onion']],'P001 P003'),
 eg('WP_D978','Kamounia','이집트에 수록된 쇠고기·커민 스튜. 다른 북아프리카 국가에도 같은 이름이 있다.','쇠고기를 커민으로 끓이고 간이나 다른 내장을 더하기도 하는 이집트 수록형.','여러 나라를 함께 설명하는 문서의 마늘·육수 선택은 지역별 필수 재료로 특정할 수 없다. 이집트에서 먹는 모든 카무니아의 육종을 확정하지 않았다.',[
 ['egCuisine','주요리 표의 쇠고기형과 선택 내장.',['beef','cumin','offal']],['egKam','광역 조리 설명에서 쇠고기·간형 및 선택 재료.',v([['liver','간'],['broth (species unspecified)','국물(종 미상)'],['garlic','마늘'],['olive oil','올리브유'],['parsley','파슬리']])]],[[beef,'core','beef'],['P008','possible','garlic']],'P001 P003'),
 eg('WP_D979','Kaware','이집트 명절이나 식사에 먹는 소 족발 국물.','소 족발을 오래 삶아 국물과 힘줄을 함께 먹거나 족발을 건져 먹는 카와레.','함께 내는 파타·빵과 조리 재료를 구분했다. 국물만 먹어도 소 족발에서 나온 성분이 남는다.',[
 ['egCuisine','소 족발과 국물에 대한 직접 설명.',['cow trotters']],['egTrot','족발을 삶는 향신 재료와 선택 레몬즙.',[...c([['water','물']]),...v([['onion','양파'],['bay leaves','월계수잎'],['cardamom','카다몸'],['cloves','정향'],['black peppercorns','통후추'],['salt','소금'],['lemon juice','레몬즙']])]]],[[beef,'core','cow trotters'],['P008','possible','onion']],'P001 P003'),
 eg('WP_D980','Keshk (Egyptian pudding)','이집트의 짭짤한 요구르트 푸딩.','수록 이름이 가리키는 요구르트·밀가루 푸딩과 양파·닭 육수·삶은 닭을 올리는 조리법.','마트루흐의 염소젖·보리, 콥트 금식형의 발효 호박과 상이집트의 건조 곡물은 다른 명명형이다. 요구르트 푸딩 판정을 그 조리형에 적용하지 않는다.',[
 ['egCuisine','푸딩형 설명의 기본 및 선택 재료.',['yogurt','flour','fried onion','chicken broth','chicken']],['egKesh','Egypt 절에서 별도의 지역·금식형인지 확인.',[]]],[[milk,'core','yogurt'],['E002 E003 E005','possible','chicken broth'],['P008','possible','fried onion']],'P001 P002 P003')
];

sources.egAgriSoup=['https://applications.emro.who.int/imemrf/96/Egypt-J-Food-Sci-2020-48-1-1-13-eng.pdf','en','Egyptian Journal of Food Science, Vol. 48 (2020), Materials and methods and Table 1, Lentil meal recipe','렌틸 수프 조리 재현에 토마토·양파·당근·마늘·소금·커민·물을 썼다. 표 2의 다른 콩 요리는 제외했다.','Egyptian Journal of Food Science, Egyptian food research team, published preparation of Egyptian lentil soup; WHO regional library copy'];
const ahramPublisher='Al-Ahram Establishment, Egyptian state-owned national press institution; own named recipe with list and method. Publisher ownership: https://egypt.mom-rsf.org/en/media/detail/outlet/al-ahram/';
sources.egAhramAds=['https://english.ahram.org.eg/NewsContent/50/1211/538968/AlAhram-Weekly/Sufra-Dayma/Lentil-soup.aspx','en','Sufra Dayma recipe, ingredients and final two sentences of method','노란 렌틸·양파·마늘에 채소 육수 큐브와 향신료를 넣는 배합. 버터와 사워크림을 각각 선택 재료로 명시했다.',ahramPublisher];
sources.egAhramSad=['https://gate.ahram.org.eg/News/2408711.aspx','ar','سد الحنك, المكونات / طريقة التحضير','밀가루와 버터·크림·설탕·바닐라를 써서 반죽하고 코코넛·피스타치오·헤이즐넛·건포도를 사용하는 배합.',ahramPublisher];
sources.egMas=['https://www.unido.org/sites/default/files/files/2020-08/Inventorying_of_Egypian_Terroir_Food_Products.pdf?_token=7839632','en','Traditional Egyptian Food Products, Makh routa/Masrouda, production steps and geography','이집트 소하그에서 마흐루타, 메누피아에서 마스루다. 밀가루 또는 옥수수가루를 물·소금에 반죽해 가늘게 자른다.','UNIDO Egyptian terroir inventory, field mapping of food products produced and sold in Egyptian governorates'];
foods.push(
 eg('WP_D981','Koftet rozz','이집트 쌀 코프타와 라마단의 감자 첨가형.','다진 육류와 쌀·허브를 뭉쳐 튀기거나 토마토소스에 넣는 음식.','소와 낙타는 원문이 직접 확인한 전형적 육종이다. 모든 부용 큐브의 축종은 미확인이다. 다른 요리의 쌀 곁들임과 완자 자체의 쌀을 구분했다.',[
 ['egCuisine','기존 재료와 소·낙타 대안.',['minced meat','crushed rice','herbs','tomato sauce','beef','camel meat']],['egKoft','일반 조리, 쌀가루형 및 닭육수 가루를 넣는 감자형.',[...t([['onion','양파'],['garlic','마늘'],['parsley','파슬리'],['dill','딜'],['cilantro','고수잎']]),...v([['cumin','커민'],['coriander spice','고수 향신료'],['salt','소금'],['black pepper','후추'],['tomato paste','토마토 페이스트'],['bouillon cube','육수 큐브(원료 미상)'],['sugar','설탕'],['water','물'],['rice flour','쌀가루'],['baking soda','베이킹소다'],['marinara sauce','마리나라 소스'],['cinnamon','계피'],['chicken stock powder','닭 육수 가루'],['demi-glace base','데미글라스 베이스'],['potato','감자']])]]],[[land,'core','minced meat'],['P002','possible','beef'],['P008','possible','garlic']],'P001 P003',{ 'tomato sauce':'typical' }),
 eg('WP_D983','Sad el hanak','이집트에서 겨울에 먹는 밀가루 디저트.','밀가루·버터·설탕을 익힌 과자와 크림·바닐라·견과류를 넣는 배합.','크림은 확인한 조리법에 들어가고 견과와 건포도는 고명이다. 사용하는 견과류의 종류가 바뀔 수 있다.',[
 ['egCuisine','디저트 표의 밀가루·버터·설탕, 코코넛 또는 견과.',['flour','butter','sugar','coconut','nuts']],['egAhramSad','해당 조리 표와 마무리 부분.',v([['cream','크림'],['vanilla','바닐라'],['pistachios','피스타치오'],['hazelnuts','헤이즐넛'],['raisins','건포도']])]],[[milk,'core','butter']],'E002 E003 E005 P001 P002 P003 P008'),
 eg('WP_D984','Sawabe Zeinab','이집트의 라마단·이드 튀김 과자.','밀가루·세몰리나·기 반죽을 손가락처럼 빚고 튀겨 시럽에 적시는 수록형.','이집트식 아니스·오렌지꽃수와 구별해 오만의 크림치즈 소, 역사적인 다른 지역의 견과류 소는 연결하지 않았다. 튀김유의 원료는 미확인이다.',[
 ['egCuisine','디저트 표의 반죽·시럽.',['flour','semolina','ghee','yeast','sugar syrup']],['egFinger','Contemporary variations의 Egypt 항목.',v([['anise','아니스'],['orange blossom water','오렌지꽃수']])]],[[milk,'core','ghee']],'E002 E003 E005 P001 P002 P003 P008'),
 eg('WP_D985','Qatayef','이집트 가정·노점에서 라마단에 먹는 속 채운 팬케이크.','한쪽 면만 익힌 반죽을 접어 견과·건포도 또는 유제품 등을 넣는 조리와 크림을 넣는 수록 배합.','크림형과 견과형은 다르므로 기존 크림 필수 표기를 고쳤다. 밀·세몰리나와 시럽은 선택 배합이다. 이집트 목록은 달걀 없는 반죽을 적지만 모든 업소의 달걀 부재를 확정하지 않았다.',[
 ['egCuisine','이집트 라마단 크림·견과·건포도 배합.',['pancake','cream','nuts','raisin']],['egQata','Preparation의 일반 반죽과 가정·노점에서 제공되는 속 및 시럽 변형.',v([['wheat flour','밀가루'],['semolina flour','세몰리나 가루'],['baking powder','베이킹파우더'],['water','물'],['yeast','효모'],['sugar','설탕'],['sweet cheese','단맛 치즈'],['hazelnuts','헤이즐넛'],['walnuts','호두'],['almonds','아몬드'],['pistachios','피스타치오'],['powdered sugar','슈거파우더'],['vanilla extract','바닐라 추출물'],['rose extract','장미 추출물'],['cinnamon','계피'],['syrup','시럽'],['honey','꿀']])]],[[milk,'possible','cream']],'E002 E003 E005 P001 P002 P003 P008',{cream:'variant_only'}),
 eg('WP_D1289','Abbazeyya','이집트 아바자 가문에서 전승한 가계 음식. 현대 전국 식사 빈도는 미확인이다.','아바제야로 명시된 닭을 렌틸 페이스트에 조리한 가문 전승형.','양파·기름·육수 등 추가 양념의 배합은 기재되지 않았다. 이름이 비슷한 렌틸 스튜의 다른 고기를 옮기지 않았다.',[
 ['egCuisine','19세기 상류층 요리의 사례에 명시된 두 재료.',['chicken','lentil paste']],['egAbaza','가계 문서의 렌틸 음식명. 상세 배합은 별개 원문에서 확인.',[]]],[[land,'core','chicken']],'P001 P002 P003 P008'),
 eg('WP_D1290','Kersha','이집트식 소 위 스튜.','소 위를 손질한 뒤 향채와 토마토를 넣고 익힌 케르샤.','세척용 소금·식초는 헹궈 낸다. 조리 중 넣는 국물의 종류는 특정하지 않았다. 밥이나 빵은 곁들임이다.',[
 ['egCuisine','주요리 표의 내장 위 부위.',['tripe']],['egKers','소의 위를 특정하는 정의와 양파·마늘, 조리 및 추가 재료.',[...c([['beef tripe','소의 위'],['onion','양파'],['garlic','마늘']]),...v([['cooking oil','식용유'],['black pepper','후추'],['cumin','커민'],['coriander','고수 향신료'],['tomatoes','토마토'],['tomato paste','토마토 페이스트'],['water','물'],['broth (unspecified)','육수(원료 미상)'],['chickpeas','병아리콩'],['chili flakes','고춧가루']])]]],[[beef,'core','beef tripe'],['P008','core','garlic']],'P001 P003'),
 eg('WP_D1291',"Rozz me'ammar",'이집트 명절·가족 모임에서 먹는 구운 우유밥.','우유와 쌀을 질그릇에 굽는 형태, 닭국물 또는 고기를 보태는 형태.','우유로만 굽는 조리 단계도 있어 닭육수 표기를 해당 배합으로 좁혔다. 버터와 크림을 둘 다 넣는 형태도 있으므로 둘이 반드시 배타적이라는 근거는 없다. 고기의 종은 닭 외에는 미특정이다.',[
 ['egCuisine','쌀·우유와 닭국물, 흔한 버터나 크림.',['cooked rice','milk','chicken stock or broth','butter','cream']],['egRozz','개별 문서의 기본 조리와 추가 고기·향신료 변형.',v([['short-grain rice','단립종 쌀'],['eshta','에슈타 유크림'],['salt','소금'],['black pepper','후추'],['chicken','닭고기'],['meat (unspecified)','종 미상의 고기'],['cardamom','카다몸'],['mastic','매스틱 수지']])]],[[milk,'core','milk'],['E002 E003 E005','possible','chicken stock or broth']],'P001 P002 P003 P008',{'chicken stock or broth':'variant_only'}),
 eg('WP_D1292','Sabanekh','이집트식 시금치 스튜와 밥을 곁들여 먹는 이집트 조리형.','토마토·양파를 넣어 끓이는 시금치 스튜와 소고기나 양고기 추가형.','고기 없는 채소 육수형과 고기를 더하는 형태가 모두 문헌에 있다. 쌀은 보통 따로 내거나 스튜를 그 위에 얹는다.',[
 ['egCuisine','시금치 기본과 선택 쇠고기, 함께 먹는 밥.',['spinach','rice','beef']],['egSab','Preparation의 이집트 조리와 육류 변형.',[...c([['tomato','토마토'],['onion','양파']]),...v([['olive oil','올리브유'],['garlic','마늘'],['tomato paste','토마토 페이스트'],['vegetable stock','채소 육수'],['ground coriander','고수씨 가루'],['cumin','커민'],['salt','소금'],['black pepper','후추'],['cilantro','고수잎'],['lamb','양고기']])]]],[[land+' P002','possible','beef'],['P008','core','onion']],'P001 P003'),
 eg('WP_D1293','Sayadiya (Egyptian rice)','이집트 해안, 특히 알렉산드리아·포트사이드의 쌀밥 및 생선 상차림.','양파를 갈색으로 볶아 밥에 넣는 수록형과 함께 파는 튀긴 생선 또는 생선국.','생선이 쌀과 따로 제공되는 이집트 문맥이 명시된다. 사우디아라비아 조리법의 생선 육수를 이집트의 모든 쌀에 필수로 계산하지 않았다. 함께 나오는 생선은 추첨에서 보류한다.',[
 ['egCuisine','해안 쌀밥에 넣는 양파·페이스트, 보통 함께 내는 튀긴 생선.',['rice','onion','tomato paste','fried fish']],['egSay','Egypt 절에 명시한 쌀 품종·향신료와 지역 생선국 제공형.',v([['short-grain rice','단립종 쌀'],['aromatic spices','향신료'],['fish soup accompaniment','곁들임 생선국']])]],[[sea,'possible','fried fish'],['P008','core','onion']],'E005 P001 P002',{ 'tomato paste':'variant_only' }),
 eg('WP_D1294',"Shorbet 'ads",'이집트 겨울 가정식 렌틸 수프.','렌틸을 갈아 만든 수프. 채소 육수형·닭육수형 및 선택 유제품 조리형을 분리했다.','렌틸과 별도로 닭육수·파류의 가능성을 확인했다. 공개 조리법은 육수를 선택하게 하며 한 배합의 버터와 사워크림은 선택이다. 독일 렌틸 수프의 소시지 등은 전용하지 않았다.',[
 ['egCuisine','겨울철 주요리에서 특정한 렌틸.',['lentils']],['egLentil','이집트에서 갈아 내는 지역 설명.',[]],
 ['egAgriSoup','표 1의 실제 렌틸 음식 배합.',v([['tomato','토마토'],['onion','양파'],['carrot','당근'],['garlic','마늘'],['cumin','커민'],['salt','소금'],['water','물']])],
 ['egAdsGov','국물과 채소·조리유를 지정한 이집트 가정 레시피.',v([['chicken broth','닭 육수'],['vegetable broth','채소 육수'],['potato','감자'],['olive oil','올리브유'],['black pepper','후추']])],
 ['egAhramAds','기관 조리란의 육수 큐브·기름·양념과 최종 선택 유제품.',v([['butter','버터'],['sour cream','사워크림'],['vegetable bouillon cubes','채소 부용 큐브'],['dried coriander','말린 고수'],['seven-spice mix','칠향 혼합 향신료'],['sunflower oil','해바라기유'],['corn oil','옥수수유']])]],[[land,'possible','chicken broth'],['P008','possible','onion']],'P001 P002 P003'),
 eg('WP_D1295','Qolqas','이집트 겨울철, 특히 콥트 공동체의 주현절 토란 스튜.','토란을 근대나 토마토와 익히는 형태와 소고기 또는 채소 육수에 마늘·고수 양념을 쓰는 조리법.','육수를 거른 뒤에도 소고기로 끓인 배합의 유래는 남는다. 채소 육수형도 있어 소고기 필수 판정을 하지 않았다. 기본 토란 조리와 특정 향신 배합을 구분했다.',[
 ['egCuisine','토란과 광범위한 두 채소 변형.',['taro root','chard','tomato']],['egQol','Preparation의 대체 육수·향신료 및 타클리아.',v([['beef','쇠고기'],['ghee','기'],['vegetable broth','채소 육수'],['onion','양파'],['garlic','마늘'],['cilantro','고수잎'],['ground coriander','고수씨 가루'],['cinnamon','계피'],['bay leaves','월계수잎'],['mastic resin','매스틱 수지'],['cardamom','카다몸'],['peppercorns','통후추'],['allspice','올스파이스'],['water','물'],['lemon juice','레몬즙'],['lime juice','라임즙']])]],[[beef,'possible','beef'],['P008','possible','garlic']],'P001 P003'),
 eg('WP_D1297','Ladida','이집트 마울리드 축일에 먹는 코코넛 과자.','잘게 썬 코코넛으로 만든 라디다와 헤이즐넛 고명 또는 우유·꿀·건포도를 쓰는 형태.','헤이즐넛은 영문 항목의 고명이다. 아랍어 자료에서는 우유·꿀·건포도를 설명한다. 다른 축제 과자의 젤라틴은 이 과자에 옮기지 않았다.',[
 ['egCuisine','디저트 표의 코코넛과 헤이즐넛 고명.',['shredded coconut','hazelnuts']],['egCoconut','코코넛 과자 اللديدة 단락의 추가 재료.',v([['milk','우유'],['honey','꿀'],['raisins','건포도']])]],[[milk,'possible','milk']],'E002 E003 E005 P001 P002 P003 P008',{hazelnuts:'variant_only'}),
 eg('WP_D1298','Masrooda','이집트 메누피아의 마스루다와 소하그의 동명 생산 방식(마흐루타).','가늘게 자른 반죽을 찐 뒤 버터·설탕·견과류·건포도를 입히는 디저트형.','가루 반죽을 만드는 지역 공정과 디저트로 마무리하는 배합은 별개로 읽었다. 버터는 해당 디저트 조리형에 직접 쓰인다. 어떤 견과를 쓰는지는 미확인이다.',[
 ['egCuisine','완성 디저트의 반죽과 마무리 재료.',['dough','butter','sugar','nuts','raisins']],['egMas','Makh routa/Masrouda 전승 지역과 반죽 공정: 물·소금, 밀 또는 옥수수.',[...t([['water','물'],['salt','소금']]),...v([['wheat flour','밀가루'],['corn flour','옥수수가루']])]]],[[milk,'core','butter']],'E002 E003 E005 P001 P002 P003 P008'),
 eg('WP7_OT_014','Alexandrian liver sandwich','알렉산드리아의 간 샌드위치 노점·가게.','간과 고추·커민·마늘을 볶아 빵에 넣는 샌드위치. 소 간형과 물소 간형.','송아지 간을 쓰는 현지 조리법과 물소 간 대안이 있어 소고기 제외는 보류로 둔다. 따로 내기도 하는 레몬 및 소스를 모든 가게의 필수로 보지 않았다.',[
 ['egCuisine','재료와 샌드위치용 에이시 피노 빵.',['liver','bell peppers','chili','garlic','cumin','bread']],['egFino','이집트 음식 원문이 명시한 샌드위치 빵의 하위 재료.',t([['wheat flour (eish fino)','밀가루(에이시 피노)']])],['egLiver','알렉산드리아식의 소와 물소 간 대안, 산미와 선택 토마토.',v([['beef liver','소 간'],['water buffalo liver','물소 간'],['tomato','토마토'],['vinegar','식초'],['lemon juice','레몬즙'],['cooking oil','식용유']])],['egAlexRecipe','출처가 알렉산드리아로 명시된 송아지 간 배합.',v([['veal liver','송아지 간'],['baharat','바하라트'],['onion','양파'],['salt','소금'],['black pepper','후추']])],['egAlexSandwich','Abu Gharib의 샌드위치에 쓰는 향신료.',v([['thyme','타임']])]],[[land,'core','liver'],['P002','possible','beef liver'],['P008','core','garlic']],'P001 P003')
);

sources.egSobet=['https://m.akhbarelyom.com/s/3574459','ar','سلطة السبيط, ingredient list and method, 17 November 2021','수록 이름과 일치하는 식힌 뒤 섞는 샐러드 조리. 손질한 연체동물을 익혀 식히고 삶은 달걀·고다치즈·마요네즈·오이·딜을 섞는다. 원문은 갑오징어와 칼라마리 명칭을 함께 적는다.','Akhbar Al Youm, Egyptian state-owned publisher, own recipe and method. Authority: https://egypt.mom-rsf.org/en/media/detail/outlet/akhbar-al-youm-portal/'];
foods.push(eg('WP_D973','Sobet','이집트에서 차게 먹는 갑오징어 전채 샐러드.','수록된 갑오징어 샐러드와 이집트의 سلطة السبيط 레시피.','현지 조리법이 칼라마리 명칭도 함께 써서 종의 동일성을 단정하지 않았다. 삶은 달걀과 고다치즈 등은 그 배합에서 확인했다. 연체동물 성분은 두 배합 모두에 들어간다.',[
 ['egCuisine','Appetizers 절에서 cold cuttlefish salad로 명명한 음식.',['cuttlefish']],['egSobet','같은 현지명으로 발행된 재료표와 식힌 뒤 섞는 조리법.',v([['boiled eggs','삶은 달걀'],['Gouda cheese','고다치즈'],['mayonnaise','마요네즈'],['cucumber','오이'],['dill','딜'],['salt','소금'],['black pepper','후추']])]],[[sea,'core','cuttlefish']],'E005 P001 P002 P008'));
