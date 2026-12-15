import {makeFood,animal,land,wiki,additions} from './record.mjs';
const sourcesByDish=[
 ['pfalzCuisine','Pfälzer_Küche','de','Sonstiges의 감자와 콰르크 음식명 및 양파·캐러웨이·후추·차이브 양념 대안.'],
 ['fisch','Fischbrötchen','en','도입부의 북독일 생선 빵·양파형, 소스와 다른 해산물 변형을 구분했다.'],
 ['allerlei','Leipziger_Allerlei','en','라이프치히 채소 요리와 전통 가재 버터 배합에 대해 확인했다.'],
 ['schwein','Schweinsbraten','de','독일 돼지구이, 바이에른식 육수와 흑맥주 소스, 부위 및 향신 채소.'],
 ['leber','Leberkäse','en','육류를 곱게 간 로프와 가능한 육종·치즈 추가.'],
 ['pichel','Pichelsteiner','en','Preparation의 쇠고기·돼지·양고기 및 채소·국물.'],
 ['eier','Eierkuchen','de','정의, 기본 반죽, 역사적 부침용 유지와 현행 대체 액체·속 변형.'],
 ['eis','Eisbein','en','독일식 염지 돼지 관절 부위와 지역별 곁들임.'],
 ['kass','Kassler','en','염지·훈연 돼지고기의 사용 부위. 닭고기 Kasseler-style은 별개.'],
 ['ripp','Mecklenburger_Rippenbraten','de','Zubereitung의 돼지 뱃살과 1868년 자료의 과일·럼 속.'],
 ['matjes','Soused_herring','en','독일 청어의 크림·양파 소스형과 다른 나라의 제공 방식을 구분했다.'],
 ['muscheln','Muscheln_rheinische_Art','de','라인란트의 홍합·백포도주 조리, 향채·선택 양념과 다른 지역 변형.'],
 ['schwen','Schwenker','en','자를란트 목살 스테이크와 양념 유형, 그릴·곁들임과 칠면조형의 구분.'],
 ['teich','Teichelmauke','de','오버라우지츠 감자·쇠고기·국물·향채, 지명과 상차림.'],
 ['greens','Suppengrün','de','육수에 쓰는 향채 구성은 달라지며 리크·양파 등 파류가 가능하다.'],
 ['rost','Rostbrätel','de','튀링겐 돼지 목살의 전통 맥주·양파·마늘 재움법.'],
 ['hendl','Brathähnchen','de','Hendl 별칭 및 독일식 구운 닭과 상점 판매.'],
 ['hasen','Hasenpfeffer','en','산토끼 또는 토끼고기 와인·식초·양파 스튜와 독일 향신 과자 변형.'],
 ['zipfel','Blaue_Zipfel','de','Saure Zipfel 별칭과 식초·양파·백포도주 소시지 조리.'],
 ['brat','Bratwurst','en','돼지·소·송아지 등 육류 조합 및 프랑켄·뉘른베르크형의 특성.'],
 ['schauf','Schäufele','en','프랑켄식·바덴식 돼지 어깨의 조리 및 소스, 양파·향신료.'],
 ['remoulade','Remoulade','de','선택하는 레물라드 소스의 달걀과 조미료의 변형.']
];
export const sources=Object.fromEntries(sourcesByDish.map(([key,title,lang,summary])=>[key,wiki(title,'Named dish, original composition and preparation paragraphs',summary,lang)]));
const c=p=>additions('core',p), t=p=>additions('typical',p), v=p=>additions('variant_only',p), o=p=>additions('optional',p);
const pork=land+' P001', beef=land+' P002', fish=animal+' P003';
function german(id,name,country,scope,limits,groups,predicates,unknown,changes={}){
 return makeFood({id,name,country,scope,limits,groups,predicates,unknown,refs:['germanList'],...changes});
}
export const foods=[
 german('WP7_EU_065','Krabbentoast','함부르크 음식 목록에서 주식 또는 간식으로 분류한다.','함부르크 목록에서 새우·채소·빵이라고 특정한 토스트.','이 항목에는 채소 종류·소스·빵 속재료가 명시되지 않았다. 인접 행의 새우 수프에 쓰는 크림과 딜을 토스트에 전용하지 않았다.',[
 ['germanList','Hamburg 표의 Krabbentoast 행에 적힌 세 재료.',['shrimp','bread','vegetables']]],[[fish,'core','shrimp']],'E005 P001 P002 P008'),
 german('WP7_EU_069','Gequellde mit weißem Kees','독일 팔츠 지역의 식사로 현지어 문서에서도 음식명을 확인했다.','껍질째 삶은 감자와 양념한 콰르크를 먹는 팔츠식.','양파·차이브를 포함한 양념 목록은 대안이므로 모든 조리법의 필수 재료로 처리하지 않았다.',[
 ['germanList','Palatinate 표의 감자와 커드 치즈.',['potatoes','curd cheese']],
 ['pfalzCuisine','Sonstiges에서 조미 방법을 복수 대안으로 열거한다.',v([['onion','양파'],['chives','차이브'],['caraway','캐러웨이'],['pepper','후추']])]], [['E001 E004','core','curd cheese'],['P008','possible','chives']],'E002 E003 E005 P001 P002 P003'),
 german('WP_D1192','Fischbrötchen','독일 북해·발트해 연안의 간편식 판매.','기존 독일 목록에 기록된 생선과 양파를 넣은 빵 샌드위치.','일반 음식명에는 새우가 든 빵과 양파·소스가 다른 배합도 있다. 이 행의 생선·양파 판정은 명시된 조리형에 한정한다.',[
 ['germanList','북독일의 생선·양파형을 명명한다.',['fish','onions']],
 ['fisch','빵 샌드위치와 선택 가능한 소스·피클 및 생선종.',[...c([['bread roll','빵 롤']]),...o([['pickles','피클'],['remoulade','레물라드'],['horseradish sauce','서양고추냉이 소스'],['ketchup','케첩'],['cocktail sauce','칵테일 소스']]),...v([['herring','청어'],['sprat','스프랫'],['salmon','연어'],['mackerel','고등어'],['cod','대구']])]],
 ['remoulade','선택 소스에 달걀노른자가 들어갈 수 있다.',v([['egg yolk','달걀노른자']])]],[[fish,'core','fish'],['P008','core','onions']],'E005 P001 P002'),
 german('WP_D1199','Leipziger Allerlei','라이프치히 지역의 채소 요리, 주식 또는 반찬.','기존 지역 목록의 완두·당근·흰 아스파라거스·곰보버섯 조합 및 가재·새우 변형.','다른 레시피에서 채소 구성이 달라진다. 곁들임 및 경단의 정확 재료는 미확인.',[
 ['germanList','명명된 채소형 및 선택 가능한 채소·작은 새우.',['peas','baby carrots','white asparagus','morels','broccoli','cauliflower','green beans','corn','small prawns']],
 ['allerlei','흔한 채소, 때때로 양파, 고전형의 가재 소스·꼬리와 세몰리나 경단.',v([['celery','셀러리'],['kohlrabi','콜라비'],['onion','양파'],['crayfish butter','가재 버터'],['crayfish tails','가재 꼬리'],['semolina dumplings','세몰리나 경단']])]],[[animal+' P003','possible','small prawns'],['P008','possible','onion']],'E005 P001 P002'),
 german('WP7_EU_058','Schweinsbraten','바이에른 식당의 전통 돼지고기 구이.','껍질을 바삭하게 조리하는 바이에른 돼지고기형, 다른 향채·육수 배합 포함.','당근·양파 등과 함께 조리는 경우가 있으며 곁들임 양배추·경단은 별도다. 육수 축종은 특정하지 않는다.',[
 ['schwein','정의와 부위별 조리, 향채 및 바이에른식 소스.',['pork',...v([['pork neck','돼지 목살'],['pork loin','돼지 등심'],['pork shoulder','돼지 어깨살'],['ham','돼지 뒷다리'],['caraway','캐러웨이'],['coriander','코리앤더'],['marjoram','마조람'],['garlic','마늘'],['carrot','당근'],['celery','셀러리'],['parsley root','파슬리 뿌리'],['onion','양파'],['meat broth','고기 육수'],['dark beer','흑맥주']])]]],[[pork,'core','pork'],['P008','possible','garlic']],'P002 P003'),
 german('WP7_EU_059','Leberkäse meal','독일 남부에서 먹는 육류 로프와 바이에른 목록의 식사형.','달걀 프라이와 으깬 감자를 곁들인 레버케제 식사.','빵에 끼워 먹는 간편식은 별도다. 이름만으로 간·치즈를 기본 성분으로 판단하지 않았다. 으깬 감자의 업소 배합은 미상.',[
 ['germanList','주요리 상차림의 세 가지 구성.',['Leberkäse','egg','mashed potatoes']],
 ['leber','육류 로프는 소·돼지·베이컨형이 대표적이며 말·칠면조, 치즈·고추를 쓰는 배합도 있다.',[...c([['land-animal meat','육상 동물의 고기']]),...t([['beef','소고기'],['pork','돼지고기'],['bacon','베이컨']]),...v([['horse meat','말고기'],['turkey','칠면조'],['cheese','치즈'],['chili pepper','고추']])]]],[[land,'core','land-animal meat'],['P001','possible','pork'],['P002','possible','beef']],'P003 P008'),
 german('WP7_EU_060','Pichelsteiner','독일 바이에른의 고기·채소 스튜.','일반 목록의 육류 스튜와 개별 문서의 세 가지 육류 조리 예.','설명된 배합은 세 가지 고기를 함께 쓴다. 넓은 음식 이름의 모든 배합에서 소와 돼지가 반드시 함께 쓰이는지는 미확인.',[
 ['germanList','고기·채소를 함께 끓이는 요리의 정의.',['meat','vegetables']],
 ['pichel','명명된 고기, 육수, 보통 채소 및 일부 조리법의 양파·마늘.',[...t([['beef','소고기'],['pork','돼지고기'],['mutton','양고기'],['meat broth','고기 육수'],['potato','감자'],['carrot','당근'],['parsley root','파슬리 뿌리'],['cabbage','양배추'],['leek','리크']]),...o([['onion','양파'],['garlic','마늘']])]]],[[land,'core','meat'],['P001','possible','pork'],['P002','possible','beef'],['P008','possible','leek']],'P003'),
 german('WP7_EU_061','Eierkuchen','베를린·독일 동부 등에서 쓰는 팬케이크 이름.','달걀과 가루로 팬에 부치는 에이어쿠헨의 현대 조리형과 문서에 기록된 옛 조리 지방.','우유 대신 식물성 음료·맥주·물을 쓰기도 한다. 역사적 베이컨 부침은 해당 조리형에 한정되며 어떤 짭짤한 속도 일괄 육류로 보지 않았다.',[
 ['germanList','단맛이나 짭짤한 속을 별도로 넣기도 한다.',['savoury fillings',...o([['sweet filling','단맛 속재료']])]],
 ['eier','정의·기본 반죽·대체 액체·옛 부침 설명.',[...c([['egg','달걀'],['flour','가루']]),...t([['wheat flour','밀가루'],['milk','우유']]),...v([['cream','크림'],['buttermilk','버터밀크'],['plant milk','식물성 음료'],['beer','맥주'],['mineral water','광천수'],['butter','버터'],['sugar','설탕'],['salt','소금'],['lemon zest','레몬 껍질'],['orange zest','오렌지 껍질'],['bacon','베이컨'],['cinnamon','계피']])]]], [['E001 E003','core','egg'],['E002 E005 P001','possible','bacon'],['E004','possible','milk']],'P002 P003 P008'),
 german('WP7_EU_062','Eisbein','베를린과 독일 북부의 염지 족발 요리.','돼지 다리 관절 부위를 염지·가열해 내는 아이스바인.','염지액의 상세 배합은 기재되지 않았다. 완두 퓌레·절인 양배추·감자는 곁들임이다.',[
 ['eis','도입부의 염지한 돼지 관절과 해당 조리법.',['ham hock']]],[[pork,'core','ham hock']],'P002 P003 P008'),
 german('WP7_EU_063','Kassler','독일의 염지·가벼운 훈연 돼지고기.','Kassler 또는 Kasseler의 돼지고기형.','별도로 Kasseler-style이라 부르는 닭 요리는 이 ID의 축종에 합산하지 않았다. 감자·케일 및 사우어크라우트는 곁들임이다.',[
 ['kass','도입부의 돼지고기와 사용하는 절단 부위.',['pork',...v([['pork neck','돼지 목살'],['pork loin','돼지 등심'],['pork ribs','돼지 갈비'],['pork shoulder','돼지 어깨살'],['pork belly','돼지 삼겹살']])]]],[[pork,'core','pork']],'P002 P003 P008'),
 german('WP7_EU_066','Mecklenburger Rippenbraten','독일 메클렌부르크 지역 겨울 음식.','1868년 자료와 독일 목록이 함께 명명한 사과·말린 자두·계피·럼·츠비바크 속의 돼지 구이.','다른 시기·다른 집의 속은 저장 과일에 따라 변한다. 바깥의 감자 경단과 적양배추, 츠비바크 제품별 달걀·유제품 배합은 별도다.',[
 ['ripp','Zubereitung의 부위와 역사적으로 명명된 속.',['pork','apple','prunes','cinnamon','rum','zwieback',...c([['pork belly','돼지 뱃살']])]]],[[pork,'core','pork']],'P002 P003 P008'),
 german('WP7_EU_068','Sahnehering','북부 독일 및 메클렌부르크 음식표의 크림 청어.','목록의 어린 청어·크림·양파형과 과일·피클을 더한 배합.','감자를 곁들인다. 네덜란드·스웨덴의 제공 방식 및 크림을 쓰지 않는 다른 청어 요리는 별도다.',[
 ['germanList','크림 양파 배합과 배 또는 사과 추가.',['herring','cream','onion','apple',...o([['pear','배']])]],
 ['matjes','크림 소스에 넣는 작은 피클의 가능한 배합.',o([['gherkin','피클 오이']])]],[[fish,'core','herring'],['P008','core','onion']],'E005 P001 P002'),
 german('WP7_EU_070','Muscheln Rheinischer Art','독일 라인란트의 홍합과 지역 백포도주 요리.','라인란트 백포도주·채소형의 홍합 조리.','북독일의 맥주·물·육수 대체형은 별도다. 버터는 곁들이는 빵에도 쓰이고, 여기서는 채소를 볶는 버터도 확인했다.',[
 ['germanList','명명된 홍합·와인·채소형.',['mussels','wine','vegetables']],
 ['muscheln','백포도주에 볶은 향채를 넣는 라인식 조리, 선택 양념.',[...c([['white wine','백포도주'],['onion','양파'],['leek','리크'],['carrot','당근'],['celery','셀러리'],['butter','버터']]),...t([['salt','소금'],['peppercorn','통후추']]),...o([['bay leaf','월계수잎'],['allspice','올스파이스'],['cloves','정향'],['garlic','마늘']])]]],[[fish,'core','mussels'],['P008','core','onion']],'E005 P001 P002'),
 german('WP7_EU_071','Schwenker','독일 자를란트와 모젤 지역의 스테이크 명칭.','돼지고기를 양파·향신료에 재우는 목록의 전통 슈벵커.','같은 단어는 그릴·조리자도 뜻한다. 칠면조 변형은 별도다. 함께 굽는 소시지·마늘바게트·치즈는 본체 재료에 넣지 않았다.',[
 ['germanList','자를란트의 돼지고기·양파 재움형.',['pork','onion']],
 ['schwen','개별 문서의 부위와 녹색 허브 또는 붉은 파프리카 양념.',['pork neck','herbs','paprika'].map((raw,i)=>[raw,['돼지 목살','허브','파프리카 가루'][i],i===0?'core':'variant_only'])]],[[pork,'core','pork'],['P008','core','onion']],'P002 P003'),
 german('WP7_EU_072','Teichelmauke','독일 오버라우지츠 산지 전통 음식.','으깬 감자·삶은 쇠고기·국물 배합. 고기와 국물을 끓일 때 쓰이는 재료를 대조했다.','사우어크라우트는 완성 접시에 함께 내는 구성이다. 향채의 구체 조합과 감자 퓌레의 유제품 여부는 각 집에서 다를 수 있다.',[
 ['teich','정의·조리 절의 구성과 국물 양념.',['mashed potatoes','bouillon','beef',...t([['sauerkraut','사우어크라우트'],['marrow bones','골수뼈'],['soup vegetables','수프용 향채'],['bay leaf','월계수잎'],['salt','소금'],['pepper','후추']])]],
 ['greens','이 국물에 직접 명시된 Suppengrün의 흔한 구성. 배합에 따라 파류를 사용한다.',v([['leek','리크'],['onion','양파']])]],[[beef,'core','beef'],['P008','possible','leek']],'P001 P003'),
 german('WP7_EU_074','Thüringer Rostbrätel','독일 튀링겐 지역 축제의 돼지구이.','돼지 목살의 전통 맥주·겨자·양파 재움형.','그릴에 바르는 베이컨은 굽는 보조재다. 일반 맥주나 겨자 제품의 모든 하위 성분은 미확인.',[
 ['rost','정의와 traditionelle Vorbereitung의 목살·맥주·향신채.',['pork','onion','beer','mustard',...c([['pork neck','돼지 목살'],['garlic','마늘']]),...t([['caraway','캐러웨이'],['marjoram','마조람'],['salt','소금'],['black pepper','후추']]),...v([['bacon (grill grease)','불판에 바르는 베이컨']])]]],[[pork,'core','pork'],['P008','core','onion']],'P002 P003'),
 german('WP7_EU_076','Hendl','바이에른 등 독일의 구운 닭 메뉴와 판매 문맥.','후추와 향신료를 입힌 통닭 구이.','다른 향신료의 종류와 조리용 유지 원료는 미확인이다. 튀김옷을 입힌 오스트리아 Backhendl은 별도다.',[
 ['germanList','독일·바이에른 구이 행의 통닭과 후추, 이름을 특정하지 않은 향신료.',['chicken','pepper',...t([['seasoning (unspecified)','다른 향신료(종류 미상)']])]]],[[land,'core','chicken']],'P001 P002 P003 P008',{refs:['germanList','hendl']}),
 german('WP7_EU_077','Hasenpfeffer','독일의 토끼고기 스튜와 향신 과자 배합.','목록의 토끼고기형, 양파 및 와인·식초에 재워 조리는 요리.','개별 문서는 산토끼도 허용한다. 네덜란드의 케이크와 독일의 페퍼뉘세를 구분했다. 과자 제품별 배합은 미확인.',[
 ['germanList','해당 지역 목록에 명명된 토끼고기형.',['rabbit']],
 ['hasen','도입부의 양파, 와인과 식초, 독일에서 사용하는 향신 과자.',[...c([['onion','양파'],['wine','와인'],['vinegar','식초']]),...t([['Pfeffernüsse','페퍼뉘세 향신 과자']])]]],[[land,'core','rabbit'],['P008','core','onion']],'P001 P002 P003'),
 german('WP7_EU_080','Saure Zipfel','독일 프랑켄·오버팔츠 지역 음식.','브라트부르스트를 양파·식초 국물에서 익히는 사우레 치펠.', '브라트부르스트의 고기 종류는 배합에 따라 다르다. 빵·프레첼은 곁들임이다.',[
 ['zipfel','기본 재료와 국물의 양념·선택 향신료.',['Bratwurst','onion','vinegar',...t([['white wine','백포도주'],['salt','소금'],['sugar','설탕']]),...o([['bay leaf','월계수잎'],['peppercorn','통후추'],['cloves','정향'],['juniper berries','주니퍼 열매'],['soup vegetables','수프용 향채']])]],
 ['brat','명명된 육류 소시지의 일반 돼지·소·송아지 배합과 지역 향신료.',v([['pork','돼지고기'],['beef','소고기'],['veal','송아지고기'],['marjoram','마조람']])]],[[land,'core','Bratwurst'],['P001','possible','pork'],['P002','possible','beef'],['P008','core','onion']],'P003'),
 german('WP7_EU_081','Schäufele','독일 프랑켄·바덴의 어깨 구이와 지역 목록.','기존 독일 목록의 돼지고기 또는 양고기 어깨형 및 명명된 돼지고기 지역 조리형.','개별 문서의 프랑켄·바덴식은 돼지고기다. 양고기는 기존 목록의 대안이며 두 지역형에 곧바로 적용할 근거가 없다.',[
 ['germanList','프랑켄 지역 행의 명시된 돼지 또는 양 어깨 대안, 소스에 사용되는 일부 향신료.',['pork','lamb',...v([['meat broth','고기 육수'],['dark beer','흑맥주'],['Lebkuchen spices','렙쿠헨 향신료']])]],
 ['schauf','프랑켄 구이 및 바덴식 돼지고기형 양념과 액체.',v([['pork rind','돼지껍데기'],['salt','소금'],['pepper','후추'],['caraway','캐러웨이'],['root vegetables','뿌리채소'],['onion','양파'],['beer','맥주'],['water','물'],['white wine','백포도주'],['vinegar','식초'],['bay leaf','월계수잎'],['cloves','정향']])]],[[land,'required_any_of','pork','lamb'],['P001','possible','pork'],['P008','possible','onion']],'P002 P003')
];
