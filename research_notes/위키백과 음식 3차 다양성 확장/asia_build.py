import json, re, unicodedata
from pathlib import Path
from collections import Counter
P=Path(__file__).parent
rows=[]
def add(country,title,ko,desc,ings,cats,local='',loc='Lead; article-described ingredients',rel=None,variants=None,extra=None,name=None):
    rows.append(dict(country=country,title=title,ko=ko,desc=desc,ings=ings,cats=cats,local=local,loc=loc,rel=rel or [],variants=variants or [],extra=extra or [],name=name))
# Ingredients use en|ko|presence|predicate tags. Tags never infer unlisted compound ingredients.
add('KR','Gamja-jeon','감자전','강원 지역과 연결된 간 감자 부침. 채소 추가와 찍는 장은 별도다.','potato|감자|core|root;oil|기름|core|;salt|소금|core|;onion|양파|optional|allium;carrot|당근|optional|root;soy sauce|간장|typical|','vegetables,pancake','감자전',loc='Lead, History, Ingredients L128–139')
add('KR','Dotori-muk','도토리묵','도토리 전분을 굳혀 먹는 한국 음식. 무침에 쓰는 양념은 기본 묵의 고정 성분으로 보지 않았다.','acorn starch|도토리 전분|core|;water|물|core|;garlic|마늘|variant_only|allium;sesame seeds|참깨|variant_only|sesame;soy sauce|간장|variant_only|','vegetables,jelly','도토리묵',loc='Lead; Production; Serving L131–149',variants=['도토리묵무침은 채소·간장·참기름 등으로 무친 제공형이다.'])
add('KR','Patjuk','팥죽','한국에서 팥과 쌀로 끓이는 죽. 새알심 추가와 설탕·꿀로 단맛을 낸 단팥죽 변형이 구별된다.','red beans|팥|core|;rice|쌀|core|;glutinous rice flour|찹쌀가루|typical|;honey|꿀|variant_only|honey;sugar|설탕|variant_only|','legumes,porridge','팥죽',loc='Preparation; Varieties L140–148')
add('KR','Gyeran-jjim','계란찜','달걀을 물과 섞어 찌거나 끓이는 한국 반찬. 새우젓·명란젓·소금은 선택지가 있다.','egg|달걀|core|egg;water|물|core|;salted shrimp|새우젓|optional|crustacean;salted pollock roe|명란젓|optional|fish;scallion|파|typical|allium;sesame seeds|참깨|typical|sesame','egg,side','계란찜',loc='Lead; Preparation L132–139',rel=[('WP_D178','related_regional_dish','차완무시와 유사하지만 원문이 한국 별개 음식으로 설명한다.')])
add('KR','Juk_(Korean_food)','호박죽','호박과 찹쌀가루를 끓인 한국 죽. 팥이나 검정콩은 추가할 수 있다.','pumpkin|호박|core|;glutinous rice flour|찹쌀가루|core|;red beans|팥|optional|;black beans|검정콩|optional|','vegetables,porridge','호박죽',loc='Hobak-juk L170–177',name='Hobak-juk',rel=[('WP_D019','named_regional_variant','일반 죽 계열과 관계가 있으나 호박·찹쌀가루의 명명된 구성이다.')])
add('KR','Juk_(Korean_food)','흑임자죽','검정깨와 쌀을 갈아 끓이는 한국 죽의 명명된 종류다.','black sesame|검정깨|core|sesame;rice|쌀|core|;water|물|core|','grain,porridge','흑임자죽',loc='Heugimja-juk L164–169',name='Heugimja-juk',rel=[('WP_D019','named_regional_variant','일반 죽과 구별해 검정깨·쌀 구성을 가진 명명된 종류로 기록한다.')])
add('KR','Juk_(Korean_food)','닭죽','쌀·닭고기·마늘·파로 만드는 한국 죽의 명명된 종류다.','chicken|닭고기|core|land;rice|쌀|core|;garlic|마늘|core|allium;green onion|파|core|allium','meat,porridge','닭죽',loc='Dakjuk L152–153 (earlier observed rendering L163)',name='Dakjuk',rel=[('WP_D019','named_regional_variant','일반 죽 계열의 닭고기 구성으로 이름과 재료가 명시된다.')])
add('KR','Yukgaejang','육개장','찢은 소고기와 파를 오래 끓이는 한국 국. 고사리·채소·양념은 일반적 추가 구성이다.','beef|소고기|core|beef;scallion|파|core|allium;bean sprouts|콩나물류|typical|;bracken|고사리|typical|;onion|양파|typical|allium;garlic|마늘|typical|allium;soy sauce|간장|typical|','meat,soup','육개장',loc='Lead L133–135')
add('KR','Galbi-tang','갈비탕','소갈비와 소고기·무·양파를 넣고 끓이는 한국 국이다.','beef short ribs|소갈비|core|beef;beef|소고기|core|beef;radish|무|core|root;onion|양파|core|allium','meat,soup','갈비탕',loc='Lead L128–129',rel=[('WP_D161','related_but_distinct','원문이 설렁탕과 유사하다고 하지만 갈비 중심 구성으로 구별한다.')])
add('KR','Nakji-bokkeum','낙지볶음','낙지를 볶는 한국 요리. 이번 확인 범위에서 양념 전체 배합은 확정하지 않았다.','long arm octopus|낙지|core|mollusc','seafood,stir-fry','낙지볶음',loc='Infobox; Lead L109–120')
add('KR','Yakgwa','약과','밀가루·꿀·참기름·청주·생강즙을 사용해 튀기는 한국 과자다.','wheat flour|밀가루|core|wheat;honey|꿀|core|honey;sesame oil|참기름|core|sesame;rice wine|청주|core|wine;ginger juice|생강즙|core|','dessert,pastry','약과',loc='Infobox; Lead L125–137')
add('KR','Gyeran-mari','계란말이','푼 달걀에 잘게 썬 재료를 섞어 말아 부치는 한국 반찬. 속재료는 여러 선택지가 있다.','egg|달걀|core|egg;onion|양파|typical|allium;carrot|당근|typical|root;ham|햄|optional|;cheese|치즈|optional|;seaweed laver|김|optional|','egg,side','계란말이',loc='Lead L131–133')
add('JP','Agedashi_tofu','아게다시도후','전분을 입혀 튀긴 두부를 다시·미린·간장 국물과 먹는 일본 요리. 전분 종류와 가쓰오부시 고명은 선택지다.','tofu|두부|core|;potato starch|감자전분|optional|root;cornstarch|옥수수전분|optional|;dashi|다시|core|;mirin|미린|core|;soy sauce|간장|core|;spring onion|파|core|allium;daikon|무|optional|root;dried skipjack tuna flakes|가쓰오부시|optional|fish','legumes,fried','揚げ出し豆腐',loc='Lead L132–133')
add('JP','Kenchin-jiru','겐친지루','일본의 뿌리채소와 두부 국. 지역별 재료가 다양하고 돼지고기·닭고기를 쓰는 경우도 있다.','root vegetables|뿌리채소|core|;tofu|두부|core|;burdock root|우엉|typical|root;daikon radish|무|typical|root;shiitake|표고버섯|typical|;dashi|다시|typical|;sesame oil|참기름|typical|sesame;pork|돼지고기|optional|pork;chicken|닭고기|optional|land','vegetables,soup','けんちん汁',loc='Lead; Preparation L121–126')
add('JP','Hōtō','호토','야마나시에서 납작한 국수와 채소를 된장국에 끓이는 요리. 계절 채소와 고기 선택이 달라진다.','flat noodles|납작한 국수|core|;miso soup|된장국|core|;pumpkin|호박|typical|;onion|양파|typical|allium;potato|감자|typical|root;pork|돼지고기|optional|pork;chicken|닭고기|optional|land','noodles,soup','ほうとう',loc='Lead L138; Preparation L180–184')
add('JP','Noppe','놋페','일본 여러 지역에서 만드는 채소 스튜로 니가타형이 알려져 있다. 채소와 증점 방식은 지역마다 다르다.','vegetables|채소|core|;sesame oil|참기름|typical|sesame;taro|토란|typical|root;carrot|당근|typical|root;shiitake|표고버섯|typical|;fried tofu|튀긴 두부|typical|;chicken|닭고기|optional|land;fish|생선|optional|fish','vegetables,stew','のっぺい',loc='Lead L112–114')
add('JP','Kinpira','긴피라 고보','긴피라 중 우엉을 볶고 졸이는 명명된 종류. 원문은 일반형과 다른 채소·고기 추가도 구별한다.','burdock root|우엉|core|root;soy sauce|간장|core|;mirin|미린|core|;sugar|설탕|core|;chili peppers|고추|core|;wheat gluten|밀글루텐|optional|wheat;chicken|닭고기|optional|land','vegetables,side','金平',loc='Lead L121–122',name='Kinpira gobō',variants=['다른 채소 긴피라와 고기 추가형은 별도 변형이며 우엉형의 고정 원료가 아니다.'])
add('JP','Goma-ae','고마아에','채소를 참깨 드레싱에 무친 일본 반찬. 시금치·그린빈 등 채소와 소스 선택이 다르다.','vegetables|채소|core|;sesame dressing|참깨 드레싱|core|sesame;spinach|시금치|typical|;green beans|그린빈|variant_only|;soy sauce|간장|typical|;sugar|설탕|typical|','vegetables,salad','胡麻和え',loc='Lead L110')
add('JP','Takikomi_gohan','다키코미고항','쌀과 다시·간장·부재료를 함께 익히는 일본 밥. 고기·생선·채소는 계절에 따라 선택한다.','rice|쌀|core|;dashi|다시|core|;soy sauce|간장|core|;mushrooms|버섯|optional|;vegetables|채소|optional|;meat|고기|optional|meat;fish|생선|optional|fish','rice,grain','炊き込みご飯',loc='Lead L137; Difference L147')
add('JP','Tamagoyaki','다마고야키','푼 달걀을 여러 겹으로 말아 부친 일본 오믈렛이다.','egg|달걀|core|egg','egg,side','卵焼き',loc='Lead L144')
add('JP','Yōkan','요칸','한천·팥소·설탕으로 만드는 일본 과자. 흰콩소 및 꿀 대체 등의 변형을 원문이 구별한다.','red bean paste|팥소|typical|;agar|한천|core|;sugar|설탕|typical|;white kidney bean paste|흰강낭콩소|variant_only|;honey|꿀|variant_only|honey;chestnut|밤|optional|nut','legumes,dessert','羊羹',loc='Lead; Types L140–146')
add('JP','Anmitsu','안미쓰','한천 젤리와 단팥소·삶은 완두·과일을 담는 일본 디저트. 아이스크림을 얹는 변형이 있다.','agar jelly|한천 젤리|core|;azuki bean paste|단팥소|core|;peas|완두|core|;fruit|과일|core|;black syrup|흑당 시럽|typical|;ice cream|아이스크림|variant_only|','legumes,dessert','あんみつ',loc='Lead L130–133')
add('JP','Yakisoba','야키소바','중국식 면을 돼지고기와 채소·소스에 볶는 일본 면 요리의 원문 조리 설명을 기록했다.','Chinese-style noodles|중국식 면|core|;pork|돼지고기|core|pork;cabbage|양배추|core|;onion|양파|core|allium;Worcestershire-style sauce|우스터소스류|core|;bonito flakes|가쓰오부시|optional|fish;mayonnaise|마요네즈|optional|','noodles,stir-fry','',loc='Preparation L156; serving context article',variants=['우동 면을 쓰는 야키우동은 별도 명명된 변형이다.'])
add('JP','Zōni','조니','일본의 새해 국으로 지역별 떡·토란·두부와 국물 선택이 다르다.','mochi|모치|typical|;taro|토란|variant_only|root;tofu|두부|variant_only|;bonito flakes|가쓰오부시|variant_only|fish;kombu|다시마|variant_only|;miso|미소|variant_only|;chicken|닭고기|optional|land;fish|생선|optional|fish','soup,grain','',loc='Regional variations; Additions L156–167')
add('CN','Di_san_xian','디싼셴','중국 동북의 감자·가지·피망 볶음이다.','potato|감자|core|root;eggplant|가지|core|;sweet pepper|피망|core|;garlic|마늘|optional|allium;spring onion|파|optional|allium','vegetables,stir-fry','地三鲜',loc='Lead L116–117',name='Disanxian')
add('CN','Lüdagun','뤼다군','찹쌀 반죽에 소를 넣고 콩가루를 묻힌 만주·베이징 과자. 현대 팥소형과 전통 당밀형이 구별된다.','glutinous rice flour|찹쌀가루|core|;soybean flour|대두가루|core|soy;red bean paste|팥소|typical|;brown sugar syrup|흑당 시럽|variant_only|','legumes,dessert','驴打滚',loc='Lead L135; Preparation L148–154')
add('CN','Cong_you_bing','충유빙','밀 반죽과 파를 여러 겹 접어 기름에 부치는 중국 납작빵이다.','wheat dough|밀 반죽|core|wheat;scallion|파|core|allium;oil|기름|core|;sesame seeds|참깨|optional|sesame','bread,snack','葱油饼',loc='Lead; Variations L140–147',rel=[('WP_D194','related_regional_dish','대만 단빙을 달걀과 얇은 반죽을 쓰는 관련 요리로 구별한다.')])
add('CN','Hot_and_sour_soup','쏸라탕','중국의 맵고 신 국. 육수와 고기·채소 배합이 다양하므로 일반적인 재료를 고정하지 않았다.','vinegar|식초|typical|;white pepper|백후추|typical|;tofu|두부|typical|;wood ear fungus|목이버섯|typical|;bamboo shoots|죽순|typical|;pork|돼지고기|optional|pork;pork blood|돼지피|optional|pork','soup,vegetables','酸辣汤',loc='Lead; Chinese cuisine L152–169')
add('CN','Mala_xiang_guo','마라샹궈','중국의 매운 볶음 요리. 손님이 고기·해산물·채소를 선택해 구성한다.','Sichuan peppercorn|쓰촨 후추|core|;dried chili|말린 고추|core|;tofu|두부|optional|;potato|감자|optional|root;beef|소고기|optional|beef;pork|돼지고기|optional|pork;chicken|닭고기|optional|land','stir-fry,vegetables','麻辣香锅',loc='Lead; Ingredients L124–133')
add('CN',"Lion's_Head_(food)",'스쯔터우','중국 화이양의 큰 완자 조림. 소고기·돼지고기와 채식 변형을 모두 언급하므로 고기 종류를 고정하지 않았다.','pork|돼지고기|typical|pork;beef|소고기|variant_only|beef;napa cabbage|배추|typical|;soy sauce|간장|variant_only|;water chestnut|마름|optional|','meat,stew','獅子頭',loc='Lead L130–135',variants=['흰색형·간장 조림형·소고기형·채식형이 원문에 보고되며 완전 조리법은 미확정이다.'])
add('CN','Ants_climbing_a_tree','마이상수','잘게 간 고기를 소스에 익혀 당면과 먹는 쓰촨 요리. 돼지고기는 한 예다.','ground meat|다진 고기|core|meat;bean thread noodles|콩 당면|core|;pork|돼지고기|typical|pork;soy sauce|간장|optional|;garlic|마늘|optional|allium;scallion|파|optional|allium','meat,noodles','蚂蚁上树',loc='Lead L126–128')
add('CN','Red_braised_pork','훙사오러우','삼겹살에 생강·마늘·설탕·간장·쌀술 등을 넣어 오래 조리는 중국 요리다.','pork belly|삼겹살|core|pork;ginger|생강|core|;garlic|마늘|core|allium;sugar|설탕|core|;soy sauce|간장|core|;rice wine|쌀술|core|wine;egg|달걀|typical|egg','meat,stew','红烧肉',loc='Lead L134–139',name='Red braised pork belly',rel=[('WP_D021','related_preparation_not_alias','돼지고기 조림 계열이나 기존 밥 요리와 제공 형태가 다르다.')])
add('CN,TW,MY','Sachima','사치마','튀긴 반죽 조각을 당 시럽으로 뭉친 만주계 과자. 지역 배합을 구분한다.','flour|가루|core|;sugar syrup|당 시럽|core|;butter|버터|typical|;sesame|참깨|variant_only|sesame;wheat flour|밀가루|variant_only|wheat;egg|달걀|variant_only|egg;milk|우유|variant_only|milk','dessert,pastry','沙琪玛',loc='Lead L198–199; Regional L220–230')
add('CN','Shengjian_mantou','성젠만터우','쑤저우·상하이의 팬에 굽는 작은 찐빵. 원문 조리 설명은 돼지고기·젤라틴 속과 파·깨 고명을 사용한다.','dough|반죽|core|;pork|돼지고기|core|pork;gelatin|젤라틴|core|;green onion|파|core|allium;sesame|참깨|core|sesame','dumpling,snack','生煎馒头',loc='Lead; Preparation L151–162',rel=[('WP_D199','related_but_distinct','샤오룽바오와 관련 찐빵 용어를 공유하지만 팬에 굽는 별개 음식이다.')])
add('CN,TW','Tea_egg','차예단','차와 양념에 삶아 무늬를 내는 중국 달걀 간식이며 대만에서도 판매된다. 찻잎을 쓰지 않는 변형이 있다.','egg|달걀|core|egg;tea|차|typical|;soy sauce|간장|typical|;five-spice powder|오향분|typical|','egg,snack','',loc='Lead; Preparation L157–166; Taiwan L194–198',rel=[('WP_D185','related_but_distinct','철단과 같은 달걀 계열이나 반복 조림·건조법의 별개 음식으로 구별한다.')])
add('CN','Stir-fried_tomato_and_scrambled_eggs','시훙스 차오지단','중국 가정의 토마토·달걀 볶음이다.','egg|달걀|core|egg;tomato|토마토|core|;oil|기름|core|;salt|소금|core|;sugar|설탕|typical|','egg,vegetables','西紅柿炒雞蛋',loc='Infobox; Lead; Preparation L119–153')
add('CN,MY','Taro_cake','위터우가오','토란과 쌀가루로 만든 광둥식 짭짤한 떡. 말레이시아에서는 얌 케이크로도 부른다.','taro|토란|core|root;rice flour|쌀가루|core|;pork|돼지고기|typical|pork;Chinese mushroom|중국 버섯|typical|;scallion|파|typical|allium','grain,vegetables','芋頭糕',loc='Lead L147–148; Other cuisines L170–172',rel=[('WP_D205','related_but_distinct','무떡과 조리법이 유사하나 토란을 쓰는 별개 이름과 구성이다.')])
add('TW,CN','Stinky_tofu','취두부','발효 두부 요리. 발효액 배합과 조리법이 다양하며 대만의 튀김형도 기록된다.','tofu|두부|core|;fermented milk|발효유|variant_only|milk;meat|고기|variant_only|meat;dried shrimp|말린 새우|optional|crustacean;garlic sauce|마늘 소스|variant_only|allium','legumes,snack','臭豆腐',loc='Lead; Production L165–174; Taiwan L250–255')
add('TW,MY','Aiyu_jelly','아이위 젤리','아이위 무화과 씨의 겔을 물로 추출해 굳히는 디저트. 대만과 말레이시아에서 먹는다.','awkeotsang fig seeds|아이위 무화과 씨|core|;water|물|core|','dessert,jelly','愛玉冰',loc='Lead L123–124; Preparation L135')
add('TW','Taro_ball','위위안','으깬 토란을 전분과 섞어 빚는 대만 디저트. 고구마·녹두 대체형은 별도다.','taro|토란|core|root;water|물|core|;sweet potato flour|고구마가루|optional|root;potato flour|감자가루|optional|root;syrup|시럽|typical|','dessert,vegetables','芋圓',loc='Lead L117–119')
add('TW','Taiwanese_fried_chicken','옌쑤지','닭고기 조각에 가루와 양념을 입혀 튀기는 대만 간식. 마늘·바질·고춧가루는 취향에 따른다.','chicken|닭고기|core|land;flour|가루|core|;salt|소금|core|;pepper|후추|core|;garlic|마늘|optional|allium;basil|바질|optional|','meat,snack','鹽酥雞',loc='Lead L128–129')
add('TW','Small_sausage_in_large_sausage','다창바오샤오창','찹쌀 덩어리 안에 대만 돼지고기 소시지를 넣고 구운 간식이다.','pork sausage|돼지고기 소시지|core|pork;sticky rice|찹쌀|core|;garlic|마늘|optional|allium;pickled cucumber|오이 절임|optional|','meat,rice','大腸包小腸',loc='Lead L121–122')
add('TW','Moon_shrimp_cake','웨량샤빙','새우·마늘·돼지기름을 춘권피 사이에 넣어 부치는 대만 요리다.','shrimp|새우|core|crustacean;garlic|마늘|core|allium;pork fat|돼지기름|core|pork;spring roll wrapper|춘권피|core|;sweet chili sauce|스위트칠리소스|typical|','seafood,snack','月亮蝦餅',loc='Lead L115–116')
add('TW','Taiwanese_cuisine','다시 더우간','다시 지역의 두부를 튀기고 달콤한 간장 소스에 조린 뒤 말린 요리다.','firm tofu|단단한 두부|core|;soy-based sweet sauce|단 간장 소스|core|','legumes,side','大溪豆乾',loc='Regional specialties table L230',name='Daxi dried tofu')
add('TW','Taiwanese_cuisine','완롼 주자오','완롼의 돼지 족부를 향신료 국물에 끓이는 요리다.','pork hock|돼지 족부|core|pork;star anise|팔각|core|;cinnamon|계피|core|','meat,stew','萬巒豬腳',loc='Regional specialties table L236',name='Wanluan pork knuckle')
add('TW','Taiwanese_cuisine','단수이 위완','생선살 반죽에 고기와 마늘을 채워 맑은 국물에 익힌 단수이 완자다.','fish paste|생선살 반죽|core|fish;meat|고기|core|meat;garlic|마늘|core|allium;broth|국물|core|','seafood,soup','魚丸',loc='Regional specialties table L244',name='Tamsui fish ball')
add('TW','Taiwanese_cuisine','주쉐가오','돼지피와 쌀로 만든 대만 간식. 땅콩가루·고수 고명을 곁들인다.','pork blood|돼지피|core|pork;rice|쌀|core|;peanut powder|땅콩가루|typical|peanut;cilantro|고수|typical|;soy sauce|간장|typical|','rice,snack','豬血糕',loc='National dishes table L259–262',name='Ti-hueh-kué (pig blood cake)')
add('TW','Taiwanese_cuisine','차이푸단','대만식 절인 무를 잘게 썰어 넣은 오믈렛이다.','preserved white radish|절인 무|core|root;egg|달걀|core|egg','egg,vegetables','菜脯蛋',loc='National dishes table L267',name='Dried radish omelet')
add('VN,TH','Bánh_đúc','반득','베트남의 떡이며 태국 뜨랏에서도 먹는다. 북부의 짭짤한 고명형과 남부 단맛형이 구별된다.','rice flour|쌀가루|typical|;corn flour|옥수수가루|variant_only|;ground pork|다진 돼지고기|optional|pork;ground shrimp|간 새우|optional|crustacean;peanut|땅콩|optional|peanut;fish sauce|생선 소스|optional|fish;coconut milk|코코넛밀크|variant_only|','grain,snack','Bánh đúc',loc='Lead; Northern/Southern L123–134')
add('VN','Bánh_căn','반깐','쌀가루·물·강황 반죽을 틀에 굽는 베트남 남부 간식. 새우·고기·달걀 고명은 선택된다.','rice flour|쌀가루|core|;water|물|core|;turmeric|강황|core|;shrimp|새우|optional|crustacean;pork|돼지고기|optional|pork;quail egg|메추리알|optional|egg','grain,snack','Bánh căn',loc='Lead; Preparation L106–111')
add('VN','Bánh_tét','반뗏','찹쌀을 바나나 잎에 원통형으로 싸서 삶는 베트남 떡. 녹두·돼지고기 및 채식 속을 구별한다.','glutinous rice|찹쌀|core|;mung bean|녹두|typical|;pork belly|삼겹살|typical|pork','rice,snack','Bánh tét',loc='Infobox; Lead; Preparation L122–140',rel=[('WP_D220','related_but_distinct','반쯩과 같은 명절 쌀떡 계열이나 명칭·원통 형태가 다르다.')])
add('VN','Bánh_giầy','반저이','흰 찹쌀을 둥글고 납작하게 만든 베트남 떡. 소시지를 곁들이거나 녹두를 채운 변형이 있다.','glutinous rice|찹쌀|core|;Vietnamese sausage|베트남 소시지|typical|;mung bean|녹두|variant_only|','rice,snack','Bánh giầy',loc='Lead L114–115')
add('VN','Chả_cá_Lã_Vọng','짜까 라봉','하노이의 생선구이. 강황·갈랑갈 등에 재운 생선을 파·딜과 내며 땅콩·새우 소스를 곁들인다.','catfish|메기류|core|fish;turmeric|강황|core|;galangal|갈랑갈|core|;fermented rice|발효쌀|core|;scallion|파|core|allium;dill|딜|core|;peanut|땅콩|core|peanut;shrimp sauce|새우 소스|core|crustacean;rice noodles|쌀국수|core|','seafood,grilled','Chả cá Lã Vọng',loc='Lead L122–123')
add('VN','Mì_Quảng','미꽝','베트남 중부의 쌀국수로 국물이 적고 허브를 곁들인다. 고기·새우·생선 종류는 선택이다.','rice noodles|쌀국수|core|;herbs|허브|core|;pork|돼지고기|optional|pork;shrimp|새우|optional|crustacean;chicken|닭고기|optional|land;fish|생선|optional|fish;peanut|땅콩|typical|peanut;turmeric|강황|typical|','noodles,soup','Mì Quảng',loc='Lead; Ingredients L124–137')
add('VN','Bún_thịt_nướng','분팃느엉','구운 돼지고기·허브·채소를 차가운 쌀국수에 얹고 생선 소스로 간하는 베트남 요리다.','rice vermicelli|쌀국수|core|;grilled pork|구운 돼지고기|core|pork;fish sauce|생선 소스|core|fish;herbs|허브|core|;salad vegetables|샐러드 채소|core|;roasted peanut|볶은 땅콩|typical|peanut','noodles,meat','Bún thịt nướng',loc='Lead L117–118',rel=[('WP_D209','related_but_distinct','원문이 하노이 분짜와 나란히 구별해 부르는 남부 요리다.')])
add('VN','Bánh_da_lợn','반잘런','타피오카·쌀가루로 만드는 베트남 남부 층떡. 녹두·토란·두리안 속과 액체 선택을 구별한다.','tapioca starch|타피오카전분|core|;rice flour|쌀가루|core|;sugar|설탕|core|;mung bean|녹두|optional|;taro|토란|optional|root;durian|두리안|optional|;coconut milk|코코넛밀크|optional|','dessert,grain','Bánh da lợn',loc='Lead L121–129',rel=[('WP_D231','related_regional_dish','태국 카놈찬과 유사하다고 설명하지만 별개 명칭과 속재료를 보존한다.')])
add('VN','Bánh_bò','반보','쌀가루·물·설탕·효모로 만든 베트남 스펀지 떡. 코코넛밀크는 보통 반죽에 들어간다.','rice flour|쌀가루|core|;water|물|core|;sugar|설탕|core|;yeast|효모|core|;coconut milk|코코넛밀크|typical|;sesame|참깨|optional|sesame;peanut|땅콩|optional|peanut','dessert,grain','Bánh bò',loc='Lead L124; Varieties L135–137')
add('VN','Bánh_khoai_mì','반코아이미','간 카사바·설탕·코코넛밀크로 만든 베트남 케이크다.','cassava|카사바|core|root;sugar|설탕|core|;coconut milk|코코넛밀크|core|;salt|소금|core|','dessert,vegetables','Bánh khoai mì',loc='Lead L115')
add('TH,ID,MY','Khao_yam','나시 울람','허브와 채소를 섞는 밥으로 인도네시아·말레이시아·태국 남부에서 여러 형태로 먹는다.','rice|쌀밥|core|;herbs|허브|core|;vegetables|채소|core|;lemon basil|레몬바질|typical|;Vietnamese mint|베트남 민트|typical|;torch ginger|토치진저|typical|','rice,vegetables','',loc='Infobox; Lead L123–128',name='Nasi ulam',variants=['카오얌 검색 주소는 나시 울람 문서로 연결된다. 별도 음식으로 중복 생성하지 않았다.'])
add('TH','Miang_kham','미앙캄','잎에 코코넛과 잘게 썬 재료를 싸 먹는 태국 간식. 땅콩과 캐슈는 대안이며 생선 소스는 시럽 변형에 쓰인다.','fresh wrapping leaves|신선한 쌈잎|core|;roasted coconut|볶은 코코넛|core|;shallot|샬롯|core|allium;garlic|마늘|core|allium;ginger|생강|core|;lime|라임|core|;peanut|땅콩|optional|peanut;cashew|캐슈|optional|nut;dried shrimp|말린 새우|core|crustacean;fish sauce|생선 소스|typical|fish','vegetables,snack','เมี่ยงคำ',loc='Ingredients L126–133; Background L139')
add('TH','Kaeng_pa','깽빠','태국 산림 지역의 묽은 커리. 야생멧돼지에서 돼지·닭을 사용하는 조리로 변해 고기를 고정하지 않았다.','kaffir lime leaf|카피르라임 잎|typical|;lemongrass|레몬그라스|typical|;galangal|갈랑갈|typical|;garlic|마늘|typical|allium;pea eggplant|작은 가지|typical|;pork|돼지고기|typical|pork;chicken|닭고기|optional|land;coconut milk|코코넛밀크|variant_only|','curry,vegetables','แกงป่า',loc='Lead L118–119')
add('TH','Kaeng_tai_pla','깽타이쁠라','생선 내장을 발효한 타이쁠라 소스와 생선·채소를 쓰는 태국 남부 커리다.','fish|생선|core|fish;fermented fish entrails sauce|발효 생선내장 소스|core|fish;vegetables|채소|core|','curry,seafood','แกงไตปลา',loc='Lead; History L120–128')
add('TH','Ho_mok','호목','생선 또는 닭을 코코넛크림·칠리소스와 쪄 내는 태국 음식. 단백질 선택을 고정하지 않았다.','fish|생선|optional|fish;chicken|닭고기|optional|land;coconut cream|코코넛크림|core|;chili sauce|칠리소스|core|;egg|달걀|optional|egg','curry,steamed','ห่อหมก',loc='Lead L145; Thai definition L148',name='Ho mok (Thai steamed curry)')
add('TH','Nam_ngiao','남응이아오','태국 북부의 국수국. 고기·선지 종류와 발효콩·새우장 대체를 구분한다.','noodles|국수|core|;beef|소고기|optional|beef;pork|돼지고기|optional|pork;chicken or pork blood cake|닭 또는 돼지 선지|core|land;tomato|토마토|core|;garlic|마늘|core|allium;fermented soybean|발효 대두|typical|soy;shrimp paste|새우장|optional|crustacean;Bombax flower cores|봄박스 꽃심|core|','noodles,soup','น้ำเงี้ยว',loc='Lead; Ingredients L128–135')
add('TH','Khanom_buang','카놈브앙','달거나 짭짤한 고명을 얹는 태국의 바삭한 팬케이크 간식이다.','pancake shell|팬케이크피|core|;meringue|머랭|typical|;shredded coconut|채친 코코넛|optional|;egg yolk strips|달걀노른자 채|optional|egg;scallion|파|optional|allium','snack,pastry','ขนมเบื้อง',loc='Lead L124',rel=[('WP_D024','related_regional_dish','본문은 베트남 반쎄오 및 태국식 베트남 크레프와의 관계를 별도로 설명한다.')])
add('TH','Khanom_tom','카놈톰','중부 태국의 코코넛 소를 넣은 찹쌀 경단. 남부 카놈코는 야자당 덩어리 속을 넣는다고 구별한다.','glutinous rice flour|찹쌀가루|core|;caramelized shredded coconut|캐러멜화 코코넛 소|core|;shredded coconut|코코넛채|core|;coconut milk|코코넛밀크|optional|','rice,dessert','ขนมต้ม',loc='Lead L121–122',name='Khanom tom',rel=[('WP_D036','related_regional_dish','클레폰과 유사 계열이지만 코코넛 소의 태국 명명형으로 보존한다.')])
add('TH','List_of_Thai_dishes','팟팍루암','가용한 채소를 섞어 볶는 태국 요리. 굴소스는 보통 쓰는 양념이다.','mixed vegetables|여러 채소|core|;oyster sauce|굴소스|typical|mollusc','vegetables,stir-fry','ผัดผักรวม',loc='Fried and stir-fried dishes row L369',name='Phat phak ruam')
add('TH','List_of_Thai_dishes','팍붕파이댕','공심채를 노란콩 소스·마늘·고추에 볶는 태국 채소 요리다.','water spinach|공심채|core|;yellow bean sauce|노란콩 소스|core|;garlic|마늘|core|allium;chili|고추|core|','vegetables,stir-fry','ผักบุ้งไฟแดง',loc='Fried and stir-fried dishes row L359',name='Pak boong fai daeng')
add('TH','List_of_Thai_dishes','얌운센','당면에 다진 닭 또는 돼지고기를 섞는 태국 샐러드. 해산물과 목이버섯은 흔한 추가다.','glass noodles|당면|core|;chicken|닭고기|optional|land;pork|돼지고기|optional|pork;squid|오징어|optional|mollusc;prawn|새우|optional|crustacean;cloud ear fungus|목이버섯|typical|','noodles,salad','ยำวุ้นเส้น',loc='Salads row L338',name='Yam wun sen')
add('ID,MY','Pecel','페첼','자바의 채소·땅콩소스 샐러드로 말레이시아에서도 페찰로 먹는다.','vegetables|채소|core|;peanut sauce|땅콩소스|core|peanut;rice|쌀밥|typical|;bean sprouts|숙주류|typical|','vegetables,salad','',loc='Lead; Ingredients L132–148',rel=[('WP_D033','related_but_distinct','가도가도와 같은 채소·땅콩소스 계열이나 원문의 별개 명칭을 보존한다.')])
add('ID','Urap','우랍','익힌 채소를 양념한 코코넛채와 섞는 자바 샐러드다.','vegetables|채소|core|;grated coconut|코코넛채|core|;shallot|샬롯|core|allium;garlic|마늘|core|allium;red chili|홍고추|core|;tamarind juice|타마린드즙|core|;coconut sugar|코코넛당|core|','vegetables,salad','',loc='Lead; Ingredients L131–136',extra=['reported_vegetarian'])
add('ID','Ketoprak_(food)','케토프락','자카르타의 두부·채소·쌀떡·쌀국수를 땅콩소스에 먹는 요리다.','tofu|두부|core|;vegetables|채소|core|;rice cake|쌀떡|core|;rice vermicelli|쌀국수|core|;peanut sauce|땅콩소스|core|peanut;garlic|마늘|core|allium','legumes,noodles','',loc='Lead; Etymology L132–137',name='Ketoprak',extra=['reported_vegetarian'])
add('ID','Karedok','카레독','순다의 생채소·땅콩소스 샐러드로 가도가도의 익힌 채소와 구별된다.','raw vegetables|생채소|core|;peanut sauce|땅콩소스|core|peanut;lemon basil|레몬바질|typical|;eggplant|가지|typical|;fermented shrimp condiment|발효새우 양념|optional|crustacean','vegetables,salad','ᮊᮛᮦᮓᮧᮊ᮪',loc='Lead; Dressing L126–131',rel=[('WP_D033','related_but_distinct','원문이 생채소 카레독과 대체로 익힌 채소인 가도가도를 구별한다.')])
add('ID','Tahu_gejrot','타후 게즈롯','찌르본의 튀긴 두부를 야자당·식초·단 간장 드레싱과 내는 요리다.','fried tofu|튀긴 두부|core|;palm sugar|야자당|core|;vinegar|식초|core|;sweet soy sauce|단 간장|core|;garlic|마늘|typical|allium;shallot|샬롯|typical|allium;bird eye chili|작은 고추|typical|','legumes,snack','',loc='Lead L127–128')
add('ID','Sayur_lodeh','사유르 로데','코코넛밀크에 채소를 끓이는 자바 국. 원문 양념 배합에는 새우장이 있고 고기 육수는 선택이다.','vegetables|채소|core|;coconut milk|코코넛밀크|core|;shallot|샬롯|core|allium;garlic|마늘|core|allium;dried shrimp paste|말린 새우장|core|crustacean;chicken stock|닭 육수|optional|land;beef stock|소고기 육수|optional|beef;tofu|두부|typical|;tempeh|템페|typical|','vegetables,soup','',loc='Lead; Ingredients L128–135',rel=[('WP_D242','related_but_distinct','사유르 아셈의 타마린드 국물과 달리 코코넛밀크 국물이다.')])
add('ID,MY,LK','Nasi_kuning','나시 쿠닝','코코넛밀크·강황으로 익힌 노란 밥. 여러 나라의 관련형과 다양한 곁들임이 있다.','rice|쌀|core|;coconut milk|코코넛밀크|core|;turmeric|강황|core|','rice,grain','',loc='Associated cuisine; Lead L129–138',variants=['스리랑카 카하 바트 연결은 문서에 보고된 관련형이며 람프라이스와 동일 음식으로 합치지 않는다.'],rel=[('WP_D247','related_but_distinct','원문의 스리랑카 연결을 보존하지만 람프라이스 복합 상차림을 대체하지 않는다.')])
add('ID','Bubur_ayam','부부르 아얌','닭고기를 찢어 올리는 인도네시아 죽. 파·샬롯·대두·달걀 등의 고명은 선택된다.','rice congee|쌀죽|core|;chicken|닭고기|core|land;scallion|파|typical|allium;shallot|샬롯|typical|allium;celery|셀러리|typical|celery;fried soybean|튀긴 대두|typical|soy;egg|달걀|optional|egg','rice,porridge','',loc='Lead L128; Preparation L135–136',rel=[('WP_D019','named_regional_variant','일반 죽의 닭고기·현지 고명 인도네시아 명명형이다.')])
add('ID,MY','Otak-otak','오탁오탁','갈아 놓은 생선과 향신료를 잎에 싸서 찌거나 굽는 음식이다.','fish|생선|core|fish;spices|향신료|core|;tapioca starch|타피오카전분|variant_only|','seafood,steamed','',loc='Associated cuisines; Lead L126–132')
add('ID,MY,LK,TH','Dadar_gulung','다다르 굴룽','코코넛·야자당 소를 팬케이크에 싼 간식. 원문은 말레이시아·스리랑카의 별칭도 기록한다.','rice flour|쌀가루|core|;egg|달걀|core|egg;coconut milk|코코넛밀크|core|;grated coconut|코코넛채|core|;palm sugar|야자당|core|;pandan|판단|typical|','dessert,pancake','',loc='Associated cuisine; Lead; Ingredients L119–135')
add('ID','Nagasari','나가사리','쌀가루·코코넛밀크 반죽에 바나나를 넣고 잎에 싸서 찐 자바 떡이다.','rice flour|쌀가루|core|;coconut milk|코코넛밀크|core|;sugar|설탕|core|;banana|바나나|core|','dessert,grain','',loc='Lead L129')
add('ID','Es_campur','에스 참푸르','인도네시아의 혼합 빙수. 정해진 배합이 없어 연유·과일·젤리 등은 일반 구성으로만 기록한다.','shaved ice|간 얼음|core|;fruit|과일|typical|;coconut|코코넛|typical|;tapioca pearls|타피오카펄|typical|;grass jelly|그래스젤리|typical|;syrup|시럽|typical|;condensed milk|연유|typical|milk','dessert,fruit','',loc='Lead L119–122')
add('MY,TH','Nasi_kerabu','나시 크라부','허브와 곁들임을 섞는 말레이시아 밥으로 태국 빠따니에서도 먹는다. 밥의 색과 단백질 곁들임은 다양하다.','rice|쌀|core|;herbs|허브|core|;butterfly pea flowers|나비완두꽃|typical|;dried fish|말린 생선|optional|fish;fried chicken|튀긴 닭|optional|land','rice,vegetables','',loc='Lead L128–130',variants=['나시 울람의 종류라고 원문이 설명하며 카오얌 별칭은 중복 생성하지 않는다.'])
add('MY,TH,ID','Nasi_dagang','나시 다강','코코넛밀크에 찐 쌀과 커리를 먹는 말레이시아·태국 남부 등의 요리. 생선 대신 닭·새우도 쓴다.','rice|쌀|core|;coconut milk|코코넛밀크|core|;shallot|샬롯|core|allium;fenugreek|호로파|core|;lemongrass|레몬그라스|core|;fish|생선|typical|fish;chicken|닭고기|optional|land;prawn|새우|optional|crustacean','rice,curry','',loc='Lead; Rice; Curry L135–154')
add('MY,ID','Mee_rebus','미르부스','말레이시아·인도네시아 등의 국수국. 원문은 달걀면과 새우 또는 타우추 국물을 구별한다.','egg noodles|달걀면|core|egg;dried shrimp gravy|말린 새우 그레이비|optional|crustacean;tauchu gravy|타우추 그레이비|optional|','noodles,soup','',loc='Infobox; Lead L122–126')
add('MY','Mee_siam','미시암','페낭에서 유래한 쌀국수 요리. 말레이시아의 건식·국물형과 곁들임 차이를 구분한다.','rice vermicelli|쌀국수|core|;spicy sweet sour seasoning|맵고 달고 신 양념|core|;egg|달걀|optional|egg;chicken|닭고기|optional|land;fish cake|생선살 케이크|optional|fish','noodles,snack','',loc='Lead; Malaysia L127–139')
add('MY,ID','Roti_jala','로티 잘라','밀가루·달걀 반죽을 그물처럼 흘려 구운 팬케이크. 우유와 코코넛밀크는 대안이다.','wheat flour|밀가루|core|wheat;egg|달걀|core|egg;water|물|core|;turmeric|강황|core|;dairy milk|동물성 우유|optional|milk;coconut milk|코코넛밀크|optional|','bread,pancake','',loc='Lead L127; Preparation L151–156',rel=[('WP_D245','related_but_distinct','실 모양이지만 밀 반죽을 굽는 로티 잘라와 쌀 반죽을 찌는 이디야팜을 구분한다.')])
add('MY,ID,CN,TW,TH','Apam_balik','아팜 발릭','땅콩 등을 속에 넣는 달콤한 팬케이크 계열. 마르타박 마니스와 같은 문서에 연결되어 한 레코드로 보존한다.','flour|가루|core|;egg|달걀|core|egg;sugar|설탕|core|;peanut|땅콩|typical|peanut;margarine|마가린|typical|;butter|버터|typical|','dessert,pancake','曼煎粿',loc='Infobox; Lead L135–144',name='Apam balik / Martabak manis')
add('MY,ID','Seri_muka','세리 무카','찹쌀층과 판단 커스터드층을 포갠 말레이 디저트. 두 층에 코코넛밀크를 사용한다.','glutinous rice|찹쌀|core|;pandan custard|판단 커스터드|core|;coconut milk|코코넛밀크|core|','dessert,rice','',loc='Lead L122–123')
add('MY,ID','Kuih_lapis','쿠에 라피스','쌀가루·설탕·코코넛밀크를 층층이 찌는 동남아 과자. 구운 라피스레깃과 구별한다.','rice flour|쌀가루|core|;sugar|설탕|core|;coconut milk|코코넛밀크|core|;pandan|판단|typical|;tapioca flour|타피오카가루|typical|','dessert,grain','',loc='Infobox; Lead L126–147',name='Kue lapis',rel=[('WP_D231','related_regional_dish','태국 카놈찬과 유사하지만 원문이 별개 지역 명칭으로 구분한다.')])
add('MY,CN,TW','Popiah','포피아','푸젠·차오저우 계열의 생춘권. 밀가루 피에 채소와 여러 속재료를 넣는다.','wheat flour wrapper|밀가루 피|core|wheat;vegetables|채소|core|;jicama|히카마|typical|root;carrot|당근|typical|root;tofu|두부|optional|;peanut|땅콩|optional|peanut;egg omelette|달걀 오믈렛|optional|egg','vegetables,wrap','薄餅',loc='Infobox L124; Lead L149–150; Wrapper L159',variants=['말레이시아 국가 연결은 문서의 관련 지역 서술 범위에서만 사용한다.'])
add('MY,TH,ID,IN','Curry_puff','커리 퍼프','커리 속을 넣어 튀기거나 굽는 작은 페이스트리. 닭·감자 및 다른 속은 여러 변형이다.','pastry shell|페이스트리피|core|;curry filling|커리 속|core|;chicken|닭고기|typical|land;potato|감자|typical|root;egg|달걀|variant_only|egg;sardine|정어리|variant_only|fish','pastry,snack','',loc='Associated cuisine; Lead; Malaysia L130–164',rel=[('WP_D259','related_but_distinct','원문이 사모사 영향과 커리퍼프의 별개 명칭을 설명한다.')])
add('IN','Avial','아비알','케랄라의 채소·코코넛 스튜. 채소 배합과 커드·망고·타마린드 선택이 다르다.','vegetables|채소|core|;coconut|코코넛|core|;coconut oil|코코넛유|core|;curry leaves|커리잎|core|;curd|커드|optional|;raw mango|풋망고|optional|;tamarind pulp|타마린드 과육|optional|','vegetables,stew','അവിയല്‍',loc='Lead; Ingredients L131–138')
add('IN','Thoran','토란','케랄라의 잘게 썬 채소와 코코넛 볶음이다. 채소 종류와 마늘·양파 추가형은 다양하다.','vegetables|채소|core|;grated coconut|코코넛채|core|;mustard seeds|겨자씨|core|mustard;curry leaves|커리잎|core|;turmeric|강황|core|;garlic|마늘|optional|allium;onion|양파|optional|allium','vegetables,stir-fry','',loc='Lead; Preparation L129–141')
add('IN','Undhiyu','운디유','구자라트 수라트의 계절 채소 요리로 채소와 무티아를 약한 불에 익힌다.','vegetables|채소|core|;unripe banana|덜 익은 바나나|core|;eggplant|가지|core|;potato|감자|core|root;purple yam|자색 얌|core|root;muthia|무티아|core|;garlic|마늘|typical|allium;coconut|코코넛|optional|','vegetables,stew','ઊંધિયું',loc='Lead; Preparation L123–130')
add('IN','Sarson_ka_saag','사르손 카 사그','겨자잎에 향신료를 넣어 익히는 인도 북부 등의 요리다. 기름과 기 등의 선택이 있다.','mustard greens|겨자잎|core|mustard;garlic|마늘|typical|allium;ginger|생강|typical|;chili|고추|typical|;oil|기름|optional|;ghee|기|optional|','vegetables,stew','',loc='Region; Lead; Preparation L125–143')
add('IN','Makki_di_roti','마키 키 로티','옥수수가루로 만들어 타와에 굽는 인도 여러 지역의 무발효 납작빵이다.','maize flour|옥수수가루|core|;butter|버터|optional|;ghee|기|optional|','bread,grain','',loc='Lead; Serving L131–144',name='Makki ki roti')
add('IN','Akki_rotti','아키 로티','카르나타카의 쌀가루 납작빵. 채소를 섞는 형과 익힌 쌀을 더하는 코다구형이 있다.','rice flour|쌀가루|core|;onion|양파|optional|allium;carrot|당근|optional|root;green chili|풋고추|typical|;cooked rice|익힌 쌀|variant_only|;butter|버터|optional|','bread,grain','',loc='Lead; Variants L121–129')
add('IN','Pesarattu','페사라투','안드라프라데시의 녹두 반죽 도사. 생강·고추를 갈아 반죽하며 처트니와 곁들인다.','mung bean|녹두|core|;ginger|생강|core|;green chili|풋고추|core|;salt|소금|core|;peanut chutney|땅콩 처트니|optional|peanut','legumes,pancake','',loc='Lead; Preparation L126–143',rel=[('WP_D041','named_variant','원문이 녹두 반죽을 사용하는 도사 종류라고 명시한다.')])
add('IN,LK','Upma','우프마','남인도에서 유래한 걸쭉한 아침 곡물 요리로 스리랑카에서도 먹는다. 세몰리나와 쌀가루 대안이 있다.','semolina|세몰리나|typical|wheat;coarse rice flour|굵은 쌀가루|variant_only|;onion|양파|typical|allium;lentils|렌틸류|typical|;ginger|생강|typical|;ghee|기|optional|;oil|기름|optional|','grain,porridge','',loc='Lead L146–147; Preparation L188–189')
add('IN','Uttapam','우타팜','남인도의 두꺼운 도사 종류. 우라드달과 쌀 반죽에 채소 고명을 올린다.','urad dal|우라드달|core|;rice|쌀|core|;oil|기름|core|;tomato|토마토|typical|;onion|양파|typical|allium;carrot|당근|optional|root','legumes,pancake','',loc='Lead; Preparation L128–136',rel=[('WP_D041','named_variant','도사보다 두껍고 고명이 있는 명명된 종류로 원문이 구별한다.')])
add('IN','Medu_vada','메두 바다','우라드달을 갈아 고리처럼 빚고 튀긴 남인도 간식이다.','black lentil (Vigna mungo)|우라드달|core|;oil|기름|core|;ginger|생강|optional|;cumin|커민|optional|;coconut|코코넛|optional|','legumes,fried','',loc='Lead; Preparation L135–152')
add('IN','Misal_pav','미살 파브','마하라슈트라의 콩 커리를 빵과 먹는 요리. 양파·고수 등의 고명이 있다.','vegetable curry|채소 커리|core|;bread roll|빵|core|;moth beans|모스콩|typical|;mung bean|녹두|variant_only|;onion|양파|core|allium;lemon|레몬|core|;coriander|고수|core|;buttermilk|버터밀크|optional|milk','legumes,bread','मिसळपाव',loc='Lead; Preparation L131–142',rel=[('WP_D265','related_but_distinct','파브 빵과 커리를 먹는 형식은 관련되지만 콩 커리를 쓰는 미살 파브는 별도 음식이다.')])
add('IN','Modak','모다크','코코넛·재거리 소를 쌀 또는 밀 반죽에 싸서 찌거나 튀기는 인도 과자다.','grated coconut|코코넛채|core|;jaggery|재거리|core|;rice flour|쌀가루|optional|;wheat flour|밀가루|optional|wheat;khowa|코아|optional|;ghee|기|optional|','dessert,dumpling','मोदक',loc='Lead L160–162')
add('LK','Lunumiris','루누미리스','고추와 소금으로 만드는 스리랑카 곁들임. 원문의 양파·생선 포함 설명은 별도 변형 및 명칭 혼선이 있어 고정하지 않았다.','chili|고추|core|;salt|소금|core|;lime juice|라임즙|typical|;shallot|샬롯|variant_only|allium;Maldives fish|몰디브피시|variant_only|fish','side,condiment','ලුණු මිරිස්',loc='Lead; Ingredients L114–133',variants=['원문이 카타삼볼을 별개라고 하면서 재료 설명을 섞는 부분이 있다. 기본 고추·소금 외에는 변형으로만 보존한다.'])
add('LK','Kalu_dodol','칼루 도돌','키툴 재거리·쌀가루·코코넛밀크를 오래 졸이는 스리랑카 과자다.','kithul jaggery|키툴 재거리|core|;rice flour|쌀가루|core|;coconut milk|코코넛밀크|core|;cashew|캐슈|optional|nut','dessert,grain','කලු දොදොල්',loc='Lead L117; Preparation L140')
add('LK','Lavariya','라바리야','쌀가루 실국수 안에 코코넛·녹두·재거리 소를 넣어 찌는 스리랑카 간식이다.','rice flour|쌀가루|core|;grated coconut|코코넛채|core|;mung bean|녹두|core|;jaggery|재거리|core|;oil|기름|core|','dessert,legumes','ලැවරියා',loc='Lead; Preparation L111–116',rel=[('WP_D245','named_filled_variant','이디야팜 실국수에 단 소를 싸는 명명된 음식이다.')])
add('LK,IN','Athirasa','아티라사','재거리와 쌀가루 반죽을 납작하게 튀기는 스리랑카·인도의 과자다.','jaggery|재거리|core|;rice flour|쌀가루|core|','dessert,fried','අතිරස',loc='Lead L105',rel=[('WP_D253','named_variant_candidate','국가 요리 문서는 케붐 종류로도 열거한다. 독립 음식군 수로 해석하지 말고 검토할 관계다.')])
add('LK','Thala_guli','탈라 굴리','참깨·말린 코코넛·재거리·소금으로 빚는 스리랑카 과자다.','sesame seeds|참깨|core|sesame;desiccated coconut|말린 코코넛|core|;jaggery|재거리|core|;salt|소금|core|;peanut|땅콩|variant_only|peanut','dessert,seed','තල ගුලි',loc='Lead; Preparation L112–124')
add('LK','Sri_Lankan_cuisine','폴 로티','코코넛채를 반죽에 섞어 만드는 스리랑카 무발효 로티다.','dough|반죽|core|;shredded coconut|코코넛채|core|','bread,grain','',loc='Roti L257',name='Pol roti')
add('LK','Sri_Lankan_cuisine','고담바 로티','스리랑카의 밀가루 납작빵이다.','wheat flour|밀가루|typical|wheat','bread,grain','',loc='Roti L255',name='Godamba roti')
add('LK','Sri_Lankan_cuisine','말레이 아차루','스리랑카 말레이 공동체와 연결된 채소 절임이다.','vegetables|채소|core|;pickling sauce|절임 소스|core|','vegetables,pickled','',loc='Malay achcharu L277',name='Malay achcharu')
add('LK','Sri_Lankan_cuisine','바바트','소 또는 염소의 위·내장을 커리로 익히거나 튀기는 스리랑카 요리다.','cattle or goat stomach|소 또는 염소의 위|core|land;intestines|내장|core|meat','meat,curry','',loc='Babath L287',name='Babath')
add('LK','Sri_Lankan_cuisine','에코르 솝','스리랑카 말레이 공동체의 소꼬리 국이다.','oxtail|소꼬리|core|beef','meat,soup','',loc='Ekor sop L301',name='Ekor sop')
add('LK','Sri_Lankan_cuisine','운두 왈랄루','마탈레 지역에서 우라드콩 가루와 키툴 당밀로 만드는 과자다.','urad bean flour|우라드콩 가루|core|;kithul treacle|키툴 당밀|core|','legumes,dessert','',loc='Sweets L328',name='Undu walalu / pani walalu')
add('LK','Sri_Lankan_cuisine','웰리 탈라파','쌀가루와 코코넛 당밀을 쓰는 스리랑카 과자다.','rice flour|쌀가루|core|;coconut treacle|코코넛 당밀|core|','grain,dessert','',loc='Sweets L330',name='Weli thalapa')
add('LK','Sri_Lankan_cuisine','완두 아파','밀가루와 코코넛 당밀로 만드는 스리랑카 케이크형 과자다.','wheat flour|밀가루|core|wheat;coconut treacle|코코넛 당밀|core|;cinnamon|계피|optional|;cardamom|카르다몸|optional|','pastry,dessert','',loc='Sweets L324',name='Wandu appa / pushnambu',rel=[('WP_D244','named_variant_candidate','국가 요리 문서가 단맛 호퍼 종류로도 언급하므로 앱 음식군 중복 검토가 필요하다.')])

# Explicit final source clarification, not an ingredient inference.
for r in rows:
    if r['title']=='Yakisoba':
        r['ings']=r['ings'].replace('Chinese-style noodles|중국식 면|core|','wheat-flour Chinese-style noodles|밀가루 중국식 면|core|wheat')
        r['ings']=r['ings'].replace('cabbage|양배추|core|','cabbage|양배추|typical|').replace('onion|양파|core|allium','onion|양파|typical|allium')
        r['local']='焼きそば'; r['loc']='Infobox; Lead L137–143; Preparation L156'
    if r['title']=='Popiah': r['loc']+='; Malaysia L170, L188'
    if r['name']=='Dried radish omelet':
        r['ings']=r['ings'].replace('egg|달걀|core|egg','omelet|오믈렛|core|')
    if r['title']=='Patjuk':
        r['rel'].append(('WP_D019','named_regional_variant_candidate','일반 죽 계열과 앱 묶음 관계를 검토하되 팥을 쓰는 명명된 한국 음식을 별개로 보존한다.'))

from urllib.parse import unquote, quote, urlparse
base=json.loads((P.parent/'위키백과 나라별 음식 확장 수집/food_catalog.json').read_text())
options=json.loads((P.parent/'음식 룰렛 식이 규칙과 데이터/option_catalog.json').read_text())
actual_ids={x['id'] for x in options['entries']}
observations=json.loads((P/'asia_source_observations.json').read_text())
def urlnorm(u): return unquote(u).replace(' ','_').rstrip('/').split('#')[0]
def norm(n): return re.sub(r'[^a-z0-9가-힣]','',unicodedata.normalize('NFKD',n).encode('ascii','ignore').decode().lower()) if re.search('[a-zA-Z]',n) else re.sub(r'\W','',n)
country_names={'KR':'대한민국','JP':'일본','CN':'중국','TW':'대만','VN':'베트남','TH':'태국','ID':'인도네시아','MY':'말레이시아','IN':'인도','LK':'스리랑카'}
sources=[]; foods=[]; source_by_url={}; profiles={}; discovery=[]

params={
'E001':{'excluded_origins':['animal bodies','avian eggs','animal milk','honey'],'processing_aids':'UNKNOWN'},
'E002':{'excluded_origins':['animal bodies and slaughter-derived ingredients'],'eggs_allowed':True,'dairy_allowed':True},
'E003':{'excluded_origins':['animal bodies and slaughter-derived ingredients','avian eggs'],'dairy_allowed':True},
'E004':{'excluded_origins':['animal bodies and slaughter-derived ingredients','animal milk'],'eggs_allowed':True},
'E005':{'excluded_origins':['land mammals','poultry'],'fish_crustaceans_molluscs_allowed':True,'eggs_allowed':True,'dairy_allowed':True,'honey_allowed':True,'unidentified_meat':'UNKNOWN'},
'A001':{'selected_target':'explicit animal milk, fermented milk and condensed milk','all_animal_milk_species':True,'processed_form_exception':False,'dose_exception':False},
'A002':{'selected_target':'explicit avian eggs, yolks and egg noodles','all_avian_egg_species':True,'baked_egg_exception':False,'dose_exception':False},
'A003':{'selected_target':'explicit peanut and peanut sauce/powder','oil_refinement':'not_evaluated'},
'A004':{'selected_nut_ingredients':['cashew','chestnut'],'unspecified_nuts':'UNKNOWN'},
'A005':{'selected_target':'explicit soybean and soybean flour','tofu_soy_sauce_unlisted_subingredients':'UNKNOWN'},
'A006':{'selected_target':'explicit wheat flour/dough/gluten and catalog-listed semolina','unspecified_flour':'UNKNOWN','form_exception':False},
'A007':{'selected_target':'all explicitly identified fish and fish-derived ingredients','quantity_exception':False,'other_seafood':'independent_options'},
'A008':{'selected_target':'all explicitly identified crustaceans and their ingredients','quantity_exception':False,'generic_seafood':'UNKNOWN'},
'A009':{'selected_target':'all explicitly identified molluscs and their ingredients','quantity_exception':False,'generic_seafood':'UNKNOWN'},
'A010':{'selected_target':'explicit sesame seeds, sesame oil and sesame dressing','oil_form_exception':False,'dose_exception':False},
'A011':{'selected_target':'explicit mustard seeds and mustard greens','part_exception':False},
'A012':{'selected_target':'explicit celery','all_parts':True},
'P001':{'excluded_targets':['explicit pork flesh','explicit pork fat','explicit pork blood','pork sausage'],'unknown_animal_derivatives':'UNKNOWN','halal_status':'UNKNOWN'},
'P002':{'excluded_targets':['beef','beef stock','oxtail'],'milk':'not_excluded','unknown_animal_derivatives':'UNKNOWN'},
'P003':{'excluded_groups':['all fish','all crustaceans','all molluscs'],'seaweed':'not_excluded','allergy_status':'independent'},
'P005':{'rule_type':'ingredient-use prohibition','excluded_inputs':['rice wine used in preparation'],'residual_ethanol':'UNKNOWN','unidentified_mirin_alcohol_content':'UNKNOWN'},
'P008':{'excluded_species':['garlic','onion','shallot','scallion','spring onion','green onion'],'forms':'explicit named ingredients; unnamed compound internals not inferred','FODMAP_or_religious_equivalence':'not_assumed'},
'P016':{'excluded_targets':['potato','sweet potato','radish','carrot','taro','burdock root','purple yam','jicama','cassava'],'included_forms':['explicit edible underground part','named flour or starch'],'all_root_or_religious_equivalence':'not_assumed'},
'P018':{'excluded_tissues':['animal blood','stomach','intestines'],'species_scope':'article-named animal tissue; unknown source not inferred','broth_and_processing_aids':'not_evaluated'}
}
tag_ids={'meat':['E001','E002','E003','E004'],'land':['E001','E002','E003','E004','E005'], 'pork':['E001','E002','E003','E004','E005','P001'],'beef':['E001','E002','E003','E004','E005','P002'], 'fish':['E001','E002','E003','E004','A007','P003'],'crustacean':['E001','E002','E003','E004','A008','P003'],'mollusc':['E001','E002','E003','E004','A009','P003'],'egg':['E001','E003','A002'],'milk':['E001','E004','A001'],'honey':['E001'],'peanut':['A003'],'nut':['A004'],'soy':['A005'],'wheat':['A006'],'sesame':['A010'],'mustard':['A011'],'celery':['A012'],'allium':['P008'],'root':['P016'],'wine':['P005'],'offal':['P018']}
compound_unknown={'tofu':['A005'],'fried tofu':['A005'],'firm tofu':['A005'],'soy sauce':['A005','A006'],'sweet soy sauce':['A005','A006'],'dashi':['E001','E002','E003','E004','A007','P003'],'miso soup':['A005','E001','A007'],'miso':['A005'],'cheese':['A001','E001','E004'],'butter':['A001','E001','E004'],'ghee':['A001','E001','E004'],'gelatin':['E001','E002','E003','E004','E005'],'pandan custard':['A001','A002'],'mayonnaise':['A002'],'meringue':['A002'],'ice cream':['A001','A002'],'Vietnamese sausage':['E001','E002','E003','E004','E005','P001'],'tempeh':['A005'],'mirin':['P005']}

def profile(oid):
    if oid not in profiles:
        profiles[oid]={'profile_id':f'AS3_REF_{oid}_01','option_id':oid,'is_user_profile':False,'parameters':params[oid]}
    return {'profile_id':profiles[oid]['profile_id'],'catalog_option_id':oid,'is_user_profile':False,'evaluation_mode':'explicit ingredient avoidance predicate only','clinical_suitability':'UNKNOWN','cross_contact':'UNKNOWN','quantity_and_tolerance':'UNKNOWN',**params[oid]}

compound_unknown['omelet']=['A002','E001','E003']
compound_unknown['soy-based sweet sauce']=['A005','A006']
compound_unknown['curd']=['A001','E001','E004']
compound_unknown['khowa']=['A001','E001','E004']

for n,r in enumerate(rows,1):
    fid=f'AS3_D{n:03d}'; eid=f'AS3_E{n:03d}'; cid=f'{fid}_C01'
    url='https://en.wikipedia.org/wiki/'+quote(r['title'],safe="_()'-")
    key=urlnorm(url)
    obs=[o for o in observations if key in [urlnorm(o['requested_url']),urlnorm(o['url'])] and o['verification_status']=='확인']
    if r['title']=='Dotori-muk':obs=[o for o in observations if o.get('title')=='Dotori-muk']
    assert obs, (r['title'],'missing direct source record')
    if key not in source_by_url:
        sid=f'AS3_S{len(sources)+1:03d}';source_by_url[key]=sid
        revisions=[o['revision_id'] for o in obs if o.get('revision_id')]
        sources.append({'source_id':sid,'url':url,'title':obs[-1].get('title') or r['title'].replace('_',' '),'language':'en','verification_status':'확인','accessed_at':'2026-10-29','revision_id':revisions[-1] if revisions else None,'access_method':'web.run direct rendered article body; related sections inspected','license_note':'Wikipedia contributors. 한국어 요약·번역; 원문 링크 유지. 개별 판본·추가 약관 재배포 검토 미완료.','access_observations':obs,'evidence':[]})
    sid=source_by_url[key]; source=next(s for s in sources if s['source_id']==sid)
    ingredients=[]; hits={}; uncertain={}
    for j,item in enumerate(r['ings'].split(';'),1):
        en,ko,presence,tags=item.split('|');tags=tags.split(',') if tags else []
        if any(t in en for t in ['blood','stomach','intestines']): tags.append('offal')
        ingredients.append({'name_en':en,'name_ko':ko,'presence':presence,'form':'원문 명시 수준; 복합 원료의 미기재 하위 성분은 추정하지 않음','role':'article-described component','evidence_ids':[eid]})
        for oid in {o for t in tags for o in tag_ids.get(t,[])}:
            (hits if presence=='core' else uncertain).setdefault(oid,[]).append(ko)
        for oid in compound_unknown.get(en,[]): uncertain.setdefault(oid,[]).append(ko+'(하위 구성 미확인)')
    if 'E001' not in hits and 'E001' not in uncertain: uncertain['E001']=['전체 레시피·가공 보조제 미확인']
    findings=[]
    for oid in sorted(set(hits)|set(uncertain)):
        conflict=oid in hits; foods_ko=', '.join(hits.get(oid,uncertain.get(oid,[])))
        findings.append({'option_id':oid,'result':'FALSE' if conflict else 'UNKNOWN','scope':f'{cid}의 원문 명시 구성에 대한 고정 원료 회피 하위조건. 실제 업소·개인 임상·모든 변형에 확대하지 않음.','reference_parameters':profile(oid),'reason_ko':f'핵심 원료 {foods_ko}가 이 참조 프로필의 제외 대상과 충돌한다. 음식명 전체를 영구 제외하는 판정은 아니다.' if conflict else f'{foods_ko}: 선택·일반·변형 원료 또는 구성 공백이므로 전체 구성의 포함/부재를 확정할 수 없다.','evidence_ids':[eid]})
    source['evidence'].append({'evidence_id':eid,'locator':r['loc'],'paraphrase_ko':r['desc']+' 명시 재료: '+', '.join(f"{x['name_ko']}({x['presence']})" for x in ingredients)+'.','claim_type':'food_identity_country_and_composition','scope':f'{cid}: 설명된 조리 또는 명명된 변형만; 다른 레시피·업소에 일반화 금지'})
    langs={'KR':'ko','JP':'ja','CN':'zh','TW':'zh','VN':'vi','TH':'th','ID':'id','MY':'ms','IN':'und','LK':'si'}
    name=r['name'] or r['title'].replace('_',' ')
    food={'food_id':fid,'primary_source_id':sid,'name_en':name,'name_local':[{'text':r['local'],'language':langs[r['country'].split(',')[0]],'evidence_ids':[eid]}] if r['local'] else [],'name_ko':r['ko'],'name_ko_status':'원문 한글 표기' if r['country']=='KR' else '번역/음역, 현지 검수 전','country_associations':[{'code':c,'name':country_names[c],'relation':'documented cuisine or serving-region association; non-exclusive','evidence_ids':[eid]} for c in r['country'].split(',')],'categories':r['cats'].split(','),'description_ko':r['desc'],'composition_id':cid,'composition_scope':'Wikipedia의 해당 조리 설명 또는 명명된 변형. optional/typical/variant_only는 모든 조리법의 고정 성분이 아님.','ingredients':ingredients,'variants':[{'label':v,'changes':v,'evidence_ids':[eid]} for v in r['variants']],'composition_completeness':'partial','unresolved_components':['복합 원료의 하위 성분·전체 소스·육수·기름 배합','개별 레시피·변형 선택·분량·영양·의료 기준','실제 업소·교차접촉·인증·종교 조건·지도 검색 미검증'],'reported_dietary_labels':[{'label':'vegetarian','scope':'source-reported label only, not a verified dietary result','evidence_ids':[eid]}] if 'reported_vegetarian' in r['extra'] else [],'dietary_findings':findings,'maps_query':{'term':r['local'] or name,'status':'planned_untested','location':None,'country_is_food_context':True,'venue_or_dietary_verification':False},'source_ids':[sid],'production_eligible':False,'identity_relationship_candidates':[{'existing_food_id':old,'relationship':kind,'reason_ko':why,'evidence_ids':[eid],'status':'candidate_for_review_not_merged'} for old,kind,why in r['rel']]}
    foods.append(food)
    food['aliases']=[{'text':a.strip(),'language':'romanized','evidence_ids':[eid]} for a in name.split(' / ')] if ' / ' in name else []
    if not r['local']:food['maps_query']['term']=name.split(' / ')[0]
    if r['title']=='Karedok' and food['name_local']: food['name_local'][0]['language']='su'
    if r['title']=='Apam_balik' and food['name_local']: food['name_local'][0]['language']='zh'

# Same-source records are intentionally distinct named dishes, not URL-deduplicated.
for f in foods:
    same=[x['food_id'] for x in foods if x['primary_source_id']==f['primary_source_id'] and x['food_id']!=f['food_id']]
    if same:f['shared_article_identity_review']={'status':'reviewed_named_compositions_not_aliases','other_food_ids':same,'note':'같은 문서의 서로 다른 명명된 음식과 해당 행/절의 구성을 보존했다.'}
for f in foods:
    if f['name_en']=='Nasi kerabu':
        parent=next(x for x in foods if x['name_en']=='Nasi ulam')
        f['identity_relationship_candidates'].append({'existing_food_id':parent['food_id'],'relationship':'named_regional_variant','reason_ko':'원문이 나시 울람의 종류로 명시. 카오얌 별칭을 추가 음식으로 세지 않는다.','evidence_ids':f['ingredients'][0]['evidence_ids'],'status':'candidate_for_review_not_merged'})

failed={}
for o in observations:
    if o['verification_status']=='확인 불가':failed.setdefault(urlnorm(o['requested_url']),[]).append(o)
for key,os in failed.items():
    sid=f'AS3_S{len(sources)+1:03d}'
    sources.append({'source_id':sid,'url':os[0]['requested_url'],'title':None,'language':'en','verification_status':'확인 불가','accessed_at':'2026-10-29','revision_id':None,'access_method':'web.run direct attempt; no bypass','failure_reason':os[-1]['failure_reason'],'access_observations':os,'evidence':[]})
    discovery.append({'candidate_url':os[0]['requested_url'],'source_ids':[sid],'status':'direct_access_failed','reason_ko':os[-1]['failure_reason'],'food_created_from_failed_source':False,'next_step':'문서 존재·별칭·공개 Wikipedia 본문 대조 필요. 다른 성공 문서로 확인한 음식은 해당 source_id만 근거로 삼았다.'})
discovery.extend([{'candidate':'Taiwanese cuisine: Nabeyaki egg noodles / Neritic squid rice noodles','status':'not_added_source_inconsistency','reason_ko':'L239–240의 한자명과 영문 설명이 뒤바뀐 듯해 채택하지 않았다. 원문 수정·교차 확인 필요.'},{'candidate':'Cucumber salad','status':'not_added_too_generic','reason_ko':'구체 중국 조리형과 국가별 구성을 충분히 분리하지 못해 신규 음식으로 넣지 않았다.'},{'candidate':'Peanut soup','status':'not_added_regional_composition_gap','reason_ko':'대만 연결은 있지만 구체 대만형 재료와 기존 다른 지역 땅콩국의 관계를 이번 범위에서 해결하지 못했다.'},{'candidate':'Sikhye','status':'not_added_scope_prioritization','reason_ko':'본문 확인했으나 이번 확장은 음식·간식 구성을 우선해 음료 신규 수에 넣지 않았다.'}])

baseline_names={norm(x['name_en']):x['food_id'] for x in base['foods']}
baseline_urls={}
for x in base['foods']:
    baseline_urls.setdefault(urlnorm(x.get('canonical_article_url','')),[]).append(x['food_id'])
    if x.get('name_ko'):baseline_names[norm(x['name_ko'])]=x['food_id']
    for a in x.get('aliases',[]):
        v=a if isinstance(a,str) else a.get('text','')
        if v:baseline_names[norm(v)]=x['food_id']
    for a in x.get('name_local',[]):baseline_names[norm(a['text'])]=x['food_id']
exact_names=[]
for x in foods:
    for name in [x['name_en'],x['name_ko']]+[a['text'] for a in x['name_local']]+[a['text'] for a in x['aliases']]:
        if norm(name) in baseline_names:exact_names.append((x['food_id'],name,baseline_names[norm(name)]))
url_overlap=[(x['food_id'],baseline_urls[urlnorm(next(s['url'] for s in sources if s['source_id']==x['primary_source_id']))]) for x in foods if urlnorm(next(s['url'] for s in sources if s['source_id']==x['primary_source_id'])) in baseline_urls]
eids={e['evidence_id'] for s in sources for e in s['evidence']};sids={s['source_id'] for s in sources};fids={f['food_id'] for f in foods}
assert len(fids)==len(foods) and len(sids)==len(sources) and len(eids)==len(foods)
for f in foods:
    assert f['primary_source_id'] in sids and f['production_eligible'] is False
    for i in f['ingredients']:assert set(i['evidence_ids'])<=eids
    for d in f['dietary_findings']:assert d['option_id'] in actual_ids and set(d['evidence_ids'])<=eids and d['result'] in ['FALSE','UNKNOWN']
    for rel in f['identity_relationship_candidates']:assert rel['existing_food_id'] in fids|{b['food_id'] for b in base['foods']}
for f,old in url_overlap:
    next(x for x in foods if x['food_id']==f)['shared_baseline_article_review']={'baseline_food_ids':old,'status':'reviewed_different_named_food_in_same_cuisine_article','note':'국가 요리 문서 공유는 음식 동일성 근거가 아니며 음식명·해당 행을 따로 대조했다.'}
assert not exact_names, exact_names
country_counts=Counter(c['code'] for f in foods for c in f['country_associations'])
coverage={c:{'baseline_count':sum(any(a['code']==c for a in f['country_associations']) for f in base['foods']),'new_count':country_counts[c],'cumulative':sum(any(a['code']==c for a in f['country_associations']) for f in base['foods'])+country_counts[c],'categories':dict(Counter(cat for f in foods if any(a['code']==c for a in f['country_associations']) for cat in f['categories']))} for c in country_names}
counts=Counter(d['option_id'] for f in foods for d in f['dietary_findings'] if d['result']=='FALSE')
unknown=sum(d['result']=='UNKNOWN' for f in foods for d in f['dietary_findings'])
metadata={'dataset_id':'AS3-2026-10-29','date':'2026-10-29','timezone':'Asia/Seoul','stage':'Wikipedia descriptive research staging','is_synthetic_dataset':False,'production_eligible':False,'source_policy':'Wikipedia 직접 열람 본문. 음식 사실이며 커뮤니티 수요·의료·업소 검증 아님.','attribution':'Wikipedia contributors; 짧은 한국어 번역·요약. 이미지·직접 인용·전체 원문 저장 없음.','food_count':len(foods),'source_count':len(sources),'verified_unique_source_urls':sum(s['verification_status']=='확인' for s in sources),'failed_unique_urls':len(failed),'languages_actually_reviewed':['en'],'language_note':'영어 Wikipedia 본문만 직접 검토. 현지어 표기는 영어 문서에 실제 보인 것만 옮겼고 현지어판·전문가 검수는 하지 않았다.','reference_profiles':list(profiles.values()),'dietary_known_negative_count':sum(counts.values()),'dietary_negative_counts_by_option':dict(sorted(counts.items())),'dietary_explicit_unknown_count':unknown,'dietary_pass_count':0,'remaining_options_policy':'이 delta에 없는 옵션은 UNKNOWN. 통합기가 실제 119개 목록으로 각 음식의 참조행을 확장한다. 사용자별 다중 요구 인스턴스 평가와 다르다.','evaluation_policy':'명시 핵심 원료와 고정 E/A/P 회피 프로필 사이의 충돌만 FALSE. typical/optional/variant_only 및 복합원료 미기재 성분은 UNKNOWN. 임상·정량·종교·인증·접촉·완전 레시피는 검증하지 않았다.','coverage_note':'10개국을 위한 신규 116개 음식/명명된 구성 표본. 독립 음식군 수·대표성·전수·출시 가능성을 뜻하지 않는다.','category_counts':dict(Counter(c for f in foods for c in f['categories'])),'qa':{'ids_unique':True,'evidence_and_source_refs_valid':True,'actual_option_catalog_count':len(actual_ids),'option_ids_in_actual_119_catalog':True,'normalized_name_alias_overlap_with_627':exact_names,'primary_article_overlap_with_627':url_overlap,'shared_cuisine_articles_reviewed_as_distinct_rows':True,'semantic_family_relations_recorded':sum(len(f['identity_relationship_candidates']) for f in foods),'production_eligible_false_all':True,'maps_queries_untested_all':True,'not_a_full_source_semantics_audit':True}}
data={'metadata':metadata,'sources':sources,'foods':foods,'discovery_queue':discovery,'coverage':coverage}
(P/'asia_delta.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
md=['# 아시아 Wikipedia 음식 3차 확장','', '## 신규 음식과 국가별 범위','', '### Takeaway',f"직접 확인한 신규 음식·명명된 구성 {len(foods)}개를 저장했다. 국가 연결은 {sum(country_counts.values())}개이며 여러 나라에 속하는 음식은 한 레코드로 보존했다.",'', '### Cited Findings']
for c,v in coverage.items(): md.append(f"- {country_names[c]}: 기존 {v['baseline_count']} + 신규 연결 {v['new_count']} = {v['cumulative']}개.")
md+=['','| ID | 국가 | 음식 | 확인한 구성 요약 | 원문 |','|---|---|---|---|---|']
for f in foods: md.append(f"| {f['food_id']} | {', '.join(a['code'] for a in f['country_associations'])} | {f['name_ko']} ({f['name_en']}) | {f['description_ko']} | [Wikipedia]({next(s['url'] for s in sources if s['source_id']==f['primary_source_id'])}) |")
md+=['','### Inferences','- 채소·콩·곡물 범위가 늘었지만 재료 일부가 식물성이라는 사실로 적합 판정을 만들지 않았다. 구성·검색 다양성의 추가이지 임상·식당 검증 결과가 아니다.','','### Gaps','- 한국어 음역과 지도 질의는 검수·시험 전이다. 국가 연결은 독점적 기원 주장이나 출시 국가 확정이 아니다.','','## 식이 근거와 판정 경계','','### Takeaway',f"고정 참조 프로필의 원료 충돌 FALSE {sum(counts.values())}건과 구체 UNKNOWN {unknown}건을 기록했다. TRUE는 0건이다. 전체 119행 확장은 통합 단계가 담당한다.",'','### Cited Findings']
for f in foods:
    neg=[x['option_id'] for x in f['dietary_findings'] if x['result']=='FALSE']
    if neg:md.append(f"- {f['food_id']} {f['name_ko']}: {', '.join(neg)} 원료 충돌. [해당 Wikipedia 본문]({next(s['url'] for s in sources if s['source_id']==f['primary_source_id'])})")
md+=['','### Inferences','- FALSE는 JSON에 명시한 프로필·구성 범위에서만 성립한다. 같은 음식의 모든 업소·변형·사용자를 제외하는 판단이 아니다.','','### Gaps','- 미기재 재료 부재, 복합원료 내부, 임상 허용량, 종교·인증, 교차접촉을 확인하지 않았다. 채식이라는 원문 표현은 reported_dietary_labels에만 보존했다.','','## 출처·동일성 검사와 남은 범위','','### Takeaway',f"성공한 고유 출처 {metadata['verified_unique_source_urls']}개, 실패 고유 URL {len(failed)}개를 구별했다. 실제 읽은 언어는 영어 1개이며 revision_id는 본문 반환값에 보인 경우만 기록했다.",'','### Cited Findings','- 국가 요리 문서의 다른 행은 URL만으로 합치지 않았다. [대만 요리](https://en.wikipedia.org/wiki/Taiwanese_cuisine), [스리랑카 요리](https://en.wikipedia.org/wiki/Sri_Lankan_cuisine), [태국 음식 목록](https://en.wikipedia.org/wiki/List_of_Thai_dishes).','- 닭죽·호박죽·흑임자죽은 구성과 이름이 분명한 종류로 구분했다. [한국 죽](https://en.wikipedia.org/wiki/Juk_(Korean_food)).','', '### Inferences',f"- 627개 기준과 정규화 이름·별칭의 정확 일치 {len(exact_names)}건. 기존과 주출처 문서 공유 {len(url_overlap)}건은 음식명을 대조해 별개 행으로 기록했다. 유사 계열 관계 후보 {metadata['qa']['semantic_family_relations_recorded']}건은 검토용으로 보존했다.",'','### Gaps','- 구조 검사는 모든 원문 의미·별칭 관계의 완결된 검수를 뜻하지 않는다. 접근 실패는 discovery_queue와 source 관찰 이력에서 이유별로 보존했다.','- 대만 요리 문서 L239–240의 이름·설명 혼선, 스리랑카 루누미리스의 카타삼볼 구별 문제는 명시했고 전자를 채택하지 않았다.']
(P/'asia_delta.md').write_text('\n'.join(md)+'\n')
print(json.dumps({'food_count':len(foods),'coverage':{c:x['new_count'] for c,x in coverage.items()},'source_urls':metadata['verified_unique_source_urls'],'failed_urls':len(failed),'false':sum(counts.values()),'unknown':unknown,'false_by_option':counts,'name_overlap':exact_names,'article_overlap_count':len(url_overlap)},ensure_ascii=False))
