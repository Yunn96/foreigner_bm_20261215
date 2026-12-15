import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  kYakPack: ["https://www.foodshop.co.kr/m/product_detail.html?brand_uid=1349489","ko","호남샤니 제조, 우리찹쌀 꿀약과 및 미니 사각약과의 서로 다른 원재료 표","두 제품 모두 물엿을 표시한다. 벌꿀은 꿀약과에 명시하고 사각약과는 물엿·설탕·맥아추출물을 기재한다. 같은 시설 안내는 재료 표시와 구별했다.","호남샤니 제조사 원재료 표시를 전재한 푸드샵 상품정보","2026-11-17"],
  korWiki15: ["https://en.wikipedia.org/wiki/Gamja-jeon","en","Definition and preparation","강원 감자전의 감자·기름과 선택 채소, 초간장.","Wikipedia contributors","2026-11-17"],
  korWiki16: ["https://en.wikipedia.org/wiki/Dotori-muk","en","Production, Consumption","도토리 전분과 물로 묵을 쑤는 단계와 파·마늘 양념 무침을 구분한다.","Wikipedia contributors","2026-11-17"],
  korWiki17: ["https://en.wikipedia.org/wiki/Patjuk","en","Preparation and Varieties","한국 동지팥죽과 꿀 또는 설탕을 쓰는 단팥죽, 찹쌀 새알심.","Wikipedia contributors","2026-11-17"],
  korWiki18: ["https://en.wikipedia.org/wiki/Gyeran-jjim","en","Definition and Ingredients and preparation","달걀에 물 또는 국물을 섞고 새우젓·명란젓 또는 소금으로 간하는 계란찜.","Wikipedia contributors","2026-11-17"],
  korWiki19: ["https://en.wikipedia.org/wiki/Juk_(Korean_food)","en","Types: Daechu-gom, Dakjuk, Euneo-juk, Heugimja-juk, Hobak-juk","죽 문서의 다섯 개별 소제목만 각 음식에 연결했다. 호박·검은깨·닭·대추·은어죽의 구성은 각각 다르다.","Wikipedia contributors","2026-11-17"],
  korWiki20: ["https://en.wikipedia.org/wiki/Yukgaejang","en","Definition and History","소고기와 파, 나물 등을 넣는 한국 육개장. 대구와 서울의 변화를 설명한다.","Wikipedia contributors","2026-11-17"],
  korWiki21: ["https://en.wikipedia.org/wiki/Galbi-tang","en","Definition and Preparation","소갈비와 무를 끓이고 파·마늘·간장 등으로 간하는 한국 갈비탕.","Wikipedia contributors","2026-11-17"],
  korWiki22: ["https://en.wikipedia.org/wiki/Nakji-bokkeum","en","Definition, Preparation","낙지와 양파·파·채소에 매운 양념을 버무려 볶는다.","Wikipedia contributors","2026-11-17"],
  korWiki23: ["https://en.wikipedia.org/wiki/Yakgwa","en","Definition and History","밀가루·꿀·참기름·청주·생강즙 반죽의 한과와 한국에서의 이용.","Wikipedia contributors","2026-11-17"],
  korWiki24: ["https://en.wikipedia.org/wiki/Gyeran-mari","en","Definition and Ingredients","달걀말이의 반죽, 육류·참치·젓갈·치즈·채소 등 속재료.","Wikipedia contributors","2026-11-17"],
  korWiki25: ["https://en.wikipedia.org/wiki/Gamja-tang","en","Definition, main ingredients and history","돼지 등뼈 또는 목뼈와 감자·들깨·파 등의 감자탕.","Wikipedia contributors","2026-11-17"],
  korWiki26: ["https://en.wikipedia.org/wiki/Chueo-tang","en","Seoul style, Preparation","논 미꾸라지를 통 또는 갈아서 쓰며 쇠고기·닭 육수, 향신료·곁들이는 허브가 다르다.","Wikipedia contributors","2026-11-17"],
  korWiki27: ["https://en.wikipedia.org/wiki/Ogok-bap","en","Definition and ingredients","정월 대보름의 오곡밥에서 찹쌀·기장·수수·검은콩·팥을 확인했다.","Wikipedia contributors","2026-11-17"],
  korWiki28: ["https://ko.wikipedia.org/wiki/콩나물국","ko","정의와 일반·선택 양념","콩나물국에 마늘·대파를 넣고 물, 육수나 멸치액젓·새우젓을 쓸 수 있다.","Wikipedia contributors","2026-11-17"],
  korWiki29: ["https://en.wikipedia.org/wiki/Bossam","en","Definition and Preparation","보쌈의 삶은 돼지고기와 쇠고기 대안, 굴보쌈과 새우젓·마늘 쌈 재료.","Wikipedia contributors","2026-11-17"],
  korWiki30: ["https://en.wikipedia.org/wiki/Kimchi-buchimgae","en","Definition and preparation","김치와 밀가루 반죽에 다진 돼지고기, 해산물, 치즈 등을 넣을 수 있다.","Wikipedia contributors","2026-11-17"],
  kPotPan: ["https://www.okitchen.co.kr/category/detail?idx=1210","ko","베이컨 치즈 감자전, 조리 순서","오뚜기 조리법에서 베이컨·모차렐라·달걀을 사용한다.","오뚜기 오키친 공식 레시피 개발팀","2026-11-17"],
  kPotKim: ["https://wtable.co.kr/recipes/mAHfose7qbhyddMGB1tAPjyf","ko","김치햄감자전, 재료와 조리 단계","배추김치·감자·양파·고추·통조림 햄을 합치는 변형.","우리의식탁 레시피 개발팀","2026-11-17"],
  kMukB: ["https://wtable.co.kr/recipes/nRWSw93nVKJR9wpAGa94EKnn","ko","도토리묵사발, 기본 재료 및 국물 준비 단계","도토리묵을 다시마멸치육수와 배추김치에 말아 낸다.","우리의식탁 레시피 개발팀","2026-11-17"],
  kBlackMilk: ["https://www.elandmall.co.kr/i/item?itemNo=2109635396&vir_vend_no=VV21027482","ko","비비고 흑임자죽 280g, 상품고시 원재료명","CJ제일제당의 해당 제품에 우유·쌀가루·검은깨·약콩 등을 표시했다.","제조사 CJ제일제당의 원재료 표시를 전재한 이랜드몰 상품정보","2026-11-17"],
  kDanMilk: ["https://www.incheon.go.kr/en/EN010709/3020055","ko","단호박죽 재료와 믹서 조리 단계","인천시 공개 단호박죽 배합에서 우유를 호박과 함께 간다.","인천광역시 Incheon Now의 지역 식재료 조리법","2026-11-17"],
  kGamGye: ["https://www.goe.go.kr/resource/old/BBSMSTR_000000030174/BBS_202503040153062180.pdf","ko","자율선택급식 가이드, 감자탕·묵은지 감자탕 및 전복닭죽·영양닭죽의 별도 조리표","감자탕은 새우젓으로 간하고, 전복닭죽은 전복을 넣는다. 다른 메뉴 표의 재료는 해당 음식에 옮기지 않았다.","경기도교육청 자율선택급식 운영 가이드라인 조리표","2026-11-17"],
  kGamR: ["https://www.nics.go.kr/food/kfi/tfSrch08/view?menuId=PS03520&tfcode=90170","ko","감자탕 식재료 및 시래기 양념","돼지뼈와 시래기, 들깨, 된장 및 마늘로 끓이는 배합.","농촌진흥청 국립식량과학원 전통향토음식","2026-11-17"],
  kChJun: ["https://ko.wikipedia.org/wiki/육개장","ko","육개장 정의 및 재료","쇠고기를 닭고기로 바꾼 닭육개장·닭개장을 구분한다.","Wikipedia contributors","2026-11-17"],
  kNaks: ["https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=184697","en","Gugine Nakji Bokkeum, Busan, description of nak gop sae","부산 낙지볶음 전문점의 낙곱새에 소 또는 돼지 곱창과 새우가 들어간다고 기재한다.","한국관광공사 VisitKorea 부산 식당 소개","2026-11-17"],
  kYak: ["https://encykorea.aks.ac.kr/Article/E0035294","ko","약과 정의와 조리법","전통형은 꿀 반죽을 만들고 튀긴 뒤 조청 또는 꿀로 집청할 수 있다.","한국학중앙연구원 한국민족문화대백과사전","2026-11-17"],
  kJuj: ["https://koreantk.com/ktkp2014/food/food-view.view?foodCd=TF10002091&tempLang=ko","ko","대추곰(대추고리·대추고임), 조리 단계 3과 출처","경북 조리 기록은 찹쌀·밤·깨·계피를 대추물에 달인 뒤 기호에 따라 꿀을 넣는다.","한국전통지식포탈, 봉화군농업기술센터 조리자료 재수록","2026-11-17"],
  kDakKim: ["https://semie.cooking/recipe-lab/archive/kimchi-chicken-stew","ko","묵은지 닭볶음탕, 배추김치 재료와 조리 1단계","배추김치 한 포기의 일부를 닭과 함께 끓이는 국내 조리 개발 사례.","샘표 새미네부엌 요리연구소 조리법","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP_D628",
    name: "Gamja-jeon",
    scope: "감자를 갈아 부친 감자전과 베이컨치즈·김치햄 감자전",
    country: "강원 감자전과 국내 조리팀의 두 변형을 확인했다.",
    limits: "초간장은 곁들임이다. 김치를 넣는 변형에서는 젓갈을 쓴 김치를 사용할 수 있다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki15", "감자 반죽 및 선택 채소와 초간장", ["potato","oil","salt","onion","carrot","soy sauce"], [["vinegar","식초"],["scallions","파"],["garlic chives","부추"],["mushrooms","버섯"],["green peppers","풋고추"],["red peppers","홍고추"]]),
      group("kPotPan", "베이컨·달걀·치즈를 넣는 오뚜기 조리 단계", [], [["bacon","베이컨"],["egg","달걀"],["mozzarella","모차렐라"],["potato pancake mix","감자전 믹스"]]),
      group("kPotKim", "김치햄감자전 재료와 반죽", [], [["kimchi","김치"],["canned ham","통조림 햄"],["pancake flour","부침가루"]]),
      group("kKiP", "배추김치 사용 시 가능한 속 양념", [], [["fish sauce","액젓"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","bacon"],["P003","possible","fish sauce"],["P008","possible","onion"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D629",
    name: "Dotori-muk",
    scope: "도토리묵 자체와 묵무침·도토리묵사발",
    country: "한국 도토리묵과 무침을 원문으로, 국물에 담는 묵사발을 한국 조리팀의 레시피로 확인했다.",
    limits: "묵 자체와 무침 양념, 묵사발에 붓는 멸치 국물을 별도로 기록했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki16", "Production, Consumption의 묵 쑤기와 무침", ["acorn starch","water","garlic","sesame seeds","soy sauce"], [["carrots","당근"],["scallions","파"],["sesame oil","참기름"],["chili powder","고춧가루"]]),
      group("kMukB", "도토리묵사발의 다시마멸치육수와 건더기", [], [["anchovy stock","멸치 육수"],["kelp","다시마"],["napa kimchi","배추김치"],["cucumber","오이"],["red cabbage","적채"],["sugar","설탕"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","anchovy stock"],["P008","possible","garlic"]],
    unknown: "E005 P001 P002"
  }),
  makeFood({
    id: "WP_D630",
    name: "Patjuk",
    scope: "팥을 삶아 거르는 한국 팥죽과 꿀·설탕으로 단맛을 내는 단팥죽",
    country: "동지 풍속과 한국의 식사용 팥죽·단팥죽을 원문에서 구별했다.",
    limits: "새알심은 찹쌀가루로 만든 반죽이다. 꿀은 단팥죽의 선택 감미료다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki17", "Preparation과 Varieties의 팥죽·단팥죽", ["red beans","rice","glutinous rice flour","honey","sugar"], [["water","물"],["salt","소금"],["saealsim","찹쌀 새알심"]])
    ],
    predicates: [["E001","possible","honey"]],
    unknown: "E002 E003 E004 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D631",
    name: "Gyeran-jjim",
    scope: "계란찜의 달걀·물과 새우젓·명란젓 또는 소금 간",
    country: "한국 고깃집의 반찬으로 내는 계란찜의 구성을 확인했다.",
    limits: "달걀은 조리형의 필수 재료다. 멸치 국물과 명란젓은 각각 가능한 선택이다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki18", "정의 및 조리·간하기·고명", ["egg","water","salted shrimp","salted pollock roe","scallion","sesame seeds"], [["anchovy broth","멸치 국물"],["kelp broth","다시마 국물"],["onion","양파"],["mushrooms","버섯"],["peas","완두"],["zucchini","애호박"],["carrot","당근"],["salt","소금"],["black pepper","후추"],["crown daisy","쑥갓"],["chili flakes","고춧가루"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004 P003","possible","salted shrimp"],["P008","possible","scallion"]],
    unknown: "E005 P001 P002",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP_D632",
    name: "Hobak-juk",
    scope: "호박죽의 쌀가루 반죽·콩과 우유를 넣은 인천시 단호박죽",
    country: "한국 죽의 호박죽 절과 인천시가 소개한 지역 식재료 조리법을 확인했다.",
    limits: "콩·새알심은 선택이며 우유는 인천시 공개 배합에 해당한다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki19", "Hobak-juk 단락에서 늙은호박·단호박과 새알심을 따로 확인", ["pumpkin","glutinous rice flour","red beans","black beans"], [["water","물"],["saealsim","찹쌀 새알심"],["salt","소금"],["sugar","설탕"]]),
      group("kDanMilk", "단호박과 우유를 믹서에 함께 넣는 단계", [], [["milk","우유"]])
    ],
    predicates: [["E001 E004","possible","milk"]],
    unknown: "E002 E003 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D633",
    name: "Heugimja-juk",
    scope: "검은깨·쌀·물을 간 흑임자죽과 우유를 넣은 시판 흑임자죽",
    country: "한국 죽의 흑임자죽 절과 한국 제조 제품의 원재료표를 대조했다.",
    limits: "우유는 비비고 흑임자죽 280g의 표시다. 전통 조리 단락에는 우유를 추가하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki19", "Heugimja-juk 절의 깨 볶기·쌀 갈기", ["black sesame","rice","water"]),
      group("kBlackMilk", "해당 상품 원재료명 표", [], [["milk","우유"],["black soybeans","쥐눈이콩"],["sugar","설탕"],["rice flour","쌀가루"],["modified starch","변성전분"],["dextrin","덱스트린"],["oligosaccharide","올리고당"],["salt","소금"]])
    ],
    predicates: [["E001 E004","possible","milk"]],
    unknown: "E002 E003 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D634",
    name: "Dakjuk",
    scope: "닭죽과 교육청의 전복닭죽·영양닭죽",
    country: "한국 죽 전문점에서 먹는 닭죽과 국내 학교 조리표의 두 닭죽을 구분했다.",
    limits: "전복과 수삼·밤은 서로 다른 변형의 재료다. 닭을 두 배합의 공통 재료로 확인했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki19", "Dakjuk 단락의 닭과 쌀, 마늘·파", ["chicken","rice","garlic","green onion"]),
      group("kGamGye", "전복닭죽·영양닭죽 재료 및 조리 단계", [], [["abalone","전복"],["sesame oil","참기름"],["ginseng","수삼"],["chestnuts","밤"],["astragalus root","황기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P003","possible","abalone"],["P008","possible","garlic"]],
    unknown: "P001 P002",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP_D635",
    name: "Yukgaejang",
    scope: "소고기로 끓이는 육개장과 닭으로 바꾼 닭육개장",
    country: "한국 궁중·대구·서울의 육개장 기록과 한국어 문서의 닭육개장을 대조했다.",
    limits: "소고기는 일반형의 재료다. 닭개장이 있어 모든 변형을 쇠고기로 판정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki20", "정의와 나물·국물 양념", ["beef","scallion","bean sprouts","bracken","onion","garlic","soy sauce"], [["taro stems","토란대"],["glass noodles","당면"],["chili powder","고춧가루"],["perilla seeds","들깨"],["sesame oil","참기름"],["vegetable oil","식물성 기름"],["chili oil","고추기름"],["pepper","후추"],["water","물"],["salt","소금"]]),
      group("kChJun", "쇠고기 또는 닭고기로 끓이는 조리형의 공통 재료", [], [["land meat","소 또는 닭의 고기"]], "core"),
      group("kChJun", "닭으로 대체한 닭육개장", [], [["chicken","닭고기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","land meat"],["P002","possible","beef"],["P008","possible","scallion"]],
    unknown: "P001 P003"
  }),
  makeFood({
    id: "WP_D636",
    name: "Galbi-tang",
    scope: "소갈비와 무를 푹 고아 끓이는 갈비탕",
    country: "한국 궁중 연회와 혼례에서 내던 국, 식사로 먹는 갈비탕을 확인했다.",
    limits: "소갈비구이·돼지갈비찜과 다른 국물 조리형이다. 소갈비 양념에 넣는 파·마늘을 구분했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki21", "정의 및 Preparation의 재료", ["beef short ribs","beef","radish","onion"], [["water","물"],["scallions","파"],["garlic","마늘"],["pepper","후추"],["sesame oil","참기름"],["sesame seeds","참깨"],["salt","소금"],["soy sauce","간장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef short ribs"],["P008","possible","onion"]],
    unknown: "P001 P003",
    presence: {"beef short ribs":"core"}
  }),
  makeFood({
    id: "WP_D637",
    name: "Nakji-bokkeum",
    scope: "낙지를 양념해 볶는 낙지볶음과 부산 낙곱새",
    country: "한국 낙지볶음과 부산 현지 낙지볶음 전문점의 낙곱새를 확인했다.",
    limits: "따로 제공하는 조개탕은 볶음에 넣지 않았다. 부산 낙곱새에 넣는 곱창의 축종은 두 가지가 가능하다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki22", "정의와 양념·채소 및 볶음", ["long arm octopus"], [["onion","양파"],["green onions","파"],["cabbage","양배추"],["carrots","당근"],["gochujang","고추장"],["chili flakes","고춧가루"],["soy sauce","간장"],["garlic","마늘"],["salt","소금"],["rice vinegar","쌀식초"],["sugar","설탕"],["sesame seeds","참깨"],["bean sprouts","콩나물"],["steamed rice","밥"]]),
      group("kNaks", "Gugine Nakji Bokkeum의 부산 낙곱새 조리 설명", [], [["beef intestines","소 곱창"],["pork intestines","돼지 곱창"],["shrimp","새우"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","long arm octopus"],["E005 P001","possible","pork intestines"],["P002","possible","beef intestines"],["P008","possible","onion"]],
    unknown: "",
    presence: {"long arm octopus":"core"}
  }),
  makeFood({
    id: "WP_D638",
    name: "Yakgwa",
    scope: "꿀을 넣어 반죽하는 전통 약과, 꿀약과 및 물엿·설탕으로 단맛을 내는 미니 사각약과",
    country: "한국의 명절·의례 음식과 현대 전통시장·슈퍼마켓에서의 이용을 확인했다.",
    limits: "전통형은 반죽에 꿀을 사용한다. 시판 제품의 배합이 달라 꿀을 약과 전체에 필수로 지정하지 않는다. 사각약과도 전체 비건 적합성은 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki23", "전통 약과 정의의 밀가루·꿀 반죽", ["wheat flour","honey","sesame oil","rice wine","ginger juice"]),
      group("kYak", "반죽·식물성 기름에 지지기·집청·고명", [], [["vegetable oil","식물성 기름"],["cinnamon","계피"],["rice syrup","조청"],["pine nuts","잣"],["pepper","후추"],["salt","소금"]]),
      group("kYakPack","미니 사각약과 원재료명",[],[["starch syrup","물엿"],["sugar","설탕"],["canola oil","채종유"],["malt extract","맥아추출물"]])
    ],
    predicates: [["E001","possible","honey"]],
    unknown: "E002 E003 E004 E005 P001 P002 P003 P008",
    presence: {"honey":"variant_only"}
  }),
  makeFood({
    id: "WP_D639",
    name: "Gyeran-mari",
    scope: "달걀말이와 햄·참치·젓갈·치즈 속을 넣은 한국식 변형",
    country: "한국 반찬으로 만드는 달걀말이의 재료 단락을 확인했다.",
    limits: "달걀은 기본 반죽이며 돼지고기·해산물·치즈는 각각 가능한 속이다. 맛살의 원료 배합은 특정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki24", "정의와 Ingredients의 속재료·양념", ["egg","onion","carrot","ham","cheese","seaweed laver"], [["bacon","베이컨"],["canned tuna","참치 통조림"],["salted shrimp","새우젓"],["salted pollock roe","명란젓"],["scallions","파"],["garlic chives","부추"],["zucchini","애호박"],["mushrooms","버섯"],["imitation crab","게맛살"],["salt","소금"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004 E005 P001","possible","ham"],["P003","possible","canned tuna"],["P008","possible","onion"]],
    unknown: "P002",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP_D1084",
    name: "Gamja-tang",
    scope: "돼지 등뼈 또는 목뼈로 끓인 감자탕과 새우젓 양념형",
    country: "한국의 점심·저녁 국물 요리와 농촌진흥청·경기도교육청의 조리표를 대조했다.",
    limits: "돼지 등뼈와 목뼈는 둘 중 하나인 기존 판정을 보존했다. 새우젓은 교육청 레시피에서 간할 때 넣는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki25", "Definition 및 재료표의 뼈 대안과 채소", ["potatoes","cellophane noodles","perilla leaves","green onions","ground perilla seeds","pig spine bones","pig neck bones","pig spine"], [["hot peppers","고추"],["garlic","마늘"]]),
      group("kGamR", "감자탕·시래기 양념", [], [["dried radish greens","시래기"],["doenjang","된장"],["salt","소금"]]),
      group("kGamGye", "감자탕 조리표 4단계, 묵은지형과 구분", [], [["salted shrimp","새우젓"],["gochujang","고추장"],["chili flakes","고춧가루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","required_any_of","pig spine bones","pig neck bones"],["P008","possible","green onions"],["P003","possible","salted shrimp"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D1085",
    name: "Chueo-tang",
    scope: "미꾸라지를 통째 쓰거나 갈아 끓이는 추어탕",
    country: "서울의 통추어탕과 영남·호남의 곁들임 향신료를 구분했다.",
    limits: "쇠고기·닭 육수는 재료 표시에서 직접 판정 근거로도 연결했다. 미꾸라지를 기본 재료로 구분했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki26", "Preparation 및 서울식의 국물·향신료 구별", ["pond loach","gochujang","doenjang","ginger","black pepper","mung bean sprouts","beef broth","chicken broth"], [["scallions","파"],["napa cabbage","배추"],["royal fern","고비"],["mustard greens","갓"],["chopi","초피"],["Korean mint","방아잎"],["perilla powder","들깻가루"],["garlic chives","부추"],["chili flakes","고춧가루"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","pond loach"],["E005 P002","possible","beef broth"],["P008","possible","scallions"]],
    unknown: "P001",
    presence: {"pond loach":"core"},
    promote: ["beef broth","chicken broth"]
  }),
  makeFood({
    id: "WP_D1086",
    name: "Ogok-bap",
    scope: "찹쌀·기장·수수·검은콩·팥을 섞은 한국 오곡밥",
    country: "정월 대보름 음식과 평소 흰쌀밥을 대신하는 식사 이용을 확인했다.",
    limits: "함께 먹는 부럼·보름나물은 이 밥의 재료로 계산하지 않았다. 조리표에 없는 성분은 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki27", "정의와 재료표의 다섯 곡식", ["glutinous rice","proso millet","sorghum","black beans","red beans"])
    ],
    predicates: [],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D1087",
    name: "Kongnamul-guk",
    scope: "콩나물을 끓인 국과 멸치액젓·새우젓을 쓰는 조리법",
    country: "한국어 문서가 전주비빔밥 등과 함께 먹는 국으로 설명한다.",
    limits: "물과 육수가 모두 가능하다. 확인된 멸치액젓·새우젓과 축종이 명시되지 않은 기타 육수를 구별했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki28", "정의의 기본 재료 및 물·선택 양념", ["콩나물","소금","마늘","대파","멸치액젓","새우젓"], [["water","생수"],["broth","종류를 명시하지 않은 육수"],["chili peppers","청·홍고추"],["soy sauce","간장"],["chili powder","고춧가루"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","멸치액젓"],["E005 P001 P002","unknown","broth"],["P008","possible","마늘"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D1088",
    name: "Bossam",
    scope: "보쌈의 삶은 돼지고기·쇠고기 조리형, 굴보쌈과 찍는 새우젓",
    country: "한국 김장 풍속과 한국식 보쌈의 고기·쌈·삶는 국물을 확인했다.",
    limits: "돼지 부위 여러 가지와 쇠고기를 쓰는 경우를 구분했다. 생굴은 굴보쌈의 선택 재료다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki29", "정의 및 재료표, 돼지나 소고기를 삶는 공통 조리법", [], [["boiled land meat","삶은 육류"]], "core"),
      group("korWiki29", "개요와 Preparation의 고기·삶는 향신료·쌈", ["spices","ssamjang","salted shrimp","lettuce","perilla leaves","pork shoulder","pork belly","pork hand"], [["beef","소고기"],["oysters","굴"],["radish salad","무생채"],["garlic","마늘"],["kimchi","김치"],["napa cabbage","배추"],["pork neck","돼지목살"],["star anise","팔각"],["ginger","생강"],["scallions","파"],["doenjang","된장"],["coffee powder","커피가루"],["tea leaves","찻잎"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","boiled land meat"],["P001","possible","pork belly"],["P002","possible","beef"],["P003","possible","salted shrimp"],["P008","possible","garlic"]],
    unknown: "",
    promote: ["pork belly"]
  }),
  makeFood({
    id: "WP_D1089",
    name: "Kimchi-buchimgae",
    scope: "김치전의 김치·밀가루 반죽과 돼지고기·해물·치즈 변형",
    country: "한국 가정에서 익은 김치를 활용해 부치며 반찬이나 안주로 먹는 음식.",
    limits: "잘게 썬 배추김치나 그 국물의 마늘·젓갈도 검토했다. 고기와 치즈는 선택 재료다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki30", "정의 및 김치 국물, 현대 해물·치즈 변형", ["sliced kimchi","flour batter","ground pork","other vegetables","seafood","cheese"], [["kimchi brine","김치 국물"],["jeotgal","젓갈"]]),
      group("kKiP", "배추김치를 쓴 김치전의 김치 양념", [], [["garlic","김치 속 마늘"],["scallions","김치 속 파"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","ground pork"],["P003","possible","seafood"],["P008","possible","garlic"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D1090",
    name: "Daechu-gom",
    scope: "대추와 찹쌀을 고은 대추곰 및 봉화식 대추고리",
    country: "위키백과 죽의 대추곰 항목과 봉화군농업기술센터의 경북 향토음식 기록을 확인했다.",
    limits: "호두·잣 고명과 경북형의 선택 꿀·밤·깨를 구분했다. 현지의 일상 식사 빈도는 이 출처로 확정하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki19", "Daechu-gom 단락의 대추 걸러 끓이기와 고명", ["jujubes","glutinous rice flour","walnuts","pine nuts","salt"], [["water","물"]]),
      group("kJuj", "경북 봉화 조리 기록, 기호에 따라 꿀을 넣는 단계", [], [["honey","꿀"],["chestnuts","밤"],["glutinous rice","찹쌀"],["sesame seeds","통깨"],["cinnamon","계피"],["rice syrup","조청"]])
    ],
    predicates: [["E001","possible","honey"]],
    unknown: "E002 E003 E004 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D1091",
    name: "Euneo-juk",
    scope: "전남·경북·경남의 은어와 쌀을 쑨 은어죽",
    country: "한국 죽의 은어죽 절에서 전남과 경상남북도 조리법을 각각 대조했다.",
    limits: "전남의 수삼·밤과 경북의 수제비·된장, 경남의 양파·당근을 지역별 재료로 본다. 식사 빈도는 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki19", "Euneo-juk, sweetfish stock과 세 지역별 양념", ["sweetfish","rice","sweetfish stock","fresh ginseng","chestnuts"], [["jujubes","대추"],["glutinous rice","찹쌀"],["garlic","마늘"],["ginger","생강"],["salt","소금"],["sesame oil","참기름"],["doenjang","된장"],["gochujang","고추장"],["scallions","파"],["wheat dough","수제비 반죽"],["chili peppers","고추"],["perilla leaves","깻잎"],["water dropwort","미나리"],["crown daisy","쑥갓"],["onion","양파"],["carrot","당근"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","sweetfish"],["P008","possible","garlic"]],
    unknown: "E005 P001 P002",
    presence: {"sweetfish":"core"}
  })
];
