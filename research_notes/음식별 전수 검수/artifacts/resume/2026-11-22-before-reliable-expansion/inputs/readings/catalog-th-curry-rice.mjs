import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  thTomYum: ["https://en.wikipedia.org/wiki/Tom_yum","en","Introduction, preparation, selected types","태국 똠얌의 맑은형·크림형과 새우·돼지·닭·해산물, 닭국물·물·코코넛밀크 대안, 새우·샬롯·마늘 페이스트, 무가당 연유를 확인했다.","Wikipedia contributors","2026-11-18"],
  thSoi: ["https://en.wikipedia.org/wiki/Khao_soi","en","Northern Thai version only","현재 항목은 북부 태국의 달걀면·코코넛 카레형이다. 흔한 닭·소고기형과 파류 고명만 연결하며 라오·샨 맑은국물은 이 항목으로 옮기지 않는다.","Wikipedia contributors","2026-11-18"],
  thSee: ["https://en.wikipedia.org/wiki/Pad_see_ew","en","Introduction, ingredients and noodles variants","태국 팟시유의 간장·마늘·달걀·카이란과 두부·돼지·닭·소·새우·해산물 선택을 확인했다. 얇은 쌀면·남부 달걀면도 변형이다.","Wikipedia contributors","2026-11-18"],
  thKha: ["https://en.wikipedia.org/wiki/Tom_kha_kai","en","Chicken soup ingredients and named alternatives","수록 이름의 닭 코코넛·갈랑갈 수프를 확인했다. 돼지·두부·해산물 똠카는 서로 다른 명명형이어서 이 닭형의 필수로 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  thGreen: ["https://en.wikipedia.org/wiki/Green_curry","en","Ingredients and cooking method","태국 중부 카레의 생선·육류, 가지·바질과 전통 페이스트의 새우젓·샬롯·마늘·향신료를 읽었다. 배합이 고정되지 않는다는 설명을 보존한다.","Wikipedia contributors","2026-11-18"],
  thGreenTh: ["https://th.wikipedia.org/wiki/แกงเขียวหวาน","th","Introduction and infobox","태국어 원문의 닭·돼지·생선 대안과 코코넛밀크 대신 무가당 연유를 쓰는 표시를 확인했다. 일반 เนื้อ의 동물종은 확정하지 않았다.","Wikipedia contributors","2026-11-18"],
  thFried: ["https://en.wikipedia.org/wiki/Thai_fried_rice","en","Description, serving and named variants","태국 자스민 볶음밥의 달걀·파류·생선소스와 돼지·닭·새우·게, 채식형 및 지역 양념을 구분했다. 식사 반찬과 볶아 넣는 재료를 분리했다.","Wikipedia contributors","2026-11-18"],
  thKrok: ["https://en.wikipedia.org/wiki/Khanom_khrok","en","Introduction and overview","태국 코코넛 쌀부침의 쌀가루·설탕·코코넛밀크 및 파·옥수수·토란·판단·추가전분·식용유를 확인했다. 유사 외국 음식의 동물성 재료는 전파하지 않는다.","Wikipedia contributors","2026-11-18"],
  thChan: ["https://en.wikipedia.org/wiki/Khanom_chan","en","Introduction and description","태국 층떡의 타피오카·쌀가루·코코넛밀크·판단을 확인했다. 상충하는 기원 서술에서 특정 국가의 단독 발명은 확정하지 않았다.","Wikipedia contributors","2026-11-18"],
  thMiang: ["https://en.wikipedia.org/wiki/Miang_kham","en","Ingredients, Thai syrup and Thai variants","태국 미앙캄의 잎·코코넛·파류·생강·라임·견과·말린새우, 생선소스 시럽 및 생선형을 읽었다. 라오스 별도 밥풀형은 합치지 않았다.","Wikipedia contributors","2026-11-18"],
  thPa: ["https://en.wikipedia.org/wiki/Kaeng_pa","en","Introduction and composition","태국 정글카레의 멧돼지·돼지·닭과 마늘·허브를 확인했다. 대체로 코코넛밀크가 없지만 포함하는 변형도 있다는 문장을 보존했다.","Wikipedia contributors","2026-11-18"],
  thPaTh: ["https://th.wikipedia.org/wiki/แกงป่า","th","Historical named recipe and regional diversity","태국어에 명시된 메기형과 펫차부리 새우젓, 수판부리 샬롯·지역 향신료를 대조했다. 역사 재현을 현재 전국의 표준으로 단정하지 않았다.","Wikipedia contributors","2026-11-18"],
  thTai: ["https://en.wikipedia.org/wiki/Kaeng_tai_pla","en","Introduction, history and ingredients","태국 남부 발효 생선내장 카레의 생선·새우·새우젓·채소·샬롯·마늘·향신료를 읽었다. 과거 채소 없는형과 물/코코넛밀크 변형도 구분했다.","Wikipedia contributors","2026-11-18"],
  thSoiUFS: ["https://www.unileverfoodsolutions.co.th/th/recipe/ข้าวซอยไก่-R0070502.html","th","Ingredient table, named pork-seasoning link and method","닭 카오소이 조리표에 생선소스·파·고수·생강·커리분과 지정 돼지맛 조미료가 있다. 종교적 기원을 성분 부재로 해석하지 않는다.","Unilever Food Solutions 태국 전문 외식 조리팀","2026-11-18"],
  thPorkPowder: ["https://www.unileverfoodsolutions.co.th/th/product/%E0%B8%9C%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B8%A3%E0%B8%AA-%E0%B8%A3%E0%B8%AA%E0%B8%AB%E0%B8%A1%E0%B8%B9-%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%99%E0%B8%AD%E0%B8%A3%E0%B9%8C-%E0%B8%AD%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%A2%E0%B8%8A%E0%B8%B1%E0%B8%A7%E0%B8%A3%E0%B9%8C-800-%E0%B8%81%E0%B8%A3%E0%B8%B1%E0%B8%A1-13-TH-886828.html","th","Composition of recipe-linked Knorr Aroy Sure pork seasoning 800g","지정 800g 조미료에 건조 돼지고기와 튀긴 마늘, 전분·식물성 단백가수분해물·팜유·향료가 명시돼 있다. 밀·대두·아황산은 함유, 셀러리는 가능 교차혼입으로 구별한다.","Unilever Food Solutions / Knorr 지정 제품 제조사","2026-11-18"],
  thKhaUFS: ["https://www.unileverfoodsolutions.co.th/th/recipe/ต้มข่าไก่-R0073542.html","th","Ingredient table and steps; one unreadable field excluded","닭 똠카의 샬롯·고수뿌리·생선소스·육수·라임분·닭조미료·칠리페이스트기름을 확인했다. 물음표로 깨진 재료 한 칸은 미해결이며 그 이름을 추측하지 않았다.","Unilever Food Solutions 태국 전문 외식 조리팀","2026-11-18"],
  thKhaUni: ["https://arit.kpru.ac.th/ap2/local/index.php?code_db=610008&code_type=01&nu=pages&page_id=2591","th","Ingredient list, method and Mahidol attribution","국립 라차팟대 지역자료의 닭 똠카 배합을 확인했다. 마히돌 영양연구소 조리자·연구자 이름이 명시돼 있으며 식이 적합성이나 건강 주장은 가져오지 않았다.","Kamphaeng Phet Rajabhat University 지역자료; Mahidol 영양연구소 공개 조리자료 재수록","2026-11-18"],
  thChanUni: ["https://arit.kpru.ac.th/ap2/local/?code_db=610008&code_type=01&nu=pages&page_id=585","th","Named recipe and attribution","층떡의 설탕·재스민물·녹두전분·타카오야이몸 전분·판단·팬의 기름을 확인했다. 대학 자료가 외부 조리웹을 재수록한 것이며 자체 검증된 완전 레시피로 과장하지 않는다.","Kamphaeng Phet Rajabhat University 지역자료; ezythaicooking 재수록임을 표시","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D028",
    name: "Tom yum",
    scope: "태국 똠얌의 맑은·크림형과 명명된 육류·해산물 변형",
    country: "개별 백과의 태국 수프군과 조리 절을 확인했다. 기원의 상충하는 설은 확정하지 않는다.",
    limits: "일반 육수의 동물종은 미상이다. 코코넛밀크와 무가당 연유는 다른 성분이며 물·채소 중심 변형까지 고기를 필수로 정하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thTomYum", "Preparation and selected types", ["broth","lemongrass","makrut lime leaves","galangal","lime juice","fish sauce","chili peppers","shrimp","pork","chicken","seafood"], [["water","물"],["coconut milk","코코넛밀크"],["chicken broth","닭육수"],["straw mushrooms","풀버섯"],["oyster mushrooms","느타리버섯"],["fish","생선"],["nam phrik phao","남프릭파오"],["shallot","샬롯"],["garlic","마늘"],["evaporated milk","무가당 연유"],["coriander leaves","고수잎"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","unknown","broth"],["P003","possible","shrimp"],["P008","possible","garlic"]],
    unknown: "",
    promote: ["pork","shrimp"]
  }),
  makeFood({
    id: "WP_D031",
    name: "Northern Thai khao soi",
    scope: "북부 태국의 달걀면·코코넛 카레 카오소이와 닭 조리형",
    country: "현재 명명 범위가 북부 태국임을 원문의 Versions 절과 전문 조리표로 대조했다.",
    limits: "라오스·샨의 맑은 국물형은 별도다. 역사적 할랄 기원은 현재 모든 음식의 돼지 원료 부재를 보증하지 않는다. 지정 돼지 조미료를 쓰는 닭 배합은 가능형으로 기록했다.",
    readDate: "2026-11-18",
    groups: [
      group("thSoi", "Northern Thai version only", ["egg noodles","pickled mustard greens","shallots","lime","chillies fried in oil","meat","coconut milk"], [["chicken","닭고기"],["beef","소고기"]]),
      group("thSoiUFS", "Ingredient tables and linked product", [], [["vegetable oil","식물유"],["red curry paste","레드커리 페이스트"],["curry powder","커리분"],["coriander root","고수뿌리"],["ginger","생강"],["palm sugar","야자당"],["fish sauce","생선소스"],["pork seasoning powder","지정 돼지맛 조미료"],["scallion","파"],["cilantro","고수"]]),
      group("thPorkPowder", "Exact 800g seasoning composition", [], [["dehydrated pork","건조 돼지고기"],["fried garlic","튀긴 마늘"],["MSG","글루탐산나트륨"],["maltodextrin","말토덱스트린"],["INS635","증미제 INS635"],["INS150a","카라멜색소 INS150a"],["citric acid","구연산"],["iodized salt","요오드첨가소금"],["sugar","설탕"],["tapioca starch","타피오카전분"],["hydrolyzed vegetable protein","가수분해 식물단백"],["palm oil","팜유"],["spices","향신료"],["natural flavourings","천연향료"],["wheat","밀 함유 표시"],["soybean","대두 함유 표시"],["sulphites","아황산 함유 표시"]])
    ],
    predicates: [["E001 E002 E003 E004","core","meat"],["E005","possible","chicken"],["P001","possible","dehydrated pork"],["P002","possible","beef"],["P003","possible","fish sauce"],["P008","possible","shallots"]],
    unknown: "",
    presence: {"meat":"core"}
  }),
  makeFood({
    id: "WP_D221",
    name: "Pad see ew",
    scope: "태국 팟시유의 쌀면·달걀면과 두부·육류 대안",
    country: "개별 백과의 태국 음식 정체성과 Ingredients 절을 확인했다.",
    limits: "두부와 여러 고기를 대안으로 기록하며 어느 육류 하나를 필수로 만들지 않는다. 달걀·마늘을 쓰는 명명된 본문 배합이며 실제 업소의 제거 요청 수용 여부는 미확인이다.",
    readDate: "2026-11-18",
    groups: [
      group("thSee", "Ingredients and regional noodle variants", ["broad rice noodles","light soy sauce","dark soy sauce","garlic","gai lan","egg","tofu","meat","seafood"], [["pork","돼지고기"],["chicken","닭고기"],["beef","소고기"],["shrimp","새우"],["white pepper","흰후추"],["thin rice noodles","가는 쌀국수"],["egg noodles","달걀면"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","shrimp"],["P008","core","garlic"]],
    unknown: "",
    presence: {"egg":"core","garlic":"core"}
  }),
  makeFood({
    id: "WP_D223",
    name: "Tom kha kai",
    scope: "태국 닭고기 똠카까이와 대학·외식 조리팀 배합",
    country: "닭을 뜻하는 명명형을 백과와 태국 공공 대학 조리자료로 대조했다.",
    limits: "다른 이름의 돼지 똠카를 닭형에 합치지 않았다. 외식 조리표의 육수 종·조미료 전체 원료와 깨진 한 재료명은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("thKha", "Chicken ingredients only", ["chicken","coconut milk","galangal","lemongrass","lime leaves","mushrooms","fish sauce","lime juice"], [["Thai chili","태국 고추"],["cilantro","고수"],["ginger","생강"],["fried chili","튀긴 고추"]]),
      group("thKhaUni", "Ingredient table and attributed recipe", [], [["straw mushroom","풀버섯"]]),
      group("thKhaUFS", "Readable named ingredients and steps", [], [["shallot","샬롯"],["coriander root","고수뿌리"],["stock","육수(동물종 미상)"],["lime seasoning powder","지정 라임맛 분말"],["sugar","설탕"],["chicken seasoning powder","지정 닭맛 조미료"],["nam phrik phao oil","남프릭파오 기름"],["unreadable ingredient field","원문 재료명 깨짐(미해결)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P001 P002","unknown","stock"],["P003","possible","fish sauce"],["P008","possible","shallot"]],
    unknown: "",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP_D224",
    name: "Green curry",
    scope: "태국 그린커리의 생선·고기·페이스트 및 연유 대체형",
    country: "영·태국어 개별 음식 원문에서 태국 중부 음식을 확인했다.",
    limits: "배합 고정이 아니라는 원문을 보존했다. 태국어의 일반 고기 표현을 소고기로 단정하지 않았고, 코코넛밀크 대체 연유는 유제품 가능성으로 기록했다.",
    readDate: "2026-11-18",
    groups: [
      group("thGreen", "Ingredients and cooking method", ["coconut milk","green chilies","curry paste","shallot","garlic","galangal","lemongrass","shrimp paste","fish sauce"], [["fish","생선"],["fish balls","생선완자"],["meat","고기(종 미상)"],["Thai eggplant","태국 가지"],["pea eggplant","완두가지"],["palm sugar","야자당"],["kaffir lime peel","마크루트라임 껍질"],["kaffir lime leaves","마크루트라임잎"],["cilantro root","고수뿌리"],["cumin seeds","커민씨"],["white peppercorns","흰후추"],["salt","소금"],["Thai basil","타이바질"],["fingerroot","핑거루트"],["white turmeric","화이트터메릭"],["holy basil","홀리바질"]]),
      group("thGreenTh", "Introduction and infobox substitution", [], [["chicken","닭고기"],["pork","돼지고기"],["evaporated milk","무가당 연유"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","shrimp paste"],["E005 P001","possible","pork"],["P002","unknown","meat"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D228",
    name: "Thai fried rice",
    scope: "태국 볶음밥의 기본 배합과 명명된 돼지·생선·채식형",
    country: "태국 중부 볶음밥과 지역 변형을 개별 백과에서 확인했다.",
    limits: "채식형이 있어 달걀·닭·생선소스를 모든 배합의 필수로 만들지 않았다. 종을 밝히지 않은 핫도그 등은 미상이며 다른 완성 소스 전체를 자동 분해하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thFried", "Introduction, serving and named variants", ["rice","egg","onion","garlic","fish sauce","tomato","chicken","shrimp","crab"], [["soy sauce","간장"],["sugar","설탕"],["salt","소금"],["chili sauce","칠리소스"],["cucumber","오이"],["lime","라임"],["green onion","파"],["coriander","고수"],["Thai chili","태국 고추"],["lime juice","라임즙"],["pork","돼지고기"],["canned fish","통조림 생선"],["sardines","정어리"],["mackerel","고등어"],["pork cracklings","돼지기름 튀김"],["fermented pork sausage","발효 돼지소시지"],["bacon","베이컨"],["basil","바질"],["Chinese olives","중국 올리브"],["pineapple","파인애플"],["raisins","건포도"],["cashew nuts","캐슈넛"],["green curry paste","그린커리 페이스트"],["nam phrik long ruea","남프릭롱르아"],["dark soy sauce","노간장"],["fermented bean curd","발효두부"],["hot dogs","핫도그(동물종 미상)"],["ketchup","케첩"],["shrimp paste","새우젓"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","unknown","hot dogs"],["P003","possible","shrimp"],["P008","possible","garlic"]],
    unknown: "",
    promote: ["shrimp"]
  }),
  makeFood({
    id: "WP_D230",
    name: "Khanom krok",
    scope: "태국 카놈크록 코코넛 쌀부침과 토핑",
    country: "개별 백과에서 태국 음식과 Overview의 추가 성분을 확인했다.",
    limits: "코코넛밀크를 우유로 분류하지 않는다. 다른 나라의 유사 부침에 든 재료도 옮기지 않았다. 보완 대학 페이지는 열기 실패해 채택하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thKrok", "Introduction and overview", ["rice flour","sugar","coconut milk"], [["tapioca flour","타피오카가루"],["arrowroot flour","애로루트가루"],["white rice","흰쌀"],["shredded coconut","간 코코넛"],["peanut oil","땅콩유"],["corn oil","옥수수유"],["green onions","파"],["corn","옥수수"],["taro","토란"],["pandan essence","판단 향료"],["cilantro","고수"]])
    ],
    predicates: [["P008","possible","green onions"]],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003"
  }),
  makeFood({
    id: "WP_D231",
    name: "Khanom chan",
    scope: "태국 카놈찬 층떡의 가루·코코넛·판단 조리형",
    country: "태국 문화권 음식임을 확인하되 기원 서술의 상충을 남겼다.",
    limits: "확인한 조리형에 없는 동물 성분을 부재로 인증하지 않는다. 대학이 외부 레시피를 재수록한 출처이며 연구용 우유 대체 실험을 일반 배합으로 채택하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thChan", "Introduction and description", ["tapioca flour","rice flour","coconut milk"], [["pandan leaf extract","판단잎 추출액"]]),
      group("thChanUni", "Published named recipe", [], [["sugar","설탕"],["jasmine-scented water","재스민 향물"],["mung bean flour","녹두전분"],["thao yai mom starch","타카오야이몸 전분"],["oil","팬용 기름"],["water","물"],["food coloring","식용색소(원료 미상)"]])
    ],
    predicates: [],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D687",
    name: "Miang kham",
    scope: "태국 미앙캄 잎쌈과 시럽·생선 변형",
    country: "개별 백과의 태국 및 라오 문화권 연결 중 현재 태국 음식 범위를 확인했다.",
    limits: "견과와 잎 종류는 대안이고 파류·말린새우를 쓰는 문서 배합을 기록했다. 라오스의 별도 찹쌀풀형은 이 항목으로 전파하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thMiang", "Ingredients, Thai syrup, Thai named variants", ["fresh wrapping leaves","roasted coconut","shallot","garlic","ginger","lime","dried shrimp","fish sauce"], [["bird eye chili","쥐똥고추"],["peanut","땅콩"],["cashew nut","캐슈넛"],["palm syrup","야자당시럽"],["sugar cane syrup","사탕수수시럽"],["lemongrass","레몬그라스"],["galangal","갈랑갈"],["fried fish","튀긴 생선"],["lotus petal","연꽃잎"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","dried shrimp"],["P008","core","shallot"]],
    unknown: "E005 P001 P002",
    presence: {"dried shrimp":"core","shallot":"core"}
  }),
  makeFood({
    id: "WP_D688",
    name: "Kaeng pa",
    scope: "태국 정글카레의 육류형과 명명된 지역·생선형",
    country: "영·태국어 개별 원문을 대조했다.",
    limits: "전통적으로 코코넛밀크가 없다는 일반화와 역사적 포함형을 구분했다. 서로 다른 지역 향신료를 모두 필수로 묶지 않았고 정확한 종을 읽지 못한 지역 식물명은 원어로 보존했다.",
    readDate: "2026-11-18",
    groups: [
      group("thPa", "Introduction and composition", ["kaffir lime leaf","lemongrass","galangal","garlic","pea eggplant","coconut milk"], [["pork","돼지고기"],["chicken","닭고기"],["wild boar","멧돼지"],["kaffir lime peel","마크루트라임 껍질"],["green peppercorns","풋후추"],["chili","고추"]]),
      group("thPaTh", "Historical catfish recipe and regional diversity", [], [["catfish","메기"],["shrimp paste","새우젓"],["shallot","샬롯"],["fingerroot","핑거루트"],["holy basil","홀리바질"],["cumin","커민"],["coriander seed","고수씨"],["star anise","팔각"],["clove","정향"],["cassumunar ginger","플라이 생강"],["dried ginger","말린 생강"],["krathue","กระทือ(지역 식물명)"],["aromatic ginger","뻐러홈 향생강"],["reo hom","เร่วหอม(지역 식물명)"],["cardamom shoots","카르다몸 새순"],["cardamom pods","카르다몸 열매"],["culantro","쿨란트로"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","catfish"],["P008","possible","garlic"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D689",
    name: "Kaeng tai pla",
    scope: "태국 남부 생선내장 카레와 채소·새우 변형",
    country: "개별 백과에서 파탈룽을 포함한 태국 남부 음식으로 확인했다.",
    limits: "담수 메기·가물치도 해산물 제외 옵션의 생선 범위에 포함한다. 채소 없는 역사형과 코코넛밀크 대체형을 구분하며 순위·건강 설명은 판정 근거로 사용하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thTai", "Introduction, history and ingredients", ["fish","fermented fish entrails sauce","vegetables"], [["catfish","메기"],["snakehead fish","가물치"],["salt","소금"],["prawns","새우"],["coconut milk","코코넛밀크"],["water","물"],["bamboo shoots","죽순"],["eggplant","가지"],["pea eggplant","완두가지"],["yardlong beans","줄콩"],["chili","고추"],["petai","프타이콩"],["baby corn","미니옥수수"],["pumpkin","호박"],["potato","감자"],["shrimp paste","새우젓"],["turmeric","강황"],["lesser galangal","소갈랑갈"],["lemongrass","레몬그라스"],["kaffir lime zest","마크루트라임 껍질"],["kaffir lime leaves","마크루트라임잎"],["shallot","샬롯"],["garlic","마늘"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish"],["P008","possible","garlic"]],
    unknown: "E005 P001 P002",
    presence: {"fish":"core"}
  })
];
