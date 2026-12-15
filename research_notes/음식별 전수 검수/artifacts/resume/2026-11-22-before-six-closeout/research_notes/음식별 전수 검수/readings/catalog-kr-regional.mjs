import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  kSeopYang: ["https://tour.yangyang.go.kr/pub/yyfood.do","ko","양양의 맛, 섭국 소개","양양군이 현지 섭국의 부추·미나리·양파·마늘·된장과 기호에 따른 산초를 설명한다.","양양군 문화관광","2026-11-17"],
  korWiki47: ["https://en.wikipedia.org/wiki/Makguksu","en","Definition, Regional differences, Ingredients and preparation","강원 막국수, 메밀면, 김칫국물과 오이·양념, 따로 곁들이는 수육.","Wikipedia contributors","2026-11-17"],
  korWiki48: ["https://en.wikipedia.org/wiki/Agujjim","en","Definition, History and preparation","마산에서 발달한 아귀찜의 아귀·양념·콩나물·미더덕·미나리.","Wikipedia contributors","2026-11-17"],
  korWiki49: ["https://en.wikipedia.org/wiki/Gogi-guksu","en","Definition and Description","제주 고기국수의 돼지고기·밀국수와 된장·무·마늘로 만드는 국물, 부추 고명.","Wikipedia contributors","2026-11-17"],
  korWiki50: ["https://en.wikipedia.org/wiki/Milmyeon","en","Definition and Preparation","부산에서 여름에 먹는 물밀면과 비빔밀면을 구별한다.","Wikipedia contributors","2026-11-17"],
  korWiki51: ["https://en.wikipedia.org/wiki/Maeun-tang","en","Definition and ingredient paragraphs","민물·바닷물 생선, 양파·마늘, 고추장 국물. 선택 가능한 조개·게를 별도 확인.","Wikipedia contributors","2026-11-17"],
  korWiki52: ["https://ko.wikipedia.org/wiki/콩나물국밥","ko","개요, 유래 및 전주식 콩나물국밥의 종류","전주 남부시장식, 삼백집식, 달걀과 새우젓 사용을 구별한다.","Wikipedia contributors","2026-11-17"],
  korWiki53: ["https://ko.wikipedia.org/wiki/닭한마리","ko","개요, 유래, 조리법","서울 동대문 닭한마리, 감자·대파·마늘·양념장, 남은 국물에 끓이는 국수.","Wikipedia contributors","2026-11-17"],
  korWiki54: ["https://en.wikipedia.org/wiki/Galbi-jjim","en","Definition, Preparation and regional variations","소와 돼지 갈비찜, 대구 동인동 매운 갈비찜 및 경기 종갈비찜.","Wikipedia contributors","2026-11-17"],
  korWiki55: ["https://en.wikipedia.org/wiki/Hoe-deopbap","en","Definition, gajami hoedeopbap paragraph","강릉 가자미회덮밥과 일반 회덮밥의 채소·초고추장 구성을 구분한다.","Wikipedia contributors","2026-11-17"],
  kChMak: ["https://bomnae.chuncheon.go.kr/contentView?contentNo=190&no=337","ko","춘천시 봄내소식지 337호, 물막국수의 국물","춘천의 물막국수에 동치미나 꿩·닭·쇠고기 사골 국물을 쓸 수 있다.","춘천시 봄내소식지","2026-11-17"],
  kDong: ["https://en.wikipedia.org/wiki/Dongchimi","en","Definition and Ingredients","동치미의 무·파와 선택 마늘 등을 확인했다.","Wikipedia contributors","2026-11-17"],
  kMel: ["https://www.visitjeju.net/kr/themtour/view?contentsid=CNTS_200000000013947&menuId=DOM_000002000000000229","ko","금복국수의 멸고국수 음식 소개","금복국수가 일반 고기국수와 별도로 멸치 육수에 고기를 얹는 메뉴를 판매한다.","제주관광공사 VisitJeju의 제주 동문시장 음식점 기록","2026-11-17"],
  kMal: ["https://ko.wikipedia.org/wiki/밀면","ko","밀면, 개요 및 제주 지역의 밀면","부산형 돼지·소뼈 육수와 제주 멸치·디포리 또는 돼지 살코기 육수의 차이.","Wikipedia contributors","2026-11-17"],
  kRdaMil: ["https://www.nics.go.kr/food/kfi/tfSrch08/view?menuId=PS03520&tfcode=91372","ko","밀면(밀국수냉면) 식재료, 부재료, 조리방법","이 배합은 돼지뼈·양지·파·마늘로 육수를 내고 무 양념에도 마늘이 들어간다.","농촌진흥청 국립식량과학원 농식품올바로 향토음식 자료","2026-11-17"],
  kAksKong: ["https://encykorea.aks.ac.kr/Article/E0080033","ko","전주콩나물국밥, 정의와 조리법","과거 맑은 콩나물국밥과 현대의 멸치·다시마·무 국물, 오징어·새우젓국, 두 달걀 제공법.","한국학중앙연구원 한국민족문화대백과사전","2026-11-17"],
  kCho: ["https://www.sempio.com/news/view/1225","ko","샘표 초고추장 배합 설명","회덮밥에 쓰는 종류의 시판 초고추장에 마늘·참깨·참기름이 들어갈 수 있다.","샘표 우리맛연구중심의 자사 개발 양념 설명","2026-11-17"],
  kGulMan: ["https://www.nics.go.kr/food/kfi/foodMonth/view?fd_se=290&fd_snn=5&menu_tab=0","ko","해물 굴림 만둣국, 재료·대체용 고기와 조리","농촌진흥청 굴림만두소는 새우·오징어를 넣거나 다진 돼지고기·소고기로 대체할 수 있다.","농촌진흥청 국립식량과학원 농식품올바로 식생활영양과","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP7_AS_001",
    name: "Mak-guksu",
    scope: "강원 막국수의 김칫국물형과 춘천 육수형, 따로 곁들이는 편육",
    country: "강원도와 춘천의 지역 음식과 전문점 이용을 확인했다.",
    limits: "수육은 곁들임이다. 육수와 김치 양념의 선택에 따라 생선·쇠고기·파 사용이 달라진다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki47", "Ingredients and preparation의 메밀면, 김치, 수육 곁들임", ["buckwheat noodles","broth"], [["wheat flour","밀가루"],["dongchimi","동치미"],["nabak-kimchi","나박김치"],["baechu-kimchi","배추김치"],["cucumber","오이"],["sesame salt","깨소금"],["chili powder","고춧가루"],["boiled pork","곁들임 돼지 수육"],["mustard","겨자"],["sesame oil","참기름"],["vinegar","식초"],["sugar","설탕"]]),
      group("kChMak", "물막국수 국물의 선택지", [], [["beef bone broth","소 사골육수"],["pheasant broth","꿩 육수"],["chicken broth","닭 육수"]]),
      group("kDong", "동치미 국물을 선택한 경우", [], [["scallions","파"],["garlic","마늘"],["Korean radish","무"]]),
      group("kKiP", "배추김치 국물을 선택한 경우", [], [["fish sauce","액젓"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef bone broth"],["P001","unknown","broth"],["P003","possible","fish sauce"],["P008","possible","scallions"]],
    unknown: ""
  }),
  makeFood({
    id: "WP7_AS_002",
    name: "Agwi-jjim",
    scope: "마산 아귀찜의 아귀와 콩나물, 마늘·파 양념",
    country: "경남 마산 어시장 식당에서 발달한 음식으로 기술한다.",
    limits: "미더덕과 미나리, 콩나물은 별개 재료다. 원문에 없는 조미료 성분은 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki48", "정의와 양념·채소 절", ["blackmouth angler","soybean sprouts"], [["chili powder","고춧가루"],["doenjang","된장"],["soy sauce","간장"],["garlic","다진 마늘"],["scallions","파"],["mideodeok","미더덕"],["water dropwort","미나리"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","blackmouth angler"],["P008","possible","garlic"]],
    unknown: "E005 P001 P002",
    presence: {"blackmouth angler":"core"}
  }),
  makeFood({
    id: "WP7_AS_003",
    name: "Gogi-guksu",
    scope: "제주 고기국수의 돼지고기 고명과 고기 육수, 별도 메뉴인 멸고국수",
    country: "제주 고기국수 거리와 제주관광공사의 동문시장 금복국수 메뉴를 대조했다.",
    limits: "멸치육수는 고기 고명을 함께 내는 멸고국수에서 확인했다. 돼지고기 육수에 멸치를 항상 넣는다는 뜻은 아니다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki49", "정의 및 국물 조리 설명", ["wheat noodles","pork"], [["pork bones","돼지뼈"],["doenjang","된장"],["radish","무"],["garlic","마늘"],["ginger","생강"],["chives","부추"]]),
      group("kMel", "동문시장 금복국수의 멸고국수", [], [["anchovy broth","멸치 육수"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P003","possible","anchovy broth"],["P008","possible","garlic"]],
    unknown: "P002",
    presence: {"pork":"core"}
  }),
  makeFood({
    id: "WP7_AS_004",
    name: "Milmyeon",
    scope: "부산 물밀면·비빔밀면과 제주식 밀면",
    country: "부산 향토음식과 제주 지역 조리법을 한국어·영어 원문으로 대조했다.",
    limits: "두 축종의 뼈, 제주 생선 국물을 구분했다. 비빔형에 같은 국물을 강제하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki50", "물·비빔밀면 및 면 반죽", ["wheat flour","potato starch","meat broth"], [["sweet potato starch","고구마 전분"],["vegetables","채소"],["herbs","약초"],["gochujang","고추장"],["pickled garnish","절인 고명"]]),
      group("kMal", "부산 육수와 제주 육수 차이", [], [["pork bones","돼지뼈"],["beef bones","소뼈"],["anchovies","멸치"],["dried herring","디포리"],["lean pork","돼지 살코기"]]),
      group("kRdaMil", "밀면 식재료·부재료 표", [], [["garlic","마늘"],["scallions","파"],["egg","달걀"],["cucumber","오이"],["radish","무"],["pear","배"],["vinegar","식초"],["mustard","겨자"],["soy sauce","간장"],["sesame oil","참기름"],["ginger juice","생강즙"],["beef brisket","양지"],["chili powder","고춧가루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork bones"],["P002","possible","beef bones"],["P003","possible","anchovies"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP7_AS_005",
    name: "Maeun-tang",
    scope: "한국식 매운탕의 생선, 양파와 마늘을 넣는 고추장 국물",
    country: "한국에서 횟집이 회를 뜬 생선의 남은 부위로 끓이는 방식과 어종 선택을 명시한다.",
    limits: "기존에 판정에는 사용하고 표시하지 않던 양파·마늘을 같은 원문에 대조해 다시 연결했다. 조개·굴·게는 추가할 수 있다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki51", "첫 세 재료 문단과 조개·게 선택", ["fish","gochujang","onion","garlic"], [["chili powder","고춧가루"],["watercress","물냉이"],["crown daisy","쑥갓"],["radish","무"],["chili peppers","고추"],["zucchini","호박"],["tofu","두부"],["soy sauce","간장"],["crab","게"],["clams","조개"],["oysters","굴"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish"],["P008","core","onion","garlic"]],
    unknown: "E005 P001 P002",
    presence: {"fish":"core"},
    showExisting: [["R42_WP7_AS_005_I001","onion","양파","korWiki51"],["R42_WP7_AS_005_I002","garlic","마늘","korWiki51"]]
  }),
  makeFood({
    id: "WP7_AS_046",
    name: "Kongnamul gukbap",
    scope: "전주 콩나물국밥의 맑은 국물·멸치 국물·사태를 넣은 예와 달걀 제공 방식",
    country: "한국학중앙연구원과 양 언어 백과의 전주 콩나물국밥 기록을 함께 확인했다.",
    limits: "소고기 사태를 넣은 사례와 맑은 콩나물국물은 서로 다른 배합이다. 새우젓과 달걀은 따로 낼 수도 있다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki52", "정의와 삼백집·남부시장식", ["soybean sprouts","rice","salted fermented shrimp"], [["scallions","파"],["chili peppers","고추"],["kimchi","김치"],["egg","달걀"]]),
      group("kAksKong", "전주콩나물국밥의 현대 조리와 역사", [], [["anchovies","멸치"],["kelp","다시마"],["radish","무"],["squid","오징어"],["sesame salt","깨소금"],["chili powder","고춧가루"],["garlic","마늘"]]),
      group("korWiki44", "지역별 해장국: 전주 콩나물국밥의 소 사태·소 육수", [], [["beef shank","소 사태"],["beef broth","소고기 육수"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef shank"],["P003","possible","salted fermented shrimp"],["P008","possible","scallions"]],
    unknown: "P001"
  }),
  makeFood({
    id: "WP7_AS_047",
    name: "Dak hanmari",
    scope: "동대문 닭한마리의 닭·채소 국물, 양념장과 마무리 칼국수",
    country: "서울 동대문시장·종로 신진시장 음식으로 원문에서 명시한다.",
    limits: "양념장의 다지기 배합이나 식당별 육수는 특정하지 않는다. 닭은 조리형의 핵심이다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki53", "조리법의 닭·채소와 찍는 양념", ["chicken","potato","garlic"], [["scallions","대파"],["soy sauce","간장"],["vinegar","식초"],["mustard","겨자"],["spicy seasoning","매운 다지기"],["noodles","국수사리"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","garlic"]],
    unknown: "P001 P002 P003",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP7_AS_048",
    name: "Galbi-jjim",
    scope: "소 또는 돼지 갈비찜, 경기 종갈비찜과 대구 매운갈비찜",
    country: "한국의 명절 갈비찜과 경기·대구 지역 식당의 갈비찜을 확인했다.",
    limits: "갈비는 필요한 부위다. 소·돼지 축종, 버섯·밤과 같은 부재료는 조리형에 따라 다르다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki54", "정의, Preparation 및 갈비찜 지역 차이", ["short ribs"], [["beef ribs","소갈비"],["pork ribs","돼지갈비"],["soy sauce","간장"],["sesame oil","참기름"],["scallions","파"],["garlic","마늘"],["pepper","후추"],["sesame salt","깨소금"],["ginger juice","생강즙"],["sugar","설탕"],["jujube","대추"],["ginkgo nuts","은행"],["carrot","당근"],["pine nuts","잣"],["chestnuts","밤"],["shiitake","표고버섯"],["seogi mushroom","석이버섯"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","short ribs"],["P001","possible","pork ribs"],["P002","possible","beef ribs"],["P008","possible","garlic"]],
    unknown: "P003",
    presence: {"short ribs":"core"}
  }),
  makeFood({
    id: "WP7_AS_049",
    name: "Gajami hoe-deopbap",
    scope: "강릉 가자미 회덮밥에 밥과 생가자미회를 비비는 조리형",
    country: "원문이 강릉과 인근의 지역 음식으로 가자미 회덮밥을 지목한다.",
    limits: "생굴 회덮밥은 따로 이름이 붙은 음식이다. 마늘은 시판 초고추장 한 배합에서 확인했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki55", "회덮밥 구성과 강릉 가자미회덮밥 문단", ["rice","raw sole"], [["lettuce","상추"],["cucumber","오이"],["perilla leaves","깻잎"],["sesame oil","참기름"],["chogochujang","초고추장"],["vinegar","식초"],["gochujang","고추장"],["sugar","설탕"]]),
      group("kCho", "초고추장의 배합 설명; 해당 제품을 쓸 경우", [], [["garlic","양념 속 마늘"],["sesame seeds","볶은 참깨"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","raw sole"],["P008","possible","garlic"]],
    unknown: "E005 P001 P002",
    presence: {"raw sole":"core"}
  }),
  makeFood({
    id: "WP7_AS_050",
    name: "Seopguk",
    scope: "양양·속초에서 홍합에 부추·버섯·달걀을 더하는 섭국",
    country: "강원 동해안 양양과 속초에서 지역민이 개발한 홍합국으로 명시한다.",
    limits: "서울 해장국의 소뼈나 전주식 새우젓은 이 조리형에 옮기지 않았다. 다른 지역의 국물 배합은 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki44", "Seopguk 문단의 홍합과 국물 양념", ["mussels","chives","mushrooms","egg"], [["doenjang","된장"],["gochujang","고추장"]]),
      group("kSeopYang","양양군의 섭국 설명에서 읽은 향채",[],[["water dropwort","미나리"],["onions","양파"],["garlic","마늘"],["sancho","산초"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","mussels"],["P008","core","chives"]],
    unknown: "E005 P001 P002",
    presence: {"mussels":"core","chives":"core"}
  })
];
