import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  vnChung: ["https://en.wikipedia.org/wiki/B%C3%A1nh_ch%C6%B0ng","en","Ingredients149–156; variations191–195","돼지속 기본형과 채식·단맛형을 구별했다. 잎·묶는 대나무는 포장으로 처리한다.","Wikipedia contributors","2026-11-18"],
  vnCan: ["https://en.wikipedia.org/wiki/B%C3%A1nh_c%C4%83n","en","Definition106; toppings110; sauces111","쌀반죽과 여러 고명·소스를 구별했다. 미트볼과 짜의 축종은 단정하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnTet: ["https://en.wikipedia.org/wiki/B%C3%A1nh_t%C3%A9t","en","Definition127; process140; serving148; variations153–159","돼지형·채식형·바나나/팥·옥수수형을 읽었다. 절임파는 곁들임이다.","Wikipedia contributors","2026-11-18"],
  vnGiay: ["https://en.wikipedia.org/wiki/B%C3%A1nh_gi%E1%BA%A7y","en","Definition114–115 only","찹쌀떡과 보통 곁들이는 지오루아, 녹두 속의 단맛/짠맛형을 읽었다. 기원 설화의 다른 음식을 재료로 전용하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnChaCa: ["https://en.wikipedia.org/wiki/Ch%E1%BA%A3_c%C3%A1_L%C3%A3_V%E1%BB%8Dng","en","Definition124–125 and infobox121","생선 본체와 강황·갈랑갈·발효쌀 재움, 파·딜·기름·면·소스를 읽었다.","Wikipedia contributors","2026-11-18"],
  vnMiQuang: ["https://en.wikipedia.org/wiki/M%C3%AC_Qu%E1%BA%A3ng","en","Definition126–131; preparation137–143; captions149–153","고기·해산물·채식 대안과 양념·향채·크래커를 분리했다.","Wikipedia contributors","2026-11-18"],
  vnBunThit: ["https://en.wikipedia.org/wiki/B%C3%BAn_th%E1%BB%8Bt_n%C6%B0%E1%BB%9Bng","en","Definition119–120; beef/prawn variants126–129","기존 기본형과 명명된 소·새우형을 읽었다. 별개 분느억레오를 채식형이라고 소개한125행은 이 음식의 근거에서 제외한다.","Wikipedia contributors","2026-11-18"],
  vnDaLon: ["https://en.wikipedia.org/wiki/B%C3%A1nh_da_l%E1%BB%A3n","en","Definition121–129","층떡의 가루·콩·토란·두리안 대안과 색 재료를 읽었다. 돼지껍질이라는 이름은 돼지 재료 증거가 아니다.","Wikipedia contributors","2026-11-18"],
  vnBo: ["https://en.wikipedia.org/wiki/B%C3%A1nh_b%C3%B2","en","Definition124; steamed/baked134–137; leavening note151","찜·구운형과 코코넛 소스·깨/땅콩 소금, 효모 대체 팽창제를 확인했다.","Wikipedia contributors","2026-11-18"],
  vnKhoaiMi: ["https://en.wikipedia.org/wiki/B%C3%A1nh_khoai_m%C3%AC","en","Definition117–125","카사바·코코넛 케이크를 확인했다. 필리핀 케이크와 우유를 대조하는 문장을 베트남 모든 변형의 유제품 부재 근거로 사용하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnLuaDef: ["https://en.wikipedia.org/wiki/Chả_lụa","en","Definition134 and production139","반지어이 원문에서 명명한 지오루아의 돼지고기·전분·마늘·후추·생선소스 정의를 연결했다. 소시지 이름 전체에 일반화하지 않는다. 출처 추가 경고를 남긴다.","Wikipedia contributors","2026-11-18"],
  vnBunThitVi: ["https://vi.wikipedia.org/wiki/Bún_thịt_nướng","vi","Definition140; ingredient list147; marinade151–152","베트남어에서 돼지구이의 레몬그라스·깨·꿀·파·마늘·조미분말을 확인했다.","Wikipedia contributors","2026-11-18"],
  vnDaLonVi: ["https://vi.wikipedia.org/wiki/Bánh_da_lợn","vi","Definition125","남부 층떡의 기본 가루와 소·액체 대안을 영문과 대조했다. 국가·돼지 이름 혼동을 분리한다.","Wikipedia contributors","2026-11-18"],
  vnBoVi: ["https://vi.wikipedia.org/wiki/Bánh_bò","vi","Definition125; named variants134–137","우유형·밀가루/달걀 코코넛형과 선택 짜 곁들임을 확인했다. 찜형 코코넛의 넣는 위치는 문서 차이여서 모든 반죽에 필수로 두지 않는다.","Wikipedia contributors","2026-11-18"],
  vnBoSchool: ["https://www.huongnghiepaau.com/cach-lam-banh-bo-nuong","vi","Ingredient list51–59; method88–99; author116","Hướng Nghiệp Á Âu 조리학교의 판단 구운형에 달걀·타피오카·팽창제·기름이 있음을 확인했다.","Hướng Nghiệp Á Âu","2026-11-18"],
  vnKhoaiMiSchool: ["https://daylambanh.edu.vn/banh-khoai-mi-nuong","vi","Two named recipes49–57,78,92–100","Á Âu 제과학교의 녹두 구운형·코코넛 숯구이형에서 달걀·연유·버터를 확인했다.","Dạy Làm Bánh Á Âu / Thanh Tuyền","2026-11-18"],
  vnBakingIdentity: ["https://daylambanh.edu.vn/","vi","School introduction, professional pastry courses and teaching staff","공개 제과 교육과 호텔 제과 강사진, Hướng Nghiệp Á Âu 소속을 확인했다. 민간 전문 조리기관이며 공공기관이 아니다.","Dạy Làm Bánh Á Âu","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D220",
    name: "Bánh chưng",
    scope: "반쯩의 돼지속·채식·단맛형",
    country: "베트남 음식과 지역 변형을 확인했다.",
    limits: "기본 돼지형과 명명 채식형을 합쳐 돼지를 필수로 정하지 않는다. 같은 이름의 모든 가정 배합을 확정하지 않고 포장 잎·대나무는 식재료에서 제외한다.",
    readDate: "2026-11-18",
    groups: [
      group("vnChung", "Ingredients149–156 and variations194–195", ["glutinous rice","mung bean","pork"], [["black pepper","흑후추"],["salt","소금"],["green onion","파"],["fish sauce","생선소스"],["sugar","설탕"],["pickled onions","절임양파"],["pickled vegetables","채소피클"],["cha lua","차루아 소시지"],["molasses","당밀"],["brown sugar","갈색설탕"],["gac","걱 열매"],["cardamom","카다멈"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","fish sauce"],["P008","possible","green onion"]],
    unknown: "P002",
    presence: {"pork":"variant_only"}
  }),
  makeFood({
    id: "WP_D677",
    name: "Bánh căn",
    scope: "반깐 쌀반죽과 선택 고명·소스",
    country: "베트남 남부와 닌투언·빈투언·달랏의 음식 연결을 확인했다.",
    limits: "새우·돼지·메추리알과 소스를 구별한다. 일반 미트볼 소스·짜·튀긴빵 전체 배합과 동물종은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vnCan", "Definition and toppings106–111", ["rice flour","water","turmeric","shrimp","pork","quail egg"], [["scallions","파"],["fried bread","튀긴빵(배합 미상)"],["fish soup","생선국"],["fermented fish sauce","발효생선소스"],["mixed fish sauce","혼합생선소스"],["meatball sauce","미트볼소스(축종 미상)"],["cha","짜(배합 미상)"],["chili","고추"],["mango","망고"],["herbs","허브류"],["leafy vegetables","잎채소"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","unknown","meatball sauce"],["P003","possible","shrimp"],["P008","possible","scallions"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D678",
    name: "Bánh tét",
    scope: "반뗏의 짠맛·단맛·채식형",
    country: "베트남 중부·남부의 음식임을 확인했다.",
    limits: "돼지형을 모든 통떡의 필수로 고정하지 않는다. 바나나·팥·옥수수 변형과 절임파 곁들임을 나눴고 포장 잎·끈은 제외했다.",
    readDate: "2026-11-18",
    groups: [
      group("vnTet", "Process140; accompaniments148; varieties153–159", ["glutinous rice","mung bean","pork belly"], [["pickled scallions","절임파"],["banana","바나나"],["sweet red bean","단맛팥"],["shallot","샬롯"],["garlic","마늘"],["black pepper","흑후추"],["corn","옥수수"],["magenta plant","마젠타플랜트 잎"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork belly"],["P008","possible","shallot"]],
    unknown: "P002 P003"
  }),
  makeFood({
    id: "WP_D679",
    name: "Bánh giầy",
    scope: "반지어이 찹쌀떡과 지오루아·녹두형",
    country: "베트남 북부 떡과 곁들임 명칭을 확인했다.",
    limits: "명명된 지오루아의 정의를 떡과의 선택 곁들임에만 연결한다. 제품별 전체 배합은 미확정이며 찹쌀떡 단독과 돼지소시지를 함께 먹는 형태를 구별한다.",
    readDate: "2026-11-18",
    groups: [
      group("vnGiay", "Definition114–115", ["glutinous rice","Vietnamese sausage","mung bean"], [["salt","소금"],["sugar","설탕"]]),
      group("vnLuaDef", "Definition of gio lua named in Bánh giầy114; production139", [], [["pork","돼지고기"],["potato starch","감자전분"],["garlic","마늘"],["black pepper","흑후추"],["fish sauce","생선소스"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","fish sauce"],["P008","possible","garlic"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D680",
    name: "Chả cá Lã Vọng",
    scope: "하노이 짜까라봉의 생선구이·향채·면 제공",
    country: "베트남 하노이 음식임을 확인했다.",
    limits: "메기류 생선 본체와 명시된 파·딜 팬 제공을 기준으로 판정한다. 소스·고명 배합과 생선종 대체는 업소별로 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vnChaCa", "Definition124–125", ["catfish","turmeric","galangal","fermented rice","scallion","dill","peanut","shrimp sauce"], [["oil","기름(종 미상)"],["rice vermicelli","쌀가는면"],["fresh herbs","신선 허브류"],["fish sauce","생선소스"],["ginger","생강"],["chili","고추"],["basil","바질"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","catfish"],["P008","core","scallion"]],
    unknown: "E005 P001 P002",
    presence: {"catfish":"core","scallion":"core"}
  }),
  makeFood({
    id: "WP_D681",
    name: "Mì Quảng",
    scope: "미꽝의 고기·해산물·채식형",
    country: "베트남 꽝남·다낭의 지역 음식 연결을 확인했다.",
    limits: "여러 고기·해산물과 채식형을 함께 기록해 단일 육류를 필수로 정하지 않는다. 소량 국물·국물 없는 샐러드형과 크래커·소시지 곁들임을 구별한다.",
    readDate: "2026-11-18",
    groups: [
      group("vnMiQuang", "Definition131; ingredients137–143; captions", ["rice noodles","herbs","pork","shrimp","chicken","fish","peanut","turmeric"], [["beef","소고기"],["eel","장어"],["frog","개구리고기"],["jellyfish","해파리"],["peanut oil","땅콩기름"],["water","물"],["bone broth","뼈육수(종 미상)"],["fish sauce","생선소스"],["black pepper","흑후추"],["shallot","샬롯"],["garlic","마늘"],["thai basil","타이바질"],["cilantro","고수잎"],["scallions","파"],["vietnamese coriander","베트남고수"],["banana flower","바나나꽃"],["lettuce","상추"],["common knotgrass","마디풀"],["water mint","워터민트"],["perilla","차조기잎"],["heartleaf","어성초"],["sesame rice crackers","참깨쌀크래커"],["quail eggs","메추리알"],["pork sausage","돼지소시지"],["pork rinds","돼지껍질"],["lime juice","라임즙"],["chili","고추"],["soy sauce","간장"],["chili sauce","고추소스"],["prawn crackers","새우크래커"],["imitation meat","대체육(배합 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","shrimp"],["P008","possible","shallot"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D682",
    name: "Bún thịt nướng",
    scope: "분팃느엉의 돼지구이 기본형과 명명된 소·새우형",
    country: "베트남 남부 기원과 전국 지역형을 영문·베트남어에서 확인했다.",
    limits: "영문125행의 별개 분느억레오를 채식형이라고 한 내용은 사용하지 않았다. 돼지·소·새우형을 구별하고 꿀·깨·파·마늘은 베트남어에 기술된 돼지 재움형이다. 조미분말·롤·소시지 제품 배합은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vnBunThit", "Definition119–120; named beef/prawn forms126–129", ["rice vermicelli","grilled pork","fish sauce","herbs","salad vegetables","roasted peanut"], [["basil","바질"],["mint","민트"],["bean sprouts","콩나물류"],["fried spring rolls","튀긴춘권(배합 미상)"],["pickled carrot","절임당근"],["grilled garlic pork sausage","마늘돼지소시지구이"],["prawns","새우"],["beef","소고기"]]),
      group("vnBunThitVi", "Pork marinade and ingredient list147–152", [], [["scallions","파"],["pickled radish","절임무"],["lemongrass","레몬그라스"],["honey","꿀"],["white sesame","흰참깨"],["vinegar","식초"],["lime","라임"],["garlic","마늘"],["chili","고추"],["lettuce","상추"],["cucumber","오이"],["salt","소금"],["pepper","후추"],["sugar","설탕"],["seasoning powder","조미분말(원료 미상)"],["cooking oil","식용유(종 미상)"],["shallot","샬롯"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","grilled pork"],["P002","possible","beef"],["P003","possible","fish sauce"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"grilled pork":"variant_only","fish sauce":"typical"}
  }),
  makeFood({
    id: "WP_D683",
    name: "Bánh da lợn",
    scope: "반다론 층떡의 녹두·토란·두리안형",
    country: "베트남 남부 음식임을 두 언어판에서 확인했다.",
    limits: "추가 출처 필요 경고를 남긴다. 돼지껍질이라는 이름과 젤라틴 같은 질감으로 돼지·젤라틴을 추가하지 않는다. 문헌의 돼지 미포함 설명을 모든 업소의 적합 TRUE로 확장하지 않는다. 식용색소 제품 원료는 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vnDaLon", "Definition121–129", ["tapioca starch","rice flour","sugar","coconut milk"], [["mung beans","녹두"],["taro","토란"],["durian","두리안"],["water","물"],["pandan","판단잎"],["magenta plant","마젠타플랜트 잎"],["food coloring","식용색소(제품 미상)"]])
    ],
    predicates: [],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003 P008",
    refs: ["vnDaLonVi"]
  }),
  makeFood({
    id: "WP_D684",
    name: "Bánh bò",
    scope: "반보의 찜·구운형과 명명 우유·코코넛형",
    country: "베트남 음식과 국내 명명 변형을 영문·베트남어에서 확인했다.",
    limits: "영문만으로 달걀·우유 부재를 추정하지 않는다. 우유형·달걀 코코넛형·학교 판단 구운형을 구별한다. 일반 짜 곁들임의 동물종은 미확정이고 찐 반죽의 코코넛 포함 여부는 변형으로 남긴다.",
    readDate: "2026-11-18",
    groups: [
      group("vnBo", "Definition124; varieties134–137 and note151", ["rice flour","water","sugar","yeast","coconut milk","sesame","peanut"], [["pandan extract","판단추출물"],["magenta plant extract","마젠타플랜트 추출물"],["tapioca starch","타피오카전분"],["salt","소금"],["baking powder","베이킹파우더"]]),
      group("vnBoVi", "Named milk/coconut forms135–137; accompaniments125", [], [["milk","우유"],["chicken eggs","달걀"],["wheat flour","밀가루"],["shredded coconut","채썬 코코넛"],["mung beans","녹두"],["palm sugar","야자당"],["cha accompaniment","짜 곁들임(배합 미상)"]]),
      group("vnBoSchool", "Baked pandan recipe51–59", [], [["vanilla extract","바닐라추출물"],["cooking oil","식용유(종 미상)"],["alsa baking powder","알사 베이킹파우더(제품 세부 미상)"]])
    ],
    predicates: [["E001 E004","possible","milk"],["E003","possible","chicken eggs"],["E002 E005 P001 P002 P003","unknown","cha accompaniment"]],
    unknown: "P008",
    presence: {"rice flour":"variant_only","yeast":"variant_only"},
    refs: ["vnCheSchoolIdentity"]
  }),
  makeFood({
    id: "WP_D685",
    name: "Bánh khoai mì",
    scope: "반코아이미의 카사바 케이크와 제과학교 구운형",
    country: "베트남 음식 정체성을 확인하고 베트남 제과학교 두 구운 배합을 읽었다.",
    limits: "영문의 필리핀 케이크와 우유를 비교하는 문장은 베트남 모든 형태의 우유 부재를 증명하지 않는다. 학교 배합의 달걀·연유·버터를 가능형으로만 보강했다. 조리 안전·해독·보관 시간 주장은 채택하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnKhoaiMi", "Definition117", ["cassava","sugar","coconut milk","salt"]),
      group("vnKhoaiMiSchool", "Two named baked recipes49–57,78,92–100", [], [["mung beans","녹두"],["butter","버터"],["chicken eggs","달걀"],["vanilla","바닐라향료(제품 미상)"],["sweetened condensed milk","가당연유"],["shredded coconut","채썬 코코넛"]])
    ],
    predicates: [["E001 E004","possible","sweetened condensed milk"],["E003","possible","chicken eggs"]],
    unknown: "E002 E005 P001 P002 P003 P008",
    refs: ["vnBakingIdentity"]
  })
];
