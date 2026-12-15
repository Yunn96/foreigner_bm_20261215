import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  vnCuon: ["https://en.wikipedia.org/wiki/B%C3%A1nh_cu%E1%BB%91n","en","Vietnamese preparations141–144 only","돼지속 롤과 속 없는 Thanh Trì/ Kênh형 및 곁들임을 구별했다. 태국 변형의 재료는 이 베트남 레코드에 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  vnBanhMi: ["https://en.wikipedia.org/wiki/B%C3%A1nh_m%C3%AC","en","Definition169–172; Bread212; fillings221–246","베트남 샌드위치형의 빵·채소·명명 속을 읽었다. 카레 등에 찍어 먹는 맨빵과 해외 한정 상품은 제외한다.","Wikipedia contributors","2026-11-18"],
  vnChaGio: ["https://en.wikipedia.org/wiki/Ch%E1%BA%A3_gi%C3%B2","en","Definition130; Ingredients137–142; sauces149","속은 고정되어 있지 않다는 설명과 돼지·해산물·닭·두부 대안을 읽었다. 추가 출처 필요 경고를 보존했다.","Wikipedia contributors","2026-11-18"],
  vnCanhOld: ["https://en.wikipedia.org/wiki/B%C3%A1nh_canh","en","Trảng Bàng bullet134 and serving139","기존 타피오카면 표현이 베트남어와 공공기관의 짱방 쌀면 설명에 어긋난다. 음식 정체성·삶은돼지는 확인하되 면 원료 확정에는 쓰지 않는다.","Wikipedia contributors","2026-11-18"],
  vnRieu: ["https://en.wikipedia.org/wiki/B%C3%BAn_ri%C3%AAu","en","Crab preparation130–131 and ingredients139–146","게형의 국물·동물성 고명·향채를 읽었다. 생선형·달팽이형은 다른 명명형이라 혼합하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnBeo: ["https://en.wikipedia.org/wiki/B%C3%A1nh_b%C3%A8o","en","Preparation139–140 and regional variations145","기본 쌀떡과 후에·꽝응아이·남부 고명을 구별했다. 곁들이는 차·커피는 떡 원료로 넣지 않는다.","Wikipedia contributors","2026-11-18"],
  vnBotLoc: ["https://en.wikipedia.org/wiki/B%C3%A1nh_b%E1%BB%99t_l%E1%BB%8Dc","en","Definition122; Variation131–132; method137–139","새우·돼지·버섯·양파 속과 전분 배합·고명을 읽었다. 바나나잎은 포장재다.","Wikipedia contributors","2026-11-18"],
  vnNemNuong: ["https://en.wikipedia.org/wiki/Nem_n%C6%B0%E1%BB%9Bng","en","Ingredients126–128 and Serving133–136","돼지고기·지방 본체와 보통 양념, 여러 소스·쌈 제공을 구별했다. 레몬그라스는 꼬치 향 재료이며 나무꼬치와 혼동하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnChaGioVi: ["https://vi.wikipedia.org/wiki/Chả_giò","vi","Definition158–161, historical beef168, ingredient list178–182","전통 속의 달걀·파와 가능한 오리알·다른 피·버섯을 대조했다. 출처 보강 경고를 보존하고 전통형을 전부 필수로 승격하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnCanhVi: ["https://vi.wikipedia.org/wiki/Bánh_canh_Trảng_Bàng","vi","Redirect to Bánh canh; Trảng Bàng167–169","일반 반깐이 아닌 짱방 절의 쌀면·돼지·소스·고명만 읽었다.","Wikipedia contributors","2026-11-18"],
  vnCanhNoodles: ["https://en.wikipedia.org/wiki/Vietnamese_noodles","en","Types of noodles134 only","영문 국수 목록도 짱방형을 쌀가루로 명시한다. 목록의 다른 음식 재료는 채택하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnCanhTourism: ["https://vietnamtourism.vn/index.php/about/items/2056","vi","Rice noodle production38; condiment40; publisher96–100","베트남 국가관광국 운영 관광정보센터 원문에서 짱방면의 쌀 재료와 제조 설명을 확인했다.","Vietnam National Authority of Tourism / Tourism Information Center","2026-11-18"],
  vnCanhTayNinh: ["https://dulich.tayninh.gov.vn/tin-tuc/banh-canh-trang-bang-tinh-hoa-am-thuc-cua-tay-ninh-1823","vi","Traditional rice noodles40–41; broth and toppings42","떠이닌 관광 공공 포털의 전통 쌀면·돼지뼈 국물·고명을 확인했다. 이 전통형의 타피오카 무첨가 설명을 모든 업소의 부재 보증으로 확대하지 않는다.","Tây Ninh Tourism Information and Promotion Center","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D212",
    name: "Bánh cuốn",
    scope: "베트남 반꾸온 돼지속 롤과 속 없는 지역형",
    country: "베트남 북부 기원과 하노이·남딘 및 사이공 연결을 확인했다.",
    limits: "일반 이름에 속 없는 지역형이 함께 있어 돼지·버섯·샬롯을 모든 형태의 필수로 고정하지 않는다. 별개 bánh ướt와 태국형 원료는 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnCuon", "Vietnamese preparations141–143", ["fermented rice batter","ground pork","wood ear mushroom","shallot","fish dipping sauce"], [["pork sausage","돼지소시지"],["cucumber","오이"],["bean sprouts","콩나물류"],["fried shallots","튀긴 샬롯"],["prawns","새우"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","ground pork"],["P003","possible","fish dipping sauce"],["P008","possible","shallot"]],
    unknown: "P002",
    presence: {"ground pork":"variant_only","wood ear mushroom":"variant_only","shallot":"variant_only"}
  }),
  makeFood({
    id: "WP_D213",
    name: "Bánh mì sandwich",
    scope: "반미 샌드위치의 고기·달걀·채식·단맛 속",
    country: "베트남 음식 정체성과 해외 확산 설명을 확인했다. 기존 목적지 식사 연결은 유지한다.",
    limits: "맨빵과 샌드위치를 구별한다. 파테·마요네즈·마가린·조미소스 전체 배합은 미확정이고 다양한 속을 동시에 넣는다고 해석하지 않는다. 다른 메뉴를 곁들이는 빵과 해외 기간한정 상품은 범위 밖이다.",
    readDate: "2026-11-18",
    groups: [
      group("vnBanhMi", "Definition and fillings221–246", ["baguette","herbs","pickles","chili","meat","mayonnaise","pate"], [["wheat flour","밀가루"],["rice flour","쌀가루"],["cilantro","고수잎"],["cucumber","오이"],["pickled carrot","절임당근"],["pickled daikon","절임무"],["chili sauce","고추소스"],["seasoning sauce","조미소스(배합 미상)"],["tofu","두부"],["pork","돼지고기"],["pork belly","삼겹살"],["pork sausage","돼지소시지"],["head cheese","머리고기편육"],["pork skin","돼지껍질"],["fish sauce","생선소스"],["pork floss","돼지고기보푸라기"],["pork meatballs","돼지고기완자"],["ham","햄(원료 미상)"],["sardine","정어리"],["chicken","닭고기"],["seitan","세이탄"],["fish patty","생선완자"],["margarine","마가린(원료 미상)"],["butter","버터"],["sugar","설탕"],["fried eggs","달걀프라이"],["onion","양파"],["soy sauce","간장"],["ice cream","아이스크림(배합 미상)"],["peanuts","땅콩"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","unknown","meat"],["P003","possible","sardine"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D214",
    name: "Chả giò",
    scope: "짜조·넴란의 튀긴 롤과 선택 속",
    country: "영문·베트남어의 베트남 음식 이름과 남북 명칭을 대조했다.",
    limits: "두 문서의 추가 출처 필요 경고를 남긴다. 고정 속이 아니므로 고기·달걀·해산물은 가능성으로 처리한다. 일반 ground meat의 축종과 소스·피 제품 배합은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vnChaGio", "Ingredients137–142 and dipping sauces149", ["rice paper","ground meat","mushrooms","vermicelli","vegetables","tofu"], [["pork","돼지고기"],["crab","게"],["shrimp","새우"],["chicken","닭고기"],["snails","달팽이류"],["carrot","당근"],["kohlrabi","콜라비"],["jicama","히카마"],["sweet potato","고구마"],["mung beans","녹두"],["bean sprouts","콩나물류"],["rice vermicelli","쌀가는면"],["eggs","달걀류"],["taro","토란"],["fish sauce","생선소스"],["lime juice","라임즙"],["vinegar","식초"],["water","물"],["sugar","설탕"],["garlic","마늘"],["chili pepper","고추"],["lettuce","상추"],["coriander","고수"]]),
      group("vnChaGioVi", "Ingredient list178–182 and named beef variation168", [], [["beef","소고기"],["duck eggs","오리알"],["wonton wrapper","완탕피(배합 미상)"],["tofu skin","유바"],["scallions","파"],["salt","소금"],["wood ear","목이버섯"],["oyster mushroom","느타리버섯"],["shiitake","표고버섯"],["dried shallot","말린 샬롯"],["dried garlic","말린 마늘"],["onion","양파"],["pepper","후추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","shrimp"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D215",
    name: "Bánh canh Trảng Bàng",
    scope: "짱방 전통 쌀면·삶은돼지고기 반깐",
    country: "베트남 짱방·떠이닌의 지역 음식임을 베트남어 Wikipedia와 공공기관 설명으로 확인했다.",
    limits: "영문 일반 반깐 목록의 타피오카면 진술은 다른 영문 국수 목록·베트남어 짱방 절·국가관광국·지역기관의 쌀면 설명과 상충한다. 전통 짱방형에서 기존 진술을 역사로 보존하고 쌀면으로 교정한다. 모든 현대 업소의 혼합가루 부재는 미확인이다.",
    readDate: "2026-11-18",
    groups: [
      group("vnCanhVi", "Trảng Bàng167–169", ["boiled pork","local herbs","broth"], [["pork hock","돼지족"],["fish sauce","생선소스"],["pepper","후추"],["lime","라임"],["chili","고추"],["cilantro","고수잎"],["fried shallots","튀긴 샬롯"],["dew dried rice paper","이슬건조 쌀피"]]),
      group("vnCanhVi", "Traditional rice noodle composition167–168", [], [["rice noodles","쌀면"]], "core"),
      group("vnCanhTayNinh", "Broth and toppings42", [], [["pork bones","돼지뼈"],["blood curd","선지(동물종 미상)"],["sausage","짜 소시지(배합 미상)"],["scallions","파"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","boiled pork"],["P002","unknown","broth"],["P003","possible","fish sauce"],["P008","possible","fried shallots"]],
    unknown: "",
    presence: {"boiled pork":"core"},
    refs: ["vnCanhOld","vnCanhNoodles","vnCanhTourism"],
    retireAssertions: [{"id":"WP_C215_I001","raw":"tapioca noodles","replacementRaw":"rice noodles","reason":"전통 짱방형은 베트남어 개별 절과 국가·지역기관의 쌀면 설명을 채택한다. 상충하는 영문 일반 목록 진술은 삭제하지 않고 역사로 보존한다.","sourceKeys":["vnCanhVi","vnCanhNoodles","vnCanhTourism","vnCanhTayNinh"]}]
  }),
  makeFood({
    id: "WP_D216",
    name: "Bún riêu cua",
    scope: "분리에우꾸아의 민물게·토마토 국물과 선택 고명",
    country: "베트남 분리에우 중 cua 게형을 확인했다.",
    limits: "게형과 생선형·달팽이형을 구별한다. 달걀·돼지선지·채소는 선택 배합으로 기록하며 채식 소시지는 배합 미상이다. 문서의 건강·영양 주장은 채택하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnRieu", "Crab production130–131; ingredient list139–146", ["rice noodles","tomato","freshwater crab"], [["tamarind paste","타마린드페이스트"],["fried tofu","튀긴두부"],["rice vinegar","쌀식초"],["garcinia multiflora","가르시니아 멀티플로라 열매"],["annatto seeds","아나토씨"],["pork blood","돼지선지"],["water spinach","공심채"],["banana flower","바나나꽃"],["vietnamese balm","베트남밤풀"],["spearmint","스피어민트"],["perilla","차조기잎"],["bean sprouts","콩나물류"],["vegetarian sausage","채식소시지(배합 미상)"],["egg","달걀"],["dracontomelon","드라콘토멜론 열매"],["starfruit","스타프루트"],["onion","양파"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","freshwater crab"],["E005 P001","possible","pork blood"],["P008","possible","onion"]],
    unknown: "P002",
    presence: {"freshwater crab":"core"}
  }),
  makeFood({
    id: "WP_D217",
    name: "Bánh bèo",
    scope: "반베오 쌀떡과 후에·꽝응아이·남부 고명",
    country: "베트남 후에 및 다른 지역의 이름 연결을 확인했다.",
    limits: "남부 녹두형도 있어 후에 새우·돼지껍질을 모든 지역의 필수로 고정하지 않는다. 후에 소스 성분과 떡 본체를 분리한다. 다른 떡·곁들임 차와 커피는 재료로 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnBeo", "Preparation139–140 and variants145", ["rice flour","tapioca starch","dried shrimp","pork skin","scallion oil","fish sauce"], [["sugar","설탕"],["water","물"],["garlic","마늘"],["chili","고추"],["shrimp paste topping","새우고명페이스트"],["pork paste","돼지고기페이스트"],["mashed mung bean","으깬녹두"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork skin"],["P003","possible","dried shrimp"],["P008","possible","scallion oil"]],
    unknown: "P002",
    presence: {"dried shrimp":"variant_only","pork skin":"variant_only","scallion oil":"variant_only","fish sauce":"variant_only"}
  }),
  makeFood({
    id: "WP_D218",
    name: "Bánh bột lọc",
    scope: "반봇록의 타피오카 만두와 속·피 변형",
    country: "베트남 후에 음식 연결을 확인했다.",
    limits: "돼지 없는 속도 명시되어 돼지고기를 필수로 고정하지 않는다. 일반 속 이름의 모든 배합과 소스 양념은 미확정이다. 잎은 포장재이며 먹는 재료로 세지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnBotLoc", "Definition122 and variants131–132; production137", ["tapioca starch","shrimp","pork belly","mushroom","onion"], [["fried shallots","튀긴 샬롯"],["sweet chili fish sauce","달콤한 고추 생선소스"],["ground pork","간 돼지고기"],["corn starch","옥수수전분"],["rice flour","쌀가루"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork belly"],["P003","possible","shrimp"],["P008","possible","onion"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D219",
    name: "Nem nướng",
    scope: "넴느엉 돼지소시지 구이와 소스·쌈",
    country: "베트남 닌호아·카인호아의 음식과 북부·남부 제공 설명을 확인했다.",
    limits: "돼지고기·돼지지방 본체는 명시되어 있다. 보통 양념과 땅콩·고기 소스는 별개 선택 구성이다. 20가지 비법 양념의 미기재 성분이나 채식 소스 때문에 본체가 채식이라고 추정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnNemNuong", "Ingredients126 and Serving133–136", ["ground pork","pork fat","shallot","garlic","fish sauce","sugar","black pepper"], [["glutinous rice","찹쌀"],["annatto oil","아나토기름"],["peanut butter","땅콩버터"],["hoisin sauce","해선장"],["roasted peanuts","볶은땅콩"],["rice paper","쌀피"],["fried rice paper","튀긴쌀피"],["lettuce","상추"],["carrot","당근"],["white radish","흰무"],["cucumber","오이"],["green mango","풋망고"],["mint","민트"],["basil","바질"],["soybeans","대두"],["tomato","토마토"],["lean meat","살코기(동물종 미상)"],["chili","고추"],["pho noodles","퍼 쌀면"],["rice vermicelli","쌀가는면"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","ground pork"],["P002","unknown","lean meat"],["P003","possible","fish sauce"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"ground pork":"core"}
  })
];
