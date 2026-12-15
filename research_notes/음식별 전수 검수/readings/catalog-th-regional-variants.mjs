import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  thMok: ["https://en.wikipedia.org/wiki/Ho_mok","en","Introduction and Thai definition; history excluded","태국 호목의 코코넛·칠리·달걀과 생선/닭 설명을 읽었다. AI 작성 경고가 붙은 태국 역사 절은 근거에서 제외했다.","Wikipedia contributors","2026-11-18"],
  thMokTh: ["https://th.wikipedia.org/wiki/ห่อหมก","th","Introduction and ingredients","태국 호목의 지역별 육류·채소·버섯과 양념 대안을 확인했다. 서로 다른 조리형을 한 필수 배합으로 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  thNgiao: ["https://en.wikipedia.org/wiki/Nam_ngiao","en","Ingredients and Northern Thai context","북부 태국·샨 문화권 국수의 소/돼지 및 닭/돼지 선지 대안, 마늘·콩발효물/새우젓을 읽었다. 두 선지 선택지 모두 육상동물이라는 판정은 해당 서술 범위에 한정한다.","Wikipedia contributors","2026-11-18"],
  thBuang: ["https://en.wikipedia.org/wiki/Khanom_buang","en","Introduction and toppings","태국 바삭한 부침의 머랭·코코넛·달걀실·파 고명을 확인했다.","Wikipedia contributors","2026-11-18"],
  thBuangTh: ["https://th.wikipedia.org/wiki/ขนมเบื้อง","th","Traditional, royal and modern Thai forms","쌀가루 껍질과 옛 무달걀형, 왕실 새우형, 수안수난타 돼지고기형을 구분했다. 베트남식 별도 형태는 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  thTom: ["https://en.wikipedia.org/wiki/Khanom_tom","en","Introduction and named coconut forms","태국 중부 코코넛속 찹쌀떡을 확인했다. 남부의 야자당 조각을 넣는 카놈코는 구별한다.","Wikipedia contributors","2026-11-18"],
  thTomDusit: ["https://food.dusit.ac.th/home/?p=20414","th","Main educational article, ingredient paragraph and named faculty author","수안두싯 조리학교 가정학 교육자료에서 찹쌀가루·코코넛·팔미라당 속을 확인했다. 완전한 식이 안전 인증으로 쓰지 않는다.","Suan Dusit University School of Culinary Arts, Suphan Buri Home Economics programme","2026-11-18"],
  thTomInk: ["https://hti.rmutr.ac.th/wp-content/uploads/2026/03/สมบูรณ์แบบส่งพิมพ์จานใหม่หัวใจจวบ_compressed.pdf","th","PDF pages 3–4 publisher/preface; pages 67–68 named recipe, printed 66–67","대학 호텔관광학부와 지역 공동체가 개발한 명명된 카놈톰 오징어먹물형의 재료표를 PDF 시각 대조했다. 전통 기본형·일상 빈도로 확대하지 않는다.","Rajamangala University of Technology Rattanakosin, Faculty of Hospitality and Tourism Industry; จานใหม่ หัวใจจวบ, first edition Sep 2025","2026-11-18"],
  thVegList: ["https://en.wikipedia.org/wiki/List_of_Thai_dishes","en","Exact Phat phak ruam, Pak boong fai daeng and Yam wun sen rows","혼합채소 볶음의 굴소스, 공심채 볶음의 마늘·콩소스, 얌운센의 다진 닭/돼지와 선택 해산물을 각각 해당 행에서 읽었다.","Wikipedia contributors","2026-11-18"],
  thVegUFS: ["https://www.unileverfoodsolutions.co.th/th/recipe/ผัดผักรวม-R0078276.html","th","Ingredient table, linked sauce/chicken powder and method","채소볶음의 마늘·육수·지정 볶음소스와 닭 조미료를 확인했다. 고기 없는 외관으로 동물성 원료 부재를 단정하지 않는다.","Unilever Food Solutions Thai professional foodservice recipes","2026-11-18"],
  thSauceProduct: ["https://www.unileverfoodsolutions.co.th/th/product/%E0%B8%8B%E0%B8%AD%E0%B8%AA%E0%B8%9C%E0%B8%B1%E0%B8%94%E0%B9%80%E0%B8%82%E0%B9%89%E0%B8%A1%E0%B8%82%E0%B9%89%E0%B8%99-%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%99%E0%B8%AD%E0%B8%A3%E0%B9%8C-900-%E0%B8%81%E0%B8%A3%E0%B8%B1%E0%B8%A1-13-TH-1225619.html","th","Composition of linked stir-fry concentrate 900g","지정 볶음소스의 간장·설탕·소금·식물단백·향신료 등 실제 표시를 확인했다. 이 제품에 굴이 있다고 추정하지 않았다.","Unilever Food Solutions / Knorr product manufacturer","2026-11-18"],
  thChickenProduct: ["https://www.unileverfoodsolutions.co.th/th/product/%E0%B8%9C%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B8%84%E0%B8%A3%E0%B8%9A%E0%B8%A3%E0%B8%AA-%E0%B8%A3%E0%B8%AA%E0%B9%84%E0%B8%81%E0%B9%88-%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%99%E0%B8%AD%E0%B8%A3%E0%B9%8C-%E0%B8%AD%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%A2%E0%B8%8A%E0%B8%B1%E0%B8%A7%E0%B8%A3%E0%B9%8C-800-%E0%B8%81%E0%B8%A3%E0%B8%B1%E0%B8%A1-13-TH-886827.html","th","Composition of linked Knorr Aroy Sure chicken 800g","지정 닭 조미료에 건조 닭고기와 마늘이 명시돼 있다. 함유 원료와 셀러리 가능 교차혼입 표시는 구별했다.","Unilever Food Solutions / Knorr product manufacturer","2026-11-18"],
  thSpinach: ["https://th.wikipedia.org/wiki/ผัดผักบุ้ง","th","Basic preparation only; country-specific foreign forms excluded","공심채 볶음 기본 설명의 기름·간장·굴소스·설탕을 확인했다. 미얀마 닭국물과 필리핀 돼지 반찬을 태국 음식의 재료로 옮기지 않았다.","Wikipedia contributors","2026-11-18"],
  thYamUFS: ["https://www.unileverfoodsolutions.co.th/th/recipe/ยำวุ้นเส้น-R90010118.html","th","Ingredient tables and method, including discrepancies","얌운센 소스의 마늘·고수뿌리·피시소스와 파류·채소를 읽었다. 표의 삼겹살/튀긴샬롯과 방법의 다진돼지/양파 차이는 변형 기록으로 남긴다.","Unilever Food Solutions Thai professional foodservice recipes","2026-11-18"],
  thOng: ["https://en.wikipedia.org/wiki/Nam_phrik_ong","en","Introduction and ingredient paragraph","북부 태국 돼지고기 딥의 토마토·칠리·마늘·레몬그라스·새우젓과 설탕 선택을 확인했다.","Wikipedia contributors","2026-11-18"],
  thKhae: ["https://en.wikipedia.org/wiki/Kaeng_khae","en","Introduction, meat and plant ingredients","북부 태국 잎·채소 카레의 닭·소·생선·개구리·달팽이 변형을 확인했다. 모든 동물을 한 필수 조합으로 만들지 않는다.","Wikipedia contributors","2026-11-18"],
  thKhaePayap: ["https://library.payap.ac.th/ntic/info/อาหารพื้นเมือง","th","Kaeng khae section only, ingredient list and method","파얍대 북부지역 정보센터의 닭 카레 배합에서 마늘·샬롯·발효생선·새우젓·향신료를 확인했다. 지역자료의 명명된 배합이며 전국 표준이나 임상 검증이 아니다.","Payap University Library, Northern Thai Information Center regional recipe collection","2026-11-18"],
  thHang: ["https://en.wikipedia.org/wiki/Kaeng_hang_le","en","Ingredients/preparation, meat substitutions and named Thai variants","항레 카레의 돼지·닭·소·생선 대체와 지역별 페이스트·향신료 차이를 읽었다. 미얀마 별도 카레와 남은 카레로 만드는 다른 요리를 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  thKhua: ["https://en.wikipedia.org/wiki/Khua_kling","en","Introduction","태국 남부의 고기와 레드커리 페이스트 볶음이라는 정체성을 확인했다.","Wikipedia contributors","2026-11-18"],
  thKhuaTh: ["https://th.wikipedia.org/wiki/คั่วกลิ้ง","th","Introduction and curry paste components","태국어 개별 원문의 마늘·새우젓·갈랑갈·강황·후추·칠리를 확인했다.","Wikipedia contributors","2026-11-18"],
  thKhuaMahidol: ["https://inmu.mahidol.ac.th/gallery/inmucooking/South_food/คั่วกลิ้งหมู.html","th","Readable explanatory text on animal alternatives; image tables not used","마히돌 영양연구소 설명에서 돼지·소·닭 대안을 읽었다. 이미지 조리표는 판독 근거로 사용하지 않았고 건강 주장은 채택하지 않았다.","Mahidol University Institute of Nutrition, INMU Cooking","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D690",
    name: "Ho mok (Thai steamed curry)",
    scope: "태국 호목 찜카레의 생선·닭 및 명명된 채소 변형",
    country: "영·태국어의 태국 호목 정의를 대조했다. 역사 절의 AI 경고를 분리했다.",
    limits: "버섯·채소 중심 형태도 있어 생선·닭·달걀을 모든 호목의 필수로 하지 않는다. 종이 없는 고기와 칠리소스의 전체 원료는 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("thMok", "Thai definition, introduction", ["coconut cream","chili sauce","egg"], [["fish","생선"],["chicken","닭고기"]]),
      group("thMokTh", "Ingredients and Thai regional variants", [], [["meat","고기(종 미상)"],["vegetables","채소"],["coconut milk","코코넛밀크"],["salt","소금"],["fish sauce","생선소스"],["fermented fish","발효생선"],["scallion","파"],["lemon basil","레몬바질"],["coriander","고수"],["bamboo shoots","죽순"],["fish roe","생선알"],["banana blossom","바나나꽃"],["red ant eggs","붉은개미알"],["mushrooms","버섯"],["tadpoles","올챙이"],["dried bird chili","말린 쥐똥고추"],["shallot","샬롯"],["lemongrass","레몬그라스"],["kaffir lime leaves","마크루트라임잎"],["fingerroot","핑거루트"],["galangal","갈랑갈"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","fish"],["E005","possible","chicken"],["P001 P002","unknown","meat"],["P008","possible","shallot"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D691",
    name: "Nam ngiao",
    scope: "북부 태국 남응이아오의 문헌상 선지 필수 대안",
    country: "샨·미얀마·중국과 공유하는 문화권 중 현재 태국 목적지 연결을 확인했다.",
    limits: "닭 선지 또는 돼지 선지는 문헌의 필수 대안이며 어느 하나를 단독 필수로 하지 않는다. 곁들이는 돼지껍질은 국수 자체의 기본 성분으로 세지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thNgiao", "Ingredients", ["noodles","tomato","garlic","fermented soybean","shrimp paste","Bombax flower cores","chicken blood cake","pork blood cake"], [["beef","소고기"],["pork","돼지고기"],["fermented rice vermicelli","발효 쌀국수"],["dried chili","말린 고추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","required_any_of","chicken blood cake","pork blood cake"],["P001","possible","pork blood cake"],["P002","possible","beef"],["P003","possible","shrimp paste"],["P008","core","garlic"]],
    unknown: "",
    presence: {"garlic":"core"},
    promote: ["chicken blood cake","pork blood cake"],
    requiredAlternatives: [{"groupId":"R41_EXPR_B_WP_D691_G01","names":["chicken blood cake","pork blood cake"],"expected":{"operator":"OR","required":null,"exhaustive":false},"sourceKey":"thNgiao","reason":"Ingredients의 main ingredient/as well as diced curdled chicken or pork blood cake를 새로 읽어 이 서술 범위의 필수 대안으로 한정한다. 선지 종을 단독 필수로 바꾸지 않는다."}]
  }),
  makeFood({
    id: "WP_D692",
    name: "Khanom buang",
    scope: "태국 카놈브앙의 옛 기본형·달걀형·왕실 새우/돼지 고명형",
    country: "태국어와 영어 개별 음식의 태국 문화권을 대조했다.",
    limits: "옛 코코넛 쌀껍질은 무달걀형이며 현대 크림의 유래는 미상이다. 수안수난타 돼지 고명을 모든 카놈브앙의 필수로 확장하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thBuang", "Toppings", ["pancake shell","meringue","shredded coconut","egg yolk strips","scallion"]),
      group("thBuangTh", "Traditional and royal Thai forms", [], [["rice flour","쌀가루"],["egg yolk","달걀노른자"],["limewater","석회수"],["palm sugar","야자당"],["coconut milk","코코넛밀크"],["salt","소금"],["river prawn","민물새우"],["pepper","후추"],["coriander","고수"],["prawn fat","새우 지방"],["sugar","설탕"],["fish sauce","생선소스"],["candied winter melon","동아 당절임"],["dried persimmon","곶감"],["cream","크림(유래 미상)"],["minced pork","다진 돼지고기"],["garlic","마늘"],["coriander root","고수뿌리"],["chili","고추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","minced pork"],["P003","possible","river prawn"],["P008","possible","scallion"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D693",
    name: "Khanom tom",
    scope: "태국 카놈톰 코코넛 찹쌀떡과 대학·지역 공동개발 먹물형",
    country: "백과의 태국 중부 정체성과 수안두싯 기본형, 라차몽콘 대학의 명명된 지역 개발형을 확인했다.",
    limits: "먹물형은 새 지역 조리 개발 사례이며 일반적인 기본형·전국의 일상 식사라는 뜻이 아니다. 먹물은 가능형으로만 반영하고 부재 인증은 하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thTom", "Introduction and central Thai form", ["glutinous rice flour","caramelized shredded coconut","shredded coconut","coconut milk"]),
      group("thTomDusit", "Ingredient paragraph", [], [["palmyra sugar","팔미라당"]]),
      group("thTomInk", "Printed page 67 / PDF page 68; visually read ingredient table", [], [["squid ink","오징어먹물"],["pandan leaves","판단잎"],["rice flour","쌀가루"],["coconut sugar","코코넛설탕"],["water","물"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","squid ink"]],
    unknown: "E005 P001 P002 P008"
  }),
  makeFood({
    id: "WP_D694",
    name: "Phat phak ruam",
    scope: "태국 혼합채소 볶음의 굴소스형 및 전문 조리팀 닭조미료형",
    country: "태국 음식 목록 해당 행과 태국 외식 조리팀의 이름 일치를 확인했다.",
    limits: "일반 육수의 동물종과 굴소스 제품은 미상이다. 지정 볶음소스 자체에는 굴 표시가 없어 굴을 만들어 넣지 않는다. 지정 닭분말의 건조 닭고기와 가능 교차혼입을 구별한다.",
    readDate: "2026-11-18",
    groups: [
      group("thVegList", "Phat phak ruam row", ["mixed vegetables","oyster sauce"]),
      group("thVegUFS", "Ingredients and linked products", [], [["gai lan","카이란"],["broccoli","브로콜리"],["baby corn","미니옥수수수"],["carrot","당근"],["napa cabbage","배추"],["garlic","마늘"],["stir-fry concentrate","지정 볶음용 농축소스"],["chicken seasoning powder","지정 닭 조미료"],["stock","육수(동물종 미상)"],["vegetable oil","식물유"]]),
      group("thChickenProduct", "Exact chicken powder composition", [], [["dehydrated chicken","건조 닭고기"],["MSG","글루탐산나트륨"],["INS635","증미제 INS635"],["iodized salt","요오드첨가소금"],["sugar","설탕"],["tapioca starch","타피오카전분"],["garlic powder","마늘가루"],["fried garlic","튀긴 마늘"],["soy powder","대두가루"],["pepper","후추"],["hydrolyzed vegetable protein","가수분해 식물단백"],["fried garlic oil","튀긴 마늘기름"],["natural flavourings","천연향료"],["wheat","밀 함유 표시"],["soybean","대두 함유 표시"],["sulphites","아황산 함유 표시"]]),
      group("thSauceProduct", "Exact stir-fry concentrate composition", [], [["light soy sauce","생간장"],["vinegar","식초"],["spices","향신료"],["INS330","구연산 INS330"],["INS415","잔탄검 INS415"],["INS508","염화칼륨 INS508"],["INS1442","변성전분 INS1442"],["INS150c","카라멜색소 INS150c"],["disodium ribonucleotides","리보뉴클레오티드이나트륨"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","dehydrated chicken"],["P001 P002","unknown","stock"],["P003","unknown","oyster sauce"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D695",
    name: "Pak boong fai daeng",
    scope: "태국 팍붕파이댕 공심채 볶음의 콩소스·굴소스 조리형",
    country: "태국 음식 목록의 정확한 행과 태국어 기본 조리 문단을 확인했다.",
    limits: "다른 나라의 닭국물·새우젓·돼지 반찬을 태국 음식에 합치지 않는다. 굴소스 제품 성분은 미확정이다. 추가 지자체 PDF는 접근 실패해 채택하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thVegList", "Pak boong fai daeng row", ["water spinach","yellow bean sauce","garlic","chili"]),
      group("thSpinach", "Basic preparation before country-specific variants", [], [["oil","조리유"],["soy sauce","간장"],["oyster sauce","굴소스"],["sugar","설탕"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","unknown","oyster sauce"],["P008","core","garlic"]],
    unknown: "E005 P001 P002",
    presence: {"garlic":"core"}
  }),
  makeFood({
    id: "WP_D696",
    name: "Yam wun sen",
    scope: "태국 얌운센의 다진 닭/돼지 필수 대안과 해산물 선택형",
    country: "목록의 정확한 얌운센 행 및 전문 조리팀의 같은 음식 배합을 대조했다.",
    limits: "기존 필수 대안·가능 해산물 판정을 보존했다. 전문 조리표와 방법에서 돼지 부위·파류가 다르므로 하나의 필수 배합으로 합치지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thVegList", "Yam wun sen row", ["glass noodles","squid","prawn","cloud ear fungus","minced chicken","minced pork"]),
      group("thYamUFS", "Ingredients and method; differing forms retained", [], [["garlic","마늘"],["red chili","홍고추"],["coriander root","고수뿌리"],["fish sauce","생선소스"],["lime powder","라임분말"],["chicken seasoning powder","닭 조미료"],["sugar","설탕"],["pork belly","돼지삼겹살"],["white wood ear","흰목이버섯"],["fried shallot","튀긴 샬롯"],["onion","양파"],["scallion","파"],["celery","셀러리"],["tomato","토마토"],["roasted peanut","볶은 땅콩"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","required_any_of","minced chicken","minced pork"],["P001","possible","minced pork"],["P003","possible","squid","prawn"],["P008","possible","garlic"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D1124",
    name: "Nam phrik ong",
    scope: "북부 태국 남프릭옹 다진 돼지고기 딥",
    country: "개별 백과의 북부 태국 음식과 조리 문단을 확인했다.",
    limits: "고기 딥과 곁들여 먹는 채소는 구분한다. 선택 양념을 모든 배합의 필수로 바꾸지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thOng", "Ingredients", ["ground pork","chili paste","dried chili","garlic","lemongrass","shrimp paste","tomato"], [["salt","소금"],["sugar","설탕"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","ground pork"],["P003","possible","shrimp paste"],["P008","possible","garlic"]],
    unknown: "P002",
    presence: {"ground pork":"core"}
  }),
  makeFood({
    id: "WP_D1125",
    name: "Kaeng khae",
    scope: "북부 태국 깽캐 잎채소 카레와 동물성 변형",
    country: "개별 백과와 북부지역 대학 자료의 깽캐 절만 대조했다.",
    limits: "동물 대안과 계절 채소를 구분한다. 대학 지역자료에 있는 특정 배합은 전국의 필수 배합이 아니며 지역 식물명이 불명확한 경우 원어를 보존한다.",
    readDate: "2026-11-18",
    groups: [
      group("thKhae", "Introduction and ingredients", ["Piper sarmentosum leaves","eggplants","bamboo shoots","mushrooms","chicken","beef","dried fish","vegetables","herbs"], [["frog","개구리"],["snail","달팽이"],["Lao coriander","라오고수"],["cha-om","차옴"],["Acmella oleracea leaves","아크멜라잎"],["Bombax flower cores","목면꽃심"],["Sesbania grandiflora flowers","세스바니아꽃"],["ivy gourd leaves","아이비고드잎"],["pea eggplant","완두가지"],["chili","고추"]]),
      group("thKhaePayap", "Kaeng khae section only", [], [["culantro","쿨란트로"],["phak khi hut","ผักขี้หูด(지역 채소명)"],["chili leaves","고춧잎"],["luffa","수세미"],["young coconut shoot","어린 코코넛순"],["yardlong bean","줄콩"],["oil","조리유"],["roasted rice","볶은쌀"],["dried chili","말린 고추"],["garlic","마늘"],["fermented fish","발효생선"],["salt","소금"],["lemongrass","레몬그라스"],["shallot","샬롯"],["shrimp paste","새우젓"],["galangal","갈랑갈"],["coriander seed","고수씨"],["makhwaen","마크웬 향신료"],["ginger","생강"],["turmeric","강황"],["holy basil","홀리바질"],["pumpkin shoots","호박순"],["winged bean","날개콩"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P002","possible","beef"],["P003","possible","dried fish"],["P008","possible","garlic"]],
    unknown: "P001"
  }),
  makeFood({
    id: "WP_D1126",
    name: "Kaeng hang le",
    scope: "태국 항레 카레의 돼지형과 닭·소·생선 대체형",
    country: "북부 태국 음식 정체성과 해당 재료·지역 변형 절을 확인했다.",
    limits: "원문이 동물 대체를 명시하므로 돼지고기를 모든 항레 카레의 필수로 유지하지 않는다. 메홍손은 페이스트 대신 향신채 기반이며 별도 요리 깽호는 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thHang", "Ingredients, substitutions and Thai regional variants", ["pork","curry paste","masala spice mix","black soy sauce","fish sauce","ginger","garlic","shallots","peanuts"], [["lemongrass","레몬그라스"],["galangal","갈랑갈"],["shrimp paste","새우젓"],["dried chili","말린 고추"],["salt","소금"],["pickled garlic","마늘절임"],["santol","산톨"],["chicken","닭고기"],["beef","소고기"],["fish","생선"],["long pepper","필발"],["nutmeg","육두구"],["clove","정향"],["camphor seeds","캄퍼씨(원문 표현)"],["black pepper","흑후추"],["mace","메이스"],["fennel","회향"],["cumin","커민"],["fenugreek","호로파"],["dried garlic","말린 마늘"],["cinnamon","계피"],["coriander seed","고수씨"],["cubeb","큐베브"],["dried ginger","말린 생강"],["bay leaf","월계수잎"],["turmeric","강황"],["white sesame seed","흰깨"],["mustard seed","겨자씨"],["asparagus bean","줄콩"],["eggplant","가지"],["fresh chili","생고추"],["pickled bamboo shoot","절인 죽순"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","fish"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"pork":"variant_only","curry paste":"variant_only"}
  }),
  makeFood({
    id: "WP_D1127",
    name: "Khua kling",
    scope: "태국 남부 쿠아클링 고기 카레 볶음",
    country: "영·태국어의 태국 남부 음식 정체성과 마히돌 전문 조리 설명을 대조했다.",
    limits: "종을 밝히지 않은 고기를 임의로 돼지로 해석하지 않는다. 돼지·소·닭 대안은 기관 설명의 가능형이며 전체 레시피 이미지 표는 판독 완료로 세지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thKhua", "Introduction", ["meat","Southern Thai red curry paste"]),
      group("thKhuaTh", "Curry paste components", [], [["black pepper","흑후추"],["dried chili","말린 고추"],["garlic","마늘"],["galangal","갈랑갈"],["lemongrass","레몬그라스"],["kaffir lime peel","마크루트라임 껍질"],["turmeric","강황"],["shrimp paste","새우젓"]]),
      group("thKhuaMahidol", "Readable animal-alternative paragraph", [], [["pork","돼지고기"],["beef","소고기"],["chicken","닭고기"]])
    ],
    predicates: [["E001 E002 E003 E004","core","meat"],["E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","shrimp paste"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"meat":"core"}
  })
];
