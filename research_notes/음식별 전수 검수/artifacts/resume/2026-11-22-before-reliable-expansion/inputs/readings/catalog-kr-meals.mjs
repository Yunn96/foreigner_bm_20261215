import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  korWiki0: ["https://en.wikipedia.org/wiki/Tteokbokki","en","Overview, Variations based on added ingredients and sauce","떡·어묵·달걀, 멸치 국물과 궁중·크림·로제·기름 떡볶이 변형.","Wikipedia contributors","2026-11-17"],
  korWiki1: ["https://en.wikipedia.org/wiki/Bulgogi","en","Definition, Preparation and serving","일반 쇠고기 불고기, 돼지·닭 불고기와 다양한 양념을 구별한다.","Wikipedia contributors","2026-11-17"],
  korWiki2: ["https://en.wikipedia.org/wiki/Japchae","en","Definition, Ingredients and preparation, Varieties","당면 잡채의 채소·고기, 해물잡채와 버섯·달걀 양념.","Wikipedia contributors","2026-11-17"],
  korWiki3: ["https://en.wikipedia.org/wiki/Gimbap","en","Definition, Ingredients and preparation","김과 밥을 말고 생선·고기·채소·달걀 등 여러 속을 고를 수 있다.","Wikipedia contributors","2026-11-17"],
  korWiki4: ["https://en.wikipedia.org/wiki/Jajangmyeon","en","Definition, Ingredients and preparation, Variations","인천에서 발전한 한국식 짜장면의 춘장·고기·해물·채소·토핑.","Wikipedia contributors","2026-11-17"],
  korWiki5: ["https://en.wikipedia.org/wiki/Kalguksu","en","Definition, Preparation and Varieties","칼국수의 밀가루 반죽·육수와 안동·강릉 등 지역 변형.","Wikipedia contributors","2026-11-17"],
  korWiki6: ["https://en.wikipedia.org/wiki/Sujebi","en","Definition, Preparation, History","손으로 뜯은 밀가루 반죽을 멸치·조개·다시마 국물 등으로 끓이는 국.","Wikipedia contributors","2026-11-17"],
  korWiki7: ["https://en.wikipedia.org/wiki/Doenjang-jjigae","en","Ingredients, Preparation and varieties","된장·멸치·채소와 차돌박이·꽃게·바지락·달래 등의 조합.","Wikipedia contributors","2026-11-17"],
  korWiki8: ["https://en.wikipedia.org/wiki/Sundubu-jjigae","en","Definition and Preparation","한국식 순두부찌개에 물·멸치·소·닭 육수를 고르고 고기·해물·달걀을 추가하는 조리법.","Wikipedia contributors","2026-11-17"],
  korWiki9: ["https://en.wikipedia.org/wiki/Kimchi-jjigae","en","Definition, Preparation and Varieties","김치·두부와 선택한 고기, 물·멸치 국물, 참치와 비건 형태.","Wikipedia contributors","2026-11-17"],
  korWiki10: ["https://en.wikipedia.org/wiki/Seolleongtang","en","Definition and Preparation","서울의 설렁탕은 소뼈 국물과 양지 등 소고기를 쓰고, 간은 식탁에서 선택한다.","Wikipedia contributors","2026-11-17"],
  korWiki11: ["https://en.wikipedia.org/wiki/Miyeok-guk","en","Ingredients and History and culture","미역을 마늘·참기름에 볶고 고기·생선 국물로 끓이는 한국 국 요리.","Wikipedia contributors","2026-11-17"],
  korWiki12: ["https://en.wikipedia.org/wiki/Tteokguk","en","Definition, Preparation and variations","설날 떡국의 쇠고기·돼지·닭·꿩·해산물 육수와 달걀·김·파 고명.","Wikipedia contributors","2026-11-17"],
  korWiki13: ["https://en.wikipedia.org/wiki/Songpyeon","en","Definition, Ingredients and Regional varieties","추석 송편의 쌀 반죽과 선택 소, 솔잎 찌기, 참기름 마감.","Wikipedia contributors","2026-11-17"],
  korWiki14: ["https://en.wikipedia.org/wiki/Gamja-ongsimi","en","Definition, Preparation, Gallery","강원 감자옹심이의 감자 반죽·멸치 다시마 국물·채소 및 선택 지단.","Wikipedia contributors","2026-11-17"],
  kRdaPot: ["https://www.nics.go.kr/food/kfi/tfSrch08/view?menuId=PS03520&tfcode=91804","ko","감자옹심이 식재료, 장국국물 및 조리방법","국립식량과학원은 장국에 대파와 양파를 넣어 우린다.","농촌진흥청 국립식량과학원 전통향토음식 조리표","2026-11-17"],
  kAksSu: ["https://encykorea.aks.ac.kr/Article/E0031678","ko","수제비, 조선무쌍신식요리제법의 운두병","옛 운두병은 축종이 명시되지 않은 다진 고기 반죽과 별도로 닭장국과 닭고기를 쓴다.","한국학중앙연구원 한국민족문화대백과사전","2026-11-17"],
  kRdaSu: ["https://www.nics.go.kr/food/kfi/tfSrch08/view?menuId=PS03520&tfcode=90739","ko","수제비 식재료와 조리 단계","현대 향토음식 조리표에 멸치·달걀·마늘·대파·들기름이 있다.","농촌진흥청 국립식량과학원 전통향토음식 조리표","2026-11-17"],
  kRdaStock: ["https://nongsaro.go.kr/portal/ps/psv/psvr/psvrc/rdaInterDtl.ps?cntntsNo=97543&menuId=PS00063&pageIndex=1&srchType=a&srchVal=%25EC%259C%25A1%25EC%2588%2598","ko","탕반문화의 정수, 육수; 칼국수 문단","칼국수 육수 사례로 어패류·닭·꿩·돼지·사골을 열거한다.","농촌진흥청 농사로 RDA 인테러뱅","2026-11-17"],
  kRdaDo: ["https://www.nics.go.kr/food/kfi/foodMonth/view?fd_se=286&fd_snn=136&menu_tab=0","ko","돼지고기 관련 레시피 목록, 돈육된장찌개","돼지고기를 쓰는 명명된 된장찌개를 기관 목록에서 확인했다. 부위나 분량은 이 목록에서 특정하지 않았다.","농촌진흥청 국립식량과학원 식생활영양과 돼지고기 관련 레시피","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP_D151",
    name: "Tteokbokki",
    scope: "고추장·기름·궁중·로제·크림·해물 떡볶이",
    country: "한국 분식집·포장마차와 서울 통인시장의 기름떡볶이 이용을 확인했다.",
    limits: "궁중형의 고기, 크림형의 베이컨, 국물형의 멸치 및 어묵은 각 조리법의 재료다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki0", "정의, Gungmul, Gungjung 및 Cream·Rosé 조리형", ["rice cakes","gochujang","fish cakes","egg","scallion"], [["anchovy stock","멸치 육수"],["kelp","다시마"],["bacon","베이컨"],["cream","크림"],["milk","우유"],["cheese","치즈"],["sirloin","궁중형 등심"],["short ribs","갈비"],["soy sauce","간장"],["sesame oil","참기름"],["sesame seeds","참깨"],["garlic","마늘"],["onions","양파"],["pine nuts","잣"],["shiitake","표고버섯"],["chili powder","고춧가루"],["rice syrup","물엿"],["mandu","만두"],["instant noodles","라면사리"],["seafood","해산물"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","fish cakes"],["E005 P002","possible","sirloin"],["P001","possible","bacon"],["P008","possible","scallion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D152",
    name: "Bulgogi",
    scope: "얇게 썬 소·돼지·닭고기를 양념하는 불고기",
    country: "한국 식당·가정·슈퍼마켓과 언양식·뚝배기 불고기 설명을 확인했다.",
    limits: "일반 불고기는 소고기가 흔하다. 닭·돼지 불고기와 양념의 꿀, 과일 등은 별도 선택이다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki1", "정의·Preparation and serving", ["meat","beef","soy sauce","sugar","sesame oil","garlic"], [["pork","돼지고기"],["chicken","닭고기"],["pepper","후추"],["scallions","파"],["ginger","생강"],["onion","양파"],["mushrooms","버섯"],["pear","배"],["pineapple","파인애플"],["kiwifruit","키위"],["corn syrup","옥수수 시럽"],["honey","꿀"],["glass noodles","당면"],["gochujang","고추장"],["ssamjang","쌈장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","meat"],["P001","possible","pork"],["P002","possible","beef"],["P008","possible","garlic"]],
    unknown: "P003",
    presence: {"meat":"core"}
  }),
  makeFood({
    id: "WP_D153",
    name: "Japchae",
    scope: "당면 잡채와 쇠고기·돼지고기·해물 및 채소 잡채",
    country: "한국 궁중 음식에서 현대 잔치 음식으로 발전한 과정과 한국어 변형명을 확인했다.",
    limits: "버섯 이름에 들어간 oyster는 굴 섭취 근거로 쓰지 않았다. 해물잡채에서 해물 사용을 따로 확인했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki2", "Ingredients와 named variations", ["sweet potato starch noodles","vegetables","soy sauce","sesame oil","mushrooms","meat","egg"], [["beef","소고기"],["pork","돼지고기"],["seafood","해물"],["carrot","당근"],["spinach","시금치"],["onion","양파"],["garlic","마늘"],["green onions","파"],["garlic chives","부추"],["sesame seeds","참깨"],["chili threads","실고추"],["sugar","설탕"],["wood ear","목이버섯"],["shiitake","표고버섯"],["oyster mushroom","느타리버섯"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef"],["P001","possible","pork"],["P003","possible","seafood"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D154",
    name: "Gimbap",
    scope: "한국 김밥의 밥·김과 바꿔 넣는 속재료",
    country: "한국식 김밥의 한입 크기 김말이와 여러 이름의 속재료를 확인했다.",
    limits: "참치·오징어·돈가스·소고기·치즈는 서로 다른 속이다. 배추김치의 파·마늘은 김치김밥에서만 가능한 재료다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki3", "정의·Ingredients의 채식·비건 및 육류·해물형", ["cooked rice","vegetables","dried seaweed","seafood","meat"], [["beef","소고기"],["pork cutlet","돈가스"],["ham","햄"],["canned tuna","참치 통조림"],["squid","오징어"],["imitation crab","게맛살"],["egg strips","달걀 지단"],["cheese","치즈"],["kimchi","김치"],["sesame oil","참기름"],["sesame seeds","참깨"],["pickled radish","단무지"],["spinach","시금치"],["carrot","당근"],["burdock","우엉"],["cucumber","오이"],["perilla leaves","깻잎"]]),
      group("kKiP", "김치김밥에 들어갈 수 있는 배추김치 양념", [], [["garlic","김치 속 마늘"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef"],["P001","possible","pork cutlet"],["P003","possible","canned tuna"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D155",
    name: "Jjajangmyeon",
    scope: "한국식 짜장면의 춘장 소스와 삼선 해물 짜장 등",
    country: "인천에서 중국 이주민들이 발전시킨 한국식 조리법으로 확인했다.",
    limits: "돼지고기가 흔하지만 쇠고기·해물 소스도 있다. 볶을 때 쓰는 기름이나 육수의 배합은 조리법에 따라 다르다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki4", "정의와 Ingredients 및 변형 절", ["noodles","chunjang","pork","vegetables"], [["wheat flour","밀가루"],["baking soda","탄산수소나트륨"],["salt","소금"],["water","물"],["beef","소고기"],["squid","오징어"],["shrimp","새우"],["mussels","홍합"],["oyster sauce","굴소스"],["soy sauce","간장"],["onion","양파"],["scallions","파"],["garlic","마늘"],["ginger","생강"],["zucchini","호박"],["cabbage","양배추"],["stock","육수"],["starch slurry","전분물"],["cucumber","오이"],["egg","달걀"],["bamboo shoots","죽순"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","squid"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D156",
    name: "Kal-guksu",
    scope: "손으로 밀어 썬 한국 칼국수와 해물·닭·꿩·수육형",
    country: "안동의 닭 육수와 콩가루 면, 강릉 송이칼국수 등 명명 지역을 확인했다.",
    limits: "반죽에 달걀을 넣는 조리법과 해물·닭·돼지·사골 육수는 조합이 다르다. 사골의 축종 미명시분은 보류했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki5", "Preparation, 안동·완두·해물·수육 칼국수", ["wheat flour","egg","broth","anchovy","shellfish","kelp","vegetables"], [["chicken broth","닭 육수"],["pheasant broth","꿩 육수"],["zucchini","애호박"],["potato","감자"],["carrot","당근"],["scallions","파"],["garlic","마늘"],["small octopus","낙지"],["mushrooms","버섯"],["perilla seeds","들깨"],["peas","완두"],["buckwheat flour","메밀가루"],["bean powder","콩가루"],["suyuk","수육"],["salt","소금"]]),
      group("kRdaStock", "탕반문화의 정수: 칼국수 육수 종류", [], [["pork broth","돼지 육수"],["marrowbone stock","사골 국물"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","anchovy"],["E005","possible","chicken broth"],["P001","possible","pork broth"],["P002","unknown","marrowbone stock"],["P008","possible","scallions"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D157",
    name: "Sujebi",
    scope: "수제비의 손으로 뜯은 반죽, 멸치 국물과 옛 운두병 조리형",
    country: "한국 수제비의 멸치·조개 국물과 옛 조리서의 운두병을 구분했다.",
    limits: "옛 조리법의 닭장국과 축종 미상의 다진 고기는 현대 수제비의 필수 구성으로 쓰지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki6", "정의와 육수·채소 기술", ["wheat flour","vegetables","broth","anchovy","shellfish","kelp","zucchini","potato"], [["kimchi","김치"]]),
      group("kAksSu", "옛 운두병 조리법", [], [["chicken broth","닭장국"],["unspecified minced meat","축종 미상의 다진 고기"],["cinnamon","계피"],["black pepper","후추"]]),
      group("kRdaSu", "수제비 식재료 표", [], [["garlic","마늘"],["scallions","대파"],["egg","달걀"],["soup soy sauce","국간장"],["perilla oil","들기름"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","anchovy"],["E005","possible","chicken broth"],["P001 P002","unknown","unspecified minced meat"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D158",
    name: "Doenjang-jjigae",
    scope: "된장찌개의 멸치 국물과 차돌박이·바지락·꽃게·돈육·달래형",
    country: "한국의 일상 찌개와 고깃집 차돌박이 된장찌개를 확인했다.",
    limits: "돼지고기는 농촌진흥청에 이름이 있는 돈육된장찌개 사례다. 멸치를 건져도 국물은 별개로 남는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki7", "정의, 국물 조리와 이름이 붙은 변형", ["doenjang","vegetables","seafood","meat"], [["dried anchovies","마른 멸치"],["beef brisket","차돌박이"],["prawns","새우"],["clams","바지락"],["swimming crab","꽃게"],["radish","무"],["chili pepper","고추"],["garlic","마늘"],["onions","양파"],["scallions","파"],["potato","감자"],["zucchini","애호박"],["tofu","두부"],["wild chives","달래"],["shepherd’s purse","냉이"],["water","물"]]),
      group("kRdaDo", "돼지고기 관련 레시피 목록의 돈육된장찌개", [], [["pork","돼지고기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef brisket"],["P001","possible","pork"],["P003","possible","dried anchovies"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D159",
    name: "Sundubu-jjigae",
    scope: "순두부찌개의 채소·고기·해물 조합과 물 또는 육수",
    country: "한국 순두부찌개의 지역 변형과 뚝배기에서 끓여 내는 방법을 확인했다.",
    limits: "물과 비건 조리형도 기록돼 있다. 돼지·소·해물·달걀의 부재나 필수 여부를 전체 요리명으로 단정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki8", "정의 및 Preparation의 물과 육수·건더기", ["soft tofu","vegetables","onion","seafood","meat","egg","gochujang","gochugaru"], [["pork","돼지고기"],["beef","소고기"],["shrimp","새우"],["clams","조개"],["mussels","홍합"],["oysters","굴"],["anchovy broth","멸치 육수"],["chicken broth","닭 육수"],["beef broth","소고기 육수"],["water","물"],["soy sauce","간장"],["kimchi","김치"],["garlic","마늘"],["sesame oil","참기름"],["salt","소금"],["radish","무"],["zucchini","애호박"],["shiitake","표고버섯"],["kelp","다시마"],["scallions","파"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","anchovy broth"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D160",
    name: "Kimchi-jjigae",
    scope: "김치찌개의 돼지·소·닭·참치형과 비건 조리형",
    country: "한국에서 흔히 먹는 김치찌개로서 조리법과 참치·비건 등 변형을 확인했다.",
    limits: "물이나 멸치 국물을 선택한다. 김치 자체의 성분 부재는 확인하지 못했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki9", "Preparation 및 Varieties", ["kimchi","pork","scallion","onion","tofu"], [["beef","소고기"],["chicken","닭고기"],["tuna","참치"],["anchovy stock","멸치 국물"],["garlic","마늘"],["water","물"],["doenjang","된장"],["gochujang","고추장"],["mushrooms","버섯"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","anchovy stock"],["P008","possible","scallion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D161",
    name: "Seolleongtang",
    scope: "소뼈를 끓인 서울식 설렁탕과 식탁에서 더하는 양념",
    country: "설렁탕을 서울의 향토음식으로 명시하고 소뼈와 소고기 부위를 소개한다.",
    limits: "국물은 소뼈를 쓴다. 후추·마늘·파는 따로 넣어 먹을 수 있다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki10", "정의와 재료 표의 소 부위·식탁 양념", ["ox bones","beef brisket","salt","black pepper","garlic","scallion"], [["red pepper","고추"],["ox head","소머리"],["ox trotters","우족"],["ox knee cartilage","도가니"],["ox intestines","소 내장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","ox bones"],["P008","possible","scallion"]],
    unknown: "P001 P003",
    presence: {"ox bones":"core"}
  }),
  makeFood({
    id: "WP_D162",
    name: "Miyeok-guk",
    scope: "미역을 볶아 소고기 또는 생선 육수에 끓이는 미역국",
    country: "한국의 생일상과 일상 밥상에서 먹는 미역국을 확인했다.",
    limits: "소고기 육수와 생선 육수는 다른 조리형이다. 문헌의 두 예를 모든 미역국의 완전한 선택지로 보지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki11", "Ingredients의 미역·볶는 재료·두 육수", ["sea mustard","garlic","sesame oil","beef stock","fish stock"])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef stock"],["P003","possible","fish stock"],["P008","possible","garlic"]],
    unknown: "P001"
  }),
  makeFood({
    id: "WP_D163",
    name: "Tteokguk",
    scope: "설날 떡국의 가래떡·여러 국물과 달걀·파 고명",
    country: "한국 설날상과 충청 등의 지역 조리형을 확인했다.",
    limits: "육수별 동물성 재료는 서로 다른 대안이다. 실제 구성에 쓰는 기존 여섯 재료를 표시 쪽에서도 추적하게 연결했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki12", "Preparation 및 고명과 지역 변형", ["sliced rice cakes","broth","egg","marinated meat","seaweed","sesame oil","beef","chicken","pork","pheasant","seafood","spring onions"], [["soy sauce","간장"],["pepper","후추"]])
    ],
    predicates: [["E001 E003","possible","egg"],["E002 E004","possible","beef","chicken","pork","pheasant","seafood"],["E005","possible","beef","chicken","pork","pheasant"],["P001","possible","pork"],["P002","possible","beef"],["P003","possible","seafood"],["P008","possible","spring onions"]],
    unknown: "",
    showExisting: [["R42_WP_D163_I001","beef","소고기","korWiki12"],["R42_WP_D163_I002","chicken","닭고기","korWiki12"],["R42_WP_D163_I003","pork","돼지고기","korWiki12"],["R42_WP_D163_I004","pheasant","꿩고기","korWiki12"],["R42_WP_D163_I005","seafood","해산물","korWiki12"],["R42_WP_D163_I006","spring onions","파","korWiki12"]]
  }),
  makeFood({
    id: "WP_D164",
    name: "Songpyeon",
    scope: "추석 송편의 쌀 반죽과 콩·깨·밤·꿀 소",
    country: "한국 추석 때 만드는 송편과 충청도 호박송편 등 지역 변형을 확인했다.",
    limits: "솔잎은 찔 때 까는 재료다. 꿀은 속에 넣을 수 있어 비건 옵션에만 가능 재료로 연결했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki13", "정의, Ingredients와 지역별 소·반죽", ["rice cake","red bean paste","sesame seeds","chestnut","soybean","honey"], [["rice flour","쌀가루"],["salt","소금"],["water","물"],["cowpeas","동부"],["jujubes","대추"],["pine needles","찌는 솔잎"],["sesame oil","참기름"],["pumpkin powder","호박가루"]])
    ],
    predicates: [["E001","possible","honey"]],
    unknown: "E002 E003 E004 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D165",
    name: "Gamja-ongsimi",
    scope: "강원도 감자옹심이의 감자 반죽과 멸치·다시마 국물, 선택 지단",
    country: "강원 방언과 강원 향토음식의 감자 반죽 조리법을 원문에서 대조했다.",
    limits: "들깨 국물형도 있어 멸치를 모든 변형에 강제하지 않았다. 대파·양파는 국물을 우릴 때 들어가는 재료다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki14", "Preparation과 들깨 감자옹심이 변형", ["potato","potato starch","anchovy","kelp","vegetables","egg garnish"], [["zucchini","애호박"],["shiitake","표고버섯"],["shepherd’s purse","냉이"],["red chili","붉은 고추"],["gim","김가루"],["sesame seeds","참깨"],["perilla seeds","들깨"]]),
      group("kRdaPot", "감자옹심이 장국국물 표", [], [["scallions","대파"],["onion","양파"],["radish","무"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","anchovy"],["P008","possible","scallions"]],
    unknown: "E005 P001 P002"
  })
];
