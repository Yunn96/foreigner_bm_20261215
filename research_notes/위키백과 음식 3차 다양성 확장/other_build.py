import json,pathlib,collections,re,unicodedata,urllib.parse
OUT=pathlib.Path(__file__).parent
ROOT=OUT.parent.parent
rows=[]
def add(country,name,ko,cats,article,locator,desc,ingredients,**extra):
 rows.append(dict(country=country,name=name,ko=ko,cats=cats.split(','),article=article,locator=locator,desc=desc,ingredients=ingredients,**extra))
def table(country,article,data):
 for l in data.strip().split('\n'):
  name,ko,cats,locator,desc,ing=l.split('|');add(country,name,ko,cats,article,locator,desc,ing)
# 직접 열람한 본문의 번역 요약. c=core,t=typical,o=optional,v=variant_only.
table('MA','List_of_Moroccan_dishes','''
Ferakh Maamer|페라크 마메르|meat,grain|Main dishes L127|쿠스쿠스를 채운 닭 요리.|chicken=닭;couscous=쿠스쿠스;raisin=건포도;almond=아몬드;sugar=설탕;honey=꿀;onion=양파;garlic=마늘;ginger=생강;cinnamon=계피;saffron=사프란;orange blossom water=오렌지꽃수
Kefta magawara|케프타 마가와라|meat,egg|Main dishes L130|토마토와 달걀을 곁들인 케프타 타진.|kefta=케프타;tomato=토마토;egg=달걀
Maakouda|마아쿠다|vegetable,snack|Main dishes L137|감자 튀김.|potato=감자
Moroccan cigars|모로코 시가르|meat,pastry|Main dishes L140|반죽으로 쇠고기를 감싼 요리.|ground beef=다진 쇠고기;dough=반죽
Djaj mqalli|자즈 므칼리|meat|Main dishes L142|보존 레몬을 넣은 닭 요리.|chicken=닭;preserved lemon=보존 레몬
Bakoula|바쿨라|vegetable,salad|Salads L154|익힌 잎채소 샐러드.|v:mallows=아욱;v:spinach=시금치;parsley=파슬리;cilantro=고수;lemon=레몬;olive=올리브
Lhzina|르지나|fruit,salad|Salads L158|오렌지와 올리브 샐러드.|orange=오렌지;paprika=파프리카;black olive=검은 올리브
Faqqas|파카스|dessert,biscuit|Desserts L174|세몰리나 가루 과자.|semolina=세몰리나
Qrashel|크라셸|bread|Desserts L188|참깨와 향신료를 넣은 단맛 빵.|sesame=참깨;anise=아니스;fennel=회향
''')
add('MA','Khlea','클레아','meat','Khlea','Lead L116–117','말리고 지방에 보존한 고기.','meat=고기;garlic=마늘;coriander=고수;cumin=쿠민;oil=기름;animal fat=동물성 지방;t:beef=쇠고기;t:lamb=양고기;v:camel meat=낙타고기',revision='1378888085')
add('MA','Merguez','메르게즈','meat','Merguez','Lead and composition L138–143; Morocco association in List_of_Moroccan_dishes L136','양·소고기로 만드는 향신료 소시지.','lamb or beef=양고기 또는 쇠고기;lamb intestine=양의 창자;cumin=쿠민;v:chili pepper=고추;v:harissa=하리사;o:garlic=마늘',additional_article='List_of_Moroccan_dishes',additional_country=['FR'])
add('MA','Gazelle ankles','가젤 앵클스','dessert,pastry','Gazelle_ankles','Lead and Ingredients L123–148; Morocco association List_of_Moroccan_dishes L177','아몬드를 채운 초승달 모양 과자.','almond=아몬드;flour=가루;sugar=설탕;butter=버터;orange blossom water=오렌지꽃수;cinnamon=계피;v:date paste=대추야자 페이스트',additional_article='List_of_Moroccan_dishes')
add('MA','Kourdass','쿠르다스','meat','Kourdass','Lead and Preparation L107–126','소금에 절이고 말린 양 내장 요리.','lamb offal=양 내장;lamb stomach=양 위;lamb intestine=양 창자;salt=소금;o:cumin=쿠민;o:garlic=마늘;o:hot red pepper=매운 고추;o:saffron=사프란')
add('MA','Meskouta','메스쿠타','dessert,cake','Meskouta','Lead L111–112','여러 향으로 만드는 모로코 케이크.','v:orange=오렌지;v:lemon=레몬;v:vanilla=바닐라',revision='1371468996')
table('ET','Ethiopian_cuisine','''
Quanta|콴타|meat,snack|Overview L177|향신료로 양념해 말린 쇠고기.|beef=쇠고기;spices=향신료
Siga wat|시가 와트|meat,stew|Amhara dishes L247|베르베레를 넣은 쇠고기 스튜.|beef=쇠고기;berbere=베르베레
Anebabero|아네바베로|bread|Amhara dishes L248|인제라를 겹쳐 버터로 적신 요리.|injera=인제라;butter=버터;berbere=베르베레
Kocho|코초|bread|Overview L175–176|발효한 엔세트로 만든 빵 같은 음식.|enset=엔세트
Fatira (Ethiopian pancake)|파티라|bread,breakfast|Breakfast L370|가루 반죽을 부쳐 꿀과 먹는 팬케이크.|flour=가루;honey=꿀;t:egg=달걀
Kolo|콜로|grain,snack|Snacks L378|볶고 양념한 곡물 간식.|barley=보리;o:safflower kernel=홍화씨;o:chickpea=병아리콩;o:peanut=땅콩
Chukkoo|추코|grain|Oromo dishes L275|통곡물에 버터와 향신료를 더한 음식.|whole grain=통곡물;butter=버터;spices=향신료
Maarqaa|마르카|grain,porridge|Oromo dishes L279|밀과 우유를 넣은 죽.|wheat=밀;milk=우유;chili=고추;spices=향신료
Itto|이토|vegetable,meat,stew|Oromo dishes L280|양고기와 채소를 함께 쓰는 요리.|tomato=토마토;potato=감자;ginger=생강;garlic=마늘;lamb=양고기
''')
add('ET','Kitcha','키차','bread','Kitcha','Lead L117–120','얇게 팬에 굽는 무발효 빵.','flour=가루;water=물;salt=소금;t:wheat flour=밀가루',local=['ቅጫ','ቂጣ','Maxinoo'])
add('ET','Fit-fit','핏핏','bread,breakfast','Fit-fit','Lead and Injera fit-fit L138–144','잘게 찢은 빵을 양념과 버무린 아침 음식.','bread=빵;v:injera=인제라;v:kitcha=키차;t:clarified butter=정제 버터;t:berbere=베르베레;v:onion=양파',aliases=['fir-fir','chechebsaa'])
add('ET','Hilbet','힐베트','legume','Hilbet','Lead L106–107','콩·렌틸 가루를 익혀 크림처럼 만든 음식.','fava bean=잠두;fenugreek=호로파;lentil=렌틸;spices=향신료;chili pepper sauce=고추 소스',local=['ሕልበት'],labels=['vegan (source-reported only)'],revision='1370831796')
table('NG','Nigerian_cuisine','''
Tuwo masara|투오 마사라|grain|Rice-based L167|북부의 옥수수가루 음식.|corn flour=옥수수가루
Gbegiri|그베기리|legume,soup|Bean-based L181|요루바의 콩 수프.|bean=콩
Abula soup|아불라 수프|legume,vegetable,soup|Bean-based L182|그베기리·에웨두·스튜를 합친 음식.|gbegiri=그베기리;ewedu soup=에웨두 수프;stew=스튜
Adalu|아달루|legume,grain|Bean-based L187|콩과 스위트콘 포타주.|bean=콩;sweetcorn=스위트콘
Kilishi|킬리시|meat,snack|Meat L202|얇게 말리고 구운 양념 고기.|meat=고기;chili pepper=고추;spices=향신료;herbs=허브
Asun|아순|meat|Meat L206|고추와 향채를 넣은 염소고기 구이.|goat meat=염소고기;onion=양파;habanero=하바네로;garlic=마늘;bell pepper=피망
Dambu nama|담부 나마|meat|Meat L204|북부의 고기 플로스.|meat=고기
Ewedu soup|에웨두 수프|vegetable,soup|Soups and stews L217|황마 잎을 갈아 끓인 수프.|jute leaves=황마 잎
Ogbono soup|오그보노 수프|meat,vegetable,soup|Soups and stews L233|오그보노 씨를 넣는 수프.|ogbono seed=오그보노 씨;leafy greens=잎채소;vegetables=채소;seasonings=조미료;meat=고기
Ofe nsala|오페 은살라|vegetable,soup|Soups and stews L234|우타지 잎을 쓰는 이그보 수프.|utazi leaves=우타지 잎
Ofe onugbu|오페 오누그부|soup|Soups and stews L235|코코얌과 생선·고기를 넣은 수프.|cocoyam=코코얌;palm oil=팜유;fish=생선;meat=고기;seasonings=조미료
Ofada stew (ayamase)|오파다 스튜|meat,stew|Soups and stews L236|팜유와 고기를 넣는 요루바 스튜.|palm oil=팜유;unripe pepper=풋고추;tomato=토마토;beef=쇠고기;tripe=천엽;cow skin=소가죽;locust bean=로커스트빈
Ofe oha|오페 오하|vegetable,soup|Soups and stews L238|익혀 으깬 코코얌을 넣는 수프.|cocoyam=코코얌;palm oil=팜유;seasonings=조미료
Ofe owerri|오페 오웨리|vegetable,soup|Soups and stews L240|여러 잎채소와 코코얌 수프.|okazi leaves=오카지 잎;ugu leaves=우구 잎;uziza leaves=우지자 잎;oha leaves=오하 잎;cocoyam=코코얌
Ofe okazi|오페 오카지|vegetable,soup|Soups and stews L242|야생 시금치·고기·생선 수프.|wild spinach=야생 시금치;achi=아치;meat=고기;fish=생선
''')
table('GH','Ghanaian_cuisine','''
Akple|아크플레|grain|Foods made with maize L148|에웨의 옥수수가루 음식.|corn flour=옥수수가루
Yoroyoro|요로요로|grain|Foods made with maize L156|옥수수를 부드럽게 삶은 음식.|maize=옥수수;pepper=고추;onion=양파
Fufu (Ghanaian preparation)|푸푸|starch|Foods made with cassava L170|삶은 전분 작물을 찧은 음식.|v:cassava=카사바;v:plantain=플랜테인;v:yam=얌;v:cocoyam=코코얌
Ampesie|암페시에|starch|Foods made with yam L187|얌 등 전분 작물을 삶은 곁들임.|t:yam=얌;v:plantain=플랜테인;v:cocoyam=코코얌;v:potato=감자;v:cassava=카사바
Etor|에토르|starch|Sweet foods L220|삶아 으깬 작물에 팜유를 섞은 음식.|palm oil=팜유;v:plantain=플랜테인;v:yam=얌;t:peanut=땅콩;t:egg=달걀
Tatale (plantain fritter)|타탈레|fruit,snack|Sweet foods L222|익은 플랜테인 튀김.|ripe plantain=익은 플랜테인
Nkate cake|은카테 케이크|dessert,legume|Sweet foods L222|땅콩으로 만드는 과자.|peanut=땅콩
Kube cake|쿠베 케이크|dessert|Sweet foods L222|코코넛으로 만드는 과자.|coconut=코코넛
Maasa|마아사|legume,grain,snack|Breakfast L213|콩·플랜테인·옥수수가루 튀김.|bean=콩;ripe plantain=익은 플랜테인;maize meal=옥수수가루
Gari soakings|가리 소킹스|starch,dessert|Sweet foods L224–225|가리에 우유와 땅콩을 섞은 음식.|gari=가리;sugar=설탕;peanut=땅콩;milk=우유
''')
add('GH','Hausa koko','하우사 코코','grain,porridge','Hausa_koko','Lead L114–119','향신료를 넣은 기장 죽.','t:millet=기장;spices=향신료;v:corn=옥수수;v:sorghum=수수',additional_country=['NG'],aliases=['za koko'])
add('GH','Aprapransa','아프라프란사','grain','Aprapransa','Lead L114–119','볶은 옥수수가루를 팜넛 수프에 섞은 음식.','roasted corn flour=볶은 옥수수가루;palm nut soup=팜넛 수프;t:seafood=해산물;t:vegetables=채소')
table('EG','Egyptian_cuisine','''
Bedengan mekhalel|베덴간 메할렐|vegetable|Starters L340|마늘과 고추를 채운 절인 가지.|eggplant=가지;garlic=마늘;chili pepper=고추;coriander=고수;spices=향신료
Salata baladi|살라타 발라디|vegetable,salad|Starters L343|토마토·오이·양파 샐러드.|tomato=토마토;cucumber=오이;onion=양파;chili=고추;parsley=파슬리;cumin=쿠민;coriander=고수;vinegar=식초;oil=기름
Sobet|소베트|seafood,salad|Starters L344|갑오징어를 차게 내는 샐러드.|cuttlefish=갑오징어
Bamia|바미아|meat,vegetable,stew|Dishes L359|양고기·오크라·토마토 스튜.|lamb=양고기;okra=오크라;tomato=토마토
Fatta (Egyptian preparation)|파타|meat,grain,bread|Dishes L362|쌀·양고기·빵을 쌓아 소스를 더한 음식.|rice=쌀;lamb=양고기;eish baladi=에이시 발라디;v:tomato sauce=토마토 소스;v:vinegar sauce=식초 소스
Gollash|골라시|pastry|Dishes L368|얇은 필로 반죽에 속을 채운 음식.|phyllo dough=필로 반죽;v:minced meat=다진 고기;v:cheese=치즈
Kabab halla|카바브 할라|meat,stew|Dishes L372|양파와 쇠고기를 천천히 익힌 스튜.|beef=쇠고기;onion=양파;v:stock=육수;v:water=물;o:potato=감자;o:vegetables=채소
Kamounia|카무니아|meat,stew|Dishes L373|쇠고기와 쿠민 스튜.|beef=쇠고기;cumin=쿠민;o:offal=내장
Kaware|카와레|meat,soup|Dishes L374|소 발을 삶아 먹는 요리.|cow trotters=소 발
Keshk (Egyptian pudding)|케슈크|dairy,porridge|Dishes L376|요구르트와 가루로 만든 짭짤한 푸딩.|yogurt=요구르트;flour=가루;o:fried onion=튀긴 양파;o:chicken broth=닭 육수;o:chicken=닭
Koftet rozz|코프테트 로즈|meat,grain|Dishes L378|쌀과 다진 고기를 섞은 미트볼.|minced meat=다진 고기;crushed rice=부순 쌀;herbs=허브;tomato sauce=토마토 소스;t:beef=쇠고기;t:camel meat=낙타고기
Rozz be-laban|로즈 벨라반|grain,dessert|Desserts L423|우유와 쌀을 끓인 푸딩.|white rice=흰쌀;milk=우유;sugar=설탕;vanilla=바닐라;o:cinnamon=계피;o:nuts=견과;o:ice cream=아이스크림
Sad el hanak|사드 엘 하나크|dessert|Desserts L424|가루를 버터·설탕과 익힌 디저트.|flour=가루;butter=버터;sugar=설탕;o:coconut=코코넛;o:nuts=견과
Sawabe Zeinab|사와베 제이나브|dessert,pastry|Desserts L425|세몰리나 반죽을 튀겨 시럽에 담근 과자.|flour=가루;semolina=세몰리나;ghee=기;t:yeast=효모;sugar syrup=설탕 시럽
Qatayef|카타예프|dessert,pancake|Desserts L426|크림 등의 속을 채운 작은 팬케이크.|pancake=팬케이크;cream=크림;v:nuts=견과;v:raisin=건포도
''')
table('ZA','South_African_cuisine','''
Bokkoms|보콤스|seafood|Game and meats L277|통 숭어를 절여 말린 음식.|mullet=숭어;salt=소금
Gesmoorde vis|게스무르데 비스|seafood,vegetable|Meals L295|생선에 감자와 토마토소스를 더한 요리.|v:salted cod=염장 대구;v:snoek=스누크;potato=감자;tomato sauce=토마토 소스;o:apricot=살구;o:grape=포도
Hoenderpastei|훈데르파스테이|meat,pie|Meals L296|아프리칸스의 닭 포트파이.|chicken=닭;pastry=파이 반죽
Kaiings|카이잉스|meat|Meals L297|양 꼬리·옆구리를 잘라 천천히 익힌 음식.|lamb tail or flank=양 꼬리 또는 옆구리
Oepsies|웁시스|meat,snack|Meals L299|체리를 베이컨으로 감싸 구운 음식.|cherry=체리;bacon=베이컨;barbecue sauce=바비큐 소스
Paptert|파프테르트|grain,dairy,pie|Meals L300|파프에 치즈·토마토·베이컨을 넣은 타르트.|pap=파프;cheese=치즈;canned tomato=통조림 토마토;bacon=베이컨
Iinkobe|인코베|grain,salad|Meals L320|삶은 옥수수로 만든 여름 샐러드.|boiled corn=삶은 옥수수
Sigwaqani|시과카니|legume,grain|Meals L321|삶은 콩과 옥수수가루 음식.|boiled bean=삶은 콩;maize meal=옥수수가루
Mqhavunyeko|므카부니에코|legume,grain|Meals L322|불린 옥수수와 콩 음식.|corn=옥수수;bean=콩
Umvubo|움부보|grain,dairy|Meals L327|마른 파프에 산유를 섞은 음식.|sour milk=산유;dry pap=마른 파프
Inhloko|인흘로코|meat,stew|Meals L328|소나 양의 머리를 삶은 스튜.|cow or sheep head=소 또는 양 머리
Braaibroodjie|브라이브루이키|bread,vegetable,dairy|Breads L336|치즈·토마토·양파를 넣어 구운 샌드위치.|bread=빵;tomato=토마토;cheese=치즈;onion=양파;peach chutney=복숭아 처트니;salt=소금;pepper=후추
Kota (spatlo)|코타|bread|Breads L343|빵 속에 짭짤한 속을 넣은 샌드위치.|bread=빵;t:polony=폴로니;t:cheese=치즈;t:atchar=아차르;t:french fries=감자튀김
Morogo (cooked greens)|모로고|vegetable|Fruits and plants L357|잎채소를 삶아 먹는 음식.|wild leafy greens=야생 잎채소;t:onion=양파;t:potato=감자
Cape Malay yellow rice|케이프 말레이 옐로 라이스|grain|Cape Malay cookery L229|강황과 건포도를 넣은 쌀 음식.|rice=쌀;turmeric=강황;raisin=건포도;cinnamon=계피;sugar=설탕
''')
add('MA','Ghoriba','고리바','dessert,biscuit','List_of_Moroccan_dishes','Desserts L175','아니스·참깨 또는 견과 등을 쓰는 과자.','v:anise=아니스;v:sesame=참깨;v:almond=아몬드;v:raisin=건포도',aliases=['Ghriyyaba'],other_read_article='Ghoriba',identity_note='Ghoriba 링크는 Ghorayeba로 리다이렉트. 여러 지역형 전체 재료를 모로코형 필수 원료로 가져오지 않음.')
# Mexico: dedicated article bodies directly read, named source alternatives kept separate.
add('MX','Caldo tlalpeño','칼도 틀랄페뇨','meat,legume,vegetable,soup','Caldo_tlalpeño','Lead L118','닭과 병아리콩·채소 수프.','chicken=닭;chickpea=병아리콩;carrot=당근;green bean=그린빈;chicken broth=닭 육수;garlic=마늘;onion=양파;epazote=에파소테;cumin=쿠민;chipotle=치포틀레;t:avocado=아보카도;t:cheese=치즈;t:lime=라임',revision='1335475224')
add('MX','Aguachile','아구아칠레','seafood','Aguachile','Lead L120–126','생해산물을 고추·라임 액에 담근 요리.','seafood=해산물;t:shrimp=새우;t:raw fish=생선;t:chiltepin=칠테핀;t:lime juice=라임즙;t:cucumber=오이;t:red onion=적양파;t:salt=소금')
add('MX','Tortilla soup','토르티야 수프','soup,grain','Tortilla_soup','Lead L114–115','튀긴 옥수수 토르티야를 넣은 수프.','corn tortilla=옥수수 토르티야;tomato=토마토;garlic=마늘;onion=양파;epazote=에파소테;t:chicken broth=닭 육수;t:pasilla chili=파시야 고추;t:chicharron=치차론;t:avocado=아보카도;t:queso panela=파넬라 치즈;t:crema=크레마',revision='1375892085',aliases=['sopa de tortilla'])
add('MX','Pambazo','팜바소','bread,starch','Pambazo','Lead L126–133','고추 소스에 적셔 튀긴 속채운 빵.','bread=빵;guajillo pepper sauce=과히요 고추 소스;potato=감자;v:chorizo=초리소;t:lettuce=상추;t:salsa=살사;t:cream=크림;t:queso fresco=프레스코 치즈')
add('MX','Chalupa','찰루파','grain,snack','Chalupa','Lead and Preparation L124–136','마사 반죽을 오목하게 튀겨 속을 담은 음식.','corn masa=옥수수 마사;v:chicken=닭;v:pork=돼지고기;v:onion=양파;v:chipotle=치포틀레;v:salsa=살사;t:cheese=치즈;t:lettuce=상추')
add('MX','Memela','메멜라','grain,legume,snack','Memela','Lead and Preparation L116–124','토핑을 올린 멕시코 지역 옥수수 반죽 요리.','corn masa=옥수수 마사;t:black bean=검은콩;t:salsa=살사;t:pepper=고추;t:cabbage=양배추;t:mole negro=몰레 네그로;t:guacamole=과카몰레;t:cheese=치즈',related=[('WP_D538','regional_named_preparation','Sope와 거의 같은 지역 명칭이나 토핑이 다르다고 본문이 설명. 별도 음식군으로 단정하지 않음.')])
add('MX','Chilorio','칠로리오','meat','Chilorio','Lead and Preparation L113–128','돼지고기를 고추 양념에 조리한 시날로아 요리.','pork=돼지고기;lard=라드;dried chili=말린 고추;t:onion=양파;t:cumin=쿠민;t:garlic=마늘')
add('MX','Mixiote','미시오테','meat','Mixiote','Lead and Preparation L113–123','포장해 익히는 멕시코 고기 요리.','meat=고기;pasilla chili=파시야 고추;guajillo chili=과히요 고추;cumin=쿠민;thyme=타임;marjoram=마조람;bay leaf=월계수잎;clove=정향;garlic=마늘;t:mutton=양고기;t:rabbit=토끼고기;v:chicken=닭;v:pork=돼지고기;o:nopales=노팔')
add('MX','Enfrijoladas','엔프리홀라다스','grain,legume','Enfrijoladas','Lead L111–113','콩 소스로 덮는 속채운 토르티야.','corn tortilla=옥수수 토르티야;bean=콩;t:cheese=치즈;t:onion=양파;t:cream=크림;t:garlic=마늘;v:lard=라드;v:vegetable oil=식물성 기름',revision='1354888226',related=[('WP_D529','related_named_dish','Enchilada와 닮았으나 콩 소스를 쓰는 별도 명명 음식.')])
add('MX','Huevos rancheros','우에보스 란체로스','egg,grain','Huevos_rancheros','Infobox and Lead L126–136','달걀·토르티야·살사 아침 음식.','egg=달걀;tortilla=토르티야;salsa=살사;t:refried beans=리프라이드빈;v:avocado=아보카도;v:guacamole=과카몰레')
add('MX','Papadzules','파파드술레스','egg,grain','Papadzules','Lead L114–115','달걀을 채워 호박씨 소스와 먹는 토르티야.','corn tortilla=옥수수 토르티야;pumpkin seed=호박씨;hard-boiled egg=삶은 달걀;tomato=토마토;pepper=고추',related=[('WP_D529','related_named_dish','Enchilada와 형태가 비슷하나 호박씨 소스·달걀의 명명 구성이 별도.')])
add('MX','Huarache','우아라체','grain,legume','Huarache_(food)','Lead L117–123','콩을 넣은 긴 마사 반죽에 토핑을 올린 음식.','corn masa=옥수수 마사;pinto bean=핀토빈;salsa=살사;onion=양파;potato=감자;cilantro=고수;queso fresco=프레스코 치즈;v:ground beef=다진 쇠고기;v:tongue=혀;o:nopales=노팔',related=[('WP_D538','related_named_dish','Sope와 닮았으나 형태가 다름.'),('WP_D539','related_named_dish','Tlacoyo와 유사하나 본문은 같은 것으로 분류하지 않음.')])
add('MX','Caldo de queso','칼도 데 케소','dairy,vegetable,soup','Caldo_de_queso','Lead L110–116','소노라의 감자·치즈 수프.','cheese=치즈;potato=감자;onion=양파;tomato=토마토;green chili=풋고추;oregano=오레가노;water=물;o:tomato puree=토마토 퓌레;o:chicken broth=닭 육수')
# Brazil
add('BR','Baião de dois','바이앙 지 도이스','grain,legume','Baião_de_dois','Lead L110–117','쌀과 콩을 함께 조리한 음식.','rice=쌀;bean=콩;t:queijo coalho=코알류 치즈;v:dried meat=말린 고기')
add('BR','Pato no tucupi','파투 누 투쿠피','meat','Pato_no_tucupi','Lead and Preparation L111–118','투쿠피 소스에 조리한 오리.','duck=오리;tucupi=투쿠피;jambu=잠부;salt=소금;water=물;t:white rice=흰쌀;t:manioc flour=카사바가루',revision='1342255679')
add('BR','Maniçoba','마니소바','vegetable,meat','Maniçoba','Lead L114–115','오래 끓인 카사바 잎과 고기 요리.','manioc leaves=카사바 잎;salted pork=염장 돼지고기;dried meat=말린 고기;t:bacon=베이컨;t:sausage=소시지;t:rice=쌀;t:cassava meal=카사바가루')
add('BR','Galinhada','갈리냐다','meat,grain','Galinhada','Lead L115–120','닭과 쌀을 함께 익힌 스튜.','rice=쌀;chicken=닭',revision='1280488152')
add('BR','Virado','비라두','legume,grain,meat','Virado','Lead L112–116','콩·카사바가루와 여러 곁들임을 담은 식사.','bean=콩;onion=양파;garlic=마늘;fat=지방;salt=소금;manioc flour=카사바가루;pork chop=돼지갈비;sausage=소시지;plantain=플랜테인;egg=달걀;kale=케일;rice=쌀;pork rind=돼지 껍질',aliases=['virado à Paulista'])
add('BR','Bolinho de chuva','볼리뉴 지 슈바','dessert','Bolinho_de_chuva','Lead L112–118','작은 반죽을 튀겨 설탕을 묻힌 과자.','flour=가루;egg=달걀;milk=우유;v:baking powder=베이킹파우더;v:baking soda=베이킹소다;cinnamon=계피;sugar=설탕',additional_country=['PT'])
add('BR','Bolo de rolo','볼루 지 홀루','dessert,cake','Bolo_de_rolo','Lead L118–128','구아바 페이스트를 얇게 말아 넣은 케이크.','flour=가루;egg=달걀;butter=버터;sugar=설탕;guava paste=구아바 페이스트')
add('BR','Bolo de fubá','볼루 지 푸바','dessert,cake,grain','Bolo_de_fubá','Lead L111–117','곱게 간 옥수수가루 케이크.','maize flour=옥수수가루;v:coconut milk=코코넛밀크;v:anise=아니스;v:guava paste=구아바 페이스트;v:cheese=치즈')
add('BR','Curau','쿠라우','grain,dessert','Curau','Lead L118–123','옥수수 즙과 우유를 끓인 디저트.','unripe maize=덜 익은 옥수수;milk=우유;sugar=설탕',aliases=['corá','papa-de-milho'],related=[('WP_D554','homonym_review','북부에서는 canjica라고도 하나 본문 구성은 옥수수 즙 커스터드. 기존 Canjica의 알곡 조리와 동명이형 관계 검토 필요.')])
add('BR','Barreado','바헤아두','meat,starch','pt:Barreado','Lead L125–134; Características L147–148','쇠고기를 부드럽게 익혀 카사바가루와 먹는 요리.','beef=쇠고기;onion=양파;garlic=마늘;pork fat=돼지 지방;black pepper=후추;bay leaf=월계수잎;cumin=쿠민;cassava flour=카사바가루;t:rice=쌀;t:plantain=플랜테인')
add('BR','Abará','아바라','legume,seafood','pt:Abará','Lead L175; Preparo L187–191','콩 반죽을 잎에 싸 쪄낸 바이아 음식.','black-eyed pea=동부콩;onion=양파;salt=소금;dried shrimp=말린 새우;palm oil=팜유',revision='71725129',related=[('WP_D114','related_named_preparation','Akara/Acarajé와 같은 반죽 계열이나 찌는 방법·팜유 혼합이 다르다고 본문이 구별.')])
add('BR','Cuscuz paulista','쿠스쿠스 파울리스타','grain,vegetable','pt:Cuscuz_paulista','Lead L122–129; Características L155–158','옥수수가루를 재료와 익혀 틀에 굳힌 요리.','yellow corn flour=노란 옥수수가루;t:tomato sauce=토마토 소스;t:tomato=토마토;t:olive oil=올리브유;t:boiled egg=삶은 달걀;t:pea=완두;t:corn=옥수수;t:heart of palm=야자 심;t:olive=올리브;t:sardine=정어리;v:chicken=닭;v:tuna=참치;v:shrimp=새우',related=[('WP_D454','regional_named_variant','Maghreb couscous의 브라질 변형으로 명시되며 옥수수가루와 틀에 굳히는 구성이 다름.')])
add('BR','Quibebé','키베베','vegetable','Quibebe','Lead L117–124','호박을 끓이거나 으깬 음식.','winter squash=겨울호박;v:milk=우유;v:sugar=설탕;v:corn flour=옥수수가루;v:fresh cheese=생치즈',additional_country=['AR'],aliases=['kiveve'])
# Peru
add('PE','Shambar','샴바르','grain,legume,meat,soup','Shambar','Lead L108–116','밀과 콩류·여러 고기를 넣은 수프.','wheat=밀;fava bean=잠두;pea=완두;chickpea=병아리콩;dry bean=말린 콩;meat=고기;v:chicken=닭;v:ham=햄;v:beef=쇠고기;v:pork skin=돼지 껍질;garlic=마늘;black pepper=후추;cumin=쿠민;aji panca=아히 판카;aji mirasol=아히 미라솔;parsley=파슬리;vegetable oil=식물성 기름',revision='1354869871')
add('PE','Aguadito de pollo','아구아디토 데 포요','meat,soup','Aguadito','Lead L115–118','고수를 넣은 닭과 채소 수프.','chicken=닭;cilantro=고수;vegetables=채소;o:chicken hearts=닭 심장;o:chicken liver=닭 간;o:chicken gizzard=닭 모래주머니;o:potato=감자;o:corn=옥수수;o:pea=완두;o:rice=쌀;o:noodles=국수;o:red pepper=홍고추',revision='1312185371')
add('PE','Seco','세코','meat,stew','Seco_(food)','Lead L115–120','산미 있는 소스에 재우고 조리한 고기 스튜.','meat=고기;v:chicken=닭;v:beef=쇠고기;v:goat meat=염소고기;v:vinegar=식초;v:chicha=치차;v:beer=맥주;v:naranjilla=나랑히야;t:aji=아히;t:huacatay=우아카타이;t:cilantro=고수')
add('PE','Butifarra (Peruvian sandwich)','부티파라','meat,bread','Butifarra_(sandwich)','Lead and Description L113–118','돼지고기 햄과 샐러드를 넣은 리마 샌드위치.','pork=돼지고기;salsa criolla=살사 크리오야;lettuce=상추;bread=빵')
table('PE','Peruvian_cuisine','''
Cuy chactado|쿠이 차크타도|meat|Andes L300|기니피그를 튀긴 고산지역 음식.|guinea pig=기니피그
Olluquito con charqui|오유키토 콘 차르키|vegetable,meat|Andes L301–302|오유코와 말린 고기를 끓인 스튜.|olluco=오유코;charqui=차르키;t:alpaca=알파카;v:llama=라마;v:sheep meat=양고기;t:white rice=흰쌀
Puka pikanti|푸카 피칸티|vegetable,legume|Andes L307|감자·비트·땅콩을 넣은 아야쿠초 음식.|white potato=감자;beet=비트;yellow chili=노란 고추;mint=민트;peanut=땅콩
Arroz tapado|아로스 타파도|grain,meat|L254–256|고기·달걀 속재료에 쌀을 곁들인 음식.|rice=쌀;minced meat=다진 고기;egg=달걀;olive=올리브;spices=향신료
Pollo a la brasa|포요 아 라 브라사|meat|L257–259|양념에 재워 구운 닭.|chicken=닭;marinade=양념액;t:french fries=감자튀김;t:salad=샐러드;t:sauce=소스
Sancochado|산코차도|meat,vegetable,soup|L260|쇠고기·카사바·감자 국물 요리.|beef=쇠고기;vegetables=채소;cassava=카사바;potato=감자
Ensalada de pallares|엔살라다 데 파야레스|legume,salad|L268|삶아 식힌 리마콩 샐러드.|lima bean=리마콩;onion=양파;tomato=토마토;green aji=풋고추;lime juice=라임즙;oil=기름;salt=소금;vinegar=식초
Chairo (Peruvian preparation)|차이로|soup,meat|Other regional dishes L326|추뇨와 양 내장을 넣은 수프.|black chuno=검은 추뇨;aji panca=아히 판카;sweet potato=고구마;sheep tripe=양 위;chalona=찰로나
Copús|코푸스|meat,starch|Other regional dishes L329|바나나·고구마·고기를 함께 익힌 피우라 음식.|ripe banana=익은 바나나;sweet potato=고구마;hen=암탉;turkey=칠면조;goat meat=염소고기;mutton=양고기
Sangrecita|상그레시타|meat|Other regional dishes L334|닭 피를 향채와 조리한 음식.|chicken blood=닭 피;garlic=마늘;onion=양파;chili=고추;herbs=허브;t:potato=감자;t:sweet potato=고구마;t:cassava=카사바
''')
add('PE','Solterito','솔테리토','vegetable,legume,dairy,salad','es:Solterito','Lead and Description L105–113','삶은 잠두와 채소·치즈 샐러드.','fava bean=잠두;onion=양파;tomato=토마토;queso fresco=프레스코 치즈;potato=감자;corn=옥수수;rocoto=로코토;parsley=파슬리;acidic dressing=산미 드레싱')
add('PE','Cau cau','카우카우','meat,vegetable,stew','es:Cau_cau','Lead and Description L108–118','내장 또는 닭을 감자와 끓인 스튜.','potato=감자;v:tripe=천엽;v:chicken=닭;aji amarillo=아히 아마리요;turmeric=강황;onion=양파;garlic=마늘;mint=민트;parsley=파슬리;t:white rice=흰쌀')
# Argentina, with explicitly named variants flagged as relationships.
add('AR','Sorrentinos','소렌티노스','pasta','Sorrentinos','Lead L112–123','둥근 모양의 아르헨티나 속채운 파스타.','flour=가루;egg=달걀;v:ham=햄;v:mozzarella=모차렐라',composition_note='반죽과 원형 레시피 속을 구별; 햄·모차렐라는 original recipe 범위만.')
add('AR','Humita','우미타','grain','Humita','Lead and Argentina section L123–135','신선한 옥수수를 갈아 싸거나 냄비에 익힌 음식.','fresh maize=신선한 옥수수;o:pumpkin=호박;o:milk=우유',additional_country=['PE'],related=[('WP_D553','regional_named_relative','브라질 명칭 pamonha와의 관계가 본문에 기재. 신선 옥수수 기반 안데스·아르헨티나 조리 범위.'),('WP_D126','related_named_dish','본문은 nixtamalized masa의 tamale와 구별.')])
add('AR','Pollo al disco','포요 알 디스코','meat,vegetable,stew','Pollo_al_disco','Lead L106–111','팬에서 닭과 채소를 익힌 스튜.','chicken=닭;corn=옥수수;pea=완두;tomato=토마토;carrot=당근',revision='1355126089')
add('AR','Chipa','치파','bread,starch','Chipa','Infobox and Lead L128–140','카사바 전분과 치즈를 넣은 작은 빵.','cassava starch=카사바 전분;corn starch=옥수수전분;fat=지방;milk=우유;egg=달걀;cheese=치즈',aliases=['chipá','chipacito'],related=[('WP_D129','related_family_review','Pão de queijo와 같은 전분·치즈 빵 계열이나 해당 문서가 별도 명칭·지역·구성을 설명.')])
add('AR','Tortita negra','토르티타 네그라','bread,dessert','Tortita_negra','Lead and Recipe L108–115','흑설탕을 올린 작은 단맛 빵.','flour=가루;salt=소금;butter=버터;milk=우유;brown sugar=흑설탕',revision='1355089934')
add('AR','Postre Balcarce','포스트레 발카르세','dessert,cake','Postre_Balcarce','Lead L110–126','여러 층과 크림·코코넛을 쌓은 발카르세 케이크.','sponge cake=스펀지케이크;dulce de leche=둘세 데 레체;meringue=머랭;whipped cream=휘핑크림;praline=프랄린;desiccated coconut=말린 코코넛;t:nuts=견과',identity_note='브랜드 명칭과 연결되나 여러 제과점이 생산하는 명명된 지역 케이크 구성으로만 기록. 특정 상품 레코드 아님.')
add('AR','Pastel de papa','파스텔 데 파파','starch,meat','es:Pastel_de_papa','Lead and Argentina L110–135','으깬 감자로 다진 고기를 덮어 굽는 요리.','mashed potato=으깬 감자;minced meat=다진 고기;onion=양파;t:beef=쇠고기;t:cheese=치즈;o:raisin=건포도;o:olive=올리브;o:boiled egg=삶은 달걀')
add('AR','Guiso carrero','기소 카레로','meat,vegetable,stew','es:Guiso_carrero','Lead L101–107; Preparation L119','고기와 여러 채소를 끓이는 스튜.','meat=고기;onion=양파;bell pepper=피망;stock=육수;potato=감자;corn=옥수수;pumpkin=호박;o:noodles=국수;o:cheese=치즈',additional_country=['BR'],revision='168883367')
add('AR','Sándwich de milanesa','산드위치 데 밀라네사','bread','es:Sándwich_de_milanesa','Lead and Tucumán L106–111','밀라네사와 채소를 빵에 넣은 샌드위치.','bread=빵;milanesa=밀라네사;lettuce=상추;tomato=토마토;o:onion=양파;v:mayonnaise=마요네즈;v:mustard=겨자;v:ketchup=케첩',revision='171645223',related=[('WP_D577','dish_using_existing_component','기존 밀라네사를 빵·채소와 조합한 명명된 샌드위치. 밀라네사의 미확인 하위 원료는 자동 복제 안 함.')])
add('AR','Queso y dulce','케소 이 둘세','dairy,dessert','es:Postre_vigilante','Lead and Regions L116–125','치즈와 단맛 과일 페이스트를 함께 내는 음식.','cheese=치즈;fruit paste=과일 페이스트;v:quince=모과;v:guava=구아바;v:sweet potato=고구마',aliases=['vigilante','Romeu e Julieta','ate con queso'],additional_country=['BR','MX','ES'])
add('AR','Milanesa napolitana','밀라네사 나폴리타나','dairy,meat','es:Milanesa_a_la_napolitana','Lead L109–111; variants L123–128','밀라네사 위에 토마토와 치즈를 얹어 굽는 요리.','milanesa=밀라네사;tomato=토마토;mozzarella=모차렐라;o:ham=햄;o:onion=양파;v:veal=송아지고기;v:chicken=닭',related=[('WP_D577','named_variant','기존 Milanesa에 토마토·모차렐라를 더해 굽는 본문 명시 변형.')])
# United States
add('US','Shrimp and grits','슈림프 앤드 그리츠','seafood,grain','Shrimp_and_grits','Lead and Preparations L113–124','새우에 옥수수가루 죽을 곁들인 음식.','shrimp=새우;cornmeal=옥수수가루;v:butter=버터;v:bacon fat=베이컨 지방;v:onion=양파;v:pepper=고추;v:shrimp stock=새우 육수')
add('US','Hushpuppy','허시퍼피','grain,snack','Hushpuppy','Lead L129–139','옥수수가루 반죽을 작은 공 모양으로 튀긴 음식.','cornmeal=옥수수가루;batter=반죽;v:lard=라드;v:oil=기름')
add('US','Brunswick stew','브런즈윅 스튜','meat,vegetable,legume,stew','Brunswick_stew','Lead and Ingredients L116–131','토마토와 여러 채소·고기를 넣는 스튜.','tomato=토마토;meat=고기;t:lima bean=리마콩;t:corn=옥수수;t:okra=오크라;t:vegetables=채소;t:chicken=닭;v:rabbit=토끼;v:squirrel=다람쥐;v:pork=돼지고기;v:beef=쇠고기')
add('US','Burgoo','버구','meat,stew','Burgoo','Lead L122–127','켄터키와 미국 남부의 고기 스튜.','meat=고기;v:pork=돼지고기;v:chicken=닭;v:mutton=양고기')
add('US','Hot Brown','핫 브라운','meat,bread','Hot_Brown','Lead and Infobox L120–128','칠면조와 베이컨·모르네 소스를 쓴 핫샌드위치.','turkey=칠면조;bacon=베이컨;Mornay sauce=모르네 소스;bread=빵;o:ham=햄;o:pimento=피멘토;o:tomato=토마토',composition_note='빵은 샌드위치 명시 범위; 모르네 소스 하위 우유·밀은 원문 미확인이라 자동 추정하지 않음.')
add('US','Cincinnati chili','신시내티 칠리','meat,sauce','Cincinnati_chili','Lead L129–138','스파게티나 핫도그에 올리는 향신료 고기소스.','ground beef=다진 쇠고기;tomato paste=토마토 페이스트;spices=향신료;t:spaghetti=스파게티;v:hot dog=핫도그',related=[('WP_D598','distinct_named_dish','본문은 Chili con carne와 질감·맛·제공 방식이 다르다고 명시.')])
add('US','Waldorf salad','월도프 샐러드','fruit,vegetable,salad','Waldorf_salad','Lead and Infobox L140–149','사과·셀러리 등에 드레싱을 더한 샐러드.','apple=사과;celery=셀러리;t:walnut=호두;t:grape=포도;t:mayonnaise=마요네즈;t:lettuce=상추;v:yogurt dressing=요구르트 드레싱;v:blue cheese=블루치즈')
add('US','Cobb salad','콥 샐러드','vegetable,meat,egg,salad','Cobb_salad','Lead and Infobox L125–131','여러 재료를 줄지어 담는 미국 샐러드.','salad greens=샐러드 잎채소;t:tomato=토마토;t:bacon=베이컨;t:chicken breast=닭가슴살;t:hard-boiled egg=삶은 달걀;t:avocado=아보카도;t:chive=차이브;t:blue cheese=블루치즈;t:red wine vinaigrette=레드와인 비네그레트',composition_note='본문 typically 및 무치즈 변형을 반영해 토핑을 typical로 기록; 레드와인 비네그레트에서 잔류 알코올이나 술 첨가를 추정하지 않음.')
add('US','Green bean casserole','그린빈 캐서롤','vegetable','Green_bean_casserole','Lead L124–125','그린빈에 버섯 수프와 양파를 더해 굽는 음식.','green bean=그린빈;cream of mushroom soup=크림 버섯 수프;fried onion=튀긴 양파')
add('US','Sweet potato pie','스위트 포테이토 파이','dessert,starch','Sweet_potato_pie','Lead L122–128','고구마·우유·달걀 속을 채운 파이.','pie shell=파이 껍질;sweet potato=고구마;evaporated milk=무가당 연유;egg=달걀;sugar=설탕;spices=향신료;t:cinnamon=계피;t:ginger=생강;t:nutmeg=육두구')
add('US','Shoofly pie','슈플라이 파이','dessert,pie','Shoofly_pie','Lead and Description L124–132','당밀 속을 넣은 펜실베이니아 더치 파이.','pie crust=파이 껍질;molasses=당밀;brown sugar=흑설탕;water=물')
add('US','Johnnycake','조니케이크','bread,grain','Johnnycake','Lead L128–133','옥수수가루를 쓰는 납작한 빵.','cornmeal=옥수수가루',aliases=['journey cake','hoecake','shawnee cake','spider cornbread'],related=[('WP_D144','named_family_relative','Cornbread 계열명과 겹칠 수 있으나 옥수수가루 flatbread 명명 형태로 본문 구별. 독립 음식군 수로 합산 금지.')])
add('US','Loco moco','로코모코','grain,egg','Loco_moco','Infobox and Lead L133–145','쌀밥에 패티·달걀·그레이비를 올린 음식.','white rice=흰쌀;hamburger patty=햄버거 패티;fried egg=달걀 프라이;brown gravy=갈색 그레이비;o:grilled onion=구운 양파;o:pickled vegetable=절인 채소',composition_note='본문의 전통형 조합. 패티의 축종·그레이비 배합은 이름만으로 추정하지 않음.')
add('US','Poke','포케','seafood','Poke_(Hawaiian_dish)','Infobox and Lead L143–152','생선을 잘라 소스와 버무린 하와이 음식.','raw fish=생선;sauce=소스;t:tuna=참치;t:sea salt=바다소금;t:inamona=이나모나;t:limu=리무;t:onion=양파;v:soy sauce=간장')
add('US','Spoonbread','스푼브레드','grain,dairy,egg','Spoonbread','Lead and Composition L109–114','숟가락으로 먹는 부드러운 옥수수 음식.','cornmeal=옥수수가루;butter=버터;egg=달걀;v:milk=우유;v:water=물',related=[('WP_D144','named_preparation_variant','Cornbread와 재료가 겹치지만 조리법·부드러운 질감이 다름을 본문이 명시.')])
# Australia / New Zealand: savoury additions and documented Māori dishes.
add('AU','Carpetbag steak','카펫백 스테이크','meat,seafood','Carpetbag_steak','Lead L109–112','쇠고기 스테이크 안에 굴을 채워 구운 음식.','beef steak=쇠고기 스테이크;oyster=굴;t:Worcestershire sauce=우스터 소스',additional_country=['NZ'])
add('AU','Battered sausage','배터드 소시지','snack','Battered_sausage','Lead L113–127','소시지에 튀김옷을 입혀 튀긴 음식.','sausage=소시지;batter=튀김 반죽;t:tomato sauce=토마토 소스',additional_country=['NZ'],aliases=['battered sav','pluto pup','dagwood dog'],composition_note='AU/NZ 절의 일반 소시지·반죽 수준. 영국 절의 돼지고기 레시피를 AU/NZ의 축종으로 자동 전용하지 않음.')
add('AU','Fish and chips','피시 앤드 칩스','seafood,starch','Fish_and_chips','Lead L192–196; Australian_cuisine L338–342; New_Zealand_cuisine L202,273','생선튀김에 감자튀김을 곁들인 음식.','fish=생선;batter=튀김 반죽;chips=감자튀김',additional_country=['NZ'],additional_articles=['Australian_cuisine','New_Zealand_cuisine'])
add('AU','Sausage roll','소시지 롤','bread','Sausage_roll','Lead and Composition L126–134; Australian_cuisine L341; New_Zealand_cuisine L314','소시지 고기를 페이스트리로 감싸 구운 음식.','sausage meat=소시지 고기;puff pastry=퍼프 페이스트리;v:egg=달걀;v:milk=우유',additional_country=['NZ'],additional_articles=['Australian_cuisine','New_Zealand_cuisine'],composition_note='문서 기본형 구성. 별도 채식 모사형은 존재 기록만 두며 원료 부재를 추정하지 않음.')
add('AU','Australian hamburger','오스트레일리아 햄버거','meat,bread,vegetable','Australian_cuisine','Take-away and convenience foods L344','쇠고기 패티와 채소를 담은 호주 햄버거.','beef patty=쇠고기 패티;lettuce=상추;tomato=토마토;bread roll=빵 롤;t:tomato sauce=토마토 소스;v:barbecue sauce=바비큐 소스;o:bacon=베이컨;o:cheese=치즈;o:fried onion=튀긴 양파;o:fried egg=달걀 프라이;o:beetroot=비트;o:pineapple=파인애플')
add('AU','Australian steak sandwich','오스트레일리아 스테이크 샌드위치','meat,bread','Australian_cuisine','Take-away and convenience foods L344–345','얇은 스테이크를 토스트에 넣은 샌드위치.','steak=스테이크;toast=토스트;t:lettuce=상추;t:tomato=토마토;o:bacon=베이컨;o:cheese=치즈;o:egg=달걀;o:beetroot=비트;o:pineapple=파인애플')
add('AU','Potato scallop','포테이토 스캘럽','vegetable,snack','Potato_cake','Lead and Potato scallops L118,133–135','얇은 감자에 반죽을 입혀 튀긴 음식.','potato=감자;batter=튀김 반죽;t:salt=소금;t:vinegar=식초',additional_country=['NZ'],aliases=['potato fritter','potato cake (battered slice)'],related=[('WP_D075','distinct_preparation_review','기존 Reibekuchen의 갈거나 채친 감자 전과 구별되는 얇은 감자 조각 튀김. Potato cake의 모든 동음형을 합치지 않음.')])
add('AU','Avocado toast','아보카도 토스트','bread,fruit','List_of_Australian_and_New_Zealand_dishes','Breakfast L140','토스트에 아보카도를 얹은 음식.','avocado=아보카도;toast=토스트;o:poached egg=수란;o:feta=페타;o:lemon=레몬;o:lime=라임;o:tomato=토마토;o:pumpkin seed=호박씨',additional_country=['NZ'])
add('AU','Chilli scrambled eggs','칠리 스크램블드 에그','bread,egg','List_of_Australian_and_New_Zealand_dishes','Breakfast L141','토스트에 스크램블드에그와 고추를 올린 음식.','toast=토스트;egg=달걀;chilli=고추',additional_country=['NZ'])
add('AU','Cheese and bacon roll','치즈 앤드 베이컨 롤','bread,dairy','List_of_Australian_and_New_Zealand_dishes','Breads L166','치즈와 잘게 썬 베이컨을 올린 빵.','white bread roll=흰빵 롤;cheese=치즈;bacon=베이컨',additional_country=['NZ'])
add('AU','Pumpkin scone','펌프킨 스콘','bread,vegetable','List_of_Australian_and_New_Zealand_dishes','Breads L172','으깬 호박을 넣은 스콘.','mashed pumpkin=으깬 호박;scone dough=스콘 반죽',additional_country=['NZ'])
add('NZ','Kānga waru','캉아 와루','grain,starch,dessert','Kānga_waru','Lead L110–117','옥수수 반죽을 싸서 찐 마오리 푸딩.','cornmeal=옥수수가루;t:sweet potato=고구마',local=['Kānga waru'])
add('NZ','Kānga pirau','캉아 피라우','grain,porridge','Kānga_pirau','Lead L112–122','발효한 옥수수로 만드는 마오리 죽.','maize=옥수수',aliases=['Kānga wai','Kānga kōpiro'],local=['Kānga pirau'])
add('NZ','Toroī','토로이','seafood,vegetable','Toroī','Lead and Production L107–115','홍합과 잎채소를 익혀 발효시킨 음식.','mussel=홍합;leaf vegetable=잎채소;mussel broth=홍합 육수;t:puha=푸하;t:watercress=물냉이;o:chili=고추;o:garlic=마늘',revision='1358430954',local=['Toroī'])
add('NZ','Kiwi onion dip','키위 어니언 딥','dairy,dip','Kiwi_onion_dip','Lead L109–117','크림과 양파 수프 분말을 섞은 딥.','powdered onion soup=양파 수프 분말;reduced cream=리듀스드 크림;o:lemon juice=레몬즙;o:malt vinegar=맥아식초')

# Final identity and country checks; only confirmed country associations are retained.
removed_rows=[]
for x in list(rows):
 if x['name'] in ['Chilli scrambled eggs','Mqhavunyeko']:
  removed_rows.append(x);rows.remove(x)
 if x['name']=='Potato scallop':
  x['related'][0]=('WP_D070',)+x['related'][0][1:]
 if x['name']=='Humita':
  x['name']='Humita a la olla';x['ko']='우미타 아 라 오야';x['additional_country']=[];x['locator']='Argentina L134–135';x['desc']='옥수수를 갈아 냄비에 익히는 아르헨티나 우미타.';x['composition_note']='아르헨티나의 명시된 a la olla 조리형만. 옥수수 껍질에 싸는 pamonha·humita en chala와 구별; 부모 음식군의 신규 독립 증가를 뜻하지 않음.'
 if x['name']=='Memela':x['name']='Memela (Oaxacan preparation)'
 if x['name']=='Cheese and bacon roll':
  x['additional_country']=[];x['additional_article']='Cheese_and_bacon_roll';x['country_article']='Cheese_and_bacon_roll';x['country_locator']='Lead L103';x['country_revision']='1294816326'
 if x['name']=='Avocado toast':
  x['additional_country']=[];x['additional_article']='Avocado_toast';x['country_article']='Avocado_toast';x['country_locator']='Origins L129,151'
 if x['name']=='Pumpkin scone':
  x['additional_country']=[];x['additional_article']='Scone';x['country_article']='Scone';x['country_locator']='International variations / Australia L217–221'
 if x['name']=='Hot Brown':x['locator']='Infobox and Ingredients L120–135';x['composition_note']='빵은 Ingredients L133의 직접 명시. 모르네 소스 하위 우유·밀은 자동 추정하지 않음.'
 if x['name']=='Hausa koko':
  x['ingredients']+=';o:sugar=설탕;o:milk=우유;o:peanut=땅콩';x['locator']='Lead and Overview L114–126'
 if x['name']=='Fatta (Egyptian preparation)':x['related']=[('WP_D417','regional_named_relative','기존 Fatteh와 이름·빵층 계열 관계가 있으나 이집트 문서의 쌀·양고기·에이시 발라디 조합을 별도로 한정.')]
 if x['name']=='Anebabero':x['related']=[('WP_D101','dish_using_existing_component','기존 Injera를 겹쳐 버터와 berbere를 더하는 별도 명명 조합.')]
 if x['name']=='Siga wat':x['related']=[('WP_D107','same_stew_family_different_named_meat','기존 Doro wat의 닭 조합과 구분되는 명시된 쇠고기 wat.')]
 if x['name']=='Kota (spatlo)':x['related']=[('WP_D123','related_bread_container_review','Bunny chow와 빵 용기 계열이지만 본문은 polony·감자튀김 등의 sandwich 구성으로 별도 기재. 동명이형 합치기 전 검토.')]
add('NZ','Cheese scone (New Zealand preparation)','뉴질랜드 치즈 스콘','bread,dairy','Scone','New Zealand L233–238','무가당 스콘에 치즈를 더한 뉴질랜드 간식.','flour=가루;baking powder=베이킹파우더;salt=소금;butter=버터;milk=우유;cheese=치즈',composition_note='뉴질랜드 절의 무가당 기본 반죽 및 명명된 cheese scone 조합에 한정. flour의 곡종은 미기재.')

baseline=json.load(open(ROOT/'research_notes/위키백과 나라별 음식 확장 수집/food_catalog.json'))
oldfoods={x['food_id']:x for x in baseline['foods']};oldsources={x['source_id']:x for x in baseline['sources']}
options=json.load(open(ROOT/'research_notes/음식 룰렛 식이 규칙과 데이터/option_catalog.json'))['entries'];optionids={x['id'] for x in options};assert len(optionids)==119
old_delta=json.load(open(ROOT/'research_notes/위키백과 나라별 음식 확장 수집/europe_delta.json'))
profiles=json.loads(json.dumps(old_delta['metadata']['reference_profiles']).replace('EW2_REF_','AO3_REF_'))
for p in profiles:
 if p['option_id']=='A010':p['parameters']['target']='explicit sesame seeds, sesame paste and tahini'
 if p['option_id']=='P001':p['parameters']={'excluded_target':['explicit pork flesh','explicit pig skin and pork fat'],'unspecified_fat_broth_gelatin':'not_evaluated','halal_status':'UNKNOWN'}
 if p['option_id']=='P002':p['parameters']['excluded_target']=['beef and veal flesh','explicit cattle offal, skin and trotters','beef stock']
def profile(oid,suffix,params):profiles.append(dict(profile_id=f'AO3_REF_{oid}_{suffix}',option_id=oid,is_user_profile=False,parameters=params))
profile('A015','MAMMAL_01',{'excluded_mammalian_inputs':['explicit mammal flesh','explicit mammalian offal','explicit pork fat or lard'],'dairy_policy':'individual plan unknown; not evaluated in this narrow profile','gelatin_policy':'unknown origin and individual plan not evaluated','clinical_result':'UNKNOWN','poultry_fish_eggs':'not excluded by this predicate'})
profile('P009','CHILI_01',{'excluded_ingredients':['explicit chili pepper','habanero','jalapeño','chipotle','guajillo','pasilla','ají varieties','rocoto','chiltepin'],'avoidance_mode':'complete exclusion of these named ingredients','black_pepper_mustard_wasabi':'outside this profile','intensity_or_tolerance_threshold':'not evaluated','generic_spices_or_pepper':'UNKNOWN'})
profile('P016','UNDERGROUND_01',{'excluded_plant_parts':{'potato':'tuber including mashed/cooked form','sweet potato':'storage root','cassava':'storage root including explicitly named starch/flour','yam':'tuber','carrot':'root','beet':'root','onion':'bulb','garlic':'bulb','ginger':'rhizome'},'unspecified_or_composite_plant_part':'UNKNOWN','Jain_or_sattvic_compliance':'not inferred'})
prof={x['option_id']:x for x in profiles}

def norm(x):return ''.join(c for c in unicodedata.normalize('NFKD',x).casefold() if c.isalnum())
def url(article):
 lang,title=article.split(':',1) if article[:3] in ['pt:','es:'] else ('en',article)
 return f'https://{lang}.wikipedia.org/wiki/'+urllib.parse.quote(title.replace(' ','_'),safe='()_')
def canon(u):return urllib.parse.unquote(u).split('#')[0].replace(' ','_').lower()
country_names={'MA':'모로코','ET':'에티오피아','NG':'나이지리아','GH':'가나','EG':'이집트','ZA':'남아프리카공화국','MX':'멕시코','BR':'브라질','PE':'페루','AR':'아르헨티나','US':'미국','AU':'오스트레일리아','NZ':'뉴질랜드','FR':'프랑스','PT':'포르투갈','ES':'스페인'}
observed=json.load(open(OUT/'other_observed_access.json'))
sources=[];sourcesbyurl={};next_ev=1
def source(article,status='확인',revision=None,reason=None):
 u=url(article);key=canon(u)
 if key in sourcesbyurl:
  s=sourcesbyurl[key]
  if revision and s['revision_id'] is None:s['revision_id']=revision
  return s
 ob=next((v for k,v in observed.items() if canon(k)==key),{})
 if revision is None and ob.get('revisions'):revision=ob['revisions'][0]['id']
 lang=article.split(':')[0] if article[:3] in ['pt:','es:'] else 'en';title=article.split(':',1)[-1].replace('_',' ')
 s=dict(source_id=f'AO3_S{len(sources)+1:03}',url=u,title=title+' — Wikipedia',language=lang,verification_status=status,accessed_at='2026-10-29',revision_id=revision,access_method='web.run open; rendered Wikipedia article body directly inspected' if status=='확인' else 'web.run open; access result inspected',license_note='Wikipedia contributors 저작자 표시. 짧은 한국어 의역; 원문 전체·이미지 저장 없음. CC BY-SA 4.0 및 개별 추가 약관 확인은 미완료.',evidence=[])
 if reason:s['verification_note']=reason
 if article=='Hausa_koko':s['observed_title']='Koko (millet porridge)';s['canonical_url']='https://en.wikipedia.org/wiki/Koko_(millet_porridge)';s['redirect_observed']=True
 if article=='es:Postre_vigilante':s['observed_title']='Queso y dulce';s['canonical_url']='https://es.wikipedia.org/wiki/Queso_y_dulce';s['redirect_observed']=True
 sources.append(s);sourcesbyurl[key]=s;return s

def evidence(s,locator,paraphrase,scope,claim_type='food_identity_country_and_composition'):
 global next_ev
 eid=f'AO3_E{next_ev:03}';next_ev+=1;s['evidence'].append(dict(evidence_id=eid,locator=locator,paraphrase_ko=paraphrase,claim_type=claim_type,scope=scope));return eid

def ingredients(spec,eid):
 out=[]
 for item in spec.split(';'):
  n,k=item.split('=',1);presence='core'
  if n[:2] in ['t:','o:','v:']:presence={'t:':'typical','o:':'optional','v:':'variant_only'}[n[:2]];n=n[2:]
  out.append(dict(name_en=n,name_ko=k,presence=presence,form='원문 기재 수준; 세부 형태 미확인',role='article-described component',evidence_ids=[eid]))
 return out
mammals={'beef','ground beef','beef patty','beef steak','beef stock','veal','goat meat','lamb','lamb intestine','lamb offal','lamb stomach','lamb tail or flank','lamb or beef','cow or sheep head','cow skin','cow trotters','guinea pig','mutton','pork','pork chop','salted pork','pork fat','pork rind','pork skin','lard','sheep tripe','sheep meat','camel meat','alpaca','llama','rabbit','squirrel'}
poultry={'chicken','chicken breast','chicken broth','hen','turkey','duck','chicken blood','chicken gizzard','chicken liver','chicken hearts'}
fish={'fish','raw fish','mullet','salted cod','snoek','tuna','sardine'}
crust={'shrimp','dried shrimp','shrimp stock'}
mollusc={'mussel','mussel broth','oyster','cuttlefish'}
meats={'meat','minced meat','dried meat','animal fat','bacon','ham','sausage meat','charqui','tripe','tongue','offal','chicharron','bacon fat'}
dairy={'milk','butter','clarified butter','ghee','cream','whipped cream','reduced cream','evaporated milk','sour milk','yogurt','cheese','feta','mozzarella','queso fresco','queso panela','queijo coalho','blue cheese','fresh cheese','crema'}
eggs={'egg','fried egg','hard-boiled egg','boiled egg','poached egg'}
chilis={'chili','chilli','chili pepper','hot red pepper','habanero','jalapeño','chipotle','guajillo chili','pasilla chili','aji','aji panca','aji mirasol','aji amarillo','green aji','yellow chili','green chili','rocoto','chiltepin','dried chile','dried chili'}
rootparts={'potato','white potato','mashed potato','sweet potato','cassava','cassava flour','cassava starch','manioc flour','yam','carrot','beet','beetroot','onion','fried onion','grilled onion','red onion','garlic','ginger'}
unknown_composites={'flour','bread','white bread roll','bread roll','toast','batter','dough','pastry','phyllo dough','puff pastry','pie crust','pie shell','scone dough','sponge cake','pasta','spaghetti','noodles','couscous'}
def rules(n):
 o=set()
 if n in mammals|poultry|fish|crust|mollusc|meats:o.update(['E001','E002','E003','E004'])
 if n in mammals|poultry:o.add('E005')
 if n in mammals:o.add('A015')
 if n in dairy:o.update(['E001','E004','A001'])
 if n in eggs:o.update(['E001','E003','A002'])
 if n=='honey':o.add('E001')
 if n=='peanut':o.add('A003')
 if n in {'almond','walnut','hazelnut','pine nut'}:o.add('A004')
 if n in {'soybean','soy bean'}:o.add('A005')
 if n in {'wheat','wheat flour','semolina'}:o.add('A006')
 if n in fish:o.update(['A007','P003'])
 if n in crust:o.update(['A008','P003'])
 if n in mollusc:o.update(['A009','P003'])
 if n=='sesame':o.add('A010')
 if n=='mustard':o.add('A011')
 if n=='celery':o.add('A012')
 if n in {'pork','pork chop','salted pork','pork fat','pork rind','pork skin','lard'}:o.add('P001')
 if n in {'beef','ground beef','beef steak','beef patty','veal','cow skin','cow trotters','beef stock'}:o.add('P002')
 if n in {'wine','red wine','white wine'}:o.add('P005')
 if n in {'onion','garlic','fried onion','grilled onion','red onion'}:o.add('P008')
 if n in chilis:o.add('P009')
 if n in rootparts:o.add('P016')
 return o

def findings(ings,cid,eid):
 definite=collections.defaultdict(list);uncertain=collections.defaultdict(list)
 for ing in ings:
  n=ing['name_en'];target=definite if ing['presence']=='core' else uncertain
  for o in rules(n):target[o].append(ing['name_ko'])
  if n in unknown_composites:uncertain['A006'].append(ing['name_ko']+'의 곡종·하위 배합 미확인')
  if n in {'nuts','praline'}:uncertain['A004'].append(ing['name_ko']+'의 견과종 미확인')
  if n=='soy sauce':uncertain['A005'].append('간장 하위 콩 원료 미확인');uncertain['A006'].append('간장 하위 밀 원료 미확인')
  if n in {'cream of mushroom soup','Mornay sauce','dulce de leche','meringue','mayonnaise','yogurt dressing','sponge cake','brown gravy','stew','stock','sausage','milanesa','kefta','hamburger patty','palm nut soup','gbegiri','ewedu soup'}:
   uncertain['E001'].append(ing['name_ko']+'의 하위 성분 미확인')
  if n in {'cream of mushroom soup','Mornay sauce','dulce de leche','yogurt dressing'}:uncertain['A001'].append(ing['name_ko']+'의 하위 우유 성분 미확인')
  if n in {'meringue','mayonnaise','sponge cake'}:uncertain['A002'].append(ing['name_ko']+'의 하위 달걀 성분 미확인')
  if n in {'meat','minced meat','dried meat','sausage meat','bacon','ham','sausage','steak','hamburger patty','milanesa','kefta','tripe','animal fat','charqui','chalona'}:uncertain['E005'].append(ing['name_ko']+'의 축종 미확인')
  if n in {'bacon','ham','sausage','sausage meat','polony','hot dog','chorizo','bacon fat'}:uncertain['P001'].append(ing['name_ko']+'의 돼지 유래 명시 미확인')
  if n in {'seafood'}:
   for o in ['A007','A008','A009','P003']:uncertain[o].append('일반 해산물 표기로 생물군 미확인')
  if n=='powdered onion soup':uncertain['P008'].append('양파 수프 분말의 하위 원료 미확인')
  if n in {'pepper','spices','chili pepper sauce','guajillo pepper sauce','harissa','berbere','tomato sauce','salsa','mole negro'}:uncertain['P009'].append(ing['name_ko']+'의 정확한 고추종·소스 하위 배합 미확인')
 if 'E001' not in definite and 'E001' not in uncertain:uncertain['E001'].append('불완전한 원료 기재로 동물성 원료 부재를 입증할 수 없음')
 result=[]
 for o in sorted(set(definite)|set(uncertain)):
  val='FALSE' if o in definite else 'UNKNOWN';p=prof[o]
  reason=('직접 명시된 core 원료 '+', '.join(dict.fromkeys(definite[o]))+'가 이 고정 참조 프로필의 원료 회피 하위조건과 충돌함. 음식명 전체의 영구 제외나 임상 판정은 아님.') if val=='FALSE' else ('선택·일반·변형 원료 또는 미확인 배합: '+', '.join(dict.fromkeys(uncertain[o]))+'. 필수 존재·부재나 실제 적합성은 확정하지 않음.')
  result.append(dict(option_id=o,result=val,scope=f'{cid}에 직접 기재된 구성의 원료 회피 하위조건. 모든 변형·실제 업소·개인 임상 적합성에 전용 불가.',reference_parameters=dict(profile_id=p['profile_id'],is_user_profile=False,catalog_option_id=o,evaluation_mode='explicit ingredient avoidance predicate only',clinical_suitability='UNKNOWN',cross_contact='UNKNOWN',quantity_and_tolerance='UNKNOWN',**p['parameters']),reason_ko=reason,evidence_ids=[eid]))
 return result

foods=[]
for i,x in enumerate(rows,1):
 s=source(x['article'],revision=x.get('revision'));fid=f'AO3_D{i:03}';cid=fid+'_C01'
 eid=evidence(s,x['locator'],x['desc'],'해당 명명 조합의 원문 기재 범위; 전체 레시피·업소 적합성 아님')
 ins=ingredients(x['ingredients'],eid)
 # The evidence paraphrase preserves only the personally reviewed ingredient names.
 s['evidence'][-1]['paraphrase_ko']+=' 명시 구성: '+', '.join(z['name_ko']+'('+z['presence']+')' for z in ins)+'.'
 srcids=[s['source_id']];country_eid=eid;country_eids={}
 for a in list(dict.fromkeys(([x['additional_article']] if x.get('additional_article') else [])+x.get('additional_articles',[]))):
  ss=source(a,revision=x.get('country_revision') if a==x.get('country_article') else None)
  extra_locator=x.get('country_locator',{'Australian_cuisine':'Take-away and convenience foods L338–342','New_Zealand_cuisine':'Fish and chips L202,273; savoury pastries L314'}.get(a,x['locator']))
  ee=evidence(ss,extra_locator,x['name']+'의 국가·지역 음식 맥락을 함께 확인함.','국가 연결만; 다른 음식의 재료를 복제하지 않음',claim_type='country_association')
  srcids.append(ss['source_id'])
  if a==x.get('country_article'):country_eid=ee
  if a=='List_of_Moroccan_dishes':country_eid=ee
  if a=='Australian_cuisine':country_eids['AU']=ee
  if a=='New_Zealand_cuisine':country_eids['NZ']=ee
 f=dict(food_id=fid,primary_source_id=s['source_id'],name_en=x['name'],name_local=x.get('local',[]),name_ko=x['ko'],name_ko_status='번역/음역,현지검수전',observed_name_local=x.get('local',[]),aliases=x.get('aliases',[]),country_associations=[dict(code=c,name=country_names[c],relation='regional_tradition' if c==x['country'] else 'documented_consumption',evidence_ids=[country_eids.get(c,country_eid if c==x['country'] else eid)]) for c in [x['country']]+x.get('additional_country',[])],categories=x['cats'],description_ko=x['desc'],composition_id=cid,composition_scope=x.get('composition_note','Wikipedia 해당 문서·행의 명시 구성. typical/optional/variant_only는 모든 조리법의 고정 성분이 아님.'),ingredients=ins,variants=[dict(variant_id=cid+'_V_UNRESOLVED',description_ko='본문의 대체·선택 원료는 성분 presence로 구별했다. 완전한 별도 레시피 조합·판매 가능 여부는 미확인.',evidence_ids=[eid])] if any(z['presence']!='core' for z in ins) else [],composition_completeness='partial',unresolved_components=['복합 원료의 하위 성분·조리유·소스 전체 배합','업소별 변형·분량·영양 수치·교차 접촉·인증'],reported_dietary_labels=[dict(label=v,scope='source-reported only',evidence_ids=[eid],does_not_establish_ingredient_absence=True) for v in x.get('labels',[])],dietary_findings=findings(ins,cid,eid),maps_query=x['name'],maps_query_status='planned_untested',source_ids=list(dict.fromkeys(srcids)),production_eligible=False,identity_relationship_candidates=[dict(related_food_id=rr[0],relation=rr[1],reason_ko=rr[2],evidence_ids=[eid],status='reviewed candidate; not automatic merge') for rr in x.get('related',[])])
 if x.get('identity_note'):f['identity_note']=x['identity_note']
 foods.append(f)

discovery=[]
def queue(article,status,reason,food_counted=False,related=None):
 s=source(article,status=status,reason=reason)
 item=dict(candidate_id=f'AO3_Q{len(discovery)+1:03}',url=s['url'],source_id=s['source_id'],status=status,reason_ko=reason,verified_new_food_counted=food_counted)
 if related:item['related_food_id']=related
 discovery.append(item)
for u,ob in observed.items():
 if not ob.get('failed'):continue
 parsed=urllib.parse.urlparse(u);lang=parsed.hostname.split('.')[0];title=urllib.parse.unquote(parsed.path.split('/wiki/')[-1]);a=(lang+':' if lang!='en' else '')+title
 queue(a,'확인 불가',ob['failed']+'; 우회하지 않음. 별도 확인된 문서가 있는 음식만 해당 출처로 수록.')
for a,why,rel in [('Chuko','요청은 음식 후보였으나 실제 열린 페이지가 Shagai로 연결됨. 음식 사실 근거로 사용 안 함.',None),('Kocho','동음이의어 페이지만 확인됨. 음식 구성은 Ethiopian cuisine 본문에 한정.',None),('Fatira','열린 페이지는 만다야교 의례 빵으로 에티오피아 팬케이크와 대상 불일치.',None),('Tatale','열린 페이지는 가나의 도시로 plantain fritter와 대상 불일치.',None),('Canjiquinha','열린 페이지가 Mestre Canjiquinha 인물로 연결됨. 미수록.',None),('Chairo','동음이의어 페이지. 페루 음식 구성은 Peruvian cuisine 해당 행만 이용.',None)]:queue(a,'불일치',why,related=rel)
for a,why,rel in [('Atmit','직접 읽었으나 구호·영양치료용 특수 배합 중심으로 일반 식당 검색 음식 범위를 보완하기 어렵다고 판단해 미수록.',None),('Nopalito','식재료·가공 선인장 개념이며 구체 완성 음식 구성 확보 부족으로 미수록.',None),('Ghoriba','Ghorayeba로의 리다이렉트를 직접 확인. 전체 지역형 성분을 모로코형의 필수 성분으로 확대하지 않음.',None)]:queue(a,'확인',why,food_counted=a=='Ghoriba',related=rel)
# Explicitly rejected identity or country-ambiguous candidates remain reviewable.
for x in removed_rows:
 queue(x['article'],'확인','후보 '+x['name']+': '+('기존 Umngqusho와 같은 옥수수·콩 구성이며 독립 음식 또는 구체 변형을 입증할 차이를 확보하지 못해 신규 집계에서 제외.' if x['name']=='Mqhavunyeko' else '호주·뉴질랜드 합동 목록에 구성은 있으나 국가별 연결 구분이 약해 이번 확정 신규 집계에서 제외.'),related='WP_D520' if x['name']=='Mqhavunyeko' else None)
# Scope observations for readable pages which were not used as final food facts.
used_urls={canon(s['url']) for s in sources}
for u,ob in observed.items():
 if canon(u) in used_urls:continue
 parsed=urllib.parse.urlparse(u);lang=parsed.hostname.split('.')[0];a=(lang+':' if lang!='en' else '')+urllib.parse.unquote(parsed.path.split('/wiki/')[-1])
 queue(a,'확인','직접 열어 후보 문맥을 검토했지만 이번 신규 구성 레코드의 재료·국가 근거로 채택하지 않음. 문서 전체 조사를 뜻하지 않음.')

# Exact normalized names and primary-article overlap against all 627 baseline foods.
oldnames=collections.defaultdict(list)
for f in baseline['foods']:
 for n in [f['name_en'],f.get('name_ko','')]+f.get('aliases',[])+f.get('name_local',[]):
  if isinstance(n,str) and n:oldnames[norm(n)].append(f['food_id'])
name_overlaps=[];primary_overlaps=[]
for f in foods:
 for n in [f['name_en'],f['name_ko']]+f['aliases']+f['name_local']:
  if norm(n) in oldnames:name_overlaps.append(dict(food_id=f['food_id'],name=n,baseline_food_ids=oldnames[norm(n)]))
 s=next(s for s in sources if s['source_id']==f['primary_source_id']);u=canon(s.get('canonical_url',s['url']))
 oldhits=[of['food_id'] for of in baseline['foods'] if canon(oldsources[of['primary_source_id']].get('canonical_url',oldsources[of['primary_source_id']]['url']))==u]
 if oldhits:
  review=dict(baseline_food_ids=oldhits,shared_url=s['url'],decision='reviewed_different_named_dishes_or_explicit_named_preparation',reason_ko='국가 요리·목록 또는 여러 조리형 문서의 서로 다른 이름/행을 대조. URL 공유만으로 병합하지 않음; 관련 일반형은 identity_relationship_candidates에 별도 기록.')
  f['shared_primary_source_review']=review;primary_overlaps.append(dict(food_id=f['food_id'],**review))
# No exact alias duplicates are allowed to increase this batch.
assert not name_overlaps,name_overlaps
allids=[x['food_id'] for x in foods]+[x['composition_id'] for x in foods]+[x['source_id'] for x in sources]+[e['evidence_id'] for s in sources for e in s['evidence']]
assert len(allids)==len(set(allids))
sourceids={s['source_id'] for s in sources};evbyid={e['evidence_id']:(s,e) for s in sources for e in s['evidence']}
for f in foods:
 assert f['source_ids'] and set(f['source_ids'])<=sourceids and f['primary_source_id'] in f['source_ids']
 for ing in f['ingredients']:
  assert ing['evidence_ids'] and set(ing['evidence_ids'])<=set(evbyid)
  assert ing['presence'] in {'core','typical','optional','variant_only'}
 for c in f['country_associations']:assert c['evidence_ids'] and set(c['evidence_ids'])<=set(evbyid)
 for d in f['dietary_findings']:
  assert d['option_id'] in optionids and d['result'] in {'FALSE','UNKNOWN'} and set(d['evidence_ids'])<=set(evbyid)
  assert d['reference_parameters']['profile_id']==prof[d['option_id']]['profile_id']
 for rr in f['identity_relationship_candidates']:assert rr['related_food_id'] in oldfoods
 assert f['production_eligible'] is False
owncounts=collections.Counter(x['country'] for x in rows);associations=collections.Counter(c['code'] for f in foods for c in f['country_associations']);cats=collections.Counter(c for f in foods for c in f['categories'])
negcounts=collections.Counter(d['option_id'] for f in foods for d in f['dietary_findings'] if d['result']=='FALSE');unkcounts=collections.Counter(d['option_id'] for f in foods for d in f['dietary_findings'] if d['result']=='UNKNOWN')
positive=[s for s in sources if s['verification_status']=='확인'];failed=[s for s in sources if s['verification_status']=='확인 불가'];mismatches=[s for s in sources if s['verification_status']=='불일치'];usedsourceids={sid for f in foods for sid in f['source_ids']}
coverage=dict(requested_countries=list(owncounts),primary_country_new_counts=dict(owncounts),all_country_association_increment_counts=dict(associations),category_counts=dict(cats),unique_food_count=len(foods),unique_source_urls=len(sources),food_evidence_unique_urls=len(usedsourceids),directly_read_successful_urls=len(positive),access_failed_urls=len(failed),mismatched_topic_urls=len(mismatches),food_evidence_languages=dict(collections.Counter(s['language'] for s in sources if s['source_id'] in usedsourceids)),all_observed_languages=dict(collections.Counter(s['language'] for s in sources)),country_gaps={'NZ':'단독 신규 5개, 직접 근거가 확인된 AU/NZ 공유 5개를 함께 연결. 수량을 위해 브랜드·원재료·조리법 이름을 음식으로 추가하지 않음. Māori 언어 Wikipedia를 읽었다고 주장하지 않음.','AU':'기존 디저트 비중을 고려해 짭짤한 식사·튀김·빵을 중심으로 보강. 합동 목록만 있는 국가 연결은 제거하거나 단독 국가 근거로 보완.'},limits=['Wikipedia의 기재 밀도 차이가 큼. 구성 목록은 부분 기록이며 실제 레시피를 보증하지 않음.','영어·포르투갈어·스페인어만 실제 열람; 나머지 언어·현지 표기·음역 검수 미완료.','신규 named composition 수이며 독립 음식군 증가 수·식이 적합 음식 수가 아님.','지도 검색어는 계획이며 검색 결과·식당 제공 여부 미시험.'],same_primary_article_review=primary_overlaps)
metadata=dict(dataset_id='AO3-2026-10-29',date='2026-10-29',timezone='Asia/Seoul',stage='Wikipedia descriptive research staging',is_synthetic_dataset=False,production_eligible=False,source_policy='Wikipedia 직접 열람 본문의 명시 구성만. 음식 사실이며 수요·의료·업소 검증 아님.',attribution='Wikipedia contributors; concise Korean paraphrases, no images or full article text.',evaluation_policy='실제119 옵션 중 고정한 참조 프로필의 원료 회피 하위조건만. core의 명시 원료로만 FALSE; 선택·변형·부재 미확인은 UNKNOWN; TRUE 없음.',license_limit='Wikipedia 문서 판본 및 추가 약관 전체 확인과 재배포 검토 미완료.',baseline_food_count=627,food_count=len(foods),source_count=len(sources),food_article_source_count=len(usedsourceids),discovery_source_count=len(sources)-len(usedsourceids),dietary_known_negative_count=sum(negcounts.values()),dietary_unknown_findings_count=sum(unkcounts.values()),dietary_pass_count=0,coverage_note='13개 담당국의 기존 627개 이후 새 명명 구성을 수록. 국가별 할당량·전수·대표성·출시 충분성 아님.',language_note='영어·포르투갈어·스페인어 직접 열람. 한국어 표기는 연구자 번역/음역이며 현지 검수 전.',remaining_options_policy='raw에 없는 나머지119 판정은 UNKNOWN; 통합기가 전체119행을 확장한다.',reference_profiles=profiles,copyright_handling='원문 전체·이미지·직접 인용 없음. 짧은 한국어 의역, 링크, 직접 관찰한 판본만 기록.',qa=dict(ids_unique=True,evidence_and_source_refs_valid=True,option_ids_in_actual_119_catalog=True,normalized_name_alias_overlap_with_627=0,primary_article_overlap_food_count=len(primary_overlaps),shared_primary_articles_reviewed=True,identity_relationship_candidate_count=sum(len(f['identity_relationship_candidates']) for f in foods),semantic_family_overlap='flagged candidate relationships; not all taxonomic boundaries settled',production_eligible_false_all=True,noncore_ingredients_never_alone_justify_false=True),dietary_negative_counts_by_option=dict(negcounts),dietary_unknown_counts_by_option=dict(unkcounts),dietary_check_note='E/A/P를 비건 외에도 명시 원료에 연결했다. UNKNOWN 임상·인증·교차접촉은 원료 충돌 FALSE와 별개. 복합 원료 내부의 우유·달걀·밀·콩·축종을 추정하지 않음. P010 임의 개인 재료 목록을 만들지 않음.')
result=dict(metadata=metadata,sources=sources,foods=foods,discovery_queue=discovery,coverage=coverage)
(OUT/'other_regions_delta.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
report=['# 위키백과 음식 3차 다양성 확장 — 아프리카·미주·오세아니아','',f'2026-10-29. 기존 627개를 보존하고 **{len(foods)}개 신규 명명 구성**을 추가할 수 있도록 원본을 작성했다. 모든 구성은 partial·production_eligible=false이며 식이 적합 음식 수를 뜻하지 않는다.','', '## 1. 어떤 음식 범위를 보강했는가','', '### Takeaway','', '구체 명명 음식과 출처의 조합을 넓혔다. 수량과 중복 검사의 기준은 [원본 JSON](other_regions_delta.json)의 metadata·coverage이다.','', '### Cited Findings','', '| 주 담당국 | 신규 구성 | 공유 음식 포함 국가 연결 증가 |','|---|---:|---:|']
for c in owncounts:report.append(f'| {country_names[c]} ({c}) | {owncounts[c]} | {associations[c]} |')
report+=['', '아프리카에서는 곡물·콩·잎채소·스튜·지역 간식을, 미주에서는 지역 수프·토르티야 조합·옥수수 조리·샐러드 등을 보강했다. 호주·뉴질랜드는 기존 디저트 편중을 고려해 생선튀김·소시지 롤·감자 조각 튀김·식사 빵과 마오리 발효·찐 음식에 우선순위를 두었다.','', '확인된 예시는 [가나 음식](https://en.wikipedia.org/wiki/Ghanaian_cuisine)의 콩·곡물·잎채소 관련 명명 음식, [Abará](https://pt.wikipedia.org/wiki/Abar%C3%A1)의 찐 동부콩 조합, [페루 음식](https://en.wikipedia.org/wiki/Peruvian_cuisine)의 지역 요리, [Scone 뉴질랜드 절](https://en.wikipedia.org/wiki/Scone#New_Zealand)의 치즈 스콘, [Toroī](https://en.wikipedia.org/wiki/Toro%C4%AB)의 홍합·잎채소 발효 구성이다. 원문 전체를 레시피로 간주하지 않았다.','', '분류 태그별 건수(복수 분류): '+', '.join(f'{k} {v}' for k,v in sorted(cats.items()))+'.','', '### Inferences','', '한 나라에 연결되는 공유 음식은 전체 고유 음식 수에서 한 번만 센다. 뉴질랜드 단독 신규가 5개인 공백을 공유 음식이나 디저트 추가로 감추지 않았다.','', '### Gaps','', '구체 식당·전체 배합·현지 검수는 확보하지 않았다.','', '## 2. 어떤 식이 근거를 확보했는가','', '### Takeaway','',f'직접 명시된 core 원료와 고정 참조 프로필 사이의 FALSE {sum(negcounts.values())}개, 선택·변형·미확인 배합에 관한 UNKNOWN {sum(unkcounts.values())}개를 기록했다. TRUE는 0개다. 이는 119개 옵션 전체의 완료 판정이 아니며 통합 단계에서 나머지는 UNKNOWN으로 확장한다.','', '### Cited Findings','', '[원본 JSON](other_regions_delta.json)의 고정 참조 평가에서 FALSE 분포: '+', '.join(f'{k} {v}' for k,v in sorted(negcounts.items()))+'.','', 'E001–E005 외에 우유·달걀·땅콩·견과·밀·어류·갑각류·연체류·참깨·셀러리 등 실제 명시된 원료, 포유류 원료의 좁은 A015 하위조건, 돼지고기·쇠고기·수산물·양파/마늘·지정 고추·지정 지하부 원료에 대한 고정 회피 프로필을 사용했다. 기록된 프로필에는 대상·범위·예외 미평가를 명시했다. 개인 임상 적합성·허용량·인증·교차접촉·실제 메뉴는 UNKNOWN이다.','', '예컨대 [Sweet potato pie](https://en.wikipedia.org/wiki/Sweet_potato_pie)의 직접 명시 우유·달걀은 원료 충돌 근거가 된다. 반면 [Green bean casserole](https://en.wikipedia.org/wiki/Green_bean_casserole)의 cream of mushroom soup, [Hot Brown](https://en.wikipedia.org/wiki/Hot_Brown)의 Mornay sauce는 복합 원료명만으로 하위 우유·밀을 확정하지 않았다. 선택 치즈·달걀이나 원문의 vegan 문구도 필수 존재·부재로 바꾸지 않았다.','', '### Inferences','', '같은 음식명도 조리형이 다르면 판정 근거가 달라지므로 이 결과는 해당 구성 ID에만 한정된다.','', '### Gaps','', '임상 기준·전체 레시피·인증·교차접촉·업소별 양은 확인하지 못했다.','', '## 3. 검증 범위와 남은 공백은 무엇인가','', '### Takeaway','',f'출처 고유 URL {len(sources)}개 중 음식 근거에 실제 사용한 URL은 {len(usedsourceids)}개다. 직접 열람 성공 {len(positive)}개, 접근 실패 {len(failed)}개, 동음이의어·다른 대상 연결 {len(mismatches)}개를 출처대장과 discovery_queue에 구별했다. 실제 음식 근거 언어 분포는 '+', '.join(f'{k} {v}' for k,v in coverage['food_evidence_languages'].items())+'이다. 관찰한 oldid만 revision_id에 넣고 나머지는 null로 남겼다.','', '### Cited Findings','', f'[원본 JSON](other_regions_delta.json)의 QA·출처대장 기준으로 627개 전체의 이름·별칭·현지명과 정규화 대조하여 정확한 이름 중복 0개를 확인했다. 기존 주 출처 URL과 겹치는 신규 구성 {len(primary_overlaps)}개는 국가 음식 목록의 다른 행 또는 명시된 다른 조리형인지 검토하고 각 레코드에 남겼다. 일반형·관련형 후보 관계 {metadata["qa"]["identity_relationship_candidate_count"]}건을 기록했다.','', '### Inferences','', '[Memela](https://en.wikipedia.org/wiki/Memela)는 Oaxaca의 명명 구성으로, Humita는 냄비 조리형 a la olla로 한정했다. Cuscuz paulista·Milanesa napolitana·Spoonbread 등은 기존 일반형/관련형의 ID와 차이를 남겼다. 이 관계가 독립 음식군 증가를 입증하지는 않는다. Mqhavunyeko는 기존 Umngqusho와 구분 근거가 약해 신규 집계에서 제외했다.','', '### Gaps','', '실패 원인은 Cache miss·404·429·시간 초과 등 실제 도구 결과를 그대로 기록했다. Fatira·Tatale·Chuko·Canjiquinha 등 다른 대상의 문서는 음식 근거로 사용하지 않았다. 다른 언어 문서를 읽었다고 추정하지 않았고 접근 제한을 우회하지 않았다. 모든 지도 검색어는 planned_untested이다.','', '### 신규 구성 목록','', '| ID | 주 국가 | 이름 | Wikipedia 주 근거 |','|---|---|---|---|']
for f,x in zip(foods,rows):
 s=next(s for s in sources if s['source_id']==f['primary_source_id']);report.append(f'| {f["food_id"]} | {x["country"]} | {f["name_en"]} | [{s["title"].removesuffix(" — Wikipedia")}]({s["url"]}) |')
(OUT/'other_regions_delta.md').write_text('\n'.join(report)+'\n')
print(json.dumps({'foods':len(foods),'primary_country':dict(owncounts),'country_associations':dict(associations),'sources':len(sources),'used_sources':len(usedsourceids),'access_failures':len(failed),'mismatches':len(mismatches),'FALSE':sum(negcounts.values()),'UNKNOWN_raw':sum(unkcounts.values()),'name_overlaps':name_overlaps,'primary_overlaps':len(primary_overlaps),'relation_candidates':metadata['qa']['identity_relationship_candidate_count']},ensure_ascii=False,indent=2))
