import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  thPadThai: ["https://en.wikipedia.org/wiki/Pad_thai","en","Introduction and Ingredients only","대표 배합과 생선소스·새우를 바꾸는 채식형, 선택 고명·고기를 구별했다. 기원 논쟁과 순위는 판정에 사용하지 않는다.","Wikipedia contributors","2026-11-18"],
  thNasiGoreng: ["https://en.wikipedia.org/wiki/Nasi_goreng","en","Introduction, culinary profile, seasonings and country variations","여섯 기존 목적지의 지역 설명과 달걀·육류·해산물·양념을 읽었다. 네덜란드 돼지고기·버터형도 별도로 기록한다.","Wikipedia contributors","2026-11-18"],
  thNasiLemak: ["https://en.wikipedia.org/wiki/Nasi_lemak","en","Traditional accompaniment, Malaysia and Indonesian variants","세 문화권 연결과 선택 반찬을 확인했다. 채식 대체형과 말레이시아 중국계 돼지고기형을 구별했다.","Wikipedia contributors","2026-11-18"],
  thRotiCanai: ["https://en.wikipedia.org/wiki/Roti_canai","en","Preparation and country-specific fillings/serving","반죽의 지방·기와 연유, 달걀·과일·치즈 소 및 곁들임 카레를 구별했다. 다른 로티 종류와 같은 반죽이라는 사실만으로 모두 한 배합에 섞지 않는다.","Wikipedia contributors","2026-11-18"],
  thHainanRice: ["https://en.wikipedia.org/wiki/Hainanese_chicken_rice","en","Identity, Malaysia, Singapore, Thailand and Vietnam paragraphs","다섯 기존 문화권 연결과 닭·닭지방·육수, 나라별 소스·고명을 읽었다. 닭 사료와 별도 원창닭 역사 재료는 전용하지 않는다.","Wikipedia contributors","2026-11-18"],
  thSourCurry: ["https://en.wikipedia.org/wiki/Kaeng_som","en","Preparation and Thai/Malaysian variants only","태국·말레이시아 생선 또는 새우형을 읽었다. 라오스 돼지고기형은 별도 국가 조리형이라 이 범위에 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  thLarb: ["https://en.wikipedia.org/wiki/Larb","en","Lao and Lanna preparations; named subtypes","라오스·태국의 고기·생선·버섯 대안과 양념·선지·내장 변형을 읽었다. 생식 위험 문단을 식이옵션 판정 근거로 전용하지 않는다.","Wikipedia contributors","2026-11-18"],
  thSateId: ["https://id.wikipedia.org/wiki/Satai","id","Definition, recipe321–323, selected Indonesian variants335–384","육류·해산물·템페형과 소스·채소 곁들임을 읽었다. 꼬치의 나무·숯은 먹는 재료가 아니다.","Wikipedia contributors","2026-11-18"],
  thSateTh: ["https://th.wikipedia.org/wiki/สะเต๊ะ","th","Identity and named meats160–164","태국의 돼지·닭·소·양·염소·생선형 및 인도네시아·말레이시아·네덜란드 연결을 확인했다.","Wikipedia contributors","2026-11-18"],
  thSateLanka: ["https://en.wikipedia.org/wiki/Sri_Lankan_cuisine","en","Sate subsection298 only","사테와 땅콩·칠리 소스의 스리랑카 연결을 확인했다. 같은 절의 잘못 놓인 나시고렝 문장은 사테 사실로 쓰지 않는다.","Wikipedia contributors","2026-11-18"],
  thSateWarning: ["https://en.wikipedia.org/wiki/Satay","en","Quality warning176; excluded as ingredient authority","2026년11월 AI 작성 의심 경고를 확인했다. 이 영문판의 배합·역사 확대는 이번 판정 근거에서 제외하고 별도 언어판으로 읽었다.","Wikipedia contributors","2026-11-18"],
  thCendolTh: ["https://th.wikipedia.org/wiki/ลอดช่อง","th","Identity139–145 and ingredients149","쌀가루 디저트의 네 나라 이름 연결과 코코넛·판단·콩·얼음·선택 아이스크림을 읽었다.","Wikipedia contributors","2026-11-18"],
  thCendolId: ["https://id.wikipedia.org/wiki/Cendol","id","Ingredients167–171,191–198","쌀·훈쿠에·사고 가루, 수지잎, 발효찹쌀·잭프루트를 확인했다. 역사·최초 원산지 주장은 판정하지 않는다.","Wikipedia contributors","2026-11-18"],
  thCendolMs: ["https://ms.wikipedia.org/wiki/Cendol","ms","Ingredients164–166","말레이시아 쌀젤리·석회수·옥수수·가당 충전유 선택을 확인했다. 충전유의 제품별 원료는 미확정이다.","Wikipedia contributors","2026-11-18"],
  thCendolRiceGov: ["https://rkb.ricethailand.go.th/web/content_page.php?code=A-R9KVZC1QTX","th","Ingredient list and coconut sauce method","태국 쌀국 연구개발 부서의 로트총 배합에서 석회수·설탕·소금·재스민 물을 확인했다. 표의 일반 가루를 특정종으로 단정하지 않는다.","Thailand Rice Department, Division of Rice Research and Development","2026-11-18"],
  thCendolSesameMilk: ["https://coop.rmutt.ac.th/?wpfb_dl=207","th","PDF1–3 / printed5–7: authors, three doughs, milk sauce","공립대 식품영양학과 교수·학생과 S&P 외식서비스 공동 조리 연구의 참깨·저지방 우유형을 원문 텍스트로 읽었다. PDF 시각 캡처는 도구 오류·다운로드 시간초과로 미확보이며 수치·관능평가·건강 주장은 채택하지 않는다.","Rajamangala University of Technology Thanyaburi, Food and Nutrition / S&P catering co-op study","2026-11-18"],
  thCendolWarning: ["https://en.wikipedia.org/wiki/Cendol","en","Quality warning145; excluded as ingredient authority","현재 영문판의 AI 작성 의심 경고를 확인했다. 영문판 단독 변형·젤라틴·역사 주장은 이번 근거에 채택하지 않았다.","Wikipedia contributors","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D027",
    name: "Pad thai",
    scope: "태국 팟타이 기본형·채식형·선택 고명",
    country: "태국 기원·요리 연결을 확인했다. 기존 뉴질랜드·스페인·스위스 식사 연결은 기원과 구별해 유지한다.",
    limits: "typically와 선택 고명, 채식 대체 설명이 있어 달걀·새우·생선소스를 모든 주문의 필수로 고정하지 않는다. 기타 고기의 동물종은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("thPadThai", "Ingredients and vegetarian substitutions", ["rice noodles","shrimp","peanuts","green onions","scrambled egg","sugar","bean sprouts"], [["tofu","두부"],["tamarind juice","타마린드즙"],["palm sugar","야자당"],["coconut sugar","코코넛당"],["fish sauce","생선소스"],["dried shrimp","말린 새우"],["garlic","마늘"],["shallots","샬롯"],["red chili","붉은 고추"],["lime","라임"],["garlic chives","부추"],["preserved radish","절임무"],["banana flowers","바나나꽃"],["crab","게"],["squid","오징어"],["fish","생선"],["meat","고기(종 미상)"],["soy sauce","간장"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","shrimp"],["E005 P001 P002","unknown","meat"],["P008","possible","green onions"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D032",
    name: "Nasi goreng",
    scope: "나시고렝의 동남아·스리랑카·네덜란드 조리형",
    country: "기존 ID·MY·TH·LK·SG·NL을 본문 지역 절과 대조했다.",
    limits: "단일 고정 배합이 없다는 설명에 따라 해산물·고기·달걀·유지를 가능형으로 기록했다. 스리랑카 굴소스 제품 배합과 일반 분말육수 유래는 미확정이다. 달걀말이로 싼 형태와 볶아 넣는 달걀을 구별했다.",
    readDate: "2026-11-18",
    groups: [
      group("thNasiGoreng", "Introduction, seasoning, condiments and selected countries", ["cooked rice","sweet soy sauce","shallots","garlic","shrimp paste","tamarind","chilli","oil","margarine","egg","chicken","prawns","vegetables"], [["salt","소금"],["spring onions","파"],["turmeric","강황"],["palm sugar","야자당"],["onion","양파"],["black pepper","흑후추"],["fish sauce","생선소스"],["powdered broth","분말육수(종 미상)"],["beef","소고기"],["cucumber","오이"],["tomato","토마토"],["fried shallots","튀긴 샬롯"],["emping","엠핑"],["prawn crackers","새우크래커"],["vinegar","식초"],["carrot","당근"],["sambal","삼발"],["candlenut","캔들넛"],["tomato sauce","토마토소스"],["chili sauce","칠리소스"],["salted fish","소금절임 생선"],["anchovies","멸치류"],["water spinach","공심채"],["squid","오징어"],["ginger","생강"],["oyster sauce","굴소스(제품 배합 미상)"],["butter","버터"],["bacon","베이컨"],["pork","돼지고기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P001","possible","pork"],["P002","possible","beef"],["P003","possible","prawns"],["P008","possible","garlic"]],
    unknown: "",
    promote: ["oil","margarine","egg","chicken","prawns","vegetables"]
  }),
  makeFood({
    id: "WP_D037",
    name: "Nasi lemak",
    scope: "나시르막 밥과 말레이시아·인도네시아의 선택 반찬",
    country: "말레이시아·인도네시아 수마트라·태국 남부의 문화 연결을 확인했다.",
    limits: "밥과 별도 반찬을 구별한다. 채식형의 생선·새우페이스트 대체를 기록하고 말레이시아 중국계 돼지 반찬을 모든 지역의 필수로 확대하지 않는다. 바나나잎은 포장 재료다.",
    readDate: "2026-11-18",
    groups: [
      group("thNasiLemak", "Traditional garnish, Malaysian and Indonesian variants", ["rice","coconut milk","pandan leaves","sambal","anchovies","cucumber"], [["peanuts","땅콩"],["egg","달걀"],["fried chicken","닭튀김"],["cuttlefish","갑오징어"],["fish","생선"],["cockles","꼬막류"],["beef","소고기"],["water spinach","공심채"],["acar","채소 피클"],["brown rice","현미"],["mackerel tuna","점다랑어"],["pork","돼지고기"],["lamb","양고기"],["shrimp paste","새우페이스트"],["plant based meat","식물성 대체육(배합 미상)"],["strawberry","딸기"],["squid","오징어"],["shrimp","새우"],["tempeh","템페"],["long beans","긴콩"],["fried shallot","튀긴 샬롯"],["potato","감자"],["emping","엠핑"],["cabbage","양배추"],["green chili","풋고추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","fried chicken"],["P001","possible","pork"],["P002","possible","beef"],["P003","possible","anchovies"],["P008","possible","fried shallot"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D038",
    name: "Roti canai",
    scope: "로티 차나이·프라타의 반죽·소·곁들임",
    country: "말레이시아·인도네시아·태국·싱가포르의 이름과 지역 제공 설명을 확인했다.",
    limits: "일반 가루는 종 미상으로 유지했다. 기·연유·달걀·고기 카레는 지정 변형 또는 곁들임이며 동시에 필수인 반죽으로 합치지 않는다. 지방·마가린·카야·제품 분말 전체 배합은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("thRotiCanai", "Preparation and selected named fillings and curries", ["flour (unspecified)","egg","onion","canned sardine","banana","cheese"], [["fat","지방(유래 미상)"],["ghee","기 버터"],["water","물"],["condensed milk","연유"],["oil","기름(유래 미상)"],["sugar","설탕"],["margarine","마가린(원료 미상)"],["dal","달 카레"],["chicken","곁들임 닭고기"],["beef","곁들임 소고기"],["mutton","곁들임 양고기"],["fish","곁들임 생선"],["chickpeas","곁들임 병아리콩"],["ketchup","케첩"],["sambal","삼발"],["vegetables","채소"],["kaya","카야 스프레드(배합 미상)"],["instant noodles","즉석면(배합 미상)"],["Milo powder","마일로 분말(배합 미상)"],["red beans","팥"],["chocolate","초콜릿"],["mushrooms","버섯"],["mango","망고"],["jam","잼"],["peanut butter","땅콩버터"],["Nutella","누텔라(제품 배합 미상)"],["chocolate syrup","초콜릿시럽"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P001","unknown","fat"],["P002","possible","beef"],["P003","possible","canned sardine"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D040",
    name: "Cendol",
    scope: "첸돌·로트총의 쌀젤리 디저트와 명명한 우유 변형",
    country: "태국어·인도네시아어·말레이어 본문에서 MY·ID·TH·VN의 이름 연결을 대조했다.",
    limits: "영문판 AI 의심 부분을 근거에서 제외했다. 젤리라는 말만으로 젤라틴을 추가하지 않는다. 저지방 우유형은 대학·외식팀 연구 변형이며 일반 소비 빈도나 모든 첸돌의 필수 재료가 아니다. 아이스크림·가당 충전유 제품 배합은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("thCendolTh", "Definition and general ingredients139–149", ["pandan","coconut milk","palm sugar syrup","shaved ice"], [["rice flour","쌀가루"],["red beans","팥"],["glutinous rice","찹쌀"],["grass jelly","선초젤리"],["sago flour","사고가루"],["vanilla ice cream","바닐라 아이스크림(배합 미상)"],["durian","두리안"]]),
      group("thCendolId", "Ingredient differences and toppings191–198", [], [["hunkue flour","훈쿠에가루"],["suji leaves","수지잎"],["fermented glutinous rice","발효찹쌀"],["jackfruit","잭프루트"],["food coloring","식용색소"]]),
      group("thCendolMs", "Malaysian optional ingredients164–166", [], [["corn","옥수수"],["sweetened filled milk","가당 충전유(제품 배합 미상)"]]),
      group("thCendolRiceGov", "Rice Department recipe list and coconut sauce", [], [["limewater","석회수"],["sugar","설탕"],["salt","소금"],["jasmine scented water","재스민 우린 물"]]),
      group("thCendolSesameMilk", "Named experimental sesame dough and milk sauce PDF1–3", [], [["tapioca flour","타피오카가루"],["white sesame","흰참깨"],["black sesame","검은참깨"],["water","물"],["syrup","시럽"],["charcoal powder","식용 숯가루"],["reduced fat milk","저지방 우유"],["stevia sweetener","스테비아 감미료"]])
    ],
    predicates: [["E001 E004","possible","reduced fat milk"],["E003","unknown","vanilla ice cream"]],
    unknown: "E002 E005 P001 P002 P003 P008",
    refs: ["thCendolWarning"]
  }),
  makeFood({
    id: "WP_D226",
    name: "Hainanese chicken rice",
    scope: "하이난 치킨라이스의 닭·밥·국물과 지역 소스",
    country: "TH·MY·ID·VN·SG 연결을 명명한 본문에서 확인했다.",
    limits: "닭은 음식 정의에 해당한다. 원창닭 사료·중국 다른 닭밥의 재료를 이 음식에 옮기지 않는다. 생선 없는 소스·육수 전체 또는 모든 업소 적합성을 인증하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thHainanRice", "Identity, Singapore poaching and rice, Thai sauce and Malaysian serving", ["chicken","chicken stock","chicken fat","rice"], [["cucumber","오이"],["tomato","토마토"],["coriander","고수잎"],["chili sauce","칠리소스"],["ginger","생강"],["garlic","마늘"],["pandan leaves","판단잎"],["red chili","붉은 고추"],["dark soy sauce","노간장"],["light soy sauce","연간장"],["sesame oil","참기름"],["acar","채소 피클"],["chicken blood curd","닭피묵"],["daikon","무"],["yellow soybean paste","노란콩 페이스트"],["thick soy sauce","농간장"],["vinegar","식초"],["chicken offal","닭내장"],["barbecue sauce","바비큐소스(배합 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","garlic"]],
    unknown: "P001 P002 P003",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP_D227",
    name: "Kaeng som (asam rebus)",
    scope: "태국·말레이시아 깽솜의 생선 또는 새우 조리형",
    country: "태국 중부·남부와 말레이시아 끌란딴 변형을 확인했다.",
    limits: "생선과 새우는 동시에 필수가 아닌 문서의 기본 대안이다. 라오스 돼지형은 기존 TH·MY 범위에서 제외해 합치지 않는다. 차옴 오믈렛은 선택 구성이다.",
    readDate: "2026-11-18",
    groups: [
      group("thSourCurry", "Preparation and Thai/Malaysian regional variants", ["vegetables","tamarind","palm sugar","shrimp paste","shallot","fish","shrimp"], [["red chili","붉은 고추"],["birds eye chili","쥐똥고추"],["fish roe","생선알"],["moringa pods","모링가 열매"],["green papaya","풋파파야"],["sesbania flowers","세스바니아꽃"],["water spinach","공심채"],["water mimosa","물미모사"],["cauliflower","콜리플라워"],["daikon","무"],["cabbage","양배추"],["Chinese cabbage","배추"],["carrot","당근"],["long beans","긴콩"],["asparagus","아스파라거스"],["cha om omelette","차옴잎 달걀오믈렛"],["pineapple","파인애플"],["seafood","해산물"],["assam fruit","아삼 과실"],["lime juice","라임즙"],["turmeric","강황"],["garlic","마늘"],["pickled bamboo","절인 죽순"],["kaffir lime","카피르라임"],["eggplant","가지"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","required_any_of","fish","shrimp"],["P008","possible","shallot"]],
    unknown: "E005 P001 P002",
    requiredAlternatives: [{"groupId":"R43_WP_D227_FISH_SHRIMP_OR","names":["fish","shrimp"],"expected":null,"sourceKey":"thSourCurry","reason":"태국·말레이시아로 한정한 기록 조리형의 기본 재료는 fish or shrimp라고 명시한다. 두 대안 모두 해산물이며 동시에 필수로 취급하지 않는다."}]
  }),
  makeFood({
    id: "WP_D229",
    name: "Larb",
    scope: "라오스·태국 라브의 육류·생선·버섯과 지역 양념",
    country: "라오스·태국 북부·이산의 이름과 지역 절을 읽었다.",
    limits: "버섯형이 있어 육류형을 필수 대안 전체로 만들지 않는다. 라오스 생선소스와 란나 향신료형을 구분하고 선지·내장은 해당 변형으로 남긴다. 곁들임 밥·채소는 고기 배합과 구별한다.",
    readDate: "2026-11-18",
    groups: [
      group("thLarb", "Modern Lao style and named Lao/Lanna variants", ["roasted ground rice","fresh herbs","fish sauce","meat","fish","mushroom"], [["chicken","닭고기"],["beef","소고기"],["duck","오리고기"],["pork","돼지고기"],["water buffalo","물소고기"],["shrimp","새우"],["lime juice","라임즙"],["padaek","파댁"],["chili","고추"],["mint","민트"],["galangal","갈랑갈"],["shallots","샬롯"],["green onions","파"],["garlic","마늘"],["coriander leaves","고수잎"],["lemongrass","레몬그라스"],["fennel","회향"],["Laotian parsley","라오 파슬리"],["salt","소금"],["beef broth","소고기육수"],["liver","간(해당 고기형)"],["heart","심장(해당 고기형)"],["spleen","비장(해당 고기형)"],["ginger","생강"],["kaffir lime leaves","카피르라임잎"],["cucumber","오이"],["tomato","토마토"],["pepper","후추"],["cumin","커민"],["cloves","정향"],["long pepper","필발"],["star anise","팔각"],["prickly ash seeds","초피씨"],["cinnamon","계피"],["pork blood","돼지피"],["chicken blood","닭피"],["kidney","신장(해당 고기형)"],["fat","지방(해당 고기형)"],["bile","담즙(해당 고기형)"],["fried onions","튀긴 양파"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P001","possible","pork"],["P002","possible","beef"],["P003","possible","fish sauce"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D232",
    name: "Satay",
    scope: "사테의 인도네시아·말레이시아·태국·스리랑카·네덜란드 제공형",
    country: "태국어·인도네시아어의 동남아·네덜란드 연결과 스리랑카 요리 문서의 정확한 사테 문장을 대조했다.",
    limits: "영문판의 AI 의심 내용은 새 성분 근거에서 제외했다. 템페형과 고기·해산물형을 구별하며 땅콩소스를 필수로 만들지 않는다. 일반 채소는 명시 곁들임이며 모든 나라에서 같은 배합임을 뜻하지 않는다. 읽은 지역형의 범위이지 모든 사테 레시피 전수 수집은 아니다.",
    readDate: "2026-11-18",
    groups: [
      group("thSateId", "Definition and recipe / named Indonesian variants", ["meat","seafood","vegetables","peanut sauce"], [["chicken","닭고기"],["goat","염소고기"],["mutton","양고기"],["beef","소고기"],["pork","돼지고기"],["fish","생선"],["shrimp","새우"],["squid","오징어"],["rabbit","토끼고기"],["quail eggs","메추리알"],["offal","내장(종 미상)"],["turmeric","강황"],["sweet soy sauce","케찹마니스"],["shallots","샬롯"],["cucumber","오이"],["birds eye chili","쥐똥고추"],["pineapple sauce","파인애플소스"],["sambal","삼발"],["lime","라임"],["tempeh","템페"],["duck","오리고기"],["tomato","토마토"],["coconut milk","코코넛밀크"],["grated coconut","간 코코넛"],["water buffalo","물소고기"],["palm sugar","야자당"],["coriander seeds","고수씨"],["cumin","커민"],["pepper","후추"],["garlic","마늘"],["fried shallots","튀긴 샬롯"],["peanuts","땅콩"],["petis","페티스(배합 미상)"],["candlenut","캔들넛"],["salt","소금"],["chicken skin","닭껍질"]]),
      group("thSateLanka", "Sate exact sentence only", [], [["chili sauce","칠리소스"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P001","possible","pork"],["P002","possible","beef"],["P003","possible","shrimp"],["P008","possible","garlic"]],
    unknown: "",
    refs: ["thSateTh","thSateWarning"]
  })
];
