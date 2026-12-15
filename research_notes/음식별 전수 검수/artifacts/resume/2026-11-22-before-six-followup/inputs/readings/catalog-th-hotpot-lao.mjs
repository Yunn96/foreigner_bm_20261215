import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  thSoupCuisine: ["https://en.wikipedia.org/wiki/Thai_cuisine","en","Kuaitiao nam entry and condiments","태국 쌀국수 수프와 면 종류·식탁 양념을 읽었다. 바미 달걀면은 별도 이름으로 구분한다.","Wikipedia contributors","2026-11-18"],
  thSoupList: ["https://en.wikipedia.org/wiki/List_of_Thai_dishes","en","Kuai-tiao nam and boat-noodle rows only","일반 국수의 다진 돼지·돼지완자·어묵 선택, 보트누들의 소/돼지형과 간혹 선지를 넣는 설명을 대조했다.","Wikipedia contributors","2026-11-18"],
  thRatna: ["https://en.wikipedia.org/wiki/Rat_na","en","Ingredients, substitutions and Laos section","태국·라오스 라드나의 고기·해산물·두부 대안과 전분·간장·파류·채소를 확인했다. 두부가 있어 육류 선택지를 완결 필수 대안으로 만들지 않았다.","Wikipedia contributors","2026-11-18"],
  thLaoShared: ["https://en.wikipedia.org/wiki/Lao_cuisine","en","Exact Lard na and Ping gai entries; grilling paragraph","라오스의 라드나·핑가이 연결을 확인했다. 일반 구이 목록에 있는 다른 고기를 닭구이에 옮기지 않았다.","Wikipedia contributors","2026-11-18"],
  thSuki: ["https://en.wikipedia.org/wiki/Thai_suki","en","Definition and serving","태국 스키의 선택 고기·해산물·만두·채소와 달걀·칠리소스를 확인했다. 역사 및 지점 수는 현재 사실로 사용하지 않았다.","Wikipedia contributors","2026-11-18"],
  thSukiGov: ["https://nutrition2.anamai.moph.go.th/web-upload/6x22caac0452648c8dd1f534819ba2f16c/202012/m_news/9419/194519/file_download/a7030e407e74664054ab01f09ced363c.pdf","th","PDF53 / printed50 seafood suki recipe and optional seasoning","보건부 영양국의 해산물 스키 배합과 선택 다진 마늘을 읽었다. 일반 육수의 종은 명시되지 않았다.","Thailand Department of Health, Bureau of Nutrition; สารพัด เมนูไข่, Oct2020","2026-11-18"],
  thPing: ["https://en.wikipedia.org/wiki/Kai_yang","en","Identity, shared region and marinade","태국·라오스 닭구이의 이름과 양념·딥 변형을 확인했다. 라오스의 특정 제오봉 딥은 부위 원료 미확정 상태로 기록한다.","Wikipedia contributors","2026-11-18"],
  thBoat: ["https://en.wikipedia.org/wiki/Boat_noodles","en","Introduction, ingredients and accompaniments","보트누들의 돼지·소·선지·양념을 읽었다. 영어의 both 표현은 태국어 별도 소/돼지형과 대조했다.","Wikipedia contributors","2026-11-18"],
  thBoatTh: ["https://th.wikipedia.org/wiki/ก๋วยเตี๋ยวเรือ","th","Introduction and separate beef/pork types","태국어는 소고기 국수와 돼지고기 국수의 별도 유형을 명시한다. 둘을 동시에 필수로 넣지 않고 검토한 두 육류형의 대안으로 연결했다.","Wikipedia contributors","2026-11-18"],
  thKratha: ["https://en.wikipedia.org/wiki/Mu_kratha","en","Preparation, serving and sauces","태국 원형의 돼지·닭·양·해산물 선택과 국물·양념·팬의 지방을 확인했다. 일반 지방의 동물종을 돼지로 단정하지 않는다.","Wikipedia contributors","2026-11-18"],
  thChum: ["https://en.wikipedia.org/wiki/Chim_chum","en","Thai introduction, description, broth and dipping; origin variation distinguished","태국 찜쭘의 닭/돼지·허브·달걀·양념과 이산 제오혼의 선지 변형을 읽었다. 중국·일본·라오 별도 절 재료는 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  thDrunk: ["https://en.wikipedia.org/wiki/Drunken_noodles","en","Introduction and ingredients","태국 볶음면의 육류·해산물·두부·채식 대안을 확인했다. 이름만으로 술을 추가하지 않으며 인용·독자연구 경고를 보존한다.","Wikipedia contributors","2026-11-18"],
  thBamboo: ["https://en.wikipedia.org/wiki/Keng_no_mai","en","Introduction and ingredient paragraph","라오스와 이산의 죽순 야낭 수프 및 세 육수 대안을 확인했다. 육수 대안은 모든 국가 조리형의 필수로 정하지 않는다.","Wikipedia contributors","2026-11-18"],
  thPadaek: ["https://en.wikipedia.org/wiki/Padaek","en","Definition only","파댁이 담수 생선 발효 원료라는 직접 정의를 읽었다. 이번 음식에 사용된 파댁의 정의에 한정한다.","Wikipedia contributors","2026-11-18"],
  thBambooMahidol: ["https://inmu.mahidol.ac.th/gallery/inmucooking/northeast_food/แกงหน่อไม้.html","th","Isan identity, ingredient table and method","마히돌 영양연구소의 이산형은 야낭물·샬롯·플라라를 쓰며 일반 고기국물을 명시하지 않는다. 육수 필수 대안으로 확대하지 않고 조리자 이름을 확인했다.","Mahidol University Institute of Nutrition, named cooking instructor Sawai Hongkham","2026-11-18"],
  thBambooLocal: ["https://arit.kpru.ac.th/ap2/local//?code_db=610008&code_type=01&nu=pages&page_id=2090","th","Isan introductory paragraphs and comparison paragraph171 only","공공대 지역자료에서 이산계 이주민의 구운생선·선택 돼지뼈형과 마늘·핑거루트 설명을 읽었다. 중부 코코넛·닭카레 열과 건강 주장은 채택하지 않았다.","Kamphaeng Phet Rajabhat University regional collection; named local interviews","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP7_AS_064",
    name: "Kuaitiao nam",
    scope: "태국 꾸아이띠아오남 쌀국수 수프와 선택 고명",
    country: "태국 요리 문서와 정확한 음식 목록 행을 대조했다.",
    limits: "돼지·어묵 고명은 often으로 명시돼 필수로 만들지 않는다. 완자의 파류·일반 국물의 전체 배합은 미확정이다. 바미 달걀면을 쌀국수의 필수 성분으로 합치지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thSoupCuisine", "Kuaitiao nam and condiments", ["rice noodles"], [["vegetables","채소"],["sugar","설탕"],["fish sauce","생선소스"],["chili flakes","고춧가루"],["chili in vinegar","고추 식초절임"]]),
      group("thSoupList", "Kuai-tiao nam exact row", [], [["minced pork","다진 돼지고기"],["pork balls","돼지완자"],["fish balls","어묵"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","minced pork"],["P003","possible","fish balls"],["P008","unknown","pork balls"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP7_AS_065",
    name: "Rat na",
    scope: "태국·라오스 라드나의 고기·해산물·두부 및 면 대안",
    country: "개별 문서의 두 나라 절과 라오스 음식 목록을 대조했다.",
    limits: "두부가 있어 고기·해산물만을 필수 선택지 전체로 보지 않는다. 라오스의 브로콜리·버섯과 면 변형을 구분했고 원문 인용 보강 경고를 남겼다.",
    readDate: "2026-11-18",
    groups: [
      group("thRatna", "Ingredients, noodle variants and Laos", ["rice noodles","beef","pork","chicken","shrimp","seafood"], [["tofu","두부"],["garlic","마늘"],["gai lan","카이란"],["fermented soybean","발효콩"],["tapioca starch","타피오카전분"],["cornstarch","옥수수전분"],["dark soy sauce","노간장"],["fish sauce","생선소스"],["white pepper","흰후추"],["sugar","설탕"],["chili in vinegar","고추 식초절임"],["dried chili","말린 고추"],["rice vermicelli","가는 쌀국수"],["egg noodles","달걀면"],["broccoli","브로콜리"],["broccolini","브로콜리니"],["straw mushrooms","풀버섯"],["stock","육수(종 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","shrimp"],["P008","possible","garlic"]],
    unknown: "",
    promote: ["beef","pork","chicken","shrimp","seafood"],
    refs: ["thLaoShared"]
  }),
  makeFood({
    id: "WP7_AS_070",
    name: "Thai suki",
    scope: "태국 스키 선택 전골과 보건부 해산물형",
    country: "태국 스키 정의와 같은 이름의 정부 조리자료를 확인했다.",
    limits: "일본 스키야키의 소고기·양념을 이름만으로 옮기지 않는다. 일반 고기와 육수 종은 미확정이다. 달걀·만두·해산물은 선택 구성이다.",
    readDate: "2026-11-18",
    groups: [
      group("thSuki", "Definition and serving", ["meat","vegetables"], [["seafood","해산물"],["noodles","면"],["dumplings","만두(속 미상)"],["broth","육수(종 미상)"],["chili sauce","칠리소스"],["chili","고추"],["lime","라임"],["coriander leaves","고수잎"],["egg","달걀"]]),
      group("thSukiGov", "PDF53 seafood suki and tip", [], [["water spinach","공심채"],["napa cabbage","배추"],["celery","셀러리"],["carrot","당근"],["glass noodles","당면"],["shrimp","새우"],["squid","오징어"],["suki sauce","스키소스"],["lime juice","라임즙"],["bird chili","쥐똥고추"],["garlic","마늘"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","seafood"],["E005 P001 P002","unknown","meat"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP7_AS_131",
    name: "Ping gai",
    scope: "라오스 핑가이·태국 카이양 닭구이와 양념",
    country: "개별 문서의 두 나라 문화 연결, 라오스 구이 문단과 이름을 확인했다.",
    limits: "함께 먹는 밥·샐러드는 닭 마리네이드로 합치지 않는다. 제오봉 딥 전체 배합은 미확정이고 지역별 향신료를 필수로 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thPing", "Identity and marinade", ["chicken"], [["fish sauce","생선소스"],["garlic","마늘"],["turmeric","강황"],["coriander root","고수뿌리"],["white pepper","흰후추"],["black soy sauce","노간장"],["hoisin sauce","호이신소스"],["shallot","샬롯"],["coriander leaves","고수잎"],["coriander seeds","고수씨"],["lemongrass","레몬그라스"],["chili","고추"],["ginger","생강"],["vinegar","식초"],["palm sugar","야자당"],["MSG","글루탐산나트륨"],["jaew bong","제오봉 딥(전체 배합 미상)"]]),
      group("thLaoShared", "Grilling paragraph applied to named chicken", [], [["galangal","갈랑갈"],["salt","소금"],["soy sauce","간장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P001 P002","unknown","jaew bong"],["P003","possible","fish sauce"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP7_AS_215",
    name: "Boat noodles",
    scope: "태국 보트누들의 돼지형 또는 소고기형과 선지 선택",
    country: "태국어의 별도 돼지·소 국수형과 영어의 구성·음식목록을 대조했다.",
    limits: "영어 both를 모든 그릇에 돼지와 소가 함께 들어간다는 뜻으로 확정하지 않는다. 검토한 두 고기형은 필수 대안으로 연결하고 선지는 목록의 sometimes에 맞춰 가능형으로 남겼다.",
    readDate: "2026-11-18",
    groups: [
      group("thBoatTh", "Separate pork and beef noodle types", ["pork","beef"], [["pig blood","돼지피"],["cow blood","소피"],["salt","소금"],["spices","향신료"]]),
      group("thBoat", "Introduction and ingredients", ["noodles","dark soy sauce","blood-seasoned broth"], [["pickled bean curd","발효두부"],["meatballs","고기완자(종 미상)"],["pig liver","돼지간"],["garlic","마늘"],["fried garlic","튀긴 마늘"],["radish","무"],["cinnamon","계피"],["bean sprouts","콩나물"],["parsley","파슬리"],["water spinach","공심채"],["Thai chili flakes","태국 고춧가루"],["egg noodles","달걀면"],["thin rice noodles","가는 쌀국수"],["pork cracklings","돼지껍질튀김"],["basil","바질"],["holy basil","홀리바질"]]),
      group("thSoupList", "Boat noodles row: blood sometimes", [], [["star anise","팔각"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","required_any_of","pork","beef"],["P001","possible","pork"],["P002","possible","beef"],["P008","possible","garlic"]],
    unknown: "P003",
    presence: {"blood-seasoned broth":"variant_only"},
    promote: ["pork","beef","blood-seasoned broth"],
    requiredAlternatives: [{"groupId":"R43_WP7_AS_215_MEAT_OR","names":["pork","beef"],"expected":null,"sourceKey":"thBoatTh","reason":"태국어 원문은 소 국수와 돼지 국수의 별도 형태를 명시한다. 검토한 두 고기형 어느 쪽도 육상동물 제외 조건과 충돌한다. 원래 분리 재료 스냅샷을 보존하며 두 고기를 동시 필수로 바꾸지 않는다."}]
  }),
  makeFood({
    id: "WP7_AS_216",
    name: "Mu kratha",
    scope: "태국 무끄라타 선택 구이·국물·딥",
    country: "개별 문서의 태국 기원과 준비·서빙을 확인했다.",
    limits: "사용자가 재료를 고르는 조리 방식이다. 돼지·닭·양·해산물을 모두 필수로 합치지 않는다. 국물과 팬의 지방 원료는 미상이며 다른 나라 확산만으로 새 국가 연결을 만들지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thKratha", "Preparation, serving and sauces", ["broth","vegetables","pork","chicken","mutton","lamb","seafood"], [["fish balls","어묵"],["mushrooms","버섯"],["fat","팬용 지방(원료 미상)"],["chili sauce","칠리소스"],["chili","고추"],["garlic","마늘"],["lime","라임"],["fermented soybean sauce","콩발효소스"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","unknown","broth"],["P003","possible","seafood"],["P008","possible","garlic"]],
    unknown: "",
    promote: ["pork","chicken","mutton","lamb","seafood"]
  }),
  makeFood({
    id: "WP7_AS_217",
    name: "Chim chum",
    scope: "태국 찜쭘의 고기·허브 전골과 이산 제오혼 변형",
    country: "태국 개별 문서에서 기존 범위와 이산 명명 변형을 구분했다.",
    limits: "닭·돼지 외 소 선지형도 있어 닭/돼지만을 완결 필수 목록으로 만들지 않는다. 소화기관 내용물을 뜻하는 kee pia의 동물종도 별도 변형이다. 라오·중국·일본 절의 다른 전골은 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thChum", "Description: always served with meat", [], [["meat","고기"]], "core"),
      group("thChum", "Thai description, ingredients and Isan variation", ["herbs","vermicelli","chicken","pork"], [["galangal","갈랑갈"],["basil","바질"],["lemongrass","레몬그라스"],["kaffir lime leaves","마크루트라임잎"],["chicken broth","닭육수"],["fish sauce","생선소스"],["sugar","설탕"],["salt","소금"],["tamarind juice","타마린드즙"],["chili","고추"],["cilantro","고수잎"],["beef blood","소피"],["pork blood","돼지피"],["kee pia","키피아(초식동물 장 내용물)"],["egg","달걀"],["mushrooms","버섯"],["lettuce","상추"],["cayenne pepper","카옌고추"],["lime","라임"],["ground roasted rice","볶은쌀가루"],["scallion root","파뿌리"]])
    ],
    predicates: [["E001 E002 E003 E004","core","meat"],["E005 P001","possible","pork"],["P002","possible","beef blood"],["P003","possible","fish sauce"],["P008","possible","scallion root"]],
    unknown: "",
    promote: ["chicken","pork"]
  }),
  makeFood({
    id: "WP7_AS_218",
    name: "Drunken noodles",
    scope: "태국 팟키마오 볶음면의 육류·해산물·두부 대체형",
    country: "개별 문서의 태국 정체성과 Ingredients 절을 확인했다.",
    limits: "이름의 취했다는 뜻을 술 원료로 해석하지 않는다. 두부·채소형과 피시소스 대체가 있어 동물 재료를 필수로 정하지 않는다. 일반 고기의 종은 미상이며 인용·독자연구 경고를 유지한다.",
    readDate: "2026-11-18",
    groups: [
      group("thDrunk", "Ingredients and substitutions", ["rice noodles","fish sauce","meat","seafood"], [["soy sauce","간장"],["oyster sauce","굴소스"],["garlic","마늘"],["shallot","샬롯"],["chili","고추"],["shrimp paste","새우젓"],["holy basil","홀리바질"],["green peppercorns","풋후추"],["egg","달걀"],["tofu","두부"],["bean sprouts","콩나물"],["cabbage","양배추"],["carrot","당근"],["broccoli","브로콜리"],["snow peas","스노피"],["bell pepper","피망"],["instant noodles","인스턴트면"],["spaghetti","스파게티"],["rice","밥"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","seafood"],["E005 P001 P002","unknown","meat"],["P008","possible","garlic"]],
    unknown: "",
    promote: ["meat","seafood"]
  }),
  makeFood({
    id: "WP9_AS_011",
    name: "Keng no mai",
    scope: "라오스·태국 이산의 죽순 야낭 수프와 육수·물 변형",
    country: "백과가 라오스와 이산 연결을 명시하며 마히돌의 이산형과 공공대 이주민 조리 설명을 대조했다.",
    limits: "라오 문헌에는 돼지·닭·소 육수가 있으나 이산 전문 배합은 야낭물과 발효생선을 쓴다. 세 고기육수를 모든 형태의 필수로 승격하지 않는다. 중부의 코코넛 닭카레는 별도다. NIU 원문·아카이브는 읽기 실패해 쓰지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thBamboo", "Ingredients and Isan identity", ["bamboo shoots","mushrooms","okra","angled gourd","pumpkin","yanang leaf extract","padaek","sticky rice flour","quail eggs","eggplant","pork broth","chicken broth","beef broth"], [["oyster mushrooms","느타리버섯"],["straw mushrooms","풀버섯"],["wood ear","목이버섯"],["climbing wattle","차옴"],["rice paddy herb","라이스패디허브"]]),
      group("thBambooMahidol", "Named Isan ingredients and method", [], [["shallot","샬롯"],["fresh chili","생고추"],["whole chili","통고추"],["lemongrass","레몬그라스"],["sugar","설탕"],["fermented fish sauce","플라라 생선발효액"],["pumpkin shoots","호박순"],["lemon basil","레몬바질"],["soaked sticky rice","불린 찹쌀"],["water","물"]]),
      group("thBambooLocal", "Isan paragraphs19,22,171; central coconut column excluded", [], [["grilled fish","구운 생선"],["pork bones","돼지뼈"],["catfish","메기"],["snakehead fish","가물치"],["garlic","마늘"],["fingerroot","핑거루트"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","padaek"],["E005 P001","possible","pork broth"],["P002","possible","beef broth"],["P008","possible","shallot"]],
    unknown: "",
    presence: {"padaek":"core"},
    promote: ["pork broth","chicken broth","beef broth"],
    refs: ["thPadaek"]
  })
];
