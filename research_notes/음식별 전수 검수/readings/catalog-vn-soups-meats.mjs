import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  vn4Canh: ["https://en.wikipedia.org/wiki/Canh_chua","en","Definition124–129; varieties135–165","생선 기본형과 채식·닭·돼지·소 등 명명 변형을 구별했다. 향채 번역은 베트남어를 대조한다.","Wikipedia contributors","2026-11-18"],
  vn4Kho: ["https://en.wikipedia.org/wiki/B%C3%B2_kho","en","Definition132–133; accompaniments159–164","소고기 스튜와 곁들임 면·빵·향채를 읽었다. 별도 채식 모방형을 이 고기 조리형으로 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  vn4Hoi: ["https://en.wikipedia.org/wiki/B%C3%A1nh_h%E1%BB%8Fi","en","Definition123; production132; serving142–143","면·파류 고명과 지역별 고기·새우 곁들임을 구별했다.","Wikipedia contributors","2026-11-18"],
  vn4Mam: ["https://en.wikipedia.org/wiki/B%C3%BAn_m%E1%BA%AFm","en","Definition119; named paste alternatives124; Vietnam128","발효 생선 또는 새우 페이스트와 베트남 델타 연결을 확인했다. 미국 업소 사례는 베트남 재료 근거로 전용하지 않는다.","Wikipedia contributors","2026-11-18"],
  vn4Oc: ["https://en.wikipedia.org/wiki/B%C3%BAn_%E1%BB%91c","en","Caption112; introduction128–132","달팽이 국수 본체와 추가 돼지갈비·파 고명, 선택 새우젓을 확인했다.","Wikipedia contributors","2026-11-18"],
  vn4Luc: ["https://en.wikipedia.org/wiki/Shaking_beef","en","Definition130; origin135","베트남 소고기 볶음의 양념과 상추/물냉이 대안을 확인했다. 캄보디아 버터형은 이 기록에 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  vn4Nem: ["https://en.wikipedia.org/wiki/Nem_chua","en","Definition123–125","발효 돼지고기·껍질·마늘·고추와 포장 잎을 구별했다. 별개 뜨레 설명은 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  vn4CanhVi: ["https://vi.wikipedia.org/wiki/Canh_chua","vi","Herbs148; general soup types150–151","영문의 ngò gai/ngò ôm 식물명 번역 혼동을 피하고 현지 이름으로 기록한다.","Wikipedia contributors","2026-11-18"],
  vn4KhoVi: ["https://vi.wikipedia.org/wiki/Bò_kho","vi","Definition123; ingredients129–135; method141–142","소고기 조리형의 마늘·파류·채소·설탕·조미료를 읽었다. 별도 채식 문헌 인용은 다른 명명형이다.","Wikipedia contributors","2026-11-18"],
  vn4MamVi: ["https://vi.wikipedia.org/wiki/Bún_mắm","vi","Definition124; Vietnamese preparation130,135–136","남부 생선 발효육수와 추가 돼지·해산물, 향채를 읽었다.","Wikipedia contributors","2026-11-18"],
  vn4OcVi: ["https://vi.wikipedia.org/wiki/Bún_ốc","vi","Definition119; freshwater snails130; optional sauce131; broth139","민물 달팽이와 추가 돼지뼈, 생선소스 및 파류를 확인했다.","Wikipedia contributors","2026-11-18"],
  vn4NemVi: ["https://vi.wikipedia.org/wiki/Nem_chua","vi","Definition122; preparation131–132","볶은 쌀가루·양념·생선소스 곁들임을 보강한다. 조리 구간의 출처 없음 경고와 발효·안전 주장 미채택을 기록한다.","Wikipedia contributors","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D1116",
    name: "Canh chua",
    scope: "깐쭈어 신맛 국의 생선·육류·채식 명명형",
    country: "베트남 메콩 델타와 지역 변형을 확인했다.",
    limits: "출처 추가 필요 경고를 보존한다. 향채의 영문 식물명 혼동은 현지 이름으로 남긴다. 명명 변형과 선택 고명이며 모든 지역의 전체 배합을 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vn4Canh", "Definition124–129; varieties135–165", ["fish","pineapple","tomatoes","bean sprouts","tamarind-flavored broth","okra"], [["elephant ear stems","토란류 줄기"],["garlic","마늘"],["scallions","파"],["vietnamese coriander","베트남고수"],["thai basil","타이바질"],["white rice","흰쌀밥"],["rice vermicelli","쌀가는면"],["prawns","새우"],["squid","오징어"],["spare ribs","갈비(축종 미상)"],["fish cakes","생선완자"],["quail eggs","메추리알"],["water mimosa","물미모사"],["snakehead fish","가물치류"],["catfish","메기류"],["mud carp","잉어류"],["sesbania flowers","세스바니아꽃"],["la giang leaves","라지앙잎"],["mudskipper","망둑어류"],["eel","장어"],["salmon","연어"],["pickled mustard greens","절임겨자채"],["water spinach","공심채"],["chicken","닭고기"],["tofu","두부"],["pickled bamboo shoots","절인죽순"],["ground pork","다진돼지고기"],["baby back pork ribs","돼지등갈비"],["pork intestines","돼지창자"],["beef shank","소사태"]]),
      group("vn4CanhVi", "Herb names148", [], [["ngò gai","응오가이 향채"],["ngò ôm","응오옴 향채"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P001","possible","ground pork"],["P002","possible","beef shank"],["P003","possible","fish"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D1117",
    name: "Bò kho",
    scope: "보코 소고기 스튜와 면·빵 곁들임",
    country: "베트남 남부 음식과 현재 베트남 목적지 연결을 확인했다.",
    limits: "소고기 조리형으로 한정하며 별도 채식 모방 레시피는 이 이름의 고기 근거를 취소하지 않는다. 복합 향신료·빵·면의 제품별 전체 배합은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vn4Kho", "Definition132–133; accompaniments159–164", ["beef","carrots","tomato base","lemongrass","ginger","star anise","cinnamon","five-spice"], [["baguette","바게트"],["rice noodles","쌀국수"],["vermicelli noodles","가는면"],["egg noodles","달걀면"],["instant noodles","즉석면"],["thai basil","타이바질"],["vietnamese coriander","베트남고수"],["rice paddy herb","논향채"],["mint","민트"],["culantro","쿨란트로"],["cilantro","고수잎"],["scallions","파"]]),
      group("vn4KhoVi", "Ingredients129–135; method141–142", [], [["minced allium","다진 파류(종 미상)"],["garlic","마늘"],["black pepper","흑후추"],["white radish","흰무"],["onion","양파"],["potato","감자"],["salt","소금"],["sugar","설탕"],["msg","글루탐산나트륨"],["bo kho seasoning","보코 조미분말(제품 미상)"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P008","possible","garlic"]],
    unknown: "P001 P003",
    presence: {"carrots":"typical","tomato base":"typical","lemongrass":"typical","ginger":"typical","star anise":"typical","cinnamon":"typical","five-spice":"typical","beef":"core"}
  }),
  makeFood({
    id: "WP_D1118",
    name: "Bánh hỏi",
    scope: "반호이 쌀면과 파류 고명·지역별 곁들임",
    country: "베트남 빈딘·후에·남부의 제공형을 확인했다.",
    limits: "곁들이는 고기·해산물이 한 접시 모두 필수라는 뜻이 아니다. 면 단독과 식사 접시를 구별하며 복합 춘권·느억쩜 제품 배합은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vn4Hoi", "Definition123; production132; serving142–143", ["rice vermicelli","oil","complementary meat dish","scallions","garlic chives"], [["water","물"],["dried prawns","말린새우"],["nuoc cham","느억쩜 소스(배합 미상)"],["roast pork","구운돼지고기"],["duck","오리고기"],["cha gio","짜지오 춘권(배합 미상)"],["shrimp paste on sugarcane","사탕수수 막대 새우반죽"],["grilled pork","돼지고기구이"],["chicken","닭고기"],["beef","소고기"],["boiled pig offal","삶은돼지내장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","roast pork"],["P002","possible","beef"],["P003","possible","dried prawns"],["P008","possible","scallions"]],
    unknown: "",
    promote: ["scallions","garlic chives"]
  }),
  makeFood({
    id: "WP_D1119",
    name: "Bún mắm",
    scope: "분맘의 발효 생선/새우 국물과 남부 고명",
    country: "베트남 남부 메콩 델타 음식으로 확인했다.",
    limits: "인용된 두 발효 페이스트 대안의 해산물 충돌을 판정한다. 개별 페이스트를 동시에 필수로 만들지 않으며 미국 업소 사례는 이 베트남 조리형에 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vn4Mam", "Definition119; named paste alternatives124; Vietnam128", ["rice vermicelli","fermented fish paste","fermented shrimp paste","fresh greens","herbs"]),
      group("vn4MamVi", "Vietnamese preparation130,135–136", [], [["chili","고추"],["lime","라임"],["tamarind water","타마린드물"],["lemongrass","레몬그라스"],["garlic","마늘"],["sugar","설탕"],["allium","파류(종 미상)"],["fish","생선"],["shrimp","새우"],["squid","오징어"],["roast pork","구운돼지고기"],["water spinach","공심채"],["water lily stems","수련줄기"],["rau dang","라우당 쓴허브(종 미상)"],["banana blossom","바나나꽃"],["keo neo","께오네오 수생채소"],["bean sprouts","콩나물류"],["heartleaf","어성초"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","required_any_of","fermented fish paste","fermented shrimp paste"],["E005 P001","possible","roast pork"],["P008","possible","garlic"]],
    unknown: "P002",
    presence: {"fermented fish paste":"variant_only","fermented shrimp paste":"variant_only"},
    promote: ["fermented fish paste","fermented shrimp paste","fresh greens","herbs"],
    requiredAlternatives: [{"groupId":"R41_EXPR_B_WP_D1119_G01","names":["fermented fish paste","fermented shrimp paste"],"expected":{"operator":"OR","required":null,"exhaustive":false},"sourceKey":"vn4Mam","reason":"국물의 핵심 발효 페이스트를 생선 또는 새우로 명명한 문장 범위이며 두 대안 모두 해산물이다. 각 페이스트를 동시 필수로 승격하지 않는다."}]
  }),
  makeFood({
    id: "WP_D1120",
    name: "Bún ốc",
    scope: "분옥 민물 달팽이 국수와 추가 돼지갈비·뼈 조리형",
    country: "베트남 하노이 음식과 민물 달팽이 사용을 확인했다.",
    limits: "기존 추가 돼지갈비·파 판정은 보존한다. 명시한 돼지뼈 조리형을 모든 국물의 축종으로 단정하지 않고 영어 bones의 다른 축종 가능성은 미확인이다.",
    readDate: "2026-11-18",
    groups: [
      group("vn4Oc", "Caption112; ingredients129–132", ["rice noodles","tofu","bones","tomatoes","Vietnamese vinegar","shrimp paste","pork ribs","scallions"], [["green bananas","풋바나나"],["water spinach","공심채"],["bean sprouts","콩나물류"],["water dropwort","미나리류"],["chili","고추"]]),
      group("vn4OcVi", "Freshwater snail130; preparation139", ["snails"], [["pork bones","돼지뼈"],["fish sauce","생선소스"],["fat","지방(축종 미상)"],["msg","글루탐산나트륨"],["perilla","차조기잎"],["fried allium","튀긴파류"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","snails"],["E005 P001","possible","pork ribs"],["P002","unknown","bones"],["P008","possible","scallions"]],
    unknown: "",
    presence: {"tofu":"typical","bones":"typical","tomatoes":"typical","Vietnamese vinegar":"typical","snails":"core"},
    showExisting: [["R42_WP_D1120_I001","pork ribs","돼지갈비","vn4Oc"],["R42_WP_D1120_I002","scallions","파","vn4Oc"]]
  }),
  makeFood({
    id: "WP_D1122",
    name: "Bò lúc lắc",
    scope: "보룩락 베트남 소고기 볶음",
    country: "베트남 사이공 기원과 조리 구성을 확인했다.",
    limits: "상추와 물냉이는 제공 대안으로 구별한다. 별도 캄보디아 버터형을 베트남 조리형에 합치지 않으며 소스 제품 전체 배합은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vn4Luc", "Definition130; origin135", ["beef","fish sauce","soy sauce","oyster sauce","red onion","bell pepper","tomato","cucumber","lettuce","watercress"])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P003","core","fish sauce"],["P008","core","red onion"]],
    unknown: "P001",
    presence: {"lettuce":"variant_only","watercress":"variant_only","beef":"core","fish sauce":"core","red onion":"core"},
    promote: ["lettuce","watercress"]
  }),
  makeFood({
    id: "WP_D1123",
    name: "Nem chua",
    scope: "넴쭈어 발효 돼지고기와 양념·소스",
    country: "베트남 여러 지역의 음식임을 두 언어판에서 확인했다.",
    limits: "포장 잎과 식용 구성은 구별한다. 조리 구간의 무출처 경고를 남기며 발효 시간·보관·섭취 안전 주장은 채택하지 않는다. 별개 뜨레·넴띤은 이 배합에 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vn4Nem", "Definition123–124", ["lean pork","cooked rind","garlic","chilli"]),
      group("vn4NemVi", "Definition122; preparation131–132", [], [["roasted rice powder","볶은쌀가루"],["salt","소금"],["pepper","후추"],["sugar","설탕"],["chili sauce","고추소스(배합 미상)"],["fish sauce","생선소스"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","lean pork"],["P003","possible","fish sauce"],["P008","core","garlic"]],
    unknown: "P002",
    presence: {"lean pork":"core","garlic":"core"}
  })
];
