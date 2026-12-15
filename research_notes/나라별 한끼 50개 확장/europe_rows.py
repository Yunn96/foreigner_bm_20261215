rows('SE','Swedish_cuisine','''Rotmos med fläsk|pork;potato;carrot;rutabaga
Fiskbullar|fish
Palt|potato;?meat
Raggmunk|potato
Pyttipanna|potato;onion;?meat;?sausages;?bacon
Kalops|meat;onion
Kroppkakor|potato;onion;pork''','Husmanskost를 스웨덴의 전형적 일상 요리로 정의하고 이 요리를 예로 든다. 현재 식당에서 현대화해 제공하는 맥락도 함께 명시.','', 'explicit_popular')
rows('AT','Austrian_cuisine','''Rindsuppe|beef
Beuschel|lungs;heart
Selchfleisch|smoked meat
Kasnocken|cheese''','빈의 인기 음식 또는 잘츠부르크의 인기 한 끼로 직접 소개된 주요 요리.','Vienna / Salzburg','explicit_popular')
add('AT','Käsespätzle','Austrian_cuisine','cheese','포어아를베르크에서 치즈를 넣은 달걀 국수 Kässpätzle를 인기 요리로 명시.','Vorarlberg','explicit_popular')
rows('CZ','Czech_cuisine','''Hrachová polévka|peas
Čočková polévka|lentils
Fazolová polévka|beans
Bramboračka|potato;onion;carrot;root parsley;celeriac
Cibulačka|onion''','가정에서 흔히 조리하는 콩·렌틸 수프 또는 흔한 체코 수프로 명시. 수프 식사 과정 후보이며 단독 완전식이라는 뜻은 아님.')
rows('GE','Georgian_cuisine','''Brinjula|cheese
Tsitsila isrim-maqvalshi|chicken;blackberry;grape
Ajapsandali|eggplant;potato;tomato''','구리아·이메레티의 가장 잘 알려진 요리 또는 카헤티의 주목할 주요리로 재료와 지역 이용을 설명.','Guria / Imereti / Kakheti')
add('IE','Coddle','Irish_cuisine','','현대 아일랜드에서 인기가 다시 높아진 전통 식사로 직접 명시.','','explicit_popular')
add('BE','Waterzooi','Belgian_cuisine','','겐트의 지역 음식이며 이런 지역 음식들이 벨기에 전역에서 즐겨진다고 명시.','Ghent','explicit_popular')
rows('IT','Italian_cuisine','''Arrosticini|lamb
Cavatelli with meat sauce|flour;semolina;water;?meat sauce
Pisarei e faśö|wheat;beans;lard
Cjarsons|
Frico|
Jota|beans;sauerkraut;potatoes;pancetta;onions
Pansoti|vegetables
Trenette al pesto|whole wheat flour;pesto
Cotoletta alla milanese|veal
Casoncelli|?butter;?sage
Tortelli di zucca|pumpkin
Agnolotti|roast beef;vegetables
Paniscia|rice;beans;onion;wine;lard;salami
Canederli|bread
Strangolapreti|spinach
Maiale ubriaco|pork;wine
Pasta e fagioli|pasta;beans
Risi e bisi|rice;peas''','지역의 알려진 식사 요리와 구성·상차림 문맥을 확인.','Abruzzo / Molise / Emilia / Friuli / Liguria / Lombardy / Piedmont / Trentino / Tuscany / Veneto','regional_familiar')
for n,reg in [('Penne all’arrabbiata','Lazio'),('Ossobuco','Lombardy'),('Cassoeula','Lombardy'),('Pizzoccheri (Valtellina prepared dish)','Valtellina'),('Ribollita','Tuscany'),('Lasagne al forno','Emilia-Romagna')]:
 ids={'Penne all’arrabbiata':'WP_D756','Lasagne al forno':'WP5_EU_004'}
 add('IT',n,'Italian_cuisine','','지역의 익숙한 첫째·둘째 식사 코스와 조리 구성을 설명.',reg,'regional_familiar',ids.get(n))
rows('IT','Roman_cuisine','''Cacio e pepe|
Pasta alla gricia|guanciale;cheese
Coda alla vaccinara|oxtail
Porchetta|pork''','로마의 유명 파스타·인기 식당 주요리 또는 지역 대표 고기 요리.','Rome / Lazio','regional_familiar')
add('IT','Lampredotto sandwich','Italian_cuisine','tripe;carrot;celery;tomato;bread','토스카나의 단순한 주식 샌드위치로 명시.','Tuscany','regional_familiar')
rows('IT','Neapolitan_cuisine','''Frittata di pasta|pasta;egg;cheese
Pasta alla genovese|pasta;meat;onion
Gnocchi alla sorrentina|gnocchi;Neapolitan ragù;fior di latte
Riso e verza|rice;cabbage;Parmesan cheese
Polpi alla luciana|octopus;chili pepper;garlic;olive oil;parsley;tomato
Pesce all'acqua pazza|fish;tomato;garlic;parsley
Parmigiana di melanzane|eggplant;tomato sauce;fior di latte
Gattò di patate|potato;cheese;salami
Pizza di scarola|endive;garlic;pine nuts;raisins;olives;capers;flour;water;yeast''','나폴리의 일상 조리·주요리 또는 인기 야외 식사 문맥을 확인.','Naples / Campania','regional_familiar')
rows('IT','Sicilian_cuisine','''Maccu|fava beans
Pasta con le sarde|pasta;sardines
Spaghetti ai ricci di mare|spaghetti;sea urchin
Pasta alla Norma|
Cannelloni|
Couscous al pesce|couscous;fish
Pesce spada alla ghiotta|swordfish''','시칠리아의 인기 파스타·주식 수프 또는 전형적 주요리로 명시.','Sicily','regional_familiar')
rows('DE','List_of_German_dishes','''Linsen mit Spätzle|lentils;Spätzle;Vienna sausages
Gaisburger Marsch|meat;potato;Spätzle;carrot
Schweinsbraten|pork
Leberkäse meal|Leberkäse;egg;mashed potatoes
Pichelsteiner|meat;vegetables
Eierkuchen|?savoury fillings
Eisbein|ham hock
Kassler|pork
Knipp|groats
Krabbentoast|bread;vegetables;shrimp
Mecklenburger Rippenbraten|pork;apple;prunes;cinnamon;rum;zwieback
Tüffel un Plum|smoked ham;prunes;potato;clove;bay leaves
Sahnehering|herring;cream;onion;?apple
Gequellde mit weißem Kees|potatoes;curd cheese
Muscheln Rheinischer Art|mussels;wine;vegetables
Schwenker|pork;onion
Teichelmauke|mashed potatoes;bouillon;beef
Mehlbeutel|flour;?bacon
Thüringer Rostbrätel|pork;onion;beer;mustard
Mutzbraten|mutton
Hendl|chicken;pepper
Hasenpfeffer|rabbit
Kohlroulade|cabbage
Speckpfannkuchen|bacon
Saure Zipfel|Bratwurst;onion;vinegar
Schäufele|?pork;?lamb''','유명 지역 요리 절에서 주요리 역할과 제공 방식을 명시.','Baden-Württemberg / Bavaria / Berlin / Northern Germany / Palatinate / Rhineland / Saarland / Saxony / Thuringia / Franconia','regional_familiar')
for n in ['Sauerbraten','Rinderroulade','Schweinshaxe','Zwiebelkuchen','Käsespätzle','Birnen, Bohnen und Speck','Labskaus','Pinkel mit Grünkohl','Steckrübeneintopf','Saumagen','Himmel und Erde','Dibbelabbes','Geheirate','Schnüüsch','Quarkkäulchen','Dampfnudel','Pfefferpotthast']:
 add('DE',n,'List_of_German_dishes','','유명 지역 음식으로 식사 주요리와 상차림을 명시.','Germany regional cuisine','regional_familiar')
add('DE','Weißwurst','List_of_German_dishes','','과거 둘째 아침 식사였으나 현재 점심·저녁에도 먹는다고 명시.','Bavaria','regional_familiar')
# French promotions and specifically scoped regional meals
add('FR','Beef bourguignon','Beef_bourguignon','','파리 비스트로의 표준적인 프랑스 요리가 되었다고 명시.','Paris','regional_familiar')
add('FR','Blanquette de veau','Blanquette_de_veau','veal;cream;egg','프랑스에서 사랑받는 스튜이며 선호 고기 요리 조사 상위권 사례를 제시.','','explicit_popular')
add('FR','Tartiflette','Tartiflette','','스키 후 식사로 흔히 제공하고 리조트 식당 메뉴·인기를 설명.','Savoy / French Alps','regional_familiar')
add('FR','Croziflette','Tartiflette','crozets pasta;reblochon cheese;lardons;onions','감자 대신 지역 파스타를 쓰며 지역 전역에서 흔히 발견되는 별도 이름 요리.','Savoy / French Alps','regional_familiar')
add('FR','Daube provençale','Daube','beef;wine;vegetables','프로방스 가정의 소고기 식사로 설명하며 현지별 조리 차이를 명시.','Provence','regional_familiar')
for n in ['Baeckeoffe','Flammekueche','Choucroute garnie']:
 add('FR',n,'Alsatian_cuisine','','알자스의 유명 또는 인기 요리와 식사 제공 구성을 직접 설명.','Alsace','regional_familiar')
add('FR','French onion soup','https://fr.wikipedia.org/wiki/Cuisine_française','','파리의 매우 인기 있는 전통 수프로 직접 명시.','Paris','regional_familiar')
add('FR','Waterzooi','https://fr.wikipedia.org/wiki/Cuisine_française','','북프랑스에서 자주 발견되는 오래 끓이는 식사 요리로 명시.','Northern France','regional_familiar')
add('FR','Carbonade flamande','https://fr.wikipedia.org/wiki/Cuisine_française','','북프랑스의 흔한 오래 끓이는 식사 요리로 명시.','Northern France','regional_familiar')
add('FR','Potjevleesch','https://fr.wikipedia.org/wiki/Cuisine_française','','북프랑스에서 흔히 만나는 식사 요리로 명시.','Northern France','regional_familiar')
add('FR','Matelote d’anguille','https://fr.wikipedia.org/wiki/Cuisine_française','eel;red wine','파리의 전형적인 장어·적포도주 요리로 명시.','Paris','regional_familiar')
add('FR','Quenelles de brochet','Lyonnaise_cuisine','','리옹·낭튀아가 유명하며 크림소스로 제공하는 주요 요리.','Lyon / Nantua','regional_familiar')
add('FR','Tablier de sapeur','Lyonnaise_cuisine','tripe','리옹 지역 식당 요리 전통과 현재 대표 식당 메뉴 맥락을 확인.','Lyon','regional_familiar')
# Spanish named regional meals: popularity and meal role are independently scoped.
for n,reg,ing,why in [
('Asado de ternasco','Aragon','lamb;garlic;olive oil;thyme;parsley','아라곤의 가장 유명한 양고기 구이 주요리.'),
('Magras con tomate','Aragon','pork;tomato','돼지고기 요리 중 매우 인기 있다고 명시.'),
('Migas de pastor','Aragon','bread','인기 있는 지역 빵 조리 식사로 명시.'),
('Fabes con almejas','Asturias','beans;clams','잘 알려진 콩·조개 요리로 명시.'),
('Pote asturiano','Asturias','beans;kale;potato;sausages;bacon','알려진 콩·고기·채소 스튜로 명시.'),
('Cachopo','Asturias','veal;ham;cheese;breadcrumbs','흔한 지역 고기 주요리 중 속 채운 커틀릿을 설명.'),
('Carne gobernada','Asturias','veal','지역의 흔한 고기 요리로 명시.'),
('Cocido montañés','Cantabria','beans;cabbage;pork','인기 지역 스튜이자 겨울의 진한 식사로 명시.'),
('Arroz brut','Balearic Islands','rice','발레아레스에서 잘 알려진 밥 주요리로 설명.'),
('Txangurro','Basque Country','crab','가장 유명한 속 채운 게 조리로 명시.'),
('Lechazo asado','Castile and León','lamb;olive oil','지역의 특징적 구운 양고기 주요리와 상차림을 설명.'),
('Cochinillo asado','Castile and León','pork','지역의 특징적 구운 돼지고기 주요리를 설명.'),
('Chuletón de Ávila','Ávila','beef','지역의 특징적 갈비 스테이크 주요리로 명시.'),
('Caldero','Murcia','rice','지역에서 흔한 쌀 식사 종류로 명시.'),
('Arroz empedrado','Murcia','rice','지역에서 흔한 쌀 식사 종류로 명시.'),
('Arroz de escribano','Murcia','rice','지역에서 흔한 쌀 식사 종류로 명시.'),
('Arroz viudo','Murcia','rice','지역에서 흔한 쌀 식사 종류로 명시.'),
('Trucha a la navarra','Navarre','trout','가장 잘 알려진 나바라 생선 주요리로 명시.'),
('Cordero en chilindrón','Navarre','lamb','가장 잘 알려진 나바라 양고기 주요리로 명시.'),
('Bacalao al ajoarriero','Navarre','cod','흔한 염장 생선 조리로 명시.'),
('All i pebre','Albufera','fish','해안의 인기 생선 요리로 명시.'),
('Patatas a la riojana','La Rioja','potato','리오하의 가장 유명한 감자 조리로 소개. 전분 중심 요리의 식사 문맥.'),
('Caparrones','La Rioja','','잘 알려진 리오하 스튜로 명시.'),
('Bocadillo de calamares','Madrid','squid;bread','마드리드의 인기 패스트푸드 샌드위치로 명시.')]:
 add('ES',n,'Spanish_cuisine',ing,why,reg,'regional_familiar')
for n,reg,ing,why in [
('Arroz de lampreia','Arganil / Penacova','rice;lamprey','이 지역에서 인기 있는 쌀·생선 식사로 명시.'),
('Lampreia à bordalesa','Arganil / Penacova','lamprey','이 지역의 인기 생선 주요리로 명시.'),
('Cozido à portuguesa','Portugal','','겨울에 흔히 먹으며 일반 식당에도 퍼진 고기·채소 식사로 명시.'),
('Leitão à Bairrada','Bairrada','pork','지역에서 유명한 돼지고기 구이 주요리.'),
('Chanfana','Miranda do Corvo / Vila Nova de Poiares','goat;red wine;paprika;white pepper','두 지역이 본고장을 자처하는 지역 주요 고기 요리.'),
('Carne de porco à alentejana','Portugal','pork;clams','인기 있는 돼지고기·조개 조리로 명시.'),
('Bifana','Portugal','','현대 스낵바에서 그 자체로 점심을 구성한다고 명시.'),
('Prego','Portugal','beef;bread','인기 있는 소고기 빵이며 그 자체로 점심을 구성한다고 명시.'),
('Espetada','Madeira','meat','마데이라에서 매우 인기 있는 꼬치 주요리로 명시.')]:
 add('PT',n,'Portuguese_cuisine',ing,why,reg,'regional_familiar')
add('PL','Kotlet mielony','Polish_cuisine','egg;breadcrumbs;onion;bread','감자·비트와 함께 전형적인 폴란드 한 끼로 직접 제시. 고기 종류는 선택지라 핵심 단일 축종으로 확정하지 않음.','','contextual_common')
add('PL','Rolada śląska','Polish_cuisine','beef','실레지아의 상징적 소고기 말이로 덤플링·적양배추와 함께 내는 한 끼를 명시.','Silesia','regional_familiar')
add('PL','Karminadle','Polish_cuisine','','실레지아의 인기 미트볼 주요리로 명시.','Silesia','regional_familiar')
rows('SE','Swedish_cuisine','''Bruna bönor och fläsk|beans;pork
Fläskpannkaka|pork
Flygande Jacob|chicken;cream;chili sauce;banana;peanut;bacon
Inkokt lax|salmon;onion;carrot;vinegar;sugar
Isterband meal|pork;barley;potato
Janssons frestelse|potato;onion;cream;sprat
Kåldolmar|cabbage
Korv Stroganoff|sausage;tomato sauce
Köttsoppa med klimp|beef;root vegetables
Räksmörgås|shrimp;egg;mayonnaise''','현대 일상 식사에서 중요하다고 설명한 요리군 중 주요리 표의 식사 구성과 제공 방식을 확인. 개별 빈도 통계는 없음.','','contextual_common')
add('SE','Kebabpizza','https://sv.wikipedia.org/wiki/Husmanskost','','스웨덴 음식문화에서 피자가 중요하며 현지에서 발달한 케밥 피자를 명시.','','contextual_common')
for n,ing,why in [('Svinestek','pork','전형적인 일요일 저녁 식사로 감자·채소·소스와 제공.'),('Gryterett','rice;tomato','1970년대 대중화 이후 가정에서도 조리하는 냄비 식사로 명시.'),('Torsk med poteter','cod;potato;butter','오늘날 인기 생선 요리 절에서 삶은 대구·감자의 주요리 상차림을 설명.'),('Stekt fisk','fish;flour;butter;potato','오늘날 인기 생선 조리 절에서 감자를 곁들이는 주요리의 튀김 조리를 설명.')]:
 add('NO',n,'Norwegian_cuisine',ing,why,'','contextual_common')
add('FI','Kaalilaatikko','Finnish_cuisine','','다른 요리에 일부 자리를 내주었지만 전통 일상식인 양배추 캐서롤로 직접 설명.','','contextual_common')
add('FI','Janssons frestelse','Finnish_cuisine','','핀란드에서 흔히 먹는 현지명 janssoninkiusaus의 오븐 식사로 명시.','','contextual_common')
add('FI','Pyttipanna','Finnish_cuisine','','핀란드에서 pyttipannu라는 이름으로 흔한 감자·고기 볶음 식사로 명시.','','contextual_common')
add('FI','Poronkäristys','Finnish_cuisine','reindeer','라플란드가 즐기는 음식으로 감자 퓌레·링곤베리와 먹는 한 끼를 설명.','Lapland','regional_familiar')
add('FI','Lihapullat','Finnish_cuisine','beef;pork','kotiruoka라는 일상 가정식의 예이며 감자·소스와 식사 구성 명시.','','contextual_common')
add('FI','Hernekeitto','Finnish_cuisine','peas','일상 주식 예이며 목요일 정기 식사로 제공한다고 명시.','','contextual_common')
add('DK','Stegte sild','Danish_cuisine','herring','인기 있는 청어를 튀겨 주요리로 먹는 조리법을 명시.','','contextual_common')
add('DK','Culottesteg','Danish_cuisine','beef','인기 있는 스테이크 중 손님에게 내는 고전적 등심 구이로 명시. 정기 손님 식사 범위.','','contextual_common')
add('DK','Stjerneskud','Danish_cuisine','bread;fish;shrimp;mayonnaise','덴마크의 통상 점심인 오픈 샌드위치의 명명된 완성 식사. 흰살생선 두 조리와 새우를 조합.','','contextual_common')
add('DK','Dyrlægens natmad','Danish_cuisine','rye bread;liver pâté;beef;meat jelly;onion','통상 점심인 오픈 샌드위치 중 이름과 다층 구성이 있는 정착된 조리. 이름은 야식이나 점심 샌드위치 맥락에 포함.','','contextual_common')
for n,ing,why in [('Pljeskavica','','인기 고기 주요리이며 식당·패스트푸드로 제공.'),('Ćevapi','','가장 인기 있는 고기 식사로 직접 명시.'),('Mućkalica','barbecued meat;tomato;pepper','남세르비아에서 정착해 베오그라드 대중 식당으로 퍼진 인기 스튜.'),('Vešalica','pork','가장 인기 있는 주요리인 지역 그릴의 돼지고기 메뉴와 조리를 설명.'),('Ražnjići','meat','인기 있는 식당 그릴 주요리군 중 꼬치의 별도 조리 구조를 명시.'),('Karađorđeva šnicla','kajmak;ham;cheese','가장 인기 있는 세르비아 요리로 소개하며 속 채운 말이 주요리 조리 설명.'),('Prebranac','beans','인기 요리로 소개한 콩 캐서롤을 주요리 절에서 설명.'),('Paradajz čorba','tomato;pasta;parsley','가벼운 점심 또는 빠른 저녁으로 먹는다고 명시. 일반 전채 수프와 역할을 구분.')]:
 add('RS',n,'Serbian_cuisine',ing,why,'Serbia / Leskovac','regional_familiar')
add('HR','Purica s mlincima','Croatian_cuisine','turkey;mlinci','크로아티아 내륙의 인기 있는 가금류·밀린치 식사로 명시.','Continental Croatia','regional_familiar')
# Local main-meal evidence with existing identities reused where available.
for n,ing,why in [('Paprikás krumpli','potato;red pepper;sausage','야외 불 조리에 인기 있는 감자 스튜 주요리.'),('Főzelék','','일반적으로 집에서 먹는 가정식 주요리로 직접 명시.'),('Fasírozott','meat;paprika','주요리 절에서 채소 스튜 또는 밥·감자와 자주 먹는다고 명시.'),('Rántott sajt','cheese;breadcrumbs','주요리 절에서 감자·밥·채소와 자주 제공한다고 명시.'),('Mákos tészta','egg noodles;poppy seeds;sugar','매우 유명하고 흔한 면 요리이며 주요리로 분류.'),('Gránátos kocka','egg noodles;potato;paprika','집에서 조리하는 간단한 면 주요리로 명시.'),('Hétvezér tokány','meat;vegetables;mushrooms','유명한 스튜이며 감자 또는 밥과 내는 주요리로 명시.')]:
 add('HU',n,'Hungarian_cuisine',ing,why,'','contextual_common')
add('HU','Mátrai borzaska','Hungarian_cuisine','potato;sheep cheese;sour cream','마트라의 유명한 팔로츠 주요리로 고기의 감자옷·치즈소스 조리 명시.','Mátra / Palóc','regional_familiar')
add('HU','Pörkölt','Hungarian_cuisine','meat;onion;paprika','헝가리 전역의 다양한 주요리 스튜로 설명. 알려진 조리와 지역 변형의 현행 문맥.','','contextual_common')
add('CH','Zürcher Geschnetzeltes','Swiss_cuisine','veal;white wine','오늘날 가정 요리와 전국 식당 메뉴의 주된 음식으로 직접 명시.','Zurich / Switzerland','regional_familiar')
add('CH','Polenta','Swiss_cuisine','','티치노에서 인기 있는 식사이며 소시지를 곁들이는 지역 식당 맥락을 명시.','Ticino','regional_familiar')
add('CH','Risotto','Swiss_cuisine','','티치노의 흔한 쌀 주요리와 소시지 상차림을 명시.','Ticino','regional_familiar')
add('CH','Bruscitti','Swiss_cuisine','beef;butter;lard;garlic;pancetta;fennel seeds;red wine','남부 티치노에서 인기 있는 단일 코스 식사로 명시.','Southern Ticino','regional_familiar')
add('BE','Steak-frites','Belgian_cuisine','','벨기에 요리의 브라스리에서 매우 흔하고 인기 있는 고기·감자 식사로 명시.','','contextual_common')
add('BE','Kip met frieten en appelmoes','Belgian_cuisine','','브뤼셀에서 매우 흔한 닭·감자·콤포트 식사.','Brussels','regional_familiar','WP5_EUX_007')
add('BE','Mitraillette','Belgian_cuisine','bread;fries;meat','벨기에의 통상 프리트리에서 감자·고기·소스를 빵에 함께 제공하는 패스트푸드 식사 구조.','','contextual_common')
add('NL','Uitsmijter','Dutch_cuisine','egg','점심 절에서 바·식당의 인기 요리로 명시. 달걀에 고기 또는 치즈를 곁들이므로 선택 재료를 핵심으로 확정하지 않음.','','contextual_common')
add('NL','Snert','Dutch_cuisine','peas;pork;rookworst','겨울에 먹는 진한 수프이며 주식으로 제공할 수 있다고 명시. 전채 전용과 구분.','','contextual_common')
add('NL','Babi pangang speciaal','Dutch_cuisine','','네덜란드-인도네시아 식당 문화에 정착한 현지형 고기 주요리. 단맛·신맛 소스의 네덜란드판으로 범위 제한.','','contextual_common')
add('NL','Broodje bakkeljauw','Dutch_cuisine','bread;salted cod','인기 있는 수리남계 식당이 흔히 제공하는 샌드위치로 명시.','Dutch cities / Surinamese-Dutch','regional_familiar')
add('NL','Broodje pom','Dutch_cuisine','','수리남계 식당에서 흔히 제공하는 현지 샌드위치로 명시.','Dutch cities / Surinamese-Dutch','regional_familiar')
for n,ing,reg,why in [('Chicken Kiev','','Kyiv','키이우의 잘 알려진 속 채운 닭 주요리이며 소련 시기부터 대중화된 음식.'),('Bigos','','Vinnytsia / Galicia','지역에서 인기 있고 널리 먹는 주요리 스튜로 명시.'),('Flaki','','Vinnytsia / Galicia','지역에서 인기 있고 널리 먹는 고기 수프/스튜로 명시.'),('Zrazy','','Volhynia','지역에서 인기 있는 속 채운 주요리로 명시.'),('Hurky','cucumber;carrot;onion;meat','Chernihiv Polesia','인기 전통 고기·오이 조리로 직접 명시.'),('Deruny','potato','Polesia / Korosten','지역의 상징적 감자 팬케이크이며 매년 음식 축제의 중심인 현지 메뉴.'),('Odesa fried gobies','goby fish;dough','Odesa','오데사에서 널리 먹는 전형적 생선 튀김 주요리로 명시.'),('Laghman','','Crimea / Crimean Tatar','가장 유명한 크림 타타르 요리로 면 주요리 범위를 명시.'),('Chebureki','','Crimea / Crimean Tatar','가장 유명한 크림 타타르 음식이며 속 채운 고기 파이 식사.'),('Banosh','','Southwestern Ukraine / Carpathians','현재도 지역 요리의 특징으로 남아 있는 옥수수 죽 식사로 명시.')]:
 add('UA',n,'Ukrainian_cuisine',ing,why,reg,'regional_familiar')
for n,reg,why in [('Lobiani','Racha-Lechkhumi','지역의 주목할 음식으로 콩·고기 속의 빵 식사를 설명.'),('Elarji','Samegrelo','가장 유명한 지역 요리 중 치즈를 넣은 옥수수 죽 식사로 설명.'),('Ghomi','Samegrelo','유명한 지역 옥수수 죽으로 식사 곡물 역할을 설명.')]:
 add('GE',n,'Georgian_cuisine','',why,reg,'regional_familiar')
for n,page,reg,why,fid in [('Bangers and mash','Bangers_and_mash','England','가정과 펍에서 먹는 대중적 한 끼이자 인기 편안한 음식으로 명시.',None),('Lancashire hotpot','British_cuisine','Lancashire','일하는 가정이 조리하기 쉬워 대중화된 지역 고기·감자 한 끼.',None),('Steak and kidney pudding','British_cuisine','Britain','지역 식사에서 인기를 얻어 전국적 전통 메뉴가 된 고기 푸딩.',None),('Cornish pasty','British_cuisine','Cornwall','현대 조사에서 높은 경험률과 지속적인 인기를 확인한 속 채운 식사 파이.',None),('Faggots and peas','English_cuisine','Midlands / Black Country','지역에서 인기 있는 고기·완두콩 식사로 명시.',None),('Jellied eels with mash','English_cuisine','London','런던 파이앤매시 식당의 인기 음식으로 감자와 제공.',None)]:
 add('GB',n,page,'',why,reg,'regional_familiar',fid)
add('GB','Shepherd’s pie (meat form)','Shepherd%27s_pie','','현대 영국 대형 슈퍼마켓의 정착된 완성 식사이며 다진 고기·감자 한 접시 구성 확인.','','contextual_common','WP5_EUX_002')
for n in ['Korma','Jalfrezi','Madras curry','Rogan josh','Balti','Bhuna','Dopiaza','Vindaloo']:
 add('GB',n,'British_cuisine','','영국 인도식 식당 메뉴의 현지화와 영국 선호 메뉴 조사에 명시된 카레 주요리. 영국 식당형 범위이며 인도 원형의 재료와 동일하다고 단정하지 않음.','British Indian restaurant cuisine','regional_familiar')
add('IE','Fish and chips','Irish_cuisine','','아일랜드에서 인기 있는 chipper 포장 식사로 명시.','','contextual_common')
add('IE','Seafood chowder (Irish)','Irish_cuisine','seafood','해안 지역에서 인기 있는 진한 해산물 식사 수프로 명시.','Irish coast','regional_familiar')
add('CA','East Indian roti (Toronto)','Canadian_cuisine','roti;curry','토론토에서 인기를 얻었고 온타리오의 많은 인도 식당·패스트푸드점에서 식사로 제공.','Toronto / Southern Ontario','regional_familiar')
for n,ing,reg,why,fid in [('Adana kebap','meat;chili','Adana / Turkey','전국적으로 매우 흔한 꼬치 주요리로 명시.',None),('Beyti kebab','meat;lavash;tomato sauce;yogurt','Turkish cities','큰 도시에서 특히 인기 있는 빵에 감싼 고기 주요리.',None),('Cağ kebab','lamb','Erzurum','에르주룸의 전문 지역 요리로 수평 구이·꼬치 제공을 설명.',None),('Çöp şiş','meat;tomato;garlic','Selçuk / Germencik','지역 특화 꼬치 주요리로 조리·지역 식사 문맥을 설명.',None),('Kuyu kebabı','goat','Aydın','아이든 특산 주요리인 구덩이 조리 염소고기.',None),('Alinazik kebab','meat;garlic;yogurt;eggplant','Gaziantep','가지와 고기를 함께 먹는 가지안테프 가정형 식사로 설명.',None),('Edirne ciğeri','liver','Edirne','잘 알려진 에디르네 간 튀김 식사로 설명. 축종 미확정.',None),('Su böreği','','Turkey','가장 자주 먹는 소금기 있는 속 채운 층 파이로 명시.','WP_D860'),('Pide (topped meal)','dough','Turkey','토핑을 얹은 완성 요리의 범위에서 가장 흔한 화덕 식사 중 하나. 맨빵과 분리.',None),('Mantı (Turkish)','','Central Anatolia','중부 아나톨리아의 잘 알려진 요리이며 일반적으로 주요리로 제공.','WP_D390'),('Hamsili pilav','','Black Sea Turkey','흑해의 특산 멸치·밥 식사로 명시.','WP_D1227'),('Biber dolması','bell pepper','Turkey','가장 전형적인 속 채운 채소 중 하나이며 주요리 역할을 별도 명시.',None),('Etli yaprak sarma','vine leaves;meat;rice','Turkey','특별한 위치를 차지하는 속 채운 잎 식사이며 고기형은 뜨겁게 요구르트와 주요리로 제공.',None),('Enginar dolması','artichoke','Aegean Turkey','에게해 지역의 특산 속 채운 채소 식사로 명시.',None)]:
 add('TR',n,'Turkish_cuisine',ing,why,reg,'regional_familiar',fid)
for n in ['Chirbuli','Malakhto','Sinori','Achma']:
 add('GE',n,'Georgian_cuisine','','가장 인기 있는 지역 요리 절에서 달걀·콩 또는 속 채운 곡물 식사 구성을 확인.','Adjara / Abkhazia','regional_familiar')
add('GE','Iakhni','Georgian_cuisine','','코불레티 일대에서 먹는 스튜이며 아자라의 가장 인기 있는 요리로 명시.','Kobuleti / Adjara','regional_familiar')
for n,reg,ing,why in [('Steak bomb','New England','beef;salami;cheese;bread','지역의 점심 샌드위치로 직접 명시.'),('Lobster roll','New England','','지역 해산물 식생활에서 정착한 빵 한 끼와 조리 구성을 설명.'),('Crab cake','Maine / Massachusetts','','지난 수십 년의 인기로 지역 주식이 되었다고 명시.'),('Clam roll','New England','clams;bread','여름에 흔히 빵에 넣어 먹는 조개 식사로 명시.'),('Cincinnati chili','Cincinnati','','현지의 인기 구장 식사이며 스파게티를 바탕으로 한 접시 구성.'),('Maxwell Street Polish','Chicago','sausage;bread;onion','현재 식당과 구장 주변에서 먹는 현지 소시지 샌드위치 문맥.'),('Polish boy','Cleveland','sausage;bread;fries;barbecue sauce;coleslaw','클리블랜드의 현지 소시지 샌드위치 식사 문맥.'),('Hotdish','Minnesota','?potato;?tater tots','현재 지역 모임의 식사에 이어지는 대표 캐서롤로 명시.'),('Booyah','Midwest','meat;vegetables','많은 사람에게 제공하는 인기 진한 스튜로 명시.'),('Cobb salad','Southern California','','현지에서 식사량이 큰 샐러드로 설명.'),('Grilled cheese','United States','bread;cheese','미국 인기 음식 조사에 명시된 치즈 샌드위치 식사.')]:
 add('US',n,'American_cuisine',ing,why,reg,'regional_familiar')
rows('US','American_Chinese_cuisine','''Almond chicken|chicken;almond;onion
Chinese chicken salad|chicken;leafy greens;carrot;cucumber;sesame dressing
Chop suey|vegetables;meat
General Tso’s chicken|chicken;ginger;garlic;sesame oil;scallion;chili pepper
Mongolian beef|beef
Sesame chicken|chicken;soy sauce;corn starch;vinegar;chicken broth;sugar;sesame seed''','미국 중국계 식당 메뉴에 자주 나오는 완성 식사로 본문이 명시. 전채·과자 항목은 제외.','Chinese-American restaurants','regional_familiar')
add('US','Moo shu pork','American_Chinese_cuisine','','미국 중국계 식당에서 꽤 인기 있는 주요리로 명시. 미국식 팬케이크·채소 차이를 설명.','Chinese-American restaurants','regional_familiar')
add('US','Spaghetti and meatballs','Italian-American_cuisine','spaghetti;meatballs','미국의 상징적인 완성 파스타 식사로 설명하고 이탈리아에서 그대로 제공하는 요리와 구분.','Italian-American cuisine','regional_familiar')
add('US','Roast pork sandwich (Philadelphia)','Italian-American_cuisine','bread;pork;broccoli rabe','필라델피아 이탈리아계 공동체와 현재 도시 전역에서 흔히 샌드위치로 먹는다고 명시. 통돼지 잔치식과 구분.','Philadelphia','regional_familiar')
add('US','Chicken parmesan','Italian-American_cuisine','chicken;cheese;pasta','캐주얼 식당에서 매우 인기 있는 빵가루 입힌 고기·치즈·파스타 식사로 명시.','Italian-American restaurants','regional_familiar')
add('US','Fettuccine with American Alfredo sauce','Italian-American_cuisine','fettuccine;cream;butter;Parmigiano Reggiano','미국에서 매우 인기 있는 미리 만든 크림 소스를 얹는 파스타. 버터·치즈만 쓰는 이탈리아 원형과 조리 범위를 분리.','Italian-American restaurants','regional_familiar')
add('US','Loco moco','Cuisine_of_Hawaii','','하와이의 전형적인 컴포트푸드로 밥·고기·달걀·소스가 함께 있는 식사.','Hawaii','regional_familiar','WP_D1066')
add('US','Saimin','Cuisine_of_Hawaii','noodles;dashi;green onion;kamaboko;char siu','하와이의 간편 식사에서 정착한 뜨거운 국물면으로 설명.','Hawaii','regional_familiar')
for n,reg,ing,why,fid in [('Southern fried catfish','Southern United States','catfish','인기 식사로 명시하며 현지 식당의 곁들임과 식사 상차림을 설명.',None),('Tomato sandwich','Southern United States','bread;tomato;mayonnaise','남부에서 사랑받는 여름 음식이며 빵 한 끼 구성 명시.',None),('Country captain','Savannah / Charleston','chicken;rice','남부 지역의 잘 알려진 카레 닭·쌀 주요리로 설명.',None),('Charleston red rice','Lowcountry','rice;tomato paste;bacon;onion','저지대 지역의 주식인 완성 쌀 요리로 명시.',None),('Burgoo','Kentucky','','켄터키가 유명한 진한 스튜 식사로 명시.','WP_D1057'),('Hot Brown','Kentucky','','켄터키의 유명한 열린 샌드위치 식사.','WP_D1058'),('Carolina pulled pork','North Carolina','pork;vinegar sauce','지역에서 흔한 바비큐의 풀드포크·식초소스 조리를 설명.',''),('Brunswick stew','Georgia / Virginia','','지역에서 인기 있는 스튜로 직접 명시.','WP_D1056'),('Jambalaya','Louisiana','','루이지애나의 인기 있는 완성 쌀 식사로 명시.','WP_D142')]:
 add('US',n,'Cuisine_of_the_Southern_United_States',ing,why,reg,'regional_familiar',fid or None)
add('GR','Giouvetsi','Giouvetsi','pasta;tomato sauce','그리스 섬들의 가장 유명한 양고기 주요리 중 하나로 파스타와 함께 굽는 식사. 고기 대체형이 있어 단일 축종을 핵심으로 확정하지 않음.','Greek islands','regional_familiar')
add('GR','Pastitsada','Pastitsada','pasta;tomato;olive oil;onion;wine;vinegar','코르푸의 일요일 저녁 식사로 명시된 매운 토마토·고기·파스타 조리.','Corfu','regional_familiar')
add('GR','Gemista','Dolma','','그리스에서 속 채운 채소를 흔히 먹고 속 채운 피망도 인기가 있다고 명시.','','contextual_common','WP_D872')
add('RO','Ostropel','Ostropel','tomato sauce','전형적인 루마니아 스튜로 마말리가·샐러드를 곁들인 한 끼 조리 문맥을 설명.','','contextual_common')
add('RO','Tochitură','Tochitur%C4%83','tomato sauce','토마토소스형을 가장 흔하고 대부분 식당에서 조리하는 주요리로 설명. 축종은 변형별 선택이라 핵심으로 고정하지 않음.','','contextual_common')
add('FR','Bouillabaisse','Bouillabaisse','','마르세유의 가정과 현지 식당마다 조리가 다르고 생선·국물을 식사로 제공하는 방식을 명시.','Marseille','regional_familiar')
for n,ing,why in [('Pizza-ghetti','pizza;spaghetti','가족 식당과 다이너에서 흔한 피자·스파게티 한 끼 조합으로 명시.'),('Hot chicken sandwich','bread;chicken;peas;gravy','오늘날 퀘벡 패스트푸드점에서 통상 제공하는 닭·완두·소스 샌드위치로 명시.'),('Hot hamburger (Quebec)','hamburger;peas;gravy','오늘날 통상 제공하는 소스를 얹은 햄버거 접시 식사로 명시.'),('Montreal smoked meat sandwich','','몬트리올 훈제육을 잘라 샌드위치로 흔히 만들고 현지 식당에서 통상 제공한다고 명시.'),('Montreal hot dog','','퀘벡에서 인기인 찐 소시지 빵 식사로 명시.'),('Quebec souvlaki pita','pita','그리스계 이민 후 정착한 퀘벡 현지형으로 오늘날 여러 피자점·감자식당에서 인기가 있다고 명시.'),('Pain à la viande','bread;onion;ground meat','오늘날 퀘벡 패스트푸드점의 통상 식사 중 양파·다진 고기 빵으로 명명.'),('Guedille','','현재 퀘벡 패스트푸드점에서 통상 제공하는 해산물 롤 식사로 명시.'),('Poutine','','퀘벡에서 출발해 캐나다 전역에 인기 식사로 정착했다고 명시.')]:
 add('CA',n,'Cuisine_of_Quebec',ing,why,'Quebec','regional_familiar')
for n,page,ing,reg,why in [('Reuben sandwich','Reuben_sandwich','corned beef;sauerkraut;Swiss cheese;rye bread','American Jewish-style delicatessens','미국 델리와 흔히 연결되는 주요리 샌드위치로 명시.'),('Tuna fish sandwich','Tuna_fish_sandwich','canned tuna;bread','United States','미국의 친숙한 어린 시절 음식·현재 외식 수요를 확인한 샌드위치 식사.'),('Italian beef','Italian_beef','beef;French bread','Chicago','시카고에서 널리 먹으며 최근에도 수요가 증가한 완성 샌드위치.'),('BLT','BLT','bacon;lettuce;tomato;bread','United States','미국 인기 샌드위치 조사에 포함된 식사로 명시.'),('Chili con carne','Chili_con_carne','meat;chili pepper','Texas / Southern United States','텍사스와 미국 남부의 대중 식당·가정에 정착한 스튜. 콩 유무는 선택 범위라 핵심으로 고정하지 않음.')]:
 add('US',n,page,ing,why,reg,'regional_familiar')
add('GB','BLT','BLT','','영국 인기 샌드위치 조사와 계절적 인기를 본문에서 확인한 가벼운 한끼.','','contextual_common')
add('CA','Ginger beef','Canadian_Chinese_cuisine','beef;ginger;garlic;hot pepper','캐나다 전역에서 흔하고 캘거리·프레리에는 어디서나 있는 주요리로 명시.','Calgary / Prairies','regional_familiar')
add('CA','Pâté chinois','P%C3%A2t%C3%A9_chinois','beef;corn;potato','퀘벡 노동자 가정에서 대중화됐고 현재도 구성 구절이 통용되는 지역 가정식 캐서롤.','Quebec','regional_familiar')
# Explicitly popular Corsican meals; separate fillings and sauces have named regional recipes.
for n,ing,why in [('Ravioli au brocciu','pasta;brocciu;spinach','인기 있는 코르시카 속 채운 파스타이며 브로치우·시금치 라비올리 구성 명시.'),('Cannelloni au brocciu','pasta;brocciu','인기 있는 속 채운 관형 파스타의 지역 치즈 조리로 명시.'),('Lasagne incu a salsa','lasagne;meat sauce','고기 소스를 쓰는 인기 지역 파스타 식사로 명시.'),('Gnocchi manera bastiaccia','gnocchi;meat sauce','바스티아식으로 명명된 인기 고기소스 뇨키 식사.'),('Tianu di fave fresche','fava beans','인기 있는 채소 라구의 잠두콩 조리로 명시.'),('Tianu di fasgioli e porri','red beans;leek','인기 있는 채소 라구의 붉은콩·리크 조리로 명시.')]:
 add('FR',n,'Cuisine_of_Corsica',ing,why,'Corsica','regional_familiar')
add('FR','Coq au vin','Bouchon','','현재 리옹 부숑의 전형적인 고기 주요리로 명시.','Lyon','regional_familiar')
add('FR','Andouillette','Bouchon','pork','현재 리옹 부숑의 전형적인 내장 주요리로 분류·제공 맥락 확인.','Lyon','regional_familiar')
add('FR','Welsh rarebit','Welsh_rarebit','','프랑스 북부의 인기 치즈·빵 주요리로 명시.','Nord-Pas-de-Calais / Côte d’Opale','regional_familiar')
usage('FR','Cassoulet','French_cuisine','','https://www.france.fr/en/destination/montpellier/','몽펠리에 가정 식탁과 식당 메뉴에서 만나는 대표 주요리로 관광기관이 설명.','Montpellier / Occitanie','Atout France / France.fr',fid='WP_D057')
usage('FR','Poulet Gaston Gérard','https://fr.wikipedia.org/wiki/Poulet_Gaston_G%C3%A9rard','','https://www.france.fr/fr/article/specialites-bourgogne/','부르고뉴의 현재 대표 주요리와 제공 식당을 함께 안내.','Burgundy / Dijon','Atout France / France.fr')
usage('CZ','Pečená kachna','Czech_cuisine','duck','https://www.visitczechia.com/en-us/news/2022/05/n-czech-regional-specialities','체코 전통 음식점 거의 어디에서나 내는 오리구이·덤플링·양배추 한끼라고 관광기관이 설명.','Czechia','CzechTourism / VisitCzechia')
add('CZ','Španělský ptáček','https://cs.wikipedia.org/wiki/%C5%A0pan%C4%9Blsk%C3%BD_pt%C3%A1%C4%8Dek','','인기 있는 체코 소고기 말이로 명시하고 밥 또는 덤플링을 곁들이는 식사를 설명.','','contextual_common')
usage('CZ','Vepřo knedlo zelo','Czech_cuisine','','https://www.visitczechia.com/en-us/b2b/usa/press-and-media/press-releases/2025/czech-pub-specialties-iconic-dishes-you-can-t-miss','전형적인 펍의 인기 돼지고기·덤플링·양배추 한끼로 관광기관이 설명.','Czechia','CzechTourism / VisitCzechia',fid='WP5_EUX_023')
usage('CZ','Czech guláš','Czech_cuisine','onion;meat','https://www.visitczechia.com/en-us/b2b/usa/press-and-media/press-releases/2025/czech-pub-specialties-iconic-dishes-you-can-t-miss','전국에서 다양한 형태로 만나는 펍 주요리로 명시. 헝가리 수프형 gulyás와 구분한 체코 스튜 범위.','Czechia','CzechTourism / VisitCzechia')
usage('BA','Sogan-dolma','Bosnian_cuisine','onion;minced meat;herbs','https://preapp.visitsarajevo.ba/how-to-spend-a-weekend-in-sarajevo/','사라예보 구시가지의 정착된 현지 점심 식사로 관광청이 직접 안내.','Sarajevo','Tourism Association of Sarajevo Canton / Visit Sarajevo')
add('HR','Manistra na pome','Croatian_cuisine','pasta;tomato sauce','달마티아 등에서 파스타가 매우 인기 있으며 토마토소스 파스타를 주식으로 직접 명시.','Dalmatia','regional_familiar')
usage('HR','Gregada','Gregada','fish','https://www.visit-croatia.co.uk/croatian-cuisine/eating-croatia/','흐바르 섬의 전형적인 어부식 한끼 스튜로 지역 여행 편집매체가 설명.','Hvar','Visit Croatia (independent travel editorial)','travel_editorial')
usage('HR','Brudet','Croatian_cuisine','fish','https://www.visit-croatia.co.uk/croatian-cuisine/eating-croatia/','달마티아 외식의 생선 스튜이며 폴렌타·밥과 함께 내는 식사로 설명.','Dalmatia','Visit Croatia (independent travel editorial)','travel_editorial')
usage('HR','Istrian stew','Croatian_cuisine','','https://www.visit-croatia.co.uk/croatian-cuisine/eating-croatia/','이스트리아에서 인기 있는 콩·감자·고기 스튜로 설명.','Istria','Visit Croatia (independent travel editorial)','travel_editorial')
add('US','Muffuletta sandwich','Muffuletta','bread;olive salad;mortadella;salami;Swiss cheese;ham;provolone','뉴올리언스에서 대중화된 인기 샌드위치이며 주요리로 명시. 시칠리아의 맨빵과 정체성을 구분.','New Orleans','regional_familiar')
for n,ing,reg,why in [('Pyry z gzikiem','potato;quark;sour cream;onion;chives','Greater Poland','지역의 전형적인 감자·치즈 한 접시 식사로 설명.'),('Kaczka po poznańsku','duck;red cabbage;dumplings','Greater Poland','지역의 인기 오리·양배추·덤플링 주요리로 명시.'),('Maczanka krakowska','meat;bread','Kraków','도시가 유명한 고기 샌드위치로 명시.'),('Placek po zbójnicku','potato pancakes;goulash','Podhale','산악 지역의 인기 있는 팬케이크·고기 스튜 완성 식사로 명시.'),('Pyzy z mięsem','potato;meat','Warsaw','현대 바르샤바 식문화에서 정착된 속 채운 감자 덤플링 식사로 설명.'),('Kartacze','potato;meat','Podlaskie','지역에서 인기 있는 고기 속 감자 덤플링 식사로 명시.'),('Babka ziemniaczana','potato','Podlaskie','지역에서 인기 있는 감자 파이 식사로 명시.'),('Pierekaczewnik','meat','Podlaskie','지역에서 인기 있는 속 채운 고기 파이 식사로 명시.'),('Rolada śląska','beef','Silesia','실레지아의 상징적 고기 말이로 덤플링·양배추와 식사 제공을 명시.')]:
 add('PL',n,'Polish_cuisine',ing,why,reg,'regional_familiar')
for n,ing,why in [('Saftgulasch','beef;onion','비엔나 인기 요리 절에서 빵·덤플링과 내는 현지 소고기 스튜의 구성을 구별.'),('Krautfleisch','pork;sauerkraut','비엔나의 인기 주요리인 고기·양배추 라구로 명시.'),('Krautspätzle','spätzle;cabbage','비엔나의 인기 면·양배추 식사로 명시.'),('Wurstsemmel','bread','비엔나의 인기 속 채운 빵 식사이며 고기·치즈 선택은 핵심으로 고정하지 않음.')]:
 add('AT',n,'Austrian_cuisine',ing,why,'Vienna','regional_familiar')
usage('CH','Älplermagronen','Swiss_cuisine','macaroni;potato;onion;bacon;cheese','https://www.myswitzerland.com/en-gb/planning/about-switzerland/custom-and-tradition/typical-food-old/','관광청은 전국에 정착한 인기 식사로 소개하고, 위키는 한 접시 완성 식사 역할을 명시.','Switzerland','Switzerland Tourism')
usage('BE','Vol-au-vent (Belgian meal)','Belgian_cuisine','puff pastry;chicken;mushrooms;meatballs;white sauce','https://www.visitflanders.com/es/descubre-flandes/delicias-culinarias-y-cerveza-belga/patatas-fritas','가장 사랑받는 플랑드르 주요리 중 하나로 감자튀김을 함께 먹는 현지 식사. 다른 나라의 빈 파이 껍질과 구별.','Flanders','VISITFLANDERS')
for n,why in [('Paistetut muikut','현지인이 시장·항구에서 먹는 여름의 인기 생선 식사로 관광청이 설명.'),('Karelian hot pot','관광청은 현재 사랑받는 가정식 주식이라고 명시. 위키의 명절 이용도 함께 보존하되 명절 전용으로 해석하지 않음.'),('Kalakukko','사보 주민이 자라며 익숙해지는 속 채운 빵 식사로 관광청이 설명.'),('Mustamakkara','탐페레 시장에서 뜨겁게 먹는 든든하고 사랑받는 지역 음식으로 명시. 위키의 meal 상차림도 대조.')]:
 usage('FI',n,'Finnish_cuisine','','https://www.visitfinland.com/en/articles/finlands-traditional-and-iconic-foods/',why,'Finland / Savo / Tampere','Visit Finland')
add('NO','Raspeball','Raspeball','potato;flour','서부 노르웨이 카페·식당에서 목요일 오늘의 식사로 정기 제공하며 주요 식사 구성으로 쓰는 감자 덤플링. 별칭은 증량하지 않음.','Vestlandet','regional_familiar')
add('AT','Käsespätzle','Austrian_cuisine','','포어아를베르크의 인기 치즈·달걀면 주요리로 명시.','Vorarlberg','regional_familiar')
add('AT','Kärntner Kasnudeln','Austrian_cuisine','quark;mint','카린티아의 잘 알려진 속 채운 면 주요리로 현재 지역 식사 맥락을 설명.','Carinthia','regional_familiar')
usage('AT','Schlutzkrapfen','Schlutzkrapfen','?rye flour;?white flour;?eggs;?olive oil','https://www.austria.info/en-gb/inspiration/culinary-tirol/','티롤 일상 식문화의 인기 속 채운 면 식사로 관광청이 설명. 속 재료 선택과 한국어 이름은 추후 검수.','Tyrol','Austria Tourism')
usage('AT','Zillertaler Krapfen','https://de.wikipedia.org/wiki/Zillertaler_Krapfen','','https://www.austria.info/en-gb/inspiration/culinary-tirol/','티롤의 일상 식문화에 정착한 인기 속 채운 식사로 관광청이 설명. 축제 판매 사실만으로 판단하지 않음.','Zillertal / Tyrol','Austria Tourism')
add('IE','Chicken fillet roll','Chicken_fillet_roll','','전국 델리·편의점·캐주얼 식당에 널리 있으며 점심 또는 간식 역할을 직접 명시. 닭고기형과 식물성 대체형 재료 범위는 별도 확인.','','explicit_popular')
add('IE','Spice bag','Spice_bag','','아일랜드 대부분 지역의 인기 포장 한끼이며 온라인 주문 인기와 현재 판매 문맥을 확인. 두부 대체형이 있어 재료를 일괄 고정하지 않음.','','explicit_popular')
add('GB','Mince and tatties','Mince_and_tatties','beef;potato','스코틀랜드에서 계속 인기인 주요리로 명시하며 식사 조사와 현행 식당 제공을 함께 설명.','Scotland','regional_familiar')
add('GB','Scotch pie','Scotch_pie','meat;hot water crust pastry','포장 식당·빵집·경기장에서 흔히 판매하는 고기 파이 한끼로 명시. 고기 축종은 선택이라 고정하지 않음.','Scotland','regional_familiar')
add('GB','Cawl','Cawl','','오늘날 가장 인기 있는 제공 방식이 고기·채소를 한 코스로 내는 식사라고 명시.','Wales','regional_familiar')
add('GB','Parmo','Parmo','béchamel sauce;cheese','북잉글랜드의 인기 포장 주요리로 명시하고 현행 인기·판매 문맥을 확인. 닭 또는 돼지 선택을 핵심 축종으로 고정하지 않음.','Teesside / Northern England','regional_familiar')
usage('FR','Garbure','Garbure','','https://www.france.fr/fr/article/specialites-occitanie/','현행 남서부 비스트로·산악 식당의 정착된 주요리로 소개. 위키는 고기·채소를 주요리로 먹는 역할을 직접 명시.','Southwestern France / Occitanie','Atout France / France.fr',fid='WP_D766')
usage('FR','Truffade','Truffade','potatoes;tomme fraîche;goose fat','https://www.france.fr/fr/article/specialites-occitanie/','지역 여관의 현재 고전적 메뉴로 관광청이 안내하고 위키는 샐러드와 내는 완성 감자·치즈 식사를 설명.','Auvergne / Occitanie','Atout France / France.fr')
usage('FR','Breton galette','Galette','','https://www.france.fr/fr/article/cote-emeraude-voyage-gourmand/','브르타뉴 크레프 전문점의 정착된 속 채운 메밀 식사이며 현행 식당 제공을 안내. 달콤한 갈레트 케이크와 구분.','Brittany','Atout France / France.fr',fid='WP_D058')
add('ES','Arròs a banda','Arr%C3%B2s_a_banda','rice;fish stock','발렌시아·카탈루냐·무르시아 해안에서 인기인 쌀 주요리로 명시. 별도 생선 스튜와 순서대로 먹는 식사 구조도 확인.','Eastern Spanish coast','regional_familiar')
for n,ing,why in [('Arròs al forn','rice','관광청은 지역의 현행 대표 쌀 식사 중 오븐 조리를 설명하며 위키는 남은 스튜를 활용하는 가정식 구성을 명시.'),('Arròs amb costra','rice;egg','관광청이 소개하는 발렌시아의 쌀 주요리이며 위키는 엘체 지역의 달걀 덮개 조리와 지역 범위를 명시.')]:
 usage('ES',n,'Valencian_cuisine',ing,'https://www.spain.info/en/gastronomy/region-of-valencia-cuisine/',why,'Valencia / Alicante','Turespaña / Spain.info')
usage('ES','Suquet de peix','Catalan_cuisine','','https://www.spain.info/en/gastronomy/catalonia-cuisine/','코스타브라바 항구의 정착된 해산물 캐서롤 식사로 관광청이 현재 외식 문맥을 설명.','Catalonia / Costa Brava','Turespaña / Spain.info')
usage('ES','Pollastre amb escamarlans','Catalan_cuisine','chicken;crayfish','https://www.spain.info/en/gastronomy/catalonia-cuisine/','지로나의 전형적 바다·육지 재료 조합인 닭·민물가재 주요리를 관광청이 지역 식문화로 안내.','Girona / Catalonia','Turespaña / Spain.info')
usage('ES','Carne ó caldeiro','Galician_cuisine','','https://www.spain.info/en/gastronomy/galicia-cuisine/','갈리시아에서 인기 있는 삶은 고기·감자 식사로 관광청이 명시.','Galicia','Turespaña / Spain.info')
# Last targeted gap checks: winter household meals and explicitly main-dish regional forms.
for n,page,reg,why,fid in [('Fasolada','Fasolada','Greece','관광청이 겨울철 주간 가족 식단에 들어가는 콩 수프 식사로 직접 설명.','WP_D073'),('Kakavia','Greek_cuisine','Greek coasts','가정·해변 식당에서 먹으며 현재 채소를 더한 든든한 생선 수프 식사로 설명.','WP_D877'),('Patsas','Greek_cuisine','Greece','일과 후 또는 늦은 밤에 먹는 오랜 식사 문맥을 관광청이 설명.',None)]:
 usage('GR',n,page,'','https://www.visitgreece.gr/en/experiences/architecture/local-architecture/winter-soups',why,reg,'Greek National Tourism Organisation',fid=fid)
for n,ing,reg,why,fid in [('Gigantes plaki','','Thessaly / Central Greece','현재 타베르나의 겨울 지역 음식이며 Wikipedia가 주요리 역할도 명시.','WP_D349'),('Spetsofai','sausage;peppers;onion;garlic;olive oil;tomato sauce','Mt. Pelion','펠리온에서 매우 인기 있는 소시지·피망 팬 요리로 관광청이 명시.',None),('Kontosouvli','','Metsovo / Epirus','현재 메초보 타베르나의 현지 고기 주요리로 안내.',None),('Lahanodolmades','cabbage;onion;mint;parsley;avgolemono sauce','Thrace','트라키아의 현재 타베르나 겨울 식사로 안내한 속 채운 양배추. 쌀·고기의 대체 구성은 고정하지 않음.',None),('Soutzoukakia','meat','Macedonia','마케도니아의 겨울 식탁에서 밥과 함께 먹는 고기 주요리로 안내.',None)]:
 usage('GR',n,'Greek_cuisine',ing,'https://www.visitgreece.gr/en/experiences/gastronomy/greek-wines/traditional-wintertime-dishes',why,reg,'Greek National Tourism Organisation',fid=fid)
add('GR','Gogges (prepared main dish)','Gogges','flour;water;salt','축제 때의 간식 용도와 달리 평시에는 주요리이며, 현재 가정에서 흔히 만들고 타베르나·식당에서도 제공한다고 본문이 명시. 소스·토핑 구성은 미확정.','Argolis / Laconia','regional_familiar')
for n,fid in [('Menemen','WP_D085'),('Çılbır','WP_D396')]:
 add('TR',n,'Turkish_cuisine','','여름 식사 절에서 전형적인 달걀 요리로 직접 설명. 아침 전용으로 제한하지 않는 계절 한끼 이용 근거.','Turkey (summer meals)','regional_familiar',fid)
usage('TR','Antalya tahinli piyaz','Piyaz','beans;tahini','https://goturkiye.com/branding/press-releases/enjoy-the-fresh-summer-flavours-of-turkiye','안탈리아에서는 전채 샐러드가 아닌 주요리라는 Wikipedia 설명과 여름 주요리 대용으로 먹는다는 관광기관 근거를 결합.','Antalya','Türkiye Tourism Promotion and Development Agency')
add('FR','Quiche','https://fr.wikipedia.org/wiki/Quiche','','프랑스의 직장 점심용 간편 음식과 학교 점심에 반복 등장하는 요리라고 본문이 설명. 특정 로렌형만으로 범위를 제한하지 않음.','','contextual_common','WP_D291')
usage('FR','Poulet vallée d’Auge','https://fr.wikipedia.org/wiki/Poulet_vall%C3%A9e_d%27Auge','','https://www.terredauge-tourisme.fr/fr/decouvrir/la-gastronomie/','지역 관광청이 현지 식당에서 맛보는 주요리로 안내하며 Wikipedia가 주요리라고 명시.','Pays d’Auge / Normandy','Office de Tourisme Pont-l’Évêque Terre d’Auge')
usage('FR','Tripes à la mode de Caen','https://fr.wikipedia.org/wiki/Tripes_%C3%A0_la_mode_de_Caen','','https://www.normandie-tourisme.fr/specialites-normandes-salees/','지역의 친숙한 특산 식사로 소개하고 감자 퓌레를 곁들이는 한 접시 역할을 명시.','Caen / Normandy','Normandie Tourisme')
usage('FR','Kig ha farz','Kig_ha_farz','','https://www.baiedemorlaix.bzh/fr/s-inspirer/osez-le-kig-ha-farz/','완성된 한끼라고 명시하며 여러 현지 식당·조리점에서 주 1회 또는 주문으로 제공한다고 관광청이 설명.','Léon / Finistère','Office de tourisme Baie de Morlaix',fid='WP_D769')
usage('FR','Ttoro','https://fr.wikipedia.org/wiki/Ttoro','','https://www.en-pays-basque.fr/gastronomie-et-art-de-vivre/les-specialites-basques/','현재 지역 가정마다 조리법을 가지고 먹는 생선 스튜라는 관광청 문맥과 Wikipedia 주요리 역할을 결합.','Saint-Jean-de-Luz / Ciboure','Office de Tourisme Pays Basque')
for n,ing,why in [('Merluza en salsa verde','hake','칸타브리아에서 가장 이름난 생선 주요리 중 하나로 현재 식생활 문맥에 명시.'),('Maganos encebollados','squid;onion','칸타브리아의 이름난 오징어·양파 요리로 명시.'),('Cachon en su tinta','cuttlefish;ink sauce','칸타브리아의 이름난 갑오징어 먹물 조리 식사로 명시.')]:
 add('ES',n,'Cantabrian_cuisine',ing,why,'Cantabria','regional_familiar')
usage('ES','Cocido madrileño','Cocido_madrile%C3%B1o','','https://www.esmadrid.com/en/culinary-journey-through-madrids-centuries-old-restaurants-and-taverns','현재 마드리드 음식점에서 제공하는 지역 식사로 관광청이 상세한 상차림과 식당 이용을 안내.','Madrid','Madrid Destino / esMadrid',fid='WP_D308')
usage('ES','Gallina en pepitoria','https://es.wikipedia.org/wiki/Pepitoria','','https://www.esmadrid.com/en/culinary-journey-through-madrids-centuries-old-restaurants-and-taverns','마드리드의 현재 계절 식당 주요리로 안내하며 Wikipedia가 가장 흔한 pepitoria 형태 중 하나로 명시.','Madrid','Madrid Destino / esMadrid')
usage('ES','Rabo de toro','https://es.wikipedia.org/wiki/Rabo_de_toro','','https://www.esmadrid.com/en/culinary-journey-through-madrids-centuries-old-restaurants-and-taverns','Wikipedia가 안달루시아에서 자주 조리한다고 명시하며 현재 마드리드의 여러 전통 식당에서 감자와 주요리로 제공함을 추가 확인.','Andalusia / Madrid','Madrid Destino / esMadrid')
usage('ES','Callos a la madrileña','https://es.wikipedia.org/wiki/Callos_a_la_madrile%C3%B1a','','https://www.esmadrid.com/en/culinary-journey-through-madrids-centuries-old-restaurants-and-taverns','겨울철 현지 음식점 다수의 전형적 메뉴라는 Wikipedia 근거와 현재 관광청의 식당 주요리 안내를 결합.','Madrid','Madrid Destino / esMadrid')
