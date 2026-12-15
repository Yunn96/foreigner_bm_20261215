import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  vn5Cuisine: ["https://en.wikipedia.org/wiki/Vietnamese_cuisine","en","Named rows618,625–627,637,639,649–652,771; method413","10개 음식의 직접 명명 행만 사용했다. 베트남 음식 전체의 일반 재료·건강 설명은 개별 음식에 전용하지 않는다.","Wikipedia contributors","2026-11-18"],
  vn5Mi: ["https://en.wikipedia.org/wiki/Mì","en","Named mì vịt tiềm117","미빗띠엠의 오리다리·허브·간장·청경채를 확인했다. 전체 미 국수의 돼지 육수를 자동 전파하지 않는다.","Wikipedia contributors","2026-11-18"],
  vn5Hen: ["https://vi.wikipedia.org/wiki/Cơm_hến","vi","Definition119; recipe123–125","후에 조개밥의 채소·소스·돼지껍질 등을 확인했다. 분헨·미헨은 별개 변형으로 구별한다.","Wikipedia contributors","2026-11-18"],
  vn5Hu: ["https://vi.wikipedia.org/wiki/Hủ_tiếu","vi","Definition147–149; named types157–164; infobox120","남부 국수의 돼지 내장·소완자·해산물형과 쌀면 정체성을 읽었다.","Wikipedia contributors","2026-11-18"],
  vn5Long: ["https://en.wikipedia.org/wiki/Ch%C3%A1o_l%C3%B2ng","en","Definition122; description127–128; ingredients135–143; regional155–157","돼지 내장죽의 실제 장기·양념·선지소시지·북부 튀긴반죽 곁들임을 구별했다.","Wikipedia contributors","2026-11-18"],
  vn5MangSchool: ["https://www.huongnghiepaau.com/bun-mang-vit","vi","Ingredients69–80; recipe124,144–152","말린죽순 오리국수의 육수·생선소스·파류·소스를 확인했다.","Hướng Nghiệp Á Âu / Bùi Tiến Dũng","2026-11-18"],
  vn5CurrySchool: ["https://www.huongnghiepaau.com/ca-ri-ga","vi","Ingredients62–82; marinade136; cooking143–155","베트남 닭카레의 우유·코코넛·생선소스·향신료 조리형을 읽었다.","Hướng Nghiệp Á Âu / Bùi Tiến Dũng","2026-11-18"],
  vn5MiSchool: ["https://www.huongnghiepaau.com/mi-vit-tiem","vi","Ingredients65–84; broth98–103,136–145","오리국수의 돼지뼈·허브·굴소스·샬롯 조리형을 보강했다.","Hướng Nghiệp Á Âu / Bùi Tiến Dũng","2026-11-18"],
  vn5FishSchool: ["https://www.huongnghiepaau.com/bun-cha-ca","vi","Ingredients63–74; broth87–94; steamed fish97; fishcakes106; finish115–123","냐짱 생선국수의 생선뼈 육수·별도 생선완자·파류·생선소스를 읽었다.","Hướng Nghiệp Á Âu / Bùi Tiến Dũng","2026-11-18"],
  vn5HotSchool: ["https://www.huongnghiepaau.com/bo-nhung-giam","vi","Ingredients67–80; recipe95–118; sauces163–171","소고기 식초전골의 코코넛물·파류·맘넴 및 대체 소스를 구별했다.","Hướng Nghiệp Á Âu / Bùi Tiến Dũng","2026-11-18"],
  vn5RiceSchool: ["https://www.huongnghiepaau.com/com-chien-ca-man","vi","Ingredients62–69; recipe74–99; greens alternative110","염장생선 볶음밥의 닭/오리알 대안·파·생선소스/간장 대안을 확인했다.","Hướng Nghiệp Á Âu / Bùi Tiến Dũng","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP5_AS_032",
    name: "Bún măng vịt",
    scope: "분망빗 오리·죽순 국수와 조리학교 말린죽순형",
    country: "베트남 음식 목록과 현지 조리학교의 명명형을 확인했다.",
    limits: "학교 레시피의 양념은 기록된 한 조리형이다. 조미분말의 동물종·전체 제품 배합은 미확정이고 세척용 술·쌀뜨물은 섭취 재료로 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vn5Cuisine", "Named row618", ["bamboo shoots","duck","noodles"]),
      group("vn5MangSchool", "Ingredients69–80; recipe124,144–152", [], [["dried bamboo shoots","말린죽순"],["ginger","생강"],["shallots","샬롯"],["fried allium","튀긴파류"],["white radish","흰무"],["chili","고추"],["salt","소금"],["seasoning granules","조미분말(원료 미상)"],["fish sauce","생선소스"],["msg","글루탐산나트륨"],["scallions","파"],["cilantro","고수잎"],["vietnamese coriander","베트남고수"],["bean sprouts","콩나물류"],["banana blossom","바나나꽃"],["fresh herbs","신선허브"],["water spinach","공심채"],["cooking oil","식용유(종 미상)"],["water","물"],["sugar","설탕"],["vinegar","식초"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","duck"],["P001 P002","unknown","seasoning granules"],["P003","possible","fish sauce"],["P008","possible","shallots"]],
    unknown: "",
    presence: {"duck":"core"},
    refs: ["vnCheSchoolIdentity"]
  }),
  makeFood({
    id: "WP5_AS_033",
    name: "Cơm hến",
    scope: "껌헨 후에 조개밥의 고명·소스 제공형",
    country: "베트남 후에 음식임을 영문 목록·베트남어 본문에서 확인했다.",
    limits: "돼지껍질·지방 고명은 기록된 조리형에 한정한다. 지방의 종이 명시되지 않은 표현은 구별하며 모든 가정·업소의 추가 조미료는 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vn5Cuisine", "Named row649", ["rice","clams"]),
      group("vn5Hen", "Definition119; recipe123–125", [], [["clam broth","조개육수"],["cooking oil","식용유(종 미상)"],["mam ruoc","맘루옥 발효소스"],["elephant ear stems","토란류 줄기"],["banana stem","바나나줄기"],["pennywort","병풀"],["fresh herbs","신선허브"],["bean sprouts","콩나물류"],["fried fat pieces","튀긴지방조각(축종 미상)"],["crispy fried noodles","튀긴면(배합 미상)"],["chili","고추"],["peanuts","땅콩"],["pepper","후추"],["msg","글루탐산나트륨"],["salt","소금"],["starfruit","스타프루트"],["sour mango","신맛망고"],["banana blossom","바나나꽃"],["fish sauce","생선소스"],["pork skin","돼지껍질"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","clams"],["E005 P001","possible","pork skin"],["P002","unknown","fried fat pieces"]],
    unknown: "P008",
    presence: {"clams":"core"}
  }),
  makeFood({
    id: "WP5_AS_034",
    name: "Cà ri gà",
    scope: "까리가 베트남 닭카레와 우유·코코넛 학교형",
    country: "베트남 닭카레 목록과 조리학교의 현지 명명형을 확인했다.",
    limits: "학교 우유형을 모든 코코넛 카레에 필수로 확대하지 않는다. 커리·오향·조미분말과 마이꾸에로주 제품의 전체 원료는 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vn5Cuisine", "Named curry row771", ["chicken","coconut curry sauce","carrot","sweet potato","peas","rice","baguette"]),
      group("vn5CurrySchool", "Ingredients62–82; cooking136,143–155", [], [["potato","감자"],["shallots","샬롯"],["garlic","마늘"],["ginger","생강"],["lemongrass","레몬그라스"],["onion","양파"],["dried chili","말린고추"],["coconut water","코코넛물"],["thin coconut milk","묽은코코넛밀크"],["coconut milk","코코넛밀크"],["milk","우유"],["curry oil","커리오일(배합 미상)"],["turmeric","강황"],["paprika","파프리카분말"],["curry leaves","커리잎"],["five spice","오향분말(제품 미상)"],["curry powder","커리분말(제품 미상)"],["mai que lo wine","마이꾸에로주(제품 미상)"],["seasoning granules","조미분말(원료 미상)"],["salt","소금"],["msg","글루탐산나트륨"],["sugar","설탕"],["rock sugar","빙당"],["fish sauce","생선소스"],["cooking oil","식용유(종 미상)"],["rice vermicelli","쌀가는면"],["pepper","후추"],["lime","라임"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P001 P002","unknown","seasoning granules"],["P003","possible","fish sauce"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"carrot":"typical","sweet potato":"variant_only","peas":"variant_only","chicken":"core"},
    refs: ["vnCheSchoolIdentity"]
  }),
  makeFood({
    id: "WP7_AS_082",
    name: "Mì vịt tiềm",
    scope: "미빗띠엠 오리국수와 조리학교 허브 돼지육수형",
    country: "베트남 음식 목록과 현지화된 중국계 조리학교 배합을 확인했다.",
    limits: "중국브로콜리와 청경채는 자료별 제공형으로 구별한다. 이름만으로 면에 달걀이 필수라고 단정하지 않는다. 굴소스·조미분말 제품 배합과 허브 효능은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vn5Cuisine", "Named row625", ["noodles","duck"], [["chinese broccoli","가이란"]]),
      group("vn5Mi", "Named dish117", [], [["herbs","허브류"],["soy sauce","간장"],["bok choy","청경채"]]),
      group("vn5MiSchool", "Ingredients65–84; recipe98–103,136–145", [], [["pork bones","돼지뼈"],["ginger","생강"],["rice spirit","쌀증류주"],["dark soy sauce","진한간장"],["shiitake","표고버섯"],["monk fruit","나한과"],["black cardamom","초과"],["star anise","팔각"],["prepared rehmannia root","숙지황"],["clove","정향"],["cinnamon twig","계지"],["dried citrus peel","진피"],["sichuan pepper","화자오"],["lemongrass","레몬그라스"],["galangal","갈랑갈"],["shallots","샬롯"],["salt","소금"],["rock sugar","빙당"],["seasoning granules","조미분말(원료 미상)"],["oyster sauce","굴소스(제품 미상)"],["cooking oil","식용유(종 미상)"],["water","물"],["pickled papaya","절인파파야"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","duck"],["P001","possible","pork bones"],["P002","unknown","seasoning granules"],["P003","unknown","oyster sauce"],["P008","possible","shallots"]],
    unknown: "",
    presence: {"duck":"core"},
    refs: ["vnCheSchoolIdentity"]
  }),
  makeFood({
    id: "WP7_AS_083",
    name: "Bún chả cá",
    scope: "분짜까 생선완자 국수와 냐짱 학교형",
    country: "베트남 음식 목록과 학교가 냐짱형으로 명명한 레시피를 확인했다.",
    limits: "생선완자·찐생선·국물을 분리한다. 학교형에 없는 달걀·돼지고기 부재를 일반 완자 제품에 확정하지 않으며 민물생선 현지명은 종 수준으로 단정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vn5Cuisine", "Named row626", ["rice vermicelli","fishcake"]),
      group("vn5FishSchool", "Ingredients63–74; broth87–94; fish97; cakes106; finish115–123", [], [["tuna","참치"],["ca thac lac","까탁락 생선"],["tomatoes","토마토"],["pineapple","파인애플"],["shallots","샬롯"],["ginger","생강"],["minced allium","다진파류"],["garlic","마늘"],["rice spirit","쌀증류주"],["salt","소금"],["fish sauce","생선소스"],["msg","글루탐산나트륨"],["pepper","후추"],["rock sugar","빙당"],["scallions","파"],["fresh vegetables","신선채소"],["tapioca starch","타피오카전분"],["cooking oil","식용유(종 미상)"],["chili","고추"],["lime","라임"],["tuna bones","참치뼈"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fishcake"],["P008","possible","shallots"]],
    unknown: "E005 P001 P002",
    presence: {"fishcake":"core"},
    refs: ["vnCheSchoolIdentity"]
  }),
  makeFood({
    id: "WP7_AS_084",
    name: "Hủ tiếu",
    scope: "후띠에우 베트남 남부 국수의 국물·비빔·지역형",
    country: "베트남 남부와 사이공의 음식 연결을 확인했다.",
    limits: "돼지뼈 국물은 명명된 조리형으로 구별한다. 마른면·소완자·해산물 제공을 합쳐 모든 후띠에우에 돼지국물이 필수라고 단정하지 않는다. 다른 나라의 같은 어원 국수를 자동 복사하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vn5Cuisine", "Named row627", ["noodles","pork bone broth"], [["egg noodles","달걀면"],["rice noodles","쌀면"]]),
      group("vn5Hu", "Definition147–149; types157–164", [], [["minced meat","다진고기(축종 미상)"],["pork offal","돼지내장"],["bean sprouts","콩나물류"],["garlic chives","부추"],["beef meatballs","소고기완자"],["chili sauce","고추소스(배합 미상)"],["black sauce","검은소스(배합 미상)"],["shrimp","새우"],["squid","오징어"],["seafood","해산물"],["snails","달팽이류"],["soy sauce","간장"],["lean pork","돼지살코기"],["gio","지오 소시지(배합 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork bone broth"],["P002","possible","beef meatballs"],["P003","possible","shrimp"],["P008","possible","garlic chives"]],
    unknown: "",
    presence: {"pork bone broth":"variant_only"}
  }),
  makeFood({
    id: "WP7_AS_085",
    name: "Cháo lòng",
    scope: "짜오롱 돼지 내장죽과 양념·소시지 곁들임",
    country: "베트남 전국의 음식과 지역별 제공을 확인했다.",
    limits: "돼지의 장기와 닭 모래주머니를 혼합하지 않는다. 영문 음식목록의 gizzard 표현은 내장 해부학과 맞지 않아 새 재료로 쓰지 않는다. 기존 생선소스·파류 판정을 보존하고 모든 추가 배합은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vn5Long", "Definition122; ingredients127–143; regional155–157", ["rice","pork offal","fish sauce","scallions","shallots"], [["pork broth","돼지육수"],["pork intestines","돼지창자"],["pork stomach","돼지위"],["pork liver","돼지간"],["pork heart","돼지심장"],["pork kidney","돼지콩팥"],["pork lungs","돼지허파"],["pork uterus","돼지자궁"],["black pepper","흑후추"],["chili","고추"],["lime","라임"],["pork blood sausage","돼지선지소시지"],["pork blood","돼지피"],["herbs","허브류"],["pork bones","돼지뼈"],["ginger","생강"],["cilantro","고수잎"],["fried dough","튀긴반죽(배합 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork offal"],["P003","possible","fish sauce"],["P008","possible","scallions","shallots"]],
    unknown: "P002",
    presence: {"pork offal":"core"}
  }),
  makeFood({
    id: "WP7_AS_086",
    name: "Nhúng dấm",
    scope: "늉잠 식초전골의 소고기·해산물형과 소고기 학교형",
    country: "베트남 음식 목록의 전골과 조리학교 소고기형을 확인했다.",
    limits: "조리법 이름 전체를 단일 고기종으로 고정하지 않고 수록된 소고기 전골 범위에 한정한다. 해산물 포함 목록형과 소고기 학교형은 별개이며 소스·조미분말 전체 배합은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vn5Cuisine", "Method413; named row639", ["beef","seafood","rice vermicelli"], [["vinegar","식초"],["coconut water","코코넛물"],["fresh vegetables","신선채소"],["rice paper","쌀종이"],["dipping sauce","찍는소스(배합 미상)"]]),
      group("vn5HotSchool", "Ingredients67–80; method95–118; sauce163–171", [], [["green banana","풋바나나"],["cucumber","오이"],["pineapple","파인애플"],["lemongrass","레몬그라스"],["onion","양파"],["shallots","샬롯"],["garlic","마늘"],["chili","고추"],["lettuce","상추"],["kinh gioi","낀저이 향채"],["perilla","차조기"],["thai basil","타이바질"],["mint","민트"],["sugar","설탕"],["salt","소금"],["mam nem","맘넴 발효소스"],["seasoning granules","조미분말(원료 미상)"],["cooking oil","식용유(종 미상)"],["starfruit","스타프루트"],["water","물"],["fish sauce","생선소스"],["lime","라임"],["pepper","후추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P001","unknown","seasoning granules"],["P003","possible","seafood"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"seafood":"variant_only","beef":"core"},
    refs: ["vnCheSchoolIdentity"]
  }),
  makeFood({
    id: "WP7_AS_087",
    name: "Cơm chiên cá mặn",
    scope: "껌찌엔까만 염장생선·닭 볶음밥과 학교 달걀형",
    country: "베트남 음식 목록과 현지 조리학교의 중국계 볶음밥 배합을 확인했다.",
    limits: "이 기록의 닭·염장생선형을 기준으로 한다. 닭알/오리알과 생선소스/간장은 대안으로 구별하며 두 대안을 모두 필수라고 하지 않는다. 다른 볶음밥 전체에는 일반화하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vn5Cuisine", "Named row650", ["rice","salted fish","chicken"], [["snow pea","꼬투리완두"]]),
      group("vn5RiceSchool", "Ingredients62–69; cooking74–99; greens alternative110", [], [["ginger","생강"],["lettuce","상추"],["chicken eggs","달걀"],["duck eggs","오리알"],["scallions","파"],["soy sauce","간장"],["sugar","설탕"],["seasoning granules","조미분말(원료 미상)"],["tapioca starch","타피오카전분"],["pepper","후추"],["fish sauce","생선소스"],["cooking oil","식용유(종 미상)"],["mustard greens","겨자채"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P001 P002","unknown","seasoning granules"],["P003","core","salted fish"],["P008","possible","scallions"]],
    unknown: "",
    presence: {"chicken":"core","salted fish":"core"},
    refs: ["vnCheSchoolIdentity"]
  }),
  makeFood({
    id: "WP7_AS_088",
    name: "Gà xào gừng",
    scope: "가싸오긍 닭·생강·생선소스 볶음의 목록 조리형",
    country: "베트남 음식 목록의 해당 음식 행을 새로 확인했다.",
    limits: "직접 확인한 백과의 세 재료만 판정한다. 추가 양념·파류·기름은 미확인이다. 후보 도서관 PDF는404로 열람 실패했고 검색 요약·기관이 확인되지 않은 교육 도메인·일반 블로그를 재료 근거로 채택하지 않았다. 전체 레시피 완결을 뜻하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vn5Cuisine", "Named row652", ["chicken","ginger","fish sauce"])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P003","core","fish sauce"]],
    unknown: "P001 P002 P008",
    presence: {"chicken":"core","fish sauce":"core"}
  })
];
