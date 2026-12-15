import json,re,unicodedata
from pathlib import Path
R=Path(__file__).parent
rows=[]
def a(c,n,k,s,p,desc,items,cat='savory',related=None,notes=None):
 rows.append(dict(country=c,name=n,ko=k,source=s,locator=p,description=desc,items=items,categories=cat.split(','),related=related,notes=notes or []))
# Ingredient notation raw English|Korean|navigation group|presence|role|form. Defaults are core/main/as named.
a('MA','Beboush','베부슈',1,'Soups, P97','향신료 국물에 달팽이를 끓인 수프.','snails|달팽이|molluscs;broth|국물|mixed_or_unspecified;cumin|쿠민|herbs_and_spices;coriander|고수(형태 미명시)|herbs_and_spices;mint|민트|herbs_and_spices','soup')
a('MA','Khobz (Moroccan bread)','크브즈',1,'Main dishes, P91','모로코에서 주로 듀럼밀 세몰리나로 만드는 빵.','durum wheat semolina|듀럼밀 세몰리나|grains_and_starches|typical','bread',notes=['본문은 다른 통곡·흰가루 빵도 언급하므로 곡종을 모든 khobz의 필수 성분으로 고정하지 않음'])
a('MA',"G\'did",'그디드',1,'Main dishes, P92','소금에 절여 보존하는 양고기.','sheep meat|양고기|meat;salt|소금|other','preserved_meat',related=('WP_D927','related_preservation','Khlea와 함께 별도 이름으로 제시된 보존육. 같은 음식의 별칭으로 합치지 않음'))
a('MA','Jowhara','조하라',1,'Desserts, P103','튀긴 와르카, 크림, 구운 아몬드 조각의 페스 디저트.','waraq pastry|와르카 페이스트리|mixed_or_unspecified||main|fried;cream|크림|dairy;almond slices|아몬드 조각|nuts_and_seeds||garnish|toasted','dessert',related=('WP_D110','named_dessert_variant','목록은 Pastilla with milk라는 관련 이름을 제시함. 기존 고기/생선 pastilla와 구성 구별'))
a('MA','Chermoula','셰르물라',9,'Charmoula row, P105','허브·기름·레몬·마늘·쿠민 등을 쓰는 마리네이드.','herbs|허브|herbs_and_spices|typical;oil|기름|fats_and_oils|typical;lemon juice|레몬즙|fruits|typical;pickled lemons|절인 레몬|fruits|typical;garlic|마늘|vegetables|typical;cumin|쿠민|herbs_and_spices|typical;salt|소금|other|typical','sauce')
a('MA','Limun bel-Qerfa','리문 벨케르파',9,'Dessert named row, P116','오렌지와 계피로 구성된 명명 디저트.','oranges|오렌지|fruits;cinnamon|계피|herbs_and_spices','fruit,dessert',notes=['원문 병기 khayezzou mahekouk(carrotte)는 주재료 설명과 모호하여 동의어로 등록하지 않음'])
a('ET','Bäyaynätu','베야이네투',2,'Lead caption, P2','인제라와 여러 종류의 와트를 담은 식사.','injera|인제라|mixed_or_unspecified;wat stews|와트 스튜들|mixed_or_unspecified','platter',notes=['스튜 종류·세부 재료 미정. 채식 세트로 자동 해석하지 않음'])
a('ET','Timatim salad','티마팀 샐러드',2,'Salads, P37','토마토를 쓰는 흔한 샐러드.','tomato|토마토|vegetables','salad',notes=['양념·조리유 미기재'])
a('ET',"Dinich'na caroht wat",'디니치나 카로트 와트',2,'Wat, P27','감자와 당근 스튜로 풀이되는 명명 와트.','potatoes|감자|vegetables;carrots|당근|vegetables','stew,vegetables',notes=['다른 와트의 기름·양념을 해당 구성에 일괄 상속하지 않음'])
a('ET','Ayibe','아이베',2,'Gurage dishes / Ayibe, P89','버터밀크 커드로 만든 부드럽고 부스러지는 치즈 곁들임. 따로 낼 때 향신료를 섞기도 한다.','buttermilk curds|버터밀크 커드|dairy;spices|향신료|herbs_and_spices|typical','side',notes=['Ethnic dishes 절에는 출처 보강 요청 표지가 있음. 치즈 생산품 전체 배합 미확인'])
a('NG','Masa (Nigerian rice cake)','마사',3,'Rice-based P173–174; Breakfast P133','쌀 반죽을 발효시켜 틀에서 익히는 북부 음식. 요거트 또는 효모·설탕 방식이 제시된다.','rice|쌀|grains_and_starches;yogurt|요거트|dairy|variant_only;yeast|효모|other|variant_only;sugar|설탕|sweeteners|variant_only;onions|양파|vegetables|typical;spices|향신료|herbs_and_spices|typical','grain,breakfast',notes=['요거트 방식 OR 효모·설탕 방식. 방식별 전체 배합 미확인'])
a('NG','Sinasir','시나시르',3,'Breakfast P134','마사 쌀 반죽을 팬에 평평하게 익히는 하우사 음식.','prepared rice paste|쌀 반죽|grains_and_starches','grain,breakfast',related=('Masa (Nigerian rice cake)','named_child_variant','마사의 평평한 팬 조리형으로 본문이 이름과 조리 차이를 명시'))
a('NG','Alkubus','알쿠부스',3,'Breakfast P135','밀·가루·효모·물 반죽을 틀에서 찌는 빵.','wheat|밀|grains_and_starches;flour|가루(곡종 미명시)|grains_and_starches;yeast|효모|other;water|물|other','bread,breakfast')
a('NG','Ebiripo','에비리포',3,'Yam-based P118','코코얌을 갈아 소금·땅콩기름과 함께 잎에 싸 끓이는 요루바 레모 음식.','cocoyam|코코얌|vegetables;salt|소금|other;groundnut oil|땅콩기름|fats_and_oils','grain,side')
a('NG','Ikokore','이코코레',3,'Yam-based P119','물얌을 갈고 일부 덩어리를 남겨 고추·팜유·생선과 익히는 이제부 요리.','water yam|물얌|vegetables;pepper|고추 또는 후추(원문 pepper)|herbs_and_spices;palm oil|팜유|fats_and_oils;fish|생선(종 미명시)|fish;condiments|조미료(미명시)|mixed_or_unspecified','stew',related=('WP_D486','named_related_preparation','Asaro와 비슷하지만 원문이 water yam을 쓰는 별도 Ijebu 이름으로 구별'))
a('NG','Lafun','라푼',3,'Cassava-based P130','카사바로 만드는 밝은 빛깔의 반죽 음식.','cassava|카사바|vegetables','staple',related=('WP_D482','related_preparation','Amala와 비슷하지만 명명 카사바형. 별칭으로 자동 병합하지 않음'))
a('NG','Ogi','오기',3,'Breakfast P138','오기 또는 아카무로 불리는 옥수수 푸딩.','corn|옥수수|grains_and_starches','porridge,breakfast')
a('NG','Mosa','모사',3,'Breakfast P140','아주 익은 플랜테인 또는 옥수수에 달걀·고추·향신료를 쓰는 음식.','very ripe plantains|매우 익은 플랜테인|fruits|variant_only;corn|옥수수|grains_and_starches|variant_only;eggs|달걀|eggs;peppers|고추|herbs_and_spices;spices|향신료|herbs_and_spices','breakfast',notes=['플랜테인 OR 옥수수. 두 원료를 동시 필수로 처리하지 않음'])
a('NG','Kokoro','코코로',3,'Snacks P148','옥수수와 가리로 만드는 마른 튀김 간식.','corn|옥수수|grains_and_starches;garri|가리|mixed_or_unspecified','snack')
a('NG','Aadun','아둔',3,'Snacks P155','옥수수가루·고춧가루·팜유의 간식.','cornflour|옥수수가루|grains_and_starches;chilli pepper|고추|herbs_and_spices;palm oil|팜유|fats_and_oils','snack')
a('NG','Ojojo','오조조',3,'Snacks P157','간 물얌에 고추·양파·양념을 섞어 튀기는 요루바 음식.','water yam|물얌|vegetables;peppers|고추|herbs_and_spices;onions|양파|vegetables;seasoning|양념(미명시)|mixed_or_unspecified','fritter')
a('NG','Kuli-kuli','쿨리쿨리',3,'Snacks P147','간 땅콩으로 만드는 누페 간식.','ground peanuts|간 땅콩|legumes','snack')
a('GH','Tombrown','톰브라운',4,'Breakfast P60','볶은 옥수수로 만드는 아침 죽.','roasted maize|볶은 옥수수|grains_and_starches','porridge,breakfast')
a('GH','Kooko','코코',4,'Breakfast P60','발효 옥수수로 만드는 죽.','fermented maize|발효 옥수수|grains_and_starches','porridge,breakfast',related=('WP_D969','related_porridge','기존 Hausa koko와 달리 이 문단은 발효 옥수수 kooko로 명명; 동일 음식·별칭 여부 확정 안함'))
a('GH','Kosua ne meko','코수아 네 메코',4,'Street foods P75','달걀과 고추로 설명되는 길거리 음식.','eggs|달걀|eggs;pepper|고추 또는 후추(원문 pepper)|herbs_and_spices','snack')
a('GH','Kofi Brokeman','코피 브로크먼',4,'Street foods P73 and gallery P82','잘 익은 플랜테인을 숯불에 구워 땅콩과 파는 길거리 음식.','ripe plantain|익은 플랜테인|fruits||main|charcoal-roasted;groundnuts|땅콩|legumes||accompaniment','snack')
a('GH','Pinkaaso','핀카소',4,'Sweet foods P64','밀가루로 만드는 튀김 음식으로 열거된다.','wheat flour|밀가루|grains_and_starches','fritter',notes=['이 목록의 made from wheat flour 수식 범위가 모호할 수 있어 독립 문서 보강 전 음식 보류 후보로만 유지'])
a('GH','Dzowey','조웨이',4,'Sweet foods P64','땅콩으로 만드는 이름 있는 단 음식.','peanuts|땅콩|legumes','snack')
a('GH','Bankye krakro','방키에 크라크로',4,'Sweet foods P64','카사바로 만드는 튀김 음식.','cassava|카사바|vegetables','fritter')
a('GH','Emo dokonu','에모 도코누',4,'Sweet foods P66','찌거나 끓이는 음식으로 열거되는 쌀떡.','rice|쌀|grains_and_starches','rice_cake')
a('EG','Abbazeyya','아바제야',5,'History / Early Modern Egypt P36','렌틸 페이스트에 닭을 익히는 보존된 가문 요리.','chicken|닭고기|poultry;lentil paste|렌틸 페이스트|legumes','stew')
a('EG','Kersha','케르샤',5,'Dishes / Kersha row P125','트라이프를 익힌 스튜.','tripe|트라이프(동물종·위 부위 미명시)|meat','stew')
a('EG',"Rozz me'ammar",'로즈 메암마르',5,'Dishes / Rozz me‘ammar row P136','익힌 쌀에 우유·닭 육수 등을 넣고 오븐에서 굽는 요리.','cooked rice|익힌 쌀|grains_and_starches;milk|우유|dairy;chicken stock or broth|닭 육수|mixed_or_unspecified;butter|버터|dairy|optional;cream|크림|dairy|optional','rice',notes=['버터 OR 크림은 빈번한 추가 재료. 둘 모두 필수 아님'])
a('EG','Sabanekh','사바네크',5,'Dishes / Sabanekh row P137','시금치 스튜로 쌀을 곁들이며 소고기 추가는 필수가 아니다.','spinach|시금치|vegetables;rice|쌀|grains_and_starches|typical|accompaniment;beef|소고기|meat|optional','stew,vegetables')
a('EG','Sayadiya (Egyptian rice)','사야디야',5,'Dishes / Sayadiya row P138','토마토 페이스트와 양파로 쌀을 익히고 보통 생선튀김을 곁들이는 해안 요리.','rice|쌀|grains_and_starches;onion|양파|vegetables;tomato paste|토마토 페이스트|vegetables;fried fish|튀긴 생선|fish|typical|accompaniment','rice')
a('EG',"Shorbet 'ads",'쇼르베트 아드스',5,"Dishes / Shorbet 'ads row P142",'겨울에 전통적으로 먹는 렌틸 수프.','lentils|렌틸|legumes','soup')
a('EG','Qolqas','콜카스',5,'Dishes / Qolqas row P145','타로 뿌리를 근대 또는 토마토와 익히는 스튜.','taro root|타로 뿌리|vegetables;chard|근대|vegetables|variant_only;tomato|토마토|vegetables|variant_only','stew,vegetables',notes=['근대 OR 토마토'])
a('EG','Fakhfakhina','파크파키나',5,'Desserts / Fakhfakhina row P152','제철 과일과 과즙으로 만들고 아이스크림을 넣기도 하는 과일 샐러드.','seasonal fruits|제철 과일|fruits;fruit juices|과즙|fruits;ice cream|아이스크림|mixed_or_unspecified|typical','fruit,dessert')
a('EG','Ladida','라디다',5,'Desserts / Ladida row P159','코코넛 조각 위에 헤이즐넛을 얹은 전통 과자.','shredded coconut|잘게 썬 코코넛|fruits;hazelnuts|헤이즐넛|nuts_and_seeds||garnish','dessert')
a('EG','Masrooda','마스루다',5,'Desserts / Masrooda row P160','잘라 찐 반죽을 녹인 버터·설탕·견과·건포도에 적신 음식.','dough|반죽(배합 미명시)|mixed_or_unspecified;butter|버터|dairy;sugar|설탕|sweeteners;nuts|견과(종 미명시)|nuts_and_seeds;raisins|건포도|fruits','dessert')
a('ZA','Durban curry','더반 커리',6,'Meals / Indian P98','마살라를 쓰며 보통 양고기로 만드는 커리. 감자·당근은 추가될 수 있다.','masala|마살라|composite_sauces_and_seasonings;mutton or lamb|양고기(성체 또는 어린양)|meat|typical;cayenne pepper|카옌고추|herbs_and_spices|typical;paprika|파프리카 향신료|herbs_and_spices|typical;cinnamon|계피|herbs_and_spices|typical;cumin|쿠민|herbs_and_spices|typical;fennel|회향|herbs_and_spices|typical;potatoes|감자|vegetables|optional;carrots|당근|vegetables|optional','curry')
a('ZA','Cape Malay curry','케이프 말레이 커리',6,'Meals / Malay P102','순한 마살라와 여러 향신료를 쓰며 닭이 가장 흔한 커리.','mild masala|순한 마살라|composite_sauces_and_seasonings;chicken|닭고기|poultry|typical;cinnamon|계피|herbs_and_spices;ginger|생강|herbs_and_spices;cardamom|카르다몸|herbs_and_spices;cayenne pepper|카옌고추|herbs_and_spices;coriander|고수(형태 미명시)|herbs_and_spices;garlic|마늘|vegetables;turmeric|강황|herbs_and_spices;bay leaves|월계수 잎|herbs_and_spices;fenugreek|페누그릭|herbs_and_spices','curry')
a('ZA','Mqhavunyeko','므카부니에코',6,'Meals / Zulu, Xhosa and Sotho P111','젖은 옥수수와 콩을 섞는 음식.','wet corn|젖은 옥수수|grains_and_starches;beans|콩(종 미명시)|legumes','grain,legumes',notes=['기존 umngqusho·sigwaqani와의 지역 관계는 미확정. 자동 동의어 병합 안함'])
a('ZA','Umphokoqo','움포코코',6,'Meals P115','부스러지는 옥수수가루를 익힌 음식으로 phuthu라는 이름도 제시된다.','maize meal|옥수수가루|grains_and_starches','porridge',related=('WP_D993','related_component','기존 Umvubo의 dry pap와 관련되나 sour milk 혼합 구성과 구별'))
a('ZA','Hertzoggie','헤르초히',6,'Sweet P146','살구잼 속과 말린 코코넛 머랭 토핑이 있는 타르틀레트.','apricot jam|살구잼|mixed_or_unspecified||filling;dried coconut meringue|말린 코코넛 머랭|mixed_or_unspecified||garnish','dessert')
a('ZA','Mealie-bread','밀리브레드',6,'Sweet P152','스위트콘을 넣어 굽는 단 빵.','sweetcorn|스위트콘|grains_and_starches','bread')
a('ZA','Mosbolletjies','모스볼레키스',6,'Sweet P153','아니스와 포도즙 발효제를 쓰는 단 빵.','aniseed|아니스 씨|herbs_and_spices;grape juice leavening agent|포도즙 발효제|mixed_or_unspecified','bread')
a('ZA','Pampoenkoekies','팜푼쿠키스',6,'Sweet P154','호박으로 가루 일부 또는 전부를 대체한 호박튀김.','pumpkin|호박|vegetables;flour|가루(곡종 미명시)|grains_and_starches|optional','fritter')
a('ZA','Peppermint crisp tart','페퍼민트 크리스프 타르트',6,'Sweet P155','페퍼민트 크리스프 초콜릿·캐러멜 트리트·테니스 비스킷·크림의 냉장 타르트.','peppermint crisp chocolate|페퍼민트 크리스프 초콜릿|mixed_or_unspecified;caramel treat|캐러멜 트리트|mixed_or_unspecified;Tennis biscuits|테니스 비스킷|mixed_or_unspecified;fresh cream|생크림|dairy','dessert')
a('AU','Chiko Roll','치코롤',10,'Lead P8–9','양배추·보리·채소·소고기 속을 달걀·가루 피에 넣어 튀기는 간식.','cabbage|양배추|vegetables||filling;barley|보리|grains_and_starches||filling;carrot|당근|vegetables||filling;green beans|그린빈|legumes||filling;beef|소고기|meat||filling;beef tallow|우지|fats_and_oils||filling;wheat cereal|밀 곡물|grains_and_starches||filling;celery|셀러리|vegetables||filling;onion|양파|vegetables||filling;egg|달걀|eggs;flour|가루(곡종 미명시)|grains_and_starches;vegetable oil|식물성 기름|fats_and_oils|typical','snack',notes=['역사적 채식 제품 언급은 별도 변형; 현재 명시 기본형의 식재료만 구조화'])
a('AU','Boston bun','보스턴 번',11,'Infobox and lead P4–7','코코넛 아이싱을 두껍게 얹은 향신료 빵으로 호주·뉴질랜드에서 먹는다.','wheat flour|밀가루|grains_and_starches;raising agent|팽창제(미명시)|other;water|물|other|variant_only;milk|우유|dairy|variant_only;sugar|설탕|sweeteners;dried fruit|말린 과일|fruits|typical;spices|향신료|herbs_and_spices;coconut icing|코코넛 아이싱|mixed_or_unspecified||garnish;mashed potato|으깬 감자|vegetables|typical','bread',notes=['물 OR 우유. 뉴질랜드 Sally Lunn 표기는 영국 Sally Lunn bun과 문서가 구별한다'])
a('AU','Savoury toast','세이보리 토스트',14,'Lead P5 and preparation P9','빵에 달걀·베이컨·양파·치즈·소스 혼합물을 얹어 굽는 태즈메이니아 간식.','bread|빵|mixed_or_unspecified;beaten egg|푼 달걀|eggs|typical|garnish;bacon pieces|베이컨 조각|meat|typical|garnish;diced onion|깍둑 썬 양파|vegetables|typical|garnish;cheese|치즈|dairy|typical|garnish;tomato sauce|토마토 소스|composite_sauces_and_seasonings|typical|garnish;Worcestershire sauce|우스터소스|composite_sauces_and_seasonings|typical|garnish','bread,snack')
a('NZ','Hokey pokey ice cream','호키포키 아이스크림',16,'Lead P8–10','바닐라 아이스크림에 허니콤 토피 덩어리를 섞은 뉴질랜드·호주의 아이스크림.','vanilla ice cream|바닐라 아이스크림|mixed_or_unspecified;honeycomb toffee|허니콤 토피|mixed_or_unspecified','dessert',notes=['복합 아이스크림·토피의 미명시 하위 원료를 분해하지 않음'])
a('NZ','Pungapunga bread','풍아풍아 빵',8,'Māori cuisine / early history P16','말린 부들 화분으로 만드는 거친 무발효 빵.','dried Typha orientalis pollen|말린 Typha orientalis 화분|other','bread',notes=['과거 조리 기록. 현재 판매·검색 결과 미검증'])
a('NZ','Pork and pūhā','포크 앤 푸하',8,'Māori cuisine today P32','돼지고기와 푸하(sow thistle)를 함께 쓰는 마오리 음식.','pork|돼지고기|meat;pūhā (sow thistle)|푸하(sow thistle)|vegetables','meat,vegetables',related=('WP_D626','related_named_preparation','본문은 boil-up과 pork and pūhā를 두 음식으로 구별. 지역별 관계 미검증'))
a('BR','Aberém','아베렝',18,'Savoury dishes P7','옥수수 또는 쌀을 갈고 물에 불려 소금을 넣고 바나나 잎에서 익히는 바이아 음식.','corn|옥수수|grains_and_starches|variant_only;rice|쌀|grains_and_starches|variant_only;water|물|other;salt|소금|other','grain',notes=['옥수수 OR 쌀; 조리용 바나나 잎은 식용 성분으로 세지 않음'])
a('BR','Acaçá','아카사',18,'Savoury dishes P9','코코넛밀크와 쌀가루의 찐 죽.','coconut milk|코코넛밀크|fruits;rice flour|쌀가루|grains_and_starches','porridge')
a('BR','Bauru','바우루',18,'Savoury dishes P12','프렌치 번에 녹인 치즈·로스트비프·토마토·절인 오이를 넣은 샌드위치.','French bun|프렌치 번|mixed_or_unspecified;cheese|치즈|dairy||filling;mozzarella|모차렐라|dairy|typical|filling;roast beef|로스트비프|meat||filling;tomato|토마토|vegetables||filling;pickled cucumber|절인 오이|vegetables||filling','sandwich',notes=['모차렐라는 치즈의 흔한 하위 선택이며 별도 동시 추가 성분으로 합산하지 않음'])
a('BR','Bolacha sete-capas','볼라샤 세치카파스',18,'Savoury dishes P13','반죽 일곱 겹으로 만드는 과자.','wheat flour|밀가루|grains_and_starches;coconut milk|코코넛밀크|fruits;butter|버터|dairy|variant_only;margarine|마가린|mixed_or_unspecified|variant_only;hydrogenated vegetable fat|경화 식물성 지방|fats_and_oils','biscuit',notes=['버터 OR 마가린'])
a('BR','Cabeça de galo','카베사 지 갈루',18,'Savoury dishes P16','카사바가루·달걀·향신료 국물 요리. 토마토·양파는 추가될 수 있다.','cassava flour|카사바가루|grains_and_starches;eggs|달걀|eggs;spices|향신료|herbs_and_spices;pepper|고추 또는 후추(원문 pepper)|herbs_and_spices|typical;tomato|토마토|vegetables|optional;onion|양파|vegetables|optional','soup')
a('BR','Coxinha de farofa','코시냐 지 파로파',18,'Savoury dishes P22','닭고기 파로파를 파스테우 반죽으로 감싸는 라파의 간식.','chicken meat farofa|닭고기 파로파|mixed_or_unspecified||filling;pastel dough|파스테우 반죽|mixed_or_unspecified','snack',related=('WP_D540','named_regional_variant','Lapa의 명명형으로 일반 coxinha와 피·속 구성 설명 구별'))
a('BR','Ginga com tapioca','징가 콩 타피오카',18,'Savoury dishes P25','브라질 타피오카 안에 튀긴 생선을 넣는 나탈 음식.','fried fish|튀긴 생선|fish||filling;Brazilian tapioca|브라질 타피오카|mixed_or_unspecified','snack')
a('BR','Biscoito de polvilho','비스코이투 지 폴빌류',18,'Side dishes P68','마니옥 가루로 만드는 바삭한 짭짤한 간식.','manioc flour|마니옥가루|grains_and_starches','biscuit')
a('BR','Carne-de-sol','카르니 지 소우',18,'Main dishes P76','소고기를 강하게 소금에 절여 하루나 이틀 햇볕에서 보존하는 북동부 음식.','beef|소고기|meat;salt|소금|other','preserved_meat')
a('BR','Mocotó','모코토',18,'Main dishes P85','소 발을 콩·채소와 끓인 음식.','cow feet|소 발|meat;beans|콩(종 미명시)|legumes;vegetables|채소(종 미명시)|vegetables','stew')
a('BR','Chouriço doce','쇼리수 도시',18,'Main dishes P78','돼지 피·단맛 원료·캐슈너트·향신료의 소시지.','pig blood|돼지 피|meat;brown sugar|갈색 설탕|sweeteners|variant_only;honey|꿀|sweeteners|variant_only;cashew nuts|캐슈너트|nuts_and_seeds;spices|향신료|herbs_and_spices','sausage',notes=['갈색 설탕 OR 꿀'])
a('PE','Adobo de chancho','아도보 데 찬초',19,'Dishes P5','돼지고기에 고추·마늘·양파·식초·소금을 쓰는 음식.','pork|돼지고기|meat;pepper|고추 또는 후추(원문 pepper)|herbs_and_spices;ground garlic|간 마늘|vegetables;onion|양파|vegetables;vinegar|식초|composite_sauces_and_seasonings;salt|소금|other','meat')
a('PE','Choclo con queso','초클로 콘 케소',19,'Dishes P45','부드러운 옥수수를 삶아 생치즈와 낸다.','corn|옥수수|grains_and_starches||main|boiled;fresh cheese|생치즈|dairy||accompaniment','side')
a('PE','Choros a la chalaca','초로스 아 라 찰라카',19,'Dishes P47','홍합 위에 양파·아히를 얹고 키라임즙으로 간한 음식.','mussels|홍합|molluscs;onions|양파|vegetables||garnish;aji hot pepper|아히고추|herbs_and_spices||garnish;key lime juice|키라임즙|fruits','seafood')
a('PE','Chuño cola','추뇨 콜라',19,'Dishes P49','소고기에 쌀·병아리콩·말린 감자를 넣는 수프.','beef|소고기|meat;rice|쌀|grains_and_starches;garbanzo beans|병아리콩|legumes;dehydrated potatoes|말린 감자|vegetables','soup')
a('PE','Escribano','에스크리바노',19,'Dishes P62','로코토·식초·기름·토마토·파슬리를 쓰는 감자 샐러드.','potato|감자|vegetables;rocoto|로코토고추|herbs_and_spices;vinegar|식초|composite_sauces_and_seasonings;oil|기름(종 미명시)|fats_and_oils;tomatoes|토마토|vegetables;parsley|파슬리|herbs_and_spices','salad')
a('PE','Frejoles a la trujillana','프레홀레스 아 라 트루히야나',19,'Dishes P63','검은콩에 참깨·미라솔고추를 쓰는 음식.','black beans|검은콩|legumes;sesame seed|참깨|nuts_and_seeds;mirasol chili peppers|미라솔고추|herbs_and_spices','legumes')
a('PE','Inchicapi','인치카피',19,'Dishes P67','땅콩·고수·카사바를 넣은 닭 수프.','chicken|닭고기|poultry;peanuts|땅콩|legumes;cilantro|고수 잎|herbs_and_spices;yucca cassava|카사바|vegetables','soup')
a('PE','Inchicucho','인치쿠초',19,'Dishes P68','옥수수·땅콩·아히고추를 쓰는 음식.','corn|옥수수|grains_and_starches;peanuts|땅콩|legumes;aji hot pepper|아히고추|herbs_and_spices','side')
a('PE','Kapchi','카프치',19,'Dishes P74','리마콩 또는 버섯에 감자·우유·달걀·치즈를 넣는 수프.','lima beans|리마콩|legumes|variant_only;mushrooms|버섯|fungi|variant_only;potatoes|감자|vegetables;milk|우유|dairy;eggs|달걀|eggs;cheese|치즈|dairy','soup',notes=['리마콩 OR 버섯'])
a('PE','Locro de zapallo','로크로 데 사파요',19,'Dishes P78','호박을 으깨 옥수수·치즈·노란감자·와카타이와 만드는 음식.','squash|호박|vegetables;corn|옥수수|grains_and_starches;cheese|치즈|dairy;yellow potatoes|노란 감자|vegetables;huacatay|와카타이|herbs_and_spices','vegetables',related=('WP_D131','named_regional_variant','광역 Locro와 명명 호박형의 구성 구별. 별도 추첨권 자동 부여 안함'))
a('PE','Patachi','파타치',19,'Dishes P97','밀·콩·베이컨·소고기·민트의 수프.','wheat|밀|grains_and_starches;beans|콩(종 미명시)|legumes;bacon|베이컨|meat;beef|소고기|meat;mint|민트|herbs_and_spices','soup')
a('PE','Patarashca','파타라슈카',19,'Dishes P98','바나나 잎에 싸서 불에 굽는 생선 요리.','fish|생선(종 미명시)|fish','seafood',notes=['바나나 잎은 조리 포장으로 성분에 넣지 않음'])
a('AR','Chimichurri (Argentine preparation)','치미추리',20,'Typical foods P52','허브·마늘·식초·아히 몰리도를 쓰는 아사도 소스.','herbs|허브|herbs_and_spices;garlic|마늘|vegetables;vinegar|식초|composite_sauces_and_seasonings;ají molido|아히 몰리도|herbs_and_spices','sauce')
a('AR','Fosforito','포스포리토',20,'Typical foods P58','퍼프페이스트리를 빵처럼 써 햄·치즈를 채운 샌드위치.','puff pastry|퍼프페이스트리|mixed_or_unspecified;ham|햄|meat||filling;cheese|치즈|dairy||filling','sandwich')
a('AR','Colchón de arvejas','콜촌 데 아르베하스',20,'Typical short-order dishes P121','완두콩으로 만드는 오믈렛.','peas|완두콩|legumes;omelette|오믈렛(배합 미명시)|mixed_or_unspecified','eggs,vegetables',notes=['오믈렛 명칭만으로 달걀 외 배합을 추가하지 않음; 달걀도 별도 원문 원료 진술 전 분해하지 않음'])
a('AR','Picada','피카다',20,'Typical short-order dishes P123','치즈·살라메·절인 올리브·감자튀김·땅콩 등을 담는 모둠.','cheese|치즈|dairy|typical;salame|살라메|mixed_or_unspecified|typical;olives in brine|소금물 절인 올리브|fruits|typical;French fries|감자튀김|mixed_or_unspecified|typical;peanuts|땅콩|legumes|typical','platter')
a('AR','Curanto (Patagonian preparation)','쿠란토',20,'Patagonia P104','뜨거운 돌과 잎으로 여러 육류·감자·과일 등을 익히는 파타고니아 조리.','beef|소고기|meat|optional;lamb|어린양고기|meat|optional;pork|돼지고기|meat|optional;chicken|닭고기|poultry|optional;Argentine chorizos|아르헨티나 초리소|mixed_or_unspecified|optional;potatoes|감자|vegetables|optional;sweet potatoes|고구마|vegetables|optional;apples|사과|fruits|optional;squashes|호박|vegetables|optional;cheese|치즈|dairy|optional;cream|크림|dairy|optional;peas|완두콩|legumes|optional','platter',notes=['원문 ingredients vary, may include. 개별 성분 필수/전체 동시 포함으로 해석 안함'])
a('AR','Mbeju','음베주',24,'Infobox P5; Ingredients P17; Argentine cuisine P94 for serving association','카사바 전분·옥수수가루·지방·치즈·우유로 만드는 납작한 케이크.','cassava starch|카사바전분|grains_and_starches;corn flour|옥수수가루|grains_and_starches;pork fat|돼지 지방|fats_and_oils;salt|소금|other;fresh cheese|생치즈|dairy;milk|우유|dairy','bread',notes=['구성은 일반 전통 mbeju의 부분 설명. 아르헨티나 문서는 지역 음식명으로만 연결하므로 현지 모든 조리의 배합으로 확정하지 않음','재료 절에 citation needed 표시. 현지 배합 검증 미완'])
a('AR','Sopa paraguaya','소파 파라과야',25,'Lead P8 and traditional ingredients P18; Argentine cuisine P94','옥수수가루·치즈·양파·유제품을 쓰는 짭짤한 케이크.','corn flour|옥수수가루|grains_and_starches;cheese|치즈|dairy;onion|양파|vegetables;milk|우유|dairy|variant_only;whey|유청|dairy|variant_only','bread',notes=['우유 OR 유청. 일반 명명 음식 구성과 아르헨티나 북동부 제공 연결을 분리'])
a('AR','Chipa guasu','치파 과수',26,'Lead P8 and variant P15; Argentine cuisine P94','옥수수 알·양파·파라과이 치즈를 쓰는 치파 계열 케이크.','maize kernels|옥수수 알|grains_and_starches;onions|양파|vegetables;Paraguayan cheese|파라과이 치즈|dairy;milk|우유|dairy|typical;eggs|달걀|eggs|optional','grain',related=('WP_D1038','named_child_variant','명명 치파 계열이지만 전분빵과 옥수수알 케이크를 구별'),notes=['달걀 없는 변형이 명시되어 달걀은 필수 아님. 아르헨티나 지역 제공과 일반 구성은 별도 근거'])
a('US','Senate bean soup','세네이트 빈 수프',28,'Lead P7–9','네이비빈·햄 호크·양파를 쓰는 미국 상원 식당 수프.','navy beans|네이비빈|legumes;ham hocks|햄 호크|meat;onion|양파|vegetables','soup')
a('US','Boston baked beans','보스턴 베이크드 빈스',29,'Lead P13; regional preparations P20–21','당밀로 단맛을 내는 베이크드빈스. 소금절임 돼지고기·베이컨 사용형과 무첨가형이 있다.','beans|콩|legumes;molasses|당밀|sweeteners;salt pork|소금절임 돼지고기|meat|optional;bacon|베이컨|meat|optional','legumes',notes=['돼지고기/베이컨을 넣지 않는 전통도 본문에 명시. 모든 Boston baked beans에 육류 필수 판정 안함'])
a('US','Sagamité','사가미테',31,'Lead P4; Caddo serving P5–6','호미니·옥수수가루·옥수수 중 하나와 동물성 지방을 쓰는 스튜. 아칸소의 카도 제공 기록이 있다.','hominy|호미니|grains_and_starches|variant_only;cornmeal|옥수수가루|grains_and_starches|variant_only;Indian corn|옥수수|grains_and_starches|variant_only;animal fat|동물성 지방|fats_and_oils;beans|콩|legumes|optional;vegetables|채소|vegetables|optional','stew',notes=['호미니 OR 옥수수가루 OR 옥수수. 원문 Native American만으로 국가를 배정하지 않고 Arkansas 제공 문단을 연결'])
a('US','Grits','그리츠',32,'Lead P15; Preparation P25','거칠게 간 말린 옥수수 또는 호미니를 물 또는 우유에 익히는 죽.','coarsely ground dried corn|거칠게 간 말린 옥수수|grains_and_starches|variant_only;hominy|호미니|grains_and_starches|variant_only;water|물|other|variant_only;milk|우유|dairy|variant_only','porridge,breakfast',related=('WP_D1054','component_of','새우와 함께 낸 shrimp and grits 전체와 죽 자체를 구별'))
a('US','Hash browns','해시브라운',33,'Lead P9 and history P18','가늘게 썬 감자를 노릇하게 튀기는 미국 아침 음식.','potatoes|감자|vegetables','potato,breakfast',notes=['역사적 버터 조리와 달걀·가루를 넣는 다른 감자전 설명을 일반 해시브라운 필수 성분으로 옮기지 않음'])
a('US','Goetta','괴타',35,'Lead P17','고기와 스틸컷 귀리·향신료를 쓰는 신시내티의 소시지 또는 무시.','ground pork|간 돼지고기|meat|variant_only;sausage|소시지|mixed_or_unspecified|variant_only;beef|소고기|meat|variant_only;steel-cut oats|스틸컷 귀리|grains_and_starches;spices|향신료|herbs_and_spices','meat,grain',notes=['간 돼지고기 OR 소시지+소고기. 모든 육류 대안을 각각 동시 필수 처리하지 않음'])
a('US','Scrapple','스크래플',36,'Lead P11–13; variants P17','돼지고기 자투리·옥수수가루·밀가루·향신료를 섞는 전통 조리형.','pork scraps and trimmings|돼지고기 자투리|meat;cornmeal|옥수수가루|grains_and_starches;wheat flour|밀가루|grains_and_starches;spices|향신료|herbs_and_spices;buckwheat flour|메밀가루|grains_and_starches|typical','meat,grain',notes=['구성은 본문의 전통 돼지고기형. 별도 소고기·칠면조 제품형은 포함 안함'])
a('US','Chicken and dumplings','치킨 앤 덤플링스',37,'Lead P11–12','삶은 닭의 국물에 가루·쇼트닝·액체 반죽의 덤플링을 끓이는 음식.','chicken|닭고기|poultry;water|물|other;chicken broth|닭 육수|mixed_or_unspecified;flour|가루(곡종 미명시)|grains_and_starches;shortening|쇼트닝|fats_and_oils;dumpling liquid|덤플링 액체(물·우유·버터밀크·닭육수 선택)|mixed_or_unspecified','soup',notes=['반죽 액체의 물 OR 우유 OR 버터밀크 OR 닭 육수는 미분해 선택 진술. 유제품을 필수로 판단하지 않음'])
a('US','Beaten biscuit','비튼 비스킷',38,'Lead P8; Preparation P11','가루·소금·설탕·라드·찬물 반죽을 두드린 뒤 굽는 전통 비스킷.','flour|가루(곡종 미명시)|grains_and_starches;salt|소금|other;sugar|설탕|sweeteners;lard|라드|fats_and_oils;cold water|찬물|other;baking powder|베이킹파우더|other|optional','bread',notes=['구성 범위는 문서가 설명한 원래 반죽. 모든 현대 제품의 배합으로 확장 안함'])
a('US','Anadama bread','아나다마 브레드',39,'Lead P8','밀가루·옥수수가루·당밀을 쓰는 뉴잉글랜드 효모빵. 호밀가루를 넣기도 한다.','wheat flour|밀가루|grains_and_starches;cornmeal|옥수수가루|grains_and_starches;molasses|당밀|sweeteners;rye flour|호밀가루|grains_and_starches|optional','bread')
a('MX','Sopa de fideo','소파 데 피데오',40,'Lead P3; Spain/Mexico preparation P6','가는 면을 갈색으로 볶은 뒤 육수에 끓이는 수프.','thin noodles|가는 면|mixed_or_unspecified;stock|육수(종 미명시)|mixed_or_unspecified;bell pepper|피망|vegetables|typical;onion|양파|vegetables|typical;garlic|마늘|vegetables|typical;tomatoes|토마토|vegetables|typical;tomato sauce|토마토 소스|composite_sauces_and_seasonings|typical;chicken|닭고기|poultry|typical','soup',notes=['본문의 스페인/멕시코 조리만 범위. 필리핀 문단의 우유·햄 등을 섞지 않음'])
a('MX','Arroz rojo','아로스 로호',47,'Lead P7–8; Preparation P15–16','흰쌀에 토마토·마늘·양파와 육수를 넣어 익히는 멕시코 곁들임.','white rice|흰쌀|grains_and_starches;tomato|토마토|vegetables;garlic|마늘|vegetables;onion|양파|vegetables;chicken broth|닭 육수|mixed_or_unspecified|variant_only;vegetable stock|채소 육수|mixed_or_unspecified|variant_only;water and chicken soup flavoring|물과 닭수프 조미료|mixed_or_unspecified|variant_only;lard|라드|fats_and_oils|variant_only;cooking oil|조리유|fats_and_oils|variant_only','rice',notes=['육수 세 대안 OR, 지방의 라드 OR 조리유를 구별. 닭 육수·라드 필수 판정 안함'])
a('MX','Huevos motuleños','우에보스 모툴레뇨스',49,'Lead P9','토르티야 위 달걀에 검은콩·치즈를 함께 내는 모툴의 아침 음식.','eggs|달걀|eggs;tortillas|토르티야|mixed_or_unspecified;black beans|검은콩|legumes;cheese|치즈|dairy;ham|햄|meat|optional;peas|완두콩|legumes|optional;plantains|플랜테인|fruits|optional;hot sauce|핫소스|composite_sauces_and_seasonings|optional','breakfast')
a('MX','Corunda','코룬다',50,'Lead P8–9','삼각형 또는 둥글게 싼 미초아칸 타말형. 흔한 반죽은 옥수수 마사·소금·라드·물이다.','corn masa|옥수수 마사|grains_and_starches|typical;salt|소금|other|typical;lard|라드|fats_and_oils|typical;water|물|other|typical;Mexican crema|멕시코 크레마|dairy|typical|accompaniment;red salsa|붉은 살사|composite_sauces_and_seasonings|typical|accompaniment','grain',related=('WP_D126','named_child_variant','기존 tamale 군과 명명 미초아칸형의 형태·구성 구별'),notes=['usually made로 기재된 반죽을 모든 corunda의 필수 성분으로 승격하지 않음'])
a('MX','Uchepo','우체포',51,'Lead P3–5','어린 옥수수로 만드는 부드럽고 단맛 나는 타말형.','tender maize|어린 옥수수|grains_and_starches;green tomatillo salsa|초록 토마티요 살사|composite_sauces_and_seasonings|optional|accompaniment;cooked tomato|익힌 토마토|vegetables|optional|accompaniment;fresh cheese|생치즈|dairy|optional|accompaniment;sour cream|사워크림|dairy|optional|accompaniment;sweetened condensed milk|가당연유|dairy|variant_only|garnish','grain',related=('WP_D126','named_child_variant','본문 명명 tender-maize tamal. 일반 tamale와 별칭만 바꾼 항목으로 다루지 않고 자식 조리형으로 연결'),notes=['곁들임들 OR·생략 가능; 디저트형의 연유는 variant_only','문서의 추가 출처 필요 표지 보존'])
a('MX','Sopa tarasca','소파 타라스카',52,'Lead and preparation P14–15','구운 토마토·양파·마늘에 에파소테로 익힌 콩 소스를 넣는 미초아칸 수프.','jitomates|토마토|vegetables;cebolla|양파|vegetables;ajo|마늘|vegetables;frijoles|콩(종 미명시)|legumes;epazote|에파소테|herbs_and_spices;tortillas|토르티야|mixed_or_unspecified||garnish;chile pasilla|파시야고추|herbs_and_spices|variant_only|garnish;chile ancho|안초고추|herbs_and_spices|variant_only|garnish;crema|크림|dairy|optional|garnish;queso Cotija|코티하 치즈|dairy|optional|garnish;aguacate|아보카도|fruits|optional|garnish','soup',notes=['스페인어를 한국어로 요약. pasilla OR ancho; opcionales는 크림·치즈·아보카도까지 보수적으로 적용'])
a('MX','Frijoles charros','프리홀레스 차로스',56,'Lead P2','핀토빈을 양파·마늘·베이컨과 끓이는 멕시코 콩 요리.','pinto beans|핀토빈|legumes;onion|양파|vegetables;garlic|마늘|vegetables;bacon|베이컨|meat;chili peppers|고추|herbs_and_spices|typical;tomatoes|토마토|vegetables|typical;cilantro|고수 잎|herbs_and_spices|typical;ham|햄|meat|typical;sausage|소시지|mixed_or_unspecified|typical','legumes,stew')
a('MX','Rajas con crema','라하스 콘 크레마',57,'Lead and preparation P2–3','구운 포블라노고추를 양파와 볶고 크림에 익힌 음식.','poblano pepper|포블라노고추|herbs_and_spices;onions|양파|vegetables;cream|크림|dairy;chicken broth|닭 육수|mixed_or_unspecified|optional;corn kernels|옥수수 알|grains_and_starches|optional;garlic|마늘|vegetables|optional;cheese|치즈|dairy|optional','vegetables')
a('MX','Sonoran hot dog','소노란 핫도그',21,'Street food P60','프랑크푸르트 소시지를 베이컨으로 싸 튀겨 볼리요형 번에 넣는 핫도그.','frankfurter|프랑크푸르트 소시지|mixed_or_unspecified;bacon|베이컨|meat;bolillo-style bun|볼리요형 번|mixed_or_unspecified;pinto beans|핀토빈|legumes|typical|garnish;tomatoes|토마토|vegetables|typical|garnish;onions|양파|vegetables|typical|garnish;jalapeño peppers|할라페뇨고추|herbs_and_spices|typical|garnish','sandwich')
# Final scope corrections after semantic review; original baseline files are never written.
rows=[r for r in rows if r['name'] not in ['Pinkaaso','Dzowey']]
for r in rows:
 if r['name']=='Masa (Nigerian rice cake)':r['locator']='Rice-based web lines 173–174; Breakfast P133'
 if r['name']=='Umphokoqo':r['related']=('WP_D994',r['related'][1],r['related'][2])
 if r['name']=='Coxinha de farofa':r['related']=('WP_D545',r['related'][1],r['related'][2])
 if r['name']=='Locro de zapallo':r['related']=('WP_D136',r['related'][1],r['related'][2])
 if r['name']=='Chipa guasu':r['related']=('WP_D1046',r['related'][1],r['related'][2])
 if r['name']=='Cape Malay curry':
  r['items']=';'.join(x if i==0 or '|typical' in x else x+'|typical' for i,x in enumerate(r['items'].split(';')))
 # This row says commonly; do not manufacture a universal egg/ham exclusion.
 if r['name']=='Fosforito':pass

base=json.loads((R.parent/'위키백과 음식 3차 다양성 확장/food_catalog.json').read_text())
audit=json.loads((R.parent/'위키백과 음식 정확성 재검토/audit_catalog.json').read_text())
options=json.loads((R.parent/'음식 룰렛 식이 규칙과 데이터/option_catalog.json').read_text())
evals=json.loads((R.parent/'위키백과 음식 3차 다양성 확장/dietary_evaluations.json').read_text())
profiles={x['option_id']:x for x in evals['reference_profiles'] if x['reference_profile_id'].startswith('REF_') and x['reference_profile_id'].endswith('_v1')}
manifest={x['n']:x for x in json.loads((R/'other_manifest.json').read_text())}
observations=json.loads((R/'other_observations.json').read_text()); obyn={int(o['observation_id'].split('_O')[-1]):o for o in observations}
countries={'MA':'모로코','ET':'에티오피아','NG':'나이지리아','GH':'가나','EG':'이집트','ZA':'남아프리카공화국','MX':'멕시코','BR':'브라질','PE':'페루','AR':'아르헨티나','US':'미국','AU':'호주','NZ':'뉴질랜드'}
nav=['grains_and_starches','legumes','vegetables','fruits','nuts_and_seeds','fungi','meat','poultry','fish','crustaceans','molluscs','eggs','dairy','fats_and_oils','herbs_and_spices','sweeteners','beverages_and_alcohol','composite_sauces_and_seasonings','mixed_or_unspecified','other']
foods=[];evidence=[];staging=[];relations=[]
extra_countries={'Boston bun':['NZ'],'Hokey pokey ice cream':['AU'],'Arroz rojo':['US']}
extra_sources={'Jowhara':[9],'Mbeju':[20],'Sopa paraguaya':[20],'Chipa guasu':[20]}
# Exact raw-label match sets, reviewed here as predicates, not inherited from navigation categories.
animal_flesh={'snails','sheep meat','chicken','pork','tripe','beef','fish','fried fish','mussels','bacon','ham','ham hocks','pig blood','cow feet','roast beef','pork scraps and trimmings','animal fat','pork fat','beef tallow','lard'}
dairy={'cream','fresh cream','milk','butter','cheese','fresh cheese','Paraguayan cheese','buttermilk curds'}
egg={'egg','eggs','beaten egg'}
predicates={'E001':animal_flesh|dairy|egg|{'honey'},'E002':animal_flesh,'A001':{'milk','cream','fresh cream','butter'},'A002':egg,'A003':{'peanuts','ground peanuts','groundnuts'},'A006':{'wheat','wheat flour','wheat cereal','durum wheat semolina'},'A009':{'snails','mussels'},'A010':{'sesame seed'},'A012':{'celery'}}
choices={
 'Masa (Nigerian rice cake)':[(True,[['yogurt'],['yeast','sugar']])],
 'Mosa':[(True,[['very ripe plantains'],['corn']])],
 "Rozz me'ammar":[(False,[['butter'],['cream']])],
 'Qolqas':[(True,[['chard'],['tomato']])],
 'Boston bun':[(True,[['water'],['milk']])],
 'Aberém':[(True,[['corn'],['rice']])],
 'Bolacha sete-capas':[(True,[['butter'],['margarine']])],
 'Chouriço doce':[(True,[['brown sugar'],['honey']])],
 'Kapchi':[(True,[['lima beans'],['mushrooms']])],
 'Sopa paraguaya':[(True,[['milk'],['whey']])],
 'Sagamité':[(True,[['hominy'],['cornmeal'],['Indian corn']])],
 'Grits':[(True,[['coarsely ground dried corn'],['hominy']]),(True,[['water'],['milk']])],
 'Goetta':[(True,[['ground pork'],['sausage','beef']])],
 'Arroz rojo':[(True,[['chicken broth'],['vegetable stock'],['water and chicken soup flavoring']]),(True,[['lard'],['cooking oil']])],
 'Sopa tarasca':[(True,[['chile pasilla'],['chile ancho']])],
 'Boston baked beans':[(False,[['salt pork'],['bacon']])],
 'Uchepo':[(False,[['green tomatillo salsa'],['cooked tomato']]),(False,[['fresh cheese'],['sour cream']])]
}
nameid={r['name']:f'AO4_D{i:03d}' for i,r in enumerate(rows,1)}
for idx,r in enumerate(rows,1):
 fid=nameid[r['name']];cid=f'AO4_C{idx:03d}';eid=f'AO4_E{idx:03d}';sid=manifest[r['source']]['source_id'];srcs=[sid]+[manifest[n]['source_id'] for n in extra_sources.get(r['name'],[])]
 evid={'evidence_id':eid,'source_id':sid,'source_ids':srcs,'accessed_at':'2026-10-30','locator':r['locator'],'paraphrase_ko':r['description'],'evidence_type':'direct_semantic_read_of_named_article_or_substantive_cuisine_row','claims':['food_identity','composition'],'language':'es' if r['source']==52 else 'en','translation_status':'Korean paraphrase, not a quotation; local expert review pending','observed_revision':obyn[r['source']]['observed_revision']}
 if r['name'] in ['Mbeju','Sopa paraguaya','Chipa guasu']:evid['country_locator']='Argentine cuisine / Northeast P94: names the dish as regional food; composition is from the separate general dish article'
 evid['claims'].append('country_association')
 if r['name']=='Jowhara':evid['additional_locator']='List of Moroccan dishes P118: Jowhara / Pastilla with milk' 
 evidence.append(evid)
 ingredients=[]
 for ii,s in enumerate(r['items'].split(';'),1):
  a0=s.split('|')+['']*6;raw,ko,grp,pre,role,form=a0[:6];iid=f'AO4_I{idx:03d}_{ii:03d}'
  translated_es={'jitomates':'tomatoes','cebolla':'onion','ajo':'garlic','frijoles':'beans','epazote':'epazote','tortillas':'tortillas','chile pasilla':'pasilla chili','chile ancho':'ancho chili','crema':'cream','queso Cotija':'Cotija cheese','aguacate':'avocado'}
  ingredient={'ingredient_assertion_id':iid,'raw_name':raw,'source_language':'es' if r['source']==52 else 'en','name_en':translated_es.get(raw,raw) if r['source']==52 else raw,'name_ko':ko,'presence':pre or 'core','form':form or '원문 기재 수준; 별도 형태·가공 단계 미확인','role':role or 'main','evidence_ids':[eid],'is_complete_recipe':False,'raw_label_language':'es' if r['source']==52 else 'en','translation_status':'editorial_translation_unreviewed','name_en_status':'editorial_translation_unreviewed' if r['source']==52 else 'source_language_label'}
  form_labels={'wheat flour':'flour','corn flour':'flour','rice flour':'flour','manioc flour':'flour','cassava flour':'flour','buckwheat flour':'flour','rye flour':'flour','cornflour':'flour','cornmeal':'meal','maize meal':'meal','ground peanuts':'ground','ground garlic':'ground','roasted maize':'roasted','fermented maize':'fermented','cooked rice':'cooked','fried fish':'fried','roast beef':'roasted','dried fruit':'dried','dried Typha orientalis pollen':'dried pollen','dried coconut meringue':'dried coconut meringue, composite unresolved','shredded coconut':'shredded','dehydrated potatoes':'dehydrated','pickled cucumber':'pickled','cooked tomato':'cooked','beaten egg':'beaten','bacon pieces':'pieces','diced onion':'diced','coarsely ground dried corn':'coarsely ground; dried','maize kernels':'kernels','steel-cut oats':'steel-cut','cassava starch':'starch','lentil paste':'paste'}
  if not form and raw in form_labels:ingredient['form']=form_labels[raw]
  ingredients.append(ingredient)
  assert grp in nav
  staging.append({'staging_id':f'AO4_IS{idx:03d}_{ii:03d}','food_id':fid,'composition_id':cid,'ingredient_assertion_id':iid,'raw_label':raw,'raw_label_language':ingredient['raw_label_language'],'proposed_exact_term':raw,'proposed_base_concept':None,'proposed_navigation_group':grp,'form':ingredient['form'],'role':ingredient['role'],'presence':ingredient['presence'],'concept_status':'candidate_not_validated','synonym_merge_status':'not_performed','rule_inheritance':False,'automatic_synonym_merge':False,'evidence_ids':[eid]})
 f={'food_id':fid,'name_en':r['name'],'name_local':[],'name_ko':r['ko'],'name_ko_status':'editorial translation/transliteration; local review pending','aliases':[],'country_associations':[{'code':c,'name':countries[c],'relation':'documented_culinary_or_serving_association_nonexclusive','scope':'Article-stated cuisine, regional serving, or preparation; no exclusive origin or universal local recipe claim','evidence_ids':[eid]} for c in [r['country']]+extra_countries.get(r['name'],[])],'description_ko':r['description'],'categories':r['categories'],'composition_id':cid,'composition_scope':f'Wikipedia {r["name"]}의 인용 위치에 기술된 부분 구성. 원문에 이름 붙은 조리형·대안·일반 성분 범위를 보존하며 모든 레시피나 업소 배합이 아님. '+('아르헨티나 제공 연결과 일반 음식 문서의 구성은 별도 주장; 아르헨티나 고유 배합 미확인.' if r['name'] in ['Mbeju','Sopa paraguaya','Chipa guasu'] else ''),'ingredients':ingredients,'choice_groups':[],'variants':[],'unresolved_components':r['notes']+['복합 원료 하위 구성·미기재 양념·조리유·정량','실제 메뉴의 배합·교차접촉·인증·개인 내성·지도 결과 미검증'],'primary_source_id':sid,'source_ids':srcs,'canonical_article_url':manifest[r['source']]['url'],'primary_collection_country_code':r['country'],'primary_collection_region':'아프리카·아메리카·오세아니아','maps_query':{'term':r['name'],'status':'planned_untested','location':None,'country_is_food_context':True,'preserve_selected_variant':True,'venue_or_dietary_verification':False},'composition_completeness':'partial','production_eligible':False,'independent_roulette_ticket_approved':False,'dietary_findings':[]}
 if r['name']=='Arroz rojo':f['canonical_article_url']='https://en.wikipedia.org/wiki/Mexican_rice'
 if r['name']=='Uchepo':f['canonical_article_url']='https://en.wikipedia.org/wiki/Uchepo'
 if r['name']=='Sopa tarasca':f['name_local']=[{'text':'sopa tarasca','language':'es','evidence_ids':[eid]}]
 if r['name']=='Boston bun':f['aliases']=[{'text':'Sally Lunn','scope':'Australia/New Zealand Boston bun only; not English Sally Lunn bun','evidence_ids':[eid]}]
 if r['name']=='Ogi':f['aliases']=[{'text':'akamu','scope':'Nigerian article named corn pudding','evidence_ids':[eid]}]
 if r['name']=='Masa (Nigerian rice cake)':f['aliases']=[{'text':'waina','scope':'northern Nigerian rice preparation','evidence_ids':[eid]}]
 lookup={i['raw_name']:i['ingredient_assertion_id'] for i in ingredients}
 for ci,(required,alts) in enumerate(choices.get(r['name'],[]),1):
  f['choice_groups'].append({'choice_group_id':cid+f'_OR{ci:02d}','operator':'OR','requiredness':'one_alternative_described' if required else 'optional_alternative','alternatives':[{'operator':'AND','ingredient_assertion_ids':[lookup[raw] for raw in alt]} for alt in alts],'scope':cid,'evidence_ids':[eid],'no_automatic_rule_inheritance':True})
 if r['related']:
  target,kind,why=r['related'];target=nameid.get(target,target)
  rel={'relationship_id':f'AO4_REL{len(relations)+1:03d}','from_food_id':fid,'to_food_id':target,'relationship_type':kind,'evidence_ids':[eid],'reason_ko':why,'automatic_identity_merge':False,'independent_roulette_ticket_approved':False}
  relations.append(rel);f['identity_relationship_ids']=[rel['relationship_id']]
  f['variants'].append({'relation_type':kind,'related_food_id':target,'evidence_ids':[eid],'description_ko':why})
 for opt,rawnames in predicates.items():
  matched=[i for i in ingredients if i['presence']=='core' and i['name_en'] in rawnames]
  if not matched:continue
  prof=profiles[opt]
  f['dietary_findings'].append({'option_id':opt,'reference_profile_id':prof['reference_profile_id'],'reference_parameters':prof['parameters'],'result':'FALSE','scope':{'composition_id':cid,'level':'documented_composition_ingredient_avoidance_subcondition','not_all_recipes':True,'venue':None,'clinical_or_religious_suitability':'UNKNOWN'},'reason_ko':'직접 명시된 core 원료 '+', '.join(i['name_ko'] for i in matched)+'가 기존 고정 참조 프로필의 원료 회피 하위조건과 충돌한다. 부분 구성 외 모든 레시피·업소·임상 적합성으로 확장하지 않는다.','evidence_ids':[eid],'matched_core_ingredient_assertion_ids':[i['ingredient_assertion_id'] for i in matched]})
 foods.append(f)
# Candidate-level non-admissions; historical failures resolved elsewhere are preserved as attempts only.
queue=[]
def q(name,c,status,why,ss,related=None):
 item={'queue_id':f'AO4_Q{len(queue)+1:03d}','candidate_name':name,'country_codes':[c],'status':status,'reason_ko':why,'attempt_source_ids':[manifest[n]['source_id'] for n in ss],'attempted_urls':[manifest[n]['url'] for n in ss],'accessed_at':'2026-10-30','production_eligible':False}
 if related:item['related_food_ids']=related
 queue.append(item)
q('Jubilee cake','AU','unavailable','독립 영문 문서 404. 호주 요리 본문은 지역 음식명만 제시해 구성이 확보되지 않음.',[12,7])
q('Scallop pie','AU','unavailable','독립 영문 문서 404. 지역 음식명만으로 재료/피 배합을 추정하지 않음.',[13,7])
q('Parāoa parai','NZ','unavailable','독립 영문 문서 404. 뉴질랜드 본문은 튀김빵의 제공·질감을 설명하지만 원료 구성을 명시하지 않음.',[15,8],['WP_D141'])
q('Roroi','NZ','unavailable','영문 독립 문서 404. 기억으로 구성 보충하지 않음.',[17])
q('Torta galesa','AR','unavailable','영문 독립 문서 404; cuisine 본문의 이름과 torta negra 비교만으로 구성 미확정.',[27,20])
q('Caldo de piedra','MX','unavailable','영문·스페인어 경로가 모두 404. 재료 추정 없이 제외.',[42,53])
q('Caldo de res','MX','unavailable','영문·스페인어 경로가 모두 404. 재료 추정 없이 제외.',[43,54])
q('Sopa de nopal','MX','unavailable','영문·스페인어 경로가 모두 404. 재료 추정 없이 제외.',[44,55])
q('Sopa de habas','MX','unavailable','영문 경로 404. 새 표본에 포함하지 않음.',[45])
q('Calabacitas','MX','ingredient_article_redirect','Zucchini 원료 문서로 이동. 명명 멕시코 완성 요리 구성이 읽은 범위에 없어 제외.',[46])
q('Corn pudding','US','duplicate_or_related_only','본문이 spoonbread를 별칭으로 제시. 기존 Spoonbread와 정체성 충돌이 있어 음식 수 추가 안함.',[30],['WP_D1068'])
q('Denver omelet','US','insufficient_named_scope','Omelette 일반 문서로 이동. 읽은 lead·도입부는 Denver 명명 구성을 확인하지 못했으므로 일반 배합 전용 안함.',[34])
q('Huevos divorciados','MX','related_only_not_admitted','Huevos rancheros 문서로 이동. 읽은 문단에서는 divorciados 자체 구성 확인 못함.',[48],['WP_D1010'])
q('Dzowey','GH','insufficient_composition_scope','목록은 waakye·dzowey·nkate cake를 땅콩 괄호 앞에 묶어 수식 범위가 모호. Dzowoe 경로도 404여서 제외.',[4,58])
q('Bankye kaklo alternate-title attempt','GH','unavailable','독립 경로 404. 수록된 Bankye krakro와의 동의어 여부는 미확정이며 자동 병합하지 않음.',[59])
q('Kosua ne meko individual article attempt','GH','resolved_by_cuisine_source','독립 경로 404이나 Ghanaian cuisine의 Street foods P75가 달걀·고추를 직접 명시해 그 근거로만 수록.',[60,4],[nameid['Kosua ne meko']])
q('Pinkaaso','GH','insufficient_composition_scope','Ghanaian cuisine 목록의 wheat flour 수식 범위가 모호하여 확정 원료로 채택하지 않음.',[4])
for n in ['Anchotte','Chororsaa','Dokkee','Qoocco']:
 q(n,'ET','insufficient_composition','에티오피아 지역 이름은 있으나 해당 행에 음식 재료가 없음. 민족·지역명으로 재료를 추정하지 않음.',[2])
q('Difo dabo','ET','insufficient_composition','바나나 잎 포장과 구운 빵만 설명. 잎을 식용 원료로 세거나 반죽 곡종을 추정하지 않음.',[2])
q('Keneffa','MA','duplicate_or_related_only','목록은 bastila dessert의 한 종류라고만 설명. 기존 pastilla 관계 외 독립 구성 부족.',[9],['WP_D110'])
q('Banku corn-only names','GH','duplicate_or_related_only','kutornu-kple/mmore 등 변형은 기존 Banku 구성과 연관되며 이름만으로 추첨권을 추가하지 않음.',[4],['WP_D122'])
q('Sardines with preserved lemon','MA','generic_preparation_not_named','목록의 Sardine 일반명 행은 재료가 있으나 독립 명명 음식 정체성이 부족.',[9])
# Successful alternate document does not erase the failed English URL.
q('Sopa tarasca English article attempt','MX','resolved_alternate_source','영문 경로 404; 별도 스페인어 문서 본문으로 신규 수록. 신규 미해결 후보 수에는 넣지 않음.',[41,52],[nameid['Sopa tarasca']])
used_sources={s for f in foods for s in f['source_ids']}; sources=[]
for n,o in sorted(obyn.items()):
 sid=manifest[n]['source_id'];used=sid in used_sources
 scoped=[r['locator'] for r in rows if r['source']==n]
 if n==9:scoped+=['Jowhara / Pastilla with milk row P118 for identity relationship']
 if n==20:scoped+=['Northeast P94 for Mbeju, Sopa paraguaya, Chipa guasu serving associations']
 o['status']='confirmed_read_used' if used else ('unavailable' if o['http_status']!='200' else 'read_for_discovery_not_admitted')
 o['locator']=scoped or 'Returned title/lead or cuisine candidate paragraphs; see discovery_queue'
 o['paraphrase_ko']='읽은 명명 음식 문단의 국가·구성을 별도 evidence에 요약함.' if used else '접근 결과 및 비채택 이유는 discovery_queue에 기록. 원문 미열람을 확인으로 승격하지 않음.'
 if o['observed_revision']=='0':o['observed_revision']=None
 sources.append({'source_id':sid,'title':(o.get('title') or manifest[n]['url'].split('/')[-1]).replace(' - Wikipedia',''),'url':manifest[n]['url'],'canonical_url':{34:'https://en.wikipedia.org/wiki/Omelette',46:'https://en.wikipedia.org/wiki/Zucchini',47:'https://en.wikipedia.org/wiki/Mexican_rice',48:'https://en.wikipedia.org/wiki/Huevos_rancheros'}.get(n,manifest[n]['url']),'language':'es' if '.es.' in manifest[n]['url'] or '://es.' in manifest[n]['url'] else 'en','accessed_at':'2026-10-30','observed_revision':o['observed_revision'],'verification_status':'확인' if o['http_status']=='200' else '확인 불가','access_method':'normal public Wikipedia HTML via curl; no user-agent, TLS or host bypass','read_scope':o['locator'],'food_fact_use':used,'http_status':o['http_status'],'source_type':'Wikipedia food encyclopedia, not demand evidence'})
# Audited baseline references inform relation checks only; no old state is overwritten.
reviewmap={r['food_id']:r for r in audit['food_reviews']}
for rel in relations:
 if rel['to_food_id'] in reviewmap:
  rv=reviewmap[rel['to_food_id']];rel['existing_target_audit_status']=rv['identity_assessment']['status']
  rel['existing_target_audit_note']='기존 보류/교정 상태를 신규 검증으로 덮어쓰지 않음'
from collections import Counter
counts=Counter(f['primary_collection_country_code'] for f in foods)
assoc=Counter(c['code'] for f in foods for c in f['country_associations'])
feas={'assessment':'4차 의미 있는 추가 가능. 국가별 동등 할당은 불가하고 마지막 계획 수집으로 마감.','new_foods':len(foods),'direct_selected_country_associations':sum(assoc.values()),'source_urls_attempted':len(sources),'source_http_status_counts':dict(Counter(s['http_status'] for s in sources)),'candidate_rows_discovered':len(foods)+len(queue)-2,'candidate_rows_attempted':len(foods)+len(queue)-2,'admitted':len(foods),'not_admitted':len(queue)-2,'resolved_alternate_attempt_rows':2,'candidate_outcome_counts':dict(Counter(q['status'] for q in queue if not q['status'].startswith('resolved_'))),'blocked_access_controls':0,'missing_article_is_not_access_block':True,'selected_country_count_unchanged':35,'by_country':[],'final_stop':'마지막 예정 수집 완료. 표본을 맞추려고 유사 별칭·음료·원료·성분 불명 항목을 추가하지 않았다. 자동 5차 수집 없음.'}
for c in countries:
 basefoods=[f for f in base['foods'] if any(x.get('code')==c for x in f['country_associations'])]
 notes={'MA':'대표 음식·디저트 중복이 커서 달팽이 수프·빵·소스 등 6개만 추가. 일반 생선 행·정체성 부족 디저트 제외.','ET':'본문 이름만 있는 지역 음식과 포장 설명뿐인 빵을 제외. 4개 추가이며 지역 절의 출처 보강 표지 보존.','GH':'죽·길거리 음식·쌀떡 추가. Pinkaaso·Dzowey 재료 수식 범위 모호; Banku 이름 변형 중복 제외.','AU':'대표 간식 3개 추가. Jubilee cake·Scallop pie 독립 문서 부재; 기존 음식 재활용으로 수량 안 채움.','NZ':'아이스크림·화분빵·돼지고기/푸하 3개 추가. Roroi·Parāoa parai 경로 부재.','MX':'영문 부재 수프 일부는 스페인어 확인; 미확보 4개 및 원료 문서 이동 후보 보류. 명명 tamal 자식형은 추첨권 미승인.','AR':'일반 음식 문서 구성과 아르헨티나 지역 음식명 연결을 분리. 파라과이 전통 배합을 아르헨티나 고유 배합으로 단정 안함.','US':'콩 수프·아침 죽·지역 빵 추가. Corn pudding/Spoonbread 별칭 문제와 Denver 명명 범위 미확정 제외.'}.get(c,'명명 음식의 구성과 국가 관련 문단을 확보해 곡물·콩·수프·곁들임 중심으로 선택. 전수 조사 아님.')
 cq=[x for x in queue if c in x['country_codes'] and not x['status'].startswith('resolved_')]
 feas['by_country'].append({'country_code':c,'baseline_country_associations_unaudited':len(basefoods),'new_primary_foods':counts[c],'new_country_associations':assoc[c],'candidate_rows_considered':counts[c]+len(cq),'not_admitted':len(cq),'gap_and_stop_reason_ko':notes})
meta={'date':'2026-10-30','timezone':'Asia/Seoul','region':'아프리카·아메리카·오세아니아','assigned_country_codes':list(countries),'collection_round':4,'final_planned_collection':True,'baseline_foods':1083,'baseline_unchanged':True,'source_policy':'Wikipedia only; directly read substantive named body/infobox/cuisine rows','schema_notes':'Local AO4 IDs for integrator; all omitted option findings default UNKNOWN across original 119; no TRUE','name_translation_policy':'Editorial Korean translation/transliteration, not independently validated native names','ingredient_navigation_groups':nav,'staging_has_no_rule_inheritance':True,'production_eligible':False,'reused_reference_profile_ids':sorted(set(x['reference_profile_id'] for f in foods for x in f['dietary_findings']))}
result={'metadata':meta,'sources':sources,'source_observations':observations,'evidence':evidence,'foods':foods,'discovery_queue':queue,'identity_relationships':relations,'ingredient_option_staging':staging,'feasibility':feas}
(R/'other_regions_delta.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
(R/'other_observations.json').write_text(json.dumps(observations,ensure_ascii=False,indent=2))
# Validation: IDs, references, scope, profile parameters, source certainty and immutable baseline references.
allfood={f['food_id'] for f in foods}|{f['food_id'] for f in base['foods']};es={e['evidence_id'] for e in evidence};ss={s['source_id'] for s in sources};isets={i['ingredient_assertion_id']:i for f in foods for i in f['ingredients']}
assert len(nameid)==len(foods)==103
assert len(isets)==len(staging)
for f in foods:
 assert set(f['source_ids'])<=ss and f['production_eligible'] is False
 for i in f['ingredients']:assert set(i['evidence_ids'])<=es and i['presence'] in ['core','typical','optional','variant_only']
 for cg in f['choice_groups']:
  assert all(i in isets for a in cg['alternatives'] for i in a['ingredient_assertion_ids'])
 for d in f['dietary_findings']:
  p=profiles[d['option_id']];assert d['reference_profile_id']==p['reference_profile_id'] and d['reference_parameters']==p['parameters'] and d['result']=='FALSE'
  assert all(isets[i]['presence']=='core' for i in d['matched_core_ingredient_assertion_ids'])
for r in relations:assert r['to_food_id'] in allfood and r['from_food_id'] in allfood
validation={'validated_at':'2026-10-30','foods':len(foods),'ingredients':len(staging),'sources':len(sources),'evidence':len(evidence),'relationships':len(relations),'choice_groups':sum(len(f['choice_groups']) for f in foods),'dietary_false':sum(len(f['dietary_findings']) for f in foods),'dietary_true':0,'reference_checks_passed':True,'baseline_files_written':False,'country_primary_counts':dict(counts),'country_association_counts':dict(assoc)}
(R/'other_validation.json').write_text(json.dumps(validation,ensure_ascii=False,indent=2))
lines=['# 아프리카·아메리카·오세아니아 4차 최종 수집','', '## 4차 추가 여지가 남아 있었나?', '', '### Takeaway',f'기존 1,083개와 대조한 뒤 새 명명 구성 {len(foods)}개를 수록했다. 국가별 같은 수를 강제하지 않았으며 이번을 마지막 계획 수집으로 마감한다.', '', '### Cited Findings']
for c in countries:
 fs=[f for f in foods if f['primary_collection_country_code']==c]
 lines.append(f'- {countries[c]}: {len(fs)}개. '+', '.join(f'[{f["name_en"]}]({f["canonical_article_url"]})' for f in fs)+'.')
lines+=['','### Inferences','기존 음식 이름과 새로운 구성의 관계는 별도 보존한다. 식재료와 탐색 그룹은 적합성 규칙이 아니며 명명 하위형도 독립 룰렛 추첨권을 승인하지 않았다.','','### Gaps']
for x in feas['by_country']:lines.append(f'- {countries[x["country_code"]]}: {x["gap_and_stop_reason_ko"]}')
lines+=['','## 어떤 근거와 재료를 확보했나?','','### Takeaway',f'직접 열람한 명명 문단·구체 목록 행으로 재료 진술 {len(staging)}개와 OR 선택군 {validation["choice_groups"]}개를 분리했다. 원문 전문은 저장하지 않고 판본·문단 위치·짧은 한국어 요약만 남겼다.','','### Cited Findings']
for f in foods:lines.append(f'- **{f["food_id"]} {f["name_en"]}** — {f["description_ko"]} [{f["primary_source_id"]}]({f["canonical_article_url"]}) · {next(e["locator"] for e in evidence if e["evidence_id"]==f["ingredients"][0]["evidence_ids"][0])}')
lines+=['','### Inferences','20개 탐색 그룹과 재료 용어 후보는 기존 감사 설계와 맞췄다. exact raw label을 보존하며 자동 동의어 병합·그룹별 규칙 상속은 하지 않았다.','','### Gaps','모든 구성은 partial·production_eligible=false다. 실제 업소의 원료·교차접촉·인증·영양 정량과 Google 지도 검색은 미검증이다. 스페인어 Sopa tarasca는 한국어 편집 요약이며 현지 검수는 하지 않았다.','','## 무엇을 제외하고 어디서 멈췄나?','','### Takeaway',f'후보 {len(queue)-2}개를 비수록으로 남겼고, Sopa tarasca의 영문 실패/스페인어 성공과 Kosua ne meko의 개별 문서 실패/cuisine 확인은 별도 시도로 보존했다. 접근 제한 403/429 우회는 없었다.','','### Cited Findings']
for x in queue:lines.append(f'- **{x["candidate_name"]}**: {x["status"]} — {x["reason_ko"]} '+', '.join(f'[시도 {j+1}]({u})' for j,u in enumerate(x['attempted_urls'])))
lines+=['','### Inferences',f'기존 참조 프로필을 그대로 적용한 FALSE {validation["dietary_false"]}건만 기록했다. 근거는 각 구성의 직접 명시 core 원료이며 누락·선택·복합 원료를 추정하지 않았다. 나머지 119개 옵션의 행은 통합 시 UNKNOWN으로 채운다. TRUE는 0이다.','','### Gaps','국가별 전 음식 목록, 모든 Wikipedia 언어판, 모든 변형과 실제 판매 가능성을 확인한 것은 아니다. 누락을 메우기 위한 자동 5차 수집은 하지 않는다.']
(R/'other_regions_delta.md').write_text('\n'.join(lines)+'\n')
print(json.dumps(validation,ensure_ascii=False))
