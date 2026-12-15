import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  thKapiRice: ["https://en.wikipedia.org/wiki/Khao_khluk_kapi","en","Introduction, typical accompaniments and Thai context","태국 새우젓 볶음밥과 달걀·돼지·생선·파류 고명을 확인했다. 고명은 모든 접시의 필수로 만들지 않는다.","Wikipedia contributors","2026-11-18"],
  thChin: ["https://en.wikipedia.org/wiki/Khanom_chin","en","Introduction, eating and named variations","태국 쌀국수 자체와 생선·닭·돼지선지 소스, 채소 고명을 구별했다. 문서의 인용 보강 경고를 보존한다.","Wikipedia contributors","2026-11-18"],
  thLam: ["https://en.wikipedia.org/wiki/Sticky_rice_in_bamboo","en","Thailand subsection only","태국 카오람의 콩·코코넛·찹쌀과 달걀 커스터드 선택형을 읽었다. 대나무는 조리 용기이며 외국의 닭 반찬은 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  thEggSalad: ["https://en.wikipedia.org/wiki/Yam_khai_dao","en","Introduction and egg alternatives","태국 튀긴 달걀 샐러드의 닭/오리 알 대안을 확인했다. 식당에 잘 없다는 무출처 설명은 확정하지 않는다.","Wikipedia contributors","2026-11-18"],
  thGovEggs: ["https://nutrition2.anamai.moph.go.th/web-upload/6x22caac0452648c8dd1f534819ba2f16c/202012/m_news/9419/194519/file_download/a7030e407e74664054ab01f09ced363c.pdf","th","PDF p28 egg salad, p47 shrimp-paste rice, p49–50 named fish noodle sauces; printed 25,44,46–47","보건부 영양국 발행 표지와 해당 조리표를 읽었다. 달걀 샐러드 페이지는 시각 대조했으며 각각의 소스·고명·동물 대안을 구분한다.","Thailand Department of Health, Bureau of Nutrition; สารพัด เมนูไข่, Oct 2020","2026-11-18"],
  thPorkLeg: ["https://en.wikipedia.org/wiki/Khao_kha_mu","en","Introduction, preparation, accompaniments","태국 중국계 돼지다리 덮밥의 달걀·채소·마늘 소스와 코코아·땅콩 선택을 읽었다.","Wikipedia contributors","2026-11-18"],
  thGinger: ["https://en.wikipedia.org/wiki/Phat_khing","en","Chicken-named preparation paragraph","닭 생강 볶음의 버섯·피망·간장·양파와 닭모래집 대안을 확인했다. 다른 이름의 육류 생강볶음을 닭형에 합치지 않았다.","Wikipedia contributors","2026-11-18"],
  thCuisineMeals: ["https://en.wikipedia.org/wiki/Thai_cuisine","en","Exact Kai phat khing, Pla nueng manao, Pla sam rot, Phat mi Khorat entries","기존 네 음식의 태국 문화 연결과 기본 재료를 정확한 목록 위치에서 확인했다.","Wikipedia contributors","2026-11-18"],
  thListMeals: ["https://en.wikipedia.org/wiki/List_of_Thai_dishes","en","Exact Khao kha mu, Pla nueng manao, Phat mi Khorat, Pla duk phat phet, Bami mu daeng rows","돼지다리의 조림 양념, 라임 생선찜 닭육수, 코랏면의 돼지·파류, 메기 볶음의 가지와 돼지면의 새우완탕 변형을 행별로 대조했다.","Wikipedia contributors","2026-11-18"],
  thLimeFish: ["https://www.nongporn.com/recipes_detail.php?id=43","th","Recipe ingredients and preparation","제조사가 공개한 라임 생선찜은 자사 소스·마늘·고수와 생선 찐 물을 사용한다. 같은 회사 제품 페이지에는 전체 원재료가 없어 소스 완결성은 확정하지 않았다.","Nongporn Food Industries, official manufacturer recipe","2026-11-18"],
  thLimeProduct: ["https://www.nongporn.com/product_detail.php?id=29","th","Product description; no complete ingredient panel","해산물용 칠리소스의 용도·고추 설명만 읽었다. 권장 요리의 돼지고기를 소스 원료로 추정하지 않았다.","Nongporn Food Industries, product manufacturer","2026-11-18"],
  thThreeFish: ["https://image.mfa.go.th/mfa/0/yZ0EO327fd/nbt/nbt2/IS2018.pdf","th","PDF p1–4 authorship, p70–71 recipe (printed64–65)","외교연수 개인연구의 부록 생선 조리표를 확인했다. 감사문이 라차몽콘끄룽텝 대학 조리 교수의 사진·레시피 제공을 명시한다. 정부 전체 표준으로 과장하지 않는다.","Thailand Ministry of Foreign Affairs, Devawongse Varopakarn Institute, 2010 individual study; recipes credited to Rajamangala University of Technology Krungthep faculty","2026-11-18"],
  thKoratLocal: ["https://nakhonratchasima.mots.go.th/news/396","th","Local noodles and named vegetarian commercial variant","관광체육청의 코랏 쌀면 설명과 째 맛 제품 존재를 확인했다. 성분표 없이 비건 적합을 인증하지 않으며 돼지를 모든 형태의 필수로 삼지 않는다.","Nakhon Ratchasima Provincial Office of Tourism and Sports","2026-11-18"],
  thKoratOKMD: ["https://knowledgeportal.okmd.or.th/kmap/69b00ad63fe2f","th","Phat mi Khorat section only","공공 지식기관의 코랏면 타마린드·콩발효물·고춧가루 설명을 확인했다. 곁들이는 솜땀의 건새우·발효생선은 면으로 옮기지 않는다.","Thailand Office of Knowledge Management and Development, Knowledge Portal","2026-11-18"],
  thCatStreet: ["https://en.wikipedia.org/wiki/Street_food_of_Thailand","en","Made-to-order foods paragraph, pladuk phat phet","태국 주문 즉석 음식 문단의 메기·레드커리 페이스트 볶음을 확인했다.","Wikipedia contributors","2026-11-18"],
  thCatPCRU: ["https://agritech.pcru.ac.th/th/local-food-of-the-pa-sak-basin/","th","ปลาดุกทอดกรอบผัดเผ็ด subsection only","대학 파삭강 식문화 자료의 바삭한 메기 볶음형에서 라임잎·페이스트·미상 양념을 읽었다. 인접 메기 코코넛카레 재료는 옮기지 않았다.","Phetchabun Rajabhat University, Faculty of Agricultural and Industrial Technology","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D1128",
    name: "Khao khluk kapi",
    scope: "태국 새우젓 볶음밥과 선택 고명·보건부 돼지/닭형",
    country: "개별 백과의 태국 중부 음식과 정부 영양자료의 동일 이름을 확인했다.",
    limits: "새우젓은 이 음식의 중심이며 고명은 선택형이다. 소시지 동물종은 문헌에서 밝히지 않았다. 보건부의 돼지/닭 대안도 단독 돼지 필수로 바꾸지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thKapiRice", "Introduction and accompaniments", ["fried rice","shrimp paste","cucumber","shallot","green mango","egg omelet","sweetened roasted pork"], [["onion","양파"],["purple onion","자색양파"],["fried shrimp","튀긴 새우"],["chili","고추"],["pork belly","돼지삼겹살"],["Chinese sausage","중국식 소시지(종 미상)"],["mackerel","고등어"]]),
      group("thGovEggs", "PDF47 / printed44 rice with sweet pork or chicken", [], [["chicken","닭고기"],["dried shrimp","건새우"],["coconut sugar","코코넛당"],["coriander","고수"],["scallion","파"],["vegetable oil","식물유"],["garlic","마늘"],["lime","라임"],["iodized fish sauce","요오드첨가 생선소스"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","shrimp paste"],["E005 P001","possible","sweetened roasted pork"],["P002","unknown","Chinese sausage"],["P008","possible","shallot"]],
    unknown: "",
    presence: {"shrimp paste":"core"}
  }),
  makeFood({
    id: "WP_D1129",
    name: "Khanom chin",
    scope: "태국 카놈친 쌀국수와 지역별 소스·고명형",
    country: "쌀국수의 태국·몬 문화 연결과 명명된 소스형을 확인했다.",
    limits: "면만의 성분과 완성 국수의 소스는 구분한다. 일반 stock의 종과 레드커리 페이스트 전체 배합은 미상이며 문헌의 인용 보강 경고를 보존했다.",
    readDate: "2026-11-18",
    groups: [
      group("thChin", "Introduction, eating and variations", ["rice","stock","coconut milk","fish curry","fresh vegetables","pickles"], [["chili","고추"],["pork blood","돼지선지"],["chicken","닭고기"],["ground dried prawns","가루 건새우"],["pineapple","파인애플"],["peanut sauce","땅콩소스"],["pickled cabbage","절인 양배추"],["sprouts","새싹채소"],["banana blossom","바나나꽃"],["lentils","렌틸"],["cucumber","오이"],["raw papaya","생파파야"],["basil","바질"],["gotu kola","병풀"],["bitter melon","여주"],["water spinach","공심채"],["half-boiled eggs","반숙 달걀"],["roasted peppers","구운 고추"],["white popinac","화이트포피낙"],["climbing wattle","차옴"],["parsley","파슬리"],["parkia","파르키아콩"],["olives","올리브"]]),
      group("thGovEggs", "PDF49–50 / printed46–47 separate fish sauce preparations", [], [["duck egg","오리알"],["boiled chicken egg","삶은 닭알"],["fish","생선"],["snakehead fish","가물치"],["yardlong bean","줄콩"],["lemon basil","레몬바질"],["grated coconut","간 코코넛"],["red curry paste","레드커리 페이스트"],["iodized fish sauce","요오드첨가 생선소스"],["cabbage","양배추"],["chili powder","고춧가루"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork blood"],["P002","unknown","stock"],["P003","possible","ground dried prawns"],["P008","unknown","red curry paste"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D1130",
    name: "Khao lam",
    scope: "태국 카오람 대나무 찹쌀과 달걀 커스터드 선택형",
    country: "여러 나라가 공유하는 요리 문서에서 현재 태국 절만 대조했다.",
    limits: "콩은 적두·검은콩 대안이며 커스터드는 선택 속이다. 대나무를 섭취 재료로 세지 않았고 다른 나라의 닭 반찬을 합치지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thLam", "Thailand subsection", ["sticky rice","red beans","sugar","grated coconut","coconut milk","coconut custard"], [["coconut cream","코코넛크림"],["egg","달걀"],["black beans","검은콩"],["salt","소금"],["taro","토란"],["young coconut","어린 코코넛"]])
    ],
    predicates: [["E001 E003","possible","egg"]],
    unknown: "E002 E004 E005 P001 P002 P003 P008",
    presence: {"red beans":"variant_only"}
  }),
  makeFood({
    id: "WP_D1131",
    name: "Yam khai dao",
    scope: "태국 얌카이다오의 닭/오리 알 대안과 보건부 양념형",
    country: "백과의 태국 음식 정체성과 보건부 영양국의 동일 음식 조리표를 확인했다.",
    limits: "닭/오리라는 말은 육류가 아니라 알을 수식한다. 해당 대안을 필수로 연결하되 고기 제외와 혼동하지 않는다. 생선소스·양파는 보건부 배합의 가능형이다.",
    readDate: "2026-11-18",
    groups: [
      group("thEggSalad", "Introduction and egg alternatives", ["chicken eggs","duck eggs"]),
      group("thGovEggs", "PDF28 / printed25 visually read recipe", [], [["coriander","고수"],["onion","양파"],["tomato","토마토"],["cucumber","오이"],["red chili","홍고추"],["sugar","설탕"],["iodized fish sauce","요오드첨가 생선소스"],["lime juice","라임즙"],["frying oil","튀김기름(종 미상)"]])
    ],
    predicates: [["E001 E003","required_any_of","chicken eggs","duck eggs"],["E002 E004 P003","possible","iodized fish sauce"],["P008","possible","onion"]],
    unknown: "E005 P001 P002",
    promote: ["chicken eggs","duck eggs"],
    requiredAlternatives: [{"groupId":"R41_EXPR_B_WP_D1131_G01","names":["chicken eggs","duck eggs"],"expected":{"operator":"OR","required":null,"exhaustive":false},"sourceKey":"thEggSalad","reason":"튀긴 닭 또는 오리 알로 만든 샐러드라는 직접 정의를 다시 읽었다. 이 범위의 두 알 대안은 달걀을 피하는 조건과 모두 충돌하지만 육상 고기로 분류하지 않는다."}]
  }),
  makeFood({
    id: "WP5_AS_035",
    name: "Khao kha mu",
    scope: "태국 카오카무 돼지다리 덮밥과 조림·곁들임",
    country: "태국 중국계 문화와 개별 조리·서빙 문단을 확인했다.",
    limits: "달걀·채소·마늘·국물은 곁들임 또는 배합 차이가 있다. 돼지다리 자체는 필수이고 육수 종은 별도 미상이다.",
    readDate: "2026-11-18",
    groups: [
      group("thPorkLeg", "Preparation and accompaniments", ["pork leg","rice"], [["cocoa powder","코코아가루"],["peanuts","땅콩"],["spiced egg","향신료 달걀"],["pickled mustard greens","겨자채절임"],["Chinese broccoli","카이란"],["bird chili","쥐똥고추"],["garlic","마늘"],["yellow chili","황고추"],["salt","소금"],["limeade","라임음료(원문 표현)"],["vinegar","식초"],["clear broth","맑은 육수(종 미상)"]]),
      group("thListMeals", "Khao kha mu row", [], [["soy sauce","간장"],["five spice powder","오향분"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork leg"],["P002 P003","unknown","clear broth"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"pork leg":"core"}
  }),
  makeFood({
    id: "WP7_AS_066",
    name: "Kai phat khing",
    scope: "태국 닭 생강볶음 카이팟킹",
    country: "기존 태국 요리 문서와 개별 생강볶음 문서의 닭 명명형을 대조했다.",
    limits: "일반 생강볶음의 다른 고기 가능성을 닭 명명형의 필수로 합치지 않는다. 닭모래집 대체는 같은 닭 원료다. 전체 소스 원재료는 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("thCuisineMeals", "Kai phat khing exact entry", ["chicken","ginger"]),
      group("thGinger", "Chicken-named paragraph", [], [["mushrooms","버섯"],["peppers","피망"],["soy sauce","간장"],["onion","양파"],["chicken gizzard","닭모래집"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","onion"]],
    unknown: "P001 P002 P003",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP7_AS_067",
    name: "Pla nueng manao",
    scope: "태국 라임 생선찜과 닭육수/생선찐물 소스형",
    country: "태국 요리 문서·음식 목록 해당 행과 제조사 공개 조리표를 대조했다.",
    limits: "백과에는 닭육수, 제조사에는 생선 찐 물을 쓰는 다른 배합이 있다. 닭육수는 가능형이고 지정 칠리소스 전체 원료는 제조사 제품페이지에도 없어 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("thCuisineMeals", "Pla nueng manao entry", ["fish","lime juice"]),
      group("thListMeals", "Pla nueng manao exact row", [], [["garlic","마늘"],["chili sauce","칠리소스(전체 원료 미상)"],["chicken stock","닭육수"]]),
      group("thLimeFish", "Ingredients and method", [], [["coriander leaves","고수잎"],["fish steaming liquid","생선 찐 물"],["Nongporn seafood chilli sauce","지정 농폰 해산물용 칠리소스"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish"],["E005","possible","chicken stock"],["P008","possible","garlic"]],
    unknown: "P001 P002",
    presence: {"fish":"core"},
    refs: ["thLimeProduct"]
  }),
  makeFood({
    id: "WP7_AS_068",
    name: "Pla sam rot",
    scope: "태국 삼맛 생선튀김과 외교연수 자료의 대학 제공 배합",
    country: "기존 백과와 외교부 공개 연구 부록의 같은 이름을 확인했다.",
    limits: "정부 공인 표준 레시피가 아니라 명명된 대학 제공 조리형이다. น้ำส้ม의 정확한 유래와 지정되지 않은 소스·튀김유는 단정하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thCuisineMeals", "Pla sam rot entry", ["fish","tamarind sauce"]),
      group("thThreeFish", "PDF70–71 / printed64–65 recipe and method", [], [["snapper","도미류"],["barramundi","바라문디"],["grouper","그루퍼"],["salt","소금"],["ground pepper","후춧가루"],["tapioca starch","타피오카전분"],["wheat flour","밀가루"],["frying oil","튀김기름(종 미상)"],["garlic","마늘"],["yellow chili","황고추"],["red chili","홍고추"],["ginger","생강"],["scallion","파"],["celery","셀러리"],["bell pepper","피망"],["tamarind juice","타마린드즙"],["plum sauce","매실소스"],["nam som","น้ำส้ม(원문 표현)"],["sugar","설탕"],["tomato sauce","토마토소스"],["chili sauce","칠리소스"],["light soy sauce","생간장"],["oyster sauce","굴소스"],["corn starch","옥수수전분"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish"],["P008","possible","garlic"]],
    unknown: "E005 P001 P002",
    presence: {"fish":"core"}
  }),
  makeFood({
    id: "WP7_AS_069",
    name: "Phat mi Khorat",
    scope: "태국 코랏 쌀면 볶음의 돼지형·소스와 째 제품형",
    country: "태국 요리와 음식 목록, 나콘랏차시마 관광청의 지역 음식 설명을 대조했다.",
    limits: "째 제품 존재는 성분표 없이 무동물·무파류 인증으로 쓰지 않는다. 돼지·생선소스·파류는 문헌 배합의 가능형이다. 곁들이는 솜땀의 새우·발효생선은 제외했다.",
    readDate: "2026-11-18",
    groups: [
      group("thCuisineMeals", "Phat mi Khorat entry", ["rice noodles"]),
      group("thListMeals", "Phat mi Khorat exact row", [], [["garlic","마늘"],["shallot","샬롯"],["pork","돼지고기"],["salt soya","염장 콩소스(원문 표현)"],["beans","콩"],["fish sauce","생선소스"],["palm sugar","야자당"],["red pepper","홍고추"],["black soy sauce","노간장"],["water","물"],["spring onion","파"],["bean sprouts","콩나물"]]),
      group("thKoratOKMD", "Phat mi Khorat paragraph only", [], [["tamarind juice","타마린드즙"],["fermented soybean paste","콩발효장"],["chili powder","고춧가루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","fish sauce"],["P008","possible","garlic"]],
    unknown: "P002",
    refs: ["thKoratLocal"]
  }),
  makeFood({
    id: "WP7_AS_160",
    name: "Pla duk phat phet",
    scope: "태국 매운 메기 볶음과 바삭한 지역형",
    country: "기존 길거리음식 문단의 pladuk 철자와 별도 음식 목록 행을 모두 대조했다.",
    limits: "같은 대학 페이지의 메기 코코넛카레는 다른 조리형이어서 합치지 않았다. 실제 레드커리 페이스트의 파류 원료는 미확정으로 남긴다.",
    readDate: "2026-11-18",
    groups: [
      group("thCatStreet", "Made-to-order dishes paragraph", ["catfish","red curry paste"]),
      group("thListMeals", "Pla duk phat phet row", [], [["pea eggplant","완두가지"]]),
      group("thCatPCRU", "Crispy catfish spicy stir-fry subsection only", [], [["kaffir lime leaves","마크루트라임잎"],["seasoning","양념(상세 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","catfish"],["P008","unknown","red curry paste"]],
    unknown: "E005 P001 P002",
    presence: {"catfish":"core"}
  }),
  makeFood({
    id: "WP7_AS_214",
    name: "Bami mu daeng",
    scope: "태국 바미무댕 달걀면·붉은 돼지구이와 새우완탕 변형",
    country: "중국계에서 태국에 정착한 음식이라는 정확한 목록 행을 확인했다.",
    limits: "붉은 돼지구이는 필수이며 새우완탕은 사진에 설명된 변형이다. 구이 양념의 파류 배합과 업소 국물의 전체 구성은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("thListMeals", "Bami mu daeng exact row", ["egg noodles","red roast pork"], [["chili in vinegar","고추 식초절임"],["dried chili flakes","말린 고춧가루"],["prawn wontons","새우완탕"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","red roast pork"],["P003","possible","prawn wontons"],["P008","unknown","red roast pork"]],
    unknown: "P002",
    presence: {"red roast pork":"core"}
  })
];
