import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  breadCountry14: ["https://www.ynetnews.com/culture/article/bylhbldryg","en","66행 배달 순위","이스라엘 주문에서 버거류와 피자 순위.","Ynetnews","2026-11-17"],
  breadCountry15: ["https://www.foodaffairs.it/2024/06/13/dopo-pizza-e-hamburger-il-sushi-e-il-cibo-preferito-dagli-italiani-da-ordinare-ecco-identikit-preferenze-e-curiosita-dei-consumatori/","it","Just Eat 자료 7–11행","이탈리아 플랫폼 조사에서 피자·햄버거 주문과 초밥 순위를 비교.","Food Affairs","2026-11-17"],
  breadCountry16: ["https://cadenaser.com/nacional/2025/01/30/estos-son-los-15-platos-mas-consumidos-en-los-hogares-espanoles-y-hay-pelea-por-el-cuarto-puesto-cadena-ser/","es","115행 배달과 가정 조리","스페인에서 햄버거·피자는 배달 주문 사례.","Cadena SER","2026-11-17"],
  breadCountry17: ["https://en.wikipedia.org/wiki/German_cuisine","en","Foreign influences, 512행","독일에 정착한 이탈리아 음식, 피자 식당.","Wikipedia contributors","2026-11-17"],
  breadCountry18: ["https://english.nv.ua/business/delivery-app-glovo-reveals-most-popular-categories-and-dishes-for-2023-50378902.html","en","37행 2023 배달","우크라이나 Glovo의 버거·피자 주문.","The New Voice of Ukraine","2026-11-17"],
  breadCountry19: ["https://d21buns5ku92am.cloudfront.net/69601/documents/59888-1765873840-Just%20Eat%20Report%20Englisch-komprimiert-ef8465.pdf","en","PDF 8쪽, 10쪽","스위스에서 피자·버거·되네르 주문과 스매시버거 사례.","Just Eat Switzerland","2026-11-17"],
  breadCountry23: ["https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica","es","Comidas rápidas 397–400행","코스타리카식 피자와 동네 피자집.","Wikipedia contributors","2026-11-17"],
  breadCountry24: ["https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country","en","Italy, Hungary, Poland, China, India, Japan, South Korea","이탈리아·헝가리·폴란드·중국·인도·일본·한국의 현지화와 이용. 식재료는 해당 지역 문단에 한정.","Wikipedia contributors","2026-11-17"],
  breadCountry25: ["https://www.dhakatribune.com/amp/business/170218/pizza-makes-its-way-to-the-top-as-a-bangladeshi","en","Pizza’s popularity in Bangladesh","방글라데시 다카의 배달 주문과 점주 인터뷰.","Dhaka Tribune","2026-11-17"],
  breadCountry27: ["https://en.wikipedia.org/wiki/Finnish_cuisine","en","Internationalization 179행","피자와 햄버거가 핀란드 식단에 정착.","Wikipedia contributors","2026-11-17"],
  breadCountry28: ["https://en.wikipedia.org/wiki/Doner_kebab","en","Germany 231행, France 250행","독일 도시의 햄버거 및 프랑스에서 피자와 햄버거를 다른 패스트푸드와 비교.","Wikipedia contributors","2026-11-17"],
  breadCountry29: ["https://en.wikipedia.org/wiki/Norwegian_cuisine","en","Modern Norwegian cuisine 159행","노르웨이에서 자리 잡은 메뉴로 피자·버거 명시.","Wikipedia contributors","2026-11-17"],
  breadCountry30: ["https://visitsweden.com/what-to-do/food-drink/swedish-food-culture/","en","Food culture, 176행","스웨덴 케밥피자와 소 필레 토핑.","Visit Sweden","2026-11-17"],
  breadCountry31: ["https://en.wikipedia.org/wiki/Pizza_in_the_United_States","en","Consumption, 129–134행","미국에서 먹는 피자 및 토핑 소비.","Wikipedia contributors","2026-11-17"],
  breadCountry32: ["https://en.wikipedia.org/wiki/Pizza_in_Canada","en","지역별 피자 120–133행","캐나다 피자 체인, 핼리팩스식 도네어 피자와 지역별 조리형.","Wikipedia contributors","2026-11-17"],
  breadCountry33: ["https://en.wikipedia.org/wiki/Danish_cuisine","en","238행 및 fast food 483–484행","덴마크의 흔한 피자와 버거·그릴 바.","Wikipedia contributors","2026-11-17"],
  breadCountry34: ["https://teara.govt.nz/en/seafood/page-2","en","Favourite Kiwi fare, 36행","뉴질랜드에서 1980년 이후 흔해진 간편식으로 햄버거와 피자를 열거.","Te Ara – Encyclopedia of New Zealand","2026-11-17"],
  breadCountry35: ["https://en.wikipedia.org/wiki/Australian_cuisine","en","Takeaway food 347행","호주식 포장식 피자 이용.","Wikipedia contributors","2026-11-17"],
  breadCountry36: ["https://en.wikipedia.org/wiki/Pizza_in_Brazil","en","Consumption 144–147행","브라질 피자집 및 여러 소득집단의 피자 소비 조사.","Wikipedia contributors","2026-11-17"],
  breadCountry37: ["https://en.wikipedia.org/wiki/Argentine_cuisine","en","History 171–174행","이탈리아 이민과 아르헨티나의 피자 정착.","Wikipedia contributors","2026-11-17"],
  breadCountry38: ["https://en.wikipedia.org/wiki/Taiwanese_cuisine","en","Pizza 495–496행","대만 피자 식문화와 체인의 일부 판촉 메뉴를 구별.","Wikipedia contributors","2026-11-17"],
  breadCountry39: ["https://news.tuoitre.vn/when-cheese-meets-fish-sauce-on-top-of-a-pizza-in-saigon-10352745.htm","en","Saigon local restaurant 31–79행","베트남 호찌민의 식당에서 현지 손님과 방문객이 주문하는 현지화 피자 취재.","Tuổi Trẻ News","2026-11-17"],
  breadCountry40: ["https://gulfnews.com/food/biryani-pizza-and-south-indian-dosa-uaes-top-comfort-foods-that-are-here-to-stay-1.1613572570090","en","Comfort foods 34·122행","아랍에미리트 배달업체와 주민의 피자 주문.","Gulf News","2026-11-17"],
  breadCountry41: ["https://www.nit.pt/comida/restaurantes/testes-de-gravidez-hamburgueres-e-pizzas-top-pedidos-a-glovo","pt","Pedidos de restaurantes 90행","포르투갈 Glovo 배달에서 햄버거와 피자.","NiT","2026-11-17"],
  breadCountry42: ["https://kurumsal.yemeksepeti.com/en/newsroom/turkeys-most-popular-online-food-ordering-brand-yemeksepeti-mapped-the-flavor-of-2024/","en","Most ordered dishes in 2024, 31–38행","튀르키예 플랫폼 주문에서 피자와 버거를 명시.","Yemeksepeti","2026-11-17"],
  breadCountry43: ["https://en.wikipedia.org/wiki/British_cuisine","en","Italian restaurants 321–322행","영국의 이탈리아 음식과 런던 피자 체인의 정착.","Wikipedia contributors","2026-11-17"],
  breadCountry44: ["https://en.wikipedia.org/wiki/Irish_cuisine","en","Modern era 384행","아일랜드에서 흔히 먹는 식사의 예로 피자.","Wikipedia contributors","2026-11-17"],
  breadCountry45: ["https://en.wikipedia.org/wiki/Belgian_cuisine","en","219행 패스트푸드","벨기에에서 늘어난 간편식에 피자와 햄버거를 열거.","Wikipedia contributors","2026-11-17"],
  breadCountry46: ["https://press.wolt.com/de-AT-AT/262712-so-bestellt-osterreich-die-wolt-insights-aus-2025/","de","65행 연간 집계와 도시 비교","오스트리아에서 피자와 버거 등 Wolt 연간·도시별 주문을 구분.","Wolt Austria","2026-11-17"],
  breadCountry47: ["https://www.foodora.com/newsroom/foodora-pizza-index-2026/","en","Pizza Index 2026, 29·101행","체코를 포함한 6개국 2024·2025년 플랫폼 피자 주문 분석.","foodora","2026-11-17"],
  breadCountry48: ["https://agerpres.ro/english/2026/02/09/romanians-top-pizza-orders-in-south-east-europe-in-2025-analysis--1526319","en","Glovo 분석 16–17행","루마니아에서 접수한 피자 주문.","Agerpres","2026-11-17"],
  breadCountry49: ["https://gastro.24sata.hr/najave/otkrivamo-koju-pizzu-hrvati-najcesce-narucuju-31850","hr","26–29행 Wolt 분석","크로아티아 35개 이상 도시에서 피자 주문, 두브로브니크와 타 도시 인기 메뉴가 다르다.","24sata Gastro","2026-11-17"],
  breadCountry50: ["https://publicpolicy.rs/publikacije/797f63715a2ad5e3ec301c51fe09ad027c46b5c7.pdf","en","PDF 8쪽, 사용자 음식 선택","세르비아 조사 응답자 음식 배달 주문에 피자와 버거가 있다.","Public Policy Research Center","2026-11-17"],
  breadCountry51: ["https://www.klix.ba/lifestyle/gastro/znate-li-da-je-capricciosa-najprodavanija-pizza-u-bih-u-jednoj-minuti-stigla-cak-41-narudzba/230209047","bs","145–151행 플랫폼 분석","보스니아 헤르체고비나의 피자와 버거 주문 및 피자 종류.","Klix.ba","2026-11-17"],
  breadCountry53: ["https://cubaniatravel.com/stories/eating-cuba-cubas-culinary-culture/","en","75행 지역 음식점·간편식","쿠바의 마을에서 피자 구매 가능, 여행업체의 식문화 해설.","Cubania Travel","2026-11-17"],
  breadCountry54: ["https://www.mfds.go.kr/brd/m_629/view.do?seq=30","ko","647행 방문·포장 외식","한국 조사에서 햄버거가 방문 외식 및 포장 메뉴에 포함.","식품의약품안전처","2026-11-17"],
  breadCountry55: ["https://www.fao.org/4/aq039e/aq039e.pdf","en","PDF 5쪽, 215행","요르단에서 차·음료와 비프버거를 먹는 식사 사례.","FAO","2026-11-17"],
  breadCountry56: ["https://en.wikipedia.org/wiki/Hamburger","en","개요, Australasia, France, United Kingdom and Ireland, North America","고기 패티·빵의 조리형, 부재료 및 지역별 이용. 넓은 burger 명칭의 다른 범위도 확인.","Wikipedia contributors","2026-11-17"],
  breadCountry57: ["https://www.visitberlin.de/en/blog/ultimate-guide-street-food-berlin","en","베를린 거리 음식 90–93행","베를린의 스매시버거와 현지 버거집.","visitBerlin","2026-11-17"],
  breadCountry58: ["https://en.wikipedia.org/wiki/Greek_cuisine","en","Greek fast food 195행","그리스의 패스트푸드 체인에서 햄버거 판매. 빵 없는 비프테키와 구별.","Wikipedia contributors","2026-11-17"],
  breadPolandPlatform: ["https://newsroom.justeattakeaway.com/pl-PL/244766-co-zamawialismy-najchetniej-pyszne-pl-podsumowuje-2024-rok/","pl","38·49행 2024년 음식별 주문","폴란드 플랫폼 주문에서 피자와 치즈버거.","Pyszne.pl / Just Eat Takeaway.com","2026-11-17"],
  breadPizzaMain: ["https://en.wikipedia.org/wiki/Pizza","en","Definition, Dough, Cheese, Varieties, United States and Argentina","밀 반죽의 통상형, 마리나라의 마늘·치즈 부재, 미국의 앤초비·다진 소고기·닭·햄·양파, 아르헨티나의 마늘 토핑.","Wikipedia contributors","2026-11-17"],
  breadCuredHam: ["https://en.wikipedia.org/wiki/Ham","en","Lead 195–204행","햄의 일반 정의로 돼지 다리살 염지.","Wikipedia contributors","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP5_OT_005",
    name: "Hamburger",
    scope: "빵에 다진 육류 패티를 넣은 햄버거. 소고기가 흔하며 양고기나 다른 육류도 쓴다. 고기 없는 버거·생선만 넣은 버거·통살 닭 샌드위치는 별도 조리형이다.",
    country: "미국·캐나다 가정과 식당, 프랑스 전통 식당, 영국 펍·아일랜드 체인, 한국 외식·포장, 요르단 비프버거 식사, 핀란드·노르웨이·덴마크·뉴질랜드·벨기에·그리스의 현지 간편식, 독일 베를린 시장. 이스라엘·이탈리아·스페인·포르투갈·폴란드·우크라이나·튀르키예·스위스·오스트리아·세르비아·보스니아 헤르체고비나는 배달 이용 자료를 대조했다. 25곳.",
    limits: "선택적 베이컨·달걀·치즈·양파·앤초비 소스 사용을 고기 패티의 필수 구성과 분리했다. 목적지별 전국 이용 빈도나 특정 가게의 소스를 확정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("breadCountry56", "개요·표, Etymology와 United States and Canada", ["ground meat","bread roll","beef","lettuce","tomato","cheese"], [["pickles","피클"],["lamb patty","양고기 패티"]]),
      group("breadCountry56", "Australia and New Zealand 348–353행", [], [["bacon","베이컨"],["fried egg","달걀 프라이"],["onion","양파"],["beetroot","비트"],["pineapple","파인애플"]]),
      group("breadCountry56", "United Kingdom and Ireland 419–420행, 영국 펍의 스테이크 버거 토핑", [], [["anchovy mayonnaise","앤초비 마요네즈"],["blue cheese","블루치즈"],["brie","브리치즈"],["avocado","아보카도"],["mustard","겨자"],["tomato ketchup","토마토케첩"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","ground meat"],["P002","possible","beef"],["P001","possible","bacon"],["P003","possible","anchovy mayonnaise"],["P008","possible","onion"]],
    unknown: "",
    presence: {"ground meat":"core"},
    refs: ["breadCountry14","breadCountry15","breadCountry16","breadCountry18","breadCountry19","breadCountry27","breadCountry28","breadCountry29","breadCountry33","breadCountry34","breadCountry41","breadCountry42","breadCountry45","breadCountry46","breadCountry50","breadCountry51","breadCountry54","breadCountry55","breadCountry57","breadCountry58","breadPolandPlatform","sushiBaconDefinition"]
  }),
  makeFood({
    id: "WP8_GLOBAL_002",
    name: "Pizza",
    scope: "이탈리아에서 유래한 피자와 현지화 피자. 흔한 반죽은 밀을 쓰고, 일본에는 떡 바닥도 있다. 치즈가 없는 나폴리 마리나라, 고기·생선 토핑 미국형, 중국·일본·대만 등의 형태를 구분한다.",
    country: "40개 목적지. 한국·일본·중국·인도·헝가리·폴란드·이탈리아의 현지화, 다카의 배달, 대만 식문화와 호찌민 식당, UAE·이스라엘의 주문을 확인했다. 핀란드·프랑스·노르웨이·스웨덴·독일·영국·아일랜드·덴마크·벨기에 등은 현지 식문화, 스페인·포르투갈·우크라이나·튀르키예·스위스·오스트리아·체코·루마니아·크로아티아·세르비아·보스니아 헤르체고비나는 플랫폼·조사 범위다. 북미·뉴질랜드·호주·브라질·아르헨티나·코스타리카·쿠바의 식문화 및 판매 기록을 대조했다.",
    limits: "미국의 토핑·일본의 떡과 꿀·중국의 참치와 콘은 각 변형에 한한다. 기존 파류 판정은 양파·마늘을 함께 적은 과거 행을 참조한다. 원문에서 별도로 확인한 양파와 마늘은 41단계에 분리한 재료로 각각 필터링한다.",
    readDate: "2026-11-17",
    groups: [
      group("breadPizzaMain", "정의·Dough, Cheese, Italian styles", ["dough","wheat-based dough","tomato sauce","cheese"], [["mozzarella","모차렐라"],["basil","바질"],["oregano","오레가노"],["olive oil","올리브유"],["artichokes","아티초크"]]),
      group("breadPizzaMain", "American pizza toppings 400행, marinara 365행", ["ham","ground beef","chicken","anchovies","onion","garlic"], [["olives","올리브"],["mushrooms","버섯"],["eggplant","가지"],["peppers","고추·피망"],["spinach","시금치"],["pineapple","파인애플"]]),
      group("breadCountry24", "China, Japan 및 India에 기재된 현지 토핑·바닥", [], [["tuna","참치"],["corn","옥수수"],["soy sauce","간장"],["crab sticks","게맛살"],["squid","오징어"],["honey","꿀"],["mochi","일본식 떡"],["pickled ginger","절인 생강"],["mayonnaise","마요네즈"]]),
      group("breadCountry32", "Atlantic Canada, garlic fingers", [], [["butter","버터"],["bacon","베이컨"]])
    ],
    predicates: [["E001","possible","ham","ground beef","chicken","anchovies","cheese"],["E002","possible","ham","ground beef","chicken","anchovies"],["E003","possible","ham","ground beef","chicken","anchovies"],["E004","possible","ham","ground beef","chicken","anchovies","cheese"],["E005","possible","ham","ground beef","chicken"],["P001","possible","ham"],["P002","possible","ground beef"],["P003","possible","anchovies"],["P008","possible","onion or garlic toppings"]],
    unknown: "",
    promote: ["onion","garlic"],
    refs: ["breadCountry14","breadCountry16","breadCountry17","breadCountry18","breadCountry19","breadCountry23","breadCountry25","breadCountry27","breadCountry28","breadCountry29","breadCountry30","breadCountry31","breadCountry33","breadCountry34","breadCountry35","breadCountry36","breadCountry37","breadCountry38","breadCountry39","breadCountry40","breadCountry41","breadCountry42","breadCountry43","breadCountry44","breadCountry45","breadCountry46","breadCountry47","breadCountry48","breadCountry49","breadCountry50","breadCountry51","breadCountry53","breadCuredHam","breadPolandPlatform"]
  })
];
