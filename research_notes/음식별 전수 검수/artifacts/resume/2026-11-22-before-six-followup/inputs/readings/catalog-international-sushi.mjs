import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  sushiCountry0: ["https://en.sedaily.com/finance/2026/10/20/korea-sushi-omakase-bookings-hit-record-high-this-year","en","예약 추세 35–40행","한국 캐치테이블 스시 오마카세 예약·재예약 관찰. 고급점/플랫폼 범위.","서울경제","2026-11-17"],
  sushiCountry1: ["https://pulse.mk.co.kr/m/news/english/12122830","en","GS The Fresh 간편식 35–37행","한국 슈퍼마켓 체인의 즉석 초밥 판매. 전국 개인별 식사 빈도는 미측정.","매일경제 Pulse","2026-11-17"],
  sushiCountry2: ["https://en.wikipedia.org/wiki/Sushi","en","Types, Makizushi, Regional styles, Ingredients/Sushi-meshi","일본식 밥·식초 양념, 규슈 예외와 채소·달걀·해산물·고기 변형, 미국 롤과 브라질 크림치즈를 대조.","Wikipedia contributors","2026-11-17"],
  sushiCountry3: ["https://en.wikipedia.org/wiki/Japanese_cuisine","en","Taiwan, Singapore, United States","대만 소비와 일본 체인, 미국 초밥 식당 및 하와이 소비 문단.","Wikipedia contributors","2026-11-17"],
  sushiCountry4: ["https://www.jetro.go.jp/ext_images/thailand/food/2024Survey/japaneserestaurantsurvey2024_jp.pdf","ja","2024년 조사 PDF 2·4·5쪽","태국의 스시 업종 조사와 수도권·지방별 점포 수. 정의상 사시미도 포함.","JETRO Bangkok","2026-11-17"],
  sushiCountry6: ["https://en.wikipedia.org/wiki/Sushi_King","en","개요와 History","말레이시아 현지 회전초밥 체인과 고객층. 인증은 해당 업체에 한정.","Wikipedia contributors","2026-11-17"],
  sushiCountry7: ["https://www.destinationvancouver.com/food-and-drink/dining-guides/vancouver-sushi","en","A city hooked on sushi","밴쿠버의 동네 식당, 아부리와 오마카세.","Destination Vancouver","2026-11-17"],
  sushiCountry8: ["https://en.wikipedia.org/wiki/New_Zealand_cuisine","en","Multicultural influences 223–224행","뉴질랜드 도시 음식점과 가정에 자리 잡은 음식 예시.","Wikipedia contributors","2026-11-17"],
  sushiCountry9: ["https://en.wikipedia.org/wiki/Brazilian_cuisine","en","Regional cuisines, 288·421행","브라질 여러 도시의 스시 바와 로디지우 방식 영업.","Wikipedia contributors","2026-11-17"],
  sushiCountry10: ["https://www.cnnchile.com/tendencias/dia-del-sushi-chilenos-lo-prefieren-sobre-la-hamburguesa-y-ya-tiene-su-propia-receta/","es","20–30행","칠레 주문과 현지식 롤에 관한 현지 보도. 이용 근거.","CNN Chile","2026-11-17"],
  sushiCountry12: ["https://apnews.com/article/china-japan-culture-nationalism-consumers-f99fb3ae76f40173e1defc1581e34301","en","베이징·상하이 현장 보도 1837–1850행","중국의 회전초밥점 방문객·인터뷰를 도시 단위로 확인.","Associated Press","2026-11-17"],
  sushiCountry13: ["https://www.executive-magazine.com/hospitality-tourism/sushi-nation","en","베이루트 스시 식당·공급업자 인터뷰","레바논 도시권 식당 가격대와 현지 식사 소비의 사례.","Executive Magazine","2026-11-17"],
  sushiCountry14: ["https://www.ynetnews.com/culture/article/bylhbldryg","en","66·83행","이스라엘의 배달 주문에서 스시 및 현지 매장별 판매 사례.","Ynetnews","2026-11-17"],
  sushiCountry15: ["https://www.foodaffairs.it/2024/06/13/dopo-pizza-e-hamburger-il-sushi-e-il-cibo-preferito-dagli-italiani-da-ordinare-ecco-identikit-preferenze-e-curiosita-dei-consumatori/","it","Just Eat 소비 자료 7–11행","이탈리아에서 주문된 스시와 소비자 조사. 해당 플랫폼/조사 범위.","Food Affairs","2026-11-17"],
  sushiCountry16: ["https://cadenaser.com/nacional/2025/01/30/estos-son-los-15-platos-mas-consumidos-en-los-hogares-espanoles-y-hay-pelea-por-el-cuarto-puesto-cadena-ser/","es","배달과 가정식 구분 115행","스페인에서 스시는 배달로 주문하는 일본 음식 예시에 든다. 가정 조리 순위와 구별.","Cadena SER","2026-11-17"],
  sushiCountry17: ["https://en.wikipedia.org/wiki/German_cuisine","en","International connections 516행","독일에 널리 자리한 일본식 스시 식당의 기술.","Wikipedia contributors","2026-11-17"],
  sushiCountry18: ["https://english.nv.ua/business/delivery-app-glovo-reveals-most-popular-categories-and-dishes-for-2023-50378902.html","en","Glovo 집계 37행","우크라이나 플랫폼의 2023년 배달 주문에 스시가 포함.","The New Voice of Ukraine","2026-11-17"],
  sushiCountry19: ["https://d21buns5ku92am.cloudfront.net/69601/documents/59888-1765873840-Just%20Eat%20Report%20Englisch-komprimiert-ef8465.pdf","en","PDF 14–15쪽 Japanese 및 vegan orders","스위스 Just Eat에서 연어 니기리와 캘리포니아롤 주문, 비건롤 주문을 구별.","Just Eat Switzerland","2026-11-17"],
  sushiCountry20: ["https://norges-sjoematraad-as.mynewsdesk.com/news/denne-sjoematen-spiser-vi-oftest-til-middag-500206?site=no","no","middag 조사 78·91–92행","노르웨이 저녁 조사에서 특히 8–19세 응답의 메뉴.","Norges sjømatråd","2026-11-17"],
  sushiCountry21: ["https://www.food.dtu.dk/english/-/media/institutter/foedevareinstituttet/publikationer/pub-2024/sammensaetningen-af-takeaway-maaltider-i-danmark-final.pdf","da","PDF 인쇄 17–18쪽 방법과 51–53쪽 Sushi","덴마크 5개 지역 49개 식당 238개 메뉴를 조사해 대표 1인분을 구성.","DTU Fødevareinstituttet","2026-11-17"],
  sushiCountry22: ["https://yhteiskuntaorientaatio.fi/en/learning-materials/people-and-culture/food-culture-and-eating-habits","en","At restaurants, weekday food 31·48행","핀란드에서 외식과 포장 저녁의 예로 초밥을 명시.","Finnish civic orientation learning materials","2026-11-17"],
  sushiCountry23: ["https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica","es","Platos de comida rápida 400행","코스타리카 동네의 포장·간편식 판매 예에 초밥.","Wikipedia contributors","2026-11-17"],
  sushiSingaporeGov: ["https://www.clc.gov.sg/docs/default-source/contributions/bc-105-cultural-connections-clc.pdf","en","Cultural Connections 2019, 1854–1877행","싱가포르의 포장 초밥·회전초밥 식당과 현지 수용, 창업 사례.","Culture Academy Singapore / Centre for Liveable Cities","2026-11-17"],
  sushiBaconDefinition: ["https://en.wikipedia.org/wiki/Bacon","en","개요·다른 종류 203–213행","통상 돈육을 소금에 절인 베이컨. 다른 동물이나 식물성 제품도 별도 명칭으로 존재.","Wikipedia contributors","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP8_GLOBAL_001",
    name: "Sushi",
    scope: "일본의 스시와 해외에 정착한 변형. 조리한 쌀이 바탕이고 보통 식초로 간한다. 규슈식 사케즈시는 식초 대신 술을 사용한다. 오이·박을 만 채소형과 생선·육류·달걀·치즈 토핑형이 공존한다.",
    country: "문화 기원 JP. 식사 목적지 23곳을 각각 대조했다. 한국은 예약과 슈퍼 판매, 대만·싱가포르·태국·말레이시아는 현지 수용·외식업 자료, 중국은 베이징·상하이 방문자, 캐나다는 밴쿠버, 미국·뉴질랜드·브라질은 음식문화 자료, 칠레·레바논은 현지 취재, 이스라엘·이탈리아·스페인·우크라이나·스위스는 배달, 독일·코스타리카·핀란드는 현지 식문화, 노르웨이·덴마크는 저녁·포장식 조사.",
    limits: "일반 검색어가 개별 식당의 회·고기·달걀·치즈·파 사용 여부를 특정하지 않는다. 김밥과 사시미를 단독 초밥으로 세지 않았다. 식당 수·배달 주문을 전국 섭취 빈도로 환산하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("sushiCountry2", "Ingredients, Sushi-meshi 및 규슈식 sake-zushi", ["vinegared rice","sugar","salt"], [["cooked sushi rice","조리한 초밥용 쌀"]], "core"),
      group("sushiCountry2", "Sushi-meshi 및 sake-zushi; 식초·지역 예외", [], [["rice vinegar","쌀식초"],["sake","청주"],["kombu","다시마"]]),
      group("sushiCountry2", "Types, Makizushi, Futomaki, Hosomaki", ["seafood","vegetables","meat"], [["nori","김"],["tuna","참치"],["shrimp","새우"],["whitefish flakes","흰살생선 가루"],["fish roe","생선알"],["egg omelette","달걀지단"],["bacon","베이컨"],["scallion","파"],["cucumber","오이"],["pickled gourd","조리한 박고지"],["bamboo shoots","죽순"],["lotus root","연근"],["sesame seeds","깨"],["fish cake","어묵"],["pickled daikon","단무지"]]),
      group("sushiCountry2", "Uramaki 및 American-style makizushi, Philadelphia roll", [], [["beef teriyaki","데리야키 소고기"],["chicken teriyaki","데리야키 닭고기"],["cream cheese","크림치즈"],["avocado","아보카도"],["crab meat","게살"],["mayonnaise","마요네즈"],["salmon","연어"],["carrot","당근"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef teriyaki"],["P001","possible","bacon"],["P003","possible","tuna"],["P008","possible","scallion"]],
    unknown: "",
    presence: {"vinegared rice":"typical"},
    refs: ["sushiCountry0","sushiCountry1","sushiCountry3","sushiCountry4","sushiCountry6","sushiCountry7","sushiCountry8","sushiCountry9","sushiCountry10","sushiCountry12","sushiCountry13","sushiCountry14","sushiCountry15","sushiCountry16","sushiCountry17","sushiCountry18","sushiCountry19","sushiCountry20","sushiCountry21","sushiCountry22","sushiCountry23","sushiSingaporeGov","sushiBaconDefinition"]
  })
];
