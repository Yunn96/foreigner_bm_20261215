import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  cn3Luo: ["https://en.wikipedia.org/wiki/Luosifen","en","Lead; Broth; Toppings","류저우 국수의 우렁이 국물과 돼지·소·닭뼈 대안을 확인하고 선택 토핑을 구분했다.","Wikipedia contributors","2026-11-18"],
  cn3Lazi: ["https://en.wikipedia.org/wiki/Laziji","en","Lead and preparation; Guizhou variant","중국 충칭의 닭고기 고추볶음. 마늘·파 고명과 구이저우 조리형을 구분한다.","Wikipedia contributors","2026-11-18"],
  cn3Zha: ["https://en.wikipedia.org/wiki/Zhaliang","en","Lead; service","광둥의 쌀피로 유탸오를 감싼 음식이며 말레이시아 제공도 명시한다. 반죽의 전체 배합은 제시하지 않는다.","Wikipedia contributors","2026-11-18"],
  cn3Hoisin: ["https://en.wikipedia.org/wiki/Hoisin_sauce","en","Lead; Ingredients","짜량에 명시된 호이신의 일반 구성은 대두·마늘 등이다. 제품마다 배합이 달라 필수·무해산물 인증으로 쓰지 않는다.","Wikipedia contributors","2026-11-18"],
  cn3Yang: ["https://en.wikipedia.org/wiki/Yangzhou_fried_rice","en","Ingredients; China-context description","양저우 달걀볶음밥의 통상 돼지·새우와 닭·오리 대안, 선택 채소를 확인했다.","Wikipedia contributors","2026-11-18"],
  cn3Chong: ["https://en.wikipedia.org/wiki/Chongqing_hot_pot","en","Lead; Preparation; modern oil alternative","충칭 훠궈의 고기·해산물·채소 선택과 소기름/식물유 국물 대안 및 마늘을 확인했다.","Wikipedia contributors","2026-11-18"],
  cn3Yu: ["https://en.wikipedia.org/wiki/Yuxiang_shredded_pork","en","Lead; composition","쓰촨 어향육사는 돼지고기와 어향 양념이다. 이름의 물고기를 실제 생선 재료로 오독하지 않는다.","Wikipedia contributors","2026-11-18"],
  cn3Uy: ["https://en.wikipedia.org/wiki/Uyghur_cuisine","en","Noodles and rice: laghman, polo, suykash; Meat: dapanji","중국 신장 위구르 음식 문맥의 면·밥·국·닭조림을 각각 읽었다. 양·닭의 대안과 종 미상 고기를 분리한다.","Wikipedia contributors","2026-11-18"],
  cn3Da: ["https://en.wikipedia.org/wiki/Dapanji","en","Lead; Ingredients and preparation","신장 큰 접시 닭조림은 감자·피망·양파·마늘을 쓰고 간장·맥주는 선택이다. 육수 종은 미상이다.","Wikipedia contributors","2026-11-18"],
  cn3Hu: ["https://en.wikipedia.org/wiki/Hunan_cuisine","en","List: Farmer pepper fried pork row","후난 농가 고추돼지볶음 행의 삼겹살·풋고추·두시를 확인했다.","Wikipedia contributors","2026-11-18"],
  cn3Farmer: ["https://cookidoo.thermomix.com/recipes/recipe/en-US/r135437","zh","Ingredients; China collections","공식 조리 플랫폼의 중국 편 농가 고추돼지볶음 배합에 마늘·생강·다진 고추·간장·조리주가 있다. 로그인 뒤 단계는 읽지 않았다.","Vorwerk Thermomix Cookidoo（공식 전문 조리 플랫폼; China recipe collection）","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D1105",
    name: "Luosifen",
    scope: "류저우 뤄쓰펀의 우렁이 육수와 명명된 뼈 대안",
    country: "중국 광시 류저우 기원 및 중국 내 제공을 원문에서 확인했다.",
    limits: "종 미상 소시지와 별도 곁들임은 필수 국물에 합치지 않았다. 기존 R38 뼈 대안 판정을 그대로 보존하며 우렁이 살이 보이지 않아도 국물 성분을 확인한다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Luo", "Broth with alternative bones; selected toppings", ["rice noodles","river snails","pork bones","spices","pickled bamboo shoots","peanuts","tofu skin","beef bones","chicken bones"], [["black cardamom","초과"],["fennel seed","회향씨"],["dried tangerine peel","진피"],["cassia bark","육계 껍질"],["cloves","정향"],["white pepper","백후추"],["bay leaf","월계수 잎"],["licorice root","감초"],["sand ginger","산내"],["star anise","팔각"],["Sichuan pepper","화자오"],["wood ear fungus","목이버섯"],["pickled green beans","절인 줄기콩"],["preserved cabbage","절인 배추"],["fried chickpeas","튀긴 병아리콩"],["turnip","순무"],["daylily","원추리"],["chili pepper","고추"],["lemon vinegar","레몬 식초"],["leafy greens","잎채소"],["pork","돼지고기 토핑"],["seafood","해산물 토핑"],["shallots","샬롯"],["chili oil","고추기름"],["tomato","토마토"],["chicken","닭고기 토핑"],["chestnuts","밤"],["sesame oil","참기름"],["cumin","커민"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","river snails"],["E005","required_any_of","pork bones","beef bones","chicken bones"],["P001","possible","pork bones"],["P002","possible","beef bones"],["P008","possible","shallots"]],
    unknown: "",
    presence: {"river snails":"core"}
  }),
  makeFood({
    id: "WP_D1106",
    name: "Laziji",
    scope: "라쯔지의 중국 충칭·구이저우 닭고기 조리형",
    country: "중국 충칭 거러산 및 구이저우 변형을 확인했다.",
    limits: "마늘·파·리크는 기재된 조리형에서 가능하며 전 조리법의 필수로 확대하지 않는다. 양념·튀김유 배합과 실제 업소는 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Lazi", "Lead, marinade and regional variations", ["chicken","dried red chilies","Sichuan pepper","garlic","ginger"], [["Shaoxing wine","사오싱주"],["soy sauce","간장"],["salt","소금"],["doubanjiang","두반장"],["sesame","깨"],["green onion","파"],["leek","리크"],["celery","셀러리"],["chili paste","구이저우 고추장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","garlic"]],
    unknown: "P001 P002 P003",
    presence: {"garlic":"variant_only","chicken":"core"}
  }),
  makeFood({
    id: "WP_D1107",
    name: "Zhaliang",
    scope: "짜량의 쌀피·유탸오와 선택 소스",
    country: "Wikipedia가 광둥 기원과 중국·말레이시아 제공을 명시한다.",
    limits: "유탸오의 실제 반죽·튀김유와 소스 상표를 확정하지 못했다. 다른 유탸오 레시피의 달걀·돼지기름을 이 음식에 직접 복사하지 않고 복합 재료 미확정으로 보류한다. 호이신 마늘은 일반 구성의 가능한 형태다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Zha", "Lead and optional sauce choices", ["rice noodle roll","youtiao","sesame seeds","soy sauce","hoisin sauce","sesame paste"]),
      group("cn3Hoisin", "Possible composition of the explicitly named hoisin sauce", [], [["garlic","호이신 속 가능한 마늘"],["fermented soybean paste","호이신 발효 대두장"],["fennel","호이신 회향"],["red chili","호이신 붉은 고추"],["vinegar","호이신 식초"],["sugar","호이신 설탕"],["five-spice powder","호이신 오향분"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001 P002 P003","unknown","youtiao"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP5_AS_030",
    name: "Yangzhou fried rice",
    scope: "중국 양저우 달걀볶음밥과 선택 단백질",
    country: "양저우·화이양 조리 정체성을 확인했다.",
    limits: "돼지·새우·파의 과거 가능 판정을 보존했다. 미국식 간장 조리와 외국 메뉴 설명은 중국의 필수 재료로 옮기지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Yang", "Main ingredients and general protein alternatives", ["rice","egg","mixed vegetables","pork","shrimp","scallions"], [["chicken","닭고기"],["duck","오리고기"],["carrot","당근"],["peas","완두"],["corn","옥수수"],["bamboo shoots","죽순"],["gai lan","가이란"],["Shaoxing wine","사오싱주"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004","possible","pork","shrimp"],["E005 P001","possible","pork"],["P003","possible","shrimp"],["P008","possible","scallions"]],
    unknown: "P002",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP5_AS_031",
    name: "Chongqing hot pot",
    scope: "중국 충칭 훠궈의 선택 건더기·국물",
    country: "원문 충칭 지역형을 대상으로 중국 국가 연결을 확인했다.",
    limits: "소기름을 식물유로 대체하는 현대형도 명시돼 소기름·고기·해산물을 모든 훠궈에 필수로 두지 않는다. 타국 변형과 원료 종 미상 소시지는 필수 육류 근거로 쓰지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Chong", "Chongqing ingredient choices; modern vegetable-oil base", ["beef","lamb","offal","tofu","mushrooms","leafy greens"], [["pork","돼지고기"],["chicken","닭고기"],["sausage","소시지(세부 배합 미상)"],["pig blood","돼지 피"],["duck intestines","오리 창자"],["beef tallow","소기름"],["vegetable oil","대체 식물유"],["garlic","마늘"],["Sichuan pepper","화자오"],["dried chili","마른 고추"],["bay leaf","월계수 잎"],["clove","정향"],["cinnamon","계피"],["bean paste","콩 장"],["sesame oil","참기름"],["soy sauce","간장"],["fermented bean paste","발효 콩 장"],["quail egg","메추리알"],["seafood","해산물"],["root vegetables","뿌리채소"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","seafood"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP7_AS_051",
    name: "Yuxiang shredded pork",
    scope: "중국 쓰촨 어향육사 돼지고기 조리형",
    country: "Wikipedia가 쓰촨의 돼지고기 요리임을 명시한다.",
    limits: "어향가지·어향간 등 별도 음식은 섞지 않았다. 어향이라는 이름만으로 생선 함유나 부재를 자동 판정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Yu", "Dish-specific main meat and sauce", ["pork"], [["garlic","마늘"],["ginger","생강"],["pickled chili","절인 고추"],["doubanjiang","두반장"],["sugar","설탕"],["salt","소금"],["oil","식용유"],["cooking wine","조리주"],["soy sauce","간장"],["water","물"],["vinegar","식초"],["wood ear fungus","목이버섯"],["carrot","당근"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P008","possible","garlic"]],
    unknown: "P002 P003",
    presence: {"pork":"core"}
  }),
  makeFood({
    id: "WP7_AS_052",
    name: "Laghman",
    scope: "중국 위구르 라그만의 면과 통상 양고기 토핑",
    country: "Uyghur cuisine의 중국 신장 문맥과 해당 명명 단락을 확인했다.",
    limits: "양고기는 usually로 설명된 토핑이며 완결된 필수 대안 집합은 아니다. 다른 중앙아시아 국가형이나 종교적 무돼지고기 인증을 추론하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Uy", "Noodles and rice: läghmän paragraph only", ["wheat noodles","mutton"], [["onion","양파"],["peppers","고추"],["tomato","토마토"],["seasonal vegetables","제철 채소"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","mutton"],["P008","possible","onion"]],
    unknown: "P001 P002 P003"
  }),
  makeFood({
    id: "WP7_AS_053",
    name: "Uyghur polo",
    scope: "위구르 폴로의 양 또는 닭을 쓰는 기록형",
    country: "신장 위구르의 명명된 밥 조리형이며 타국 필라프와 구분했다.",
    limits: "원문에서 고기를 양 또는 닭으로 기술한다. 둘 다 육상동물이지만 어느 하나가 반드시 들어간다고 단정하지 않는다. 곁들이는 샐러드는 별도다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Uy", "Polo paragraph: mutton or chicken, cooking and optional dried fruit", ["rice","carrot","mutton","chicken"], [["onion","양파"],["oil","식용유"],["water","물"],["raisins","건포도"],["dried apricots","말린 살구"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","required_any_of","mutton","chicken"],["P008","possible","onion"]],
    unknown: "P001 P002 P003",
    promote: ["mutton","chicken"],
    requiredAlternatives: [{groupId:"R41_EXPR_A_WP7_AS_C053_I002_OR",names:["mutton","chicken"],expected:{operator:"OR",required:false,exhaustive:false},sourceKey:"cn3Uy",reason:"polo 단락은 양 또는 닭을 먼저 볶고 쌀을 더하는 배합으로 기술한다. 이 명명 조리형의 두 육류 대안에 한정해 필수 대안으로 검토했으며 모든 필라프·업소로 확대하지 않는다."}]
  }),
  makeFood({
    id: "WP7_AS_054",
    name: "Dapanji",
    scope: "신장 다판지 닭조림과 선택 면·난 제공형",
    country: "중국 신장의 다판지로 확인했으며 단일 발명설은 확정하지 않았다.",
    limits: "닭은 기본이나 본문 육수의 종은 미상이다. 할랄 역사 설명을 현재 음식·업소의 인증이나 돼지 성분 부재로 확대하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Uy", "Dapanji paragraph only", ["chicken","potato","chili"]),
      group("cn3Da", "Ingredients and serving variants", [], [["bell pepper","피망"],["onion","양파"],["garlic","마늘"],["ginger","생강"],["cumin","커민"],["star anise","팔각"],["Sichuan pepper","화자오"],["cooking oil","식용유"],["soy sauce","간장"],["beer","맥주"],["broth","육수(원료 미상)"],["hand-pulled noodles","수타면"],["nan","난 빵"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P001 P002 P003","unknown","broth"],["P008","possible","onion"]],
    unknown: "",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP7_AS_055",
    name: "Suykash",
    scope: "위구르 수이카시의 고기·면·채소 수프",
    country: "Uyghur cuisine의 해당 수프 단락을 직접 확인했다.",
    limits: "고기 동물종을 열거하지 않아 돼지·소 여부는 미확정이다. 옆의 양고기 쇼르파 또는 양/소 야프마의 재료를 이 음식으로 옮기지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Uy", "Suykash and tashlap suykash sentences only", ["noodles","meat","vegetables"], [["potato","감자"],["turnip","순무"]])
    ],
    predicates: [["E001 E002 E003 E004","core","meat"],["E005 P001 P002","unknown","meat"]],
    unknown: "P003 P008",
    presence: {"meat":"core"}
  }),
  makeFood({
    id: "WP7_AS_056",
    name: "Farmer pepper fried pork",
    scope: "후난 농가 고추돼지볶음과 공식 조리 플랫폼 배합",
    country: "후난 요리표의 정확한 음식 행과 중국 레시피 모음을 대조했다.",
    limits: "제조사 사이트의 별도 이용자 게시 레시피는 전문 조리팀 원문으로 채택하지 않았다. 학교 페이지도 열기 실패여서 근거에서 제외했다. Cookidoo 공개 재료표 범위만 보완했다.",
    readDate: "2026-11-18",
    groups: [
      group("cn3Hu", "Farmer pepper fried pork row", ["pork belly","green pepper","fermented black beans"]),
      group("cn3Farmer", "Public ingredient table only", [], [["oil","식용유"],["garlic","마늘"],["ginger","생강"],["chopped chili","다진 고추"],["red chili","붉은 고추"],["light soy sauce","연간장"],["cooking wine","조리주"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork belly"],["P008","possible","garlic"]],
    unknown: "P002 P003",
    presence: {"pork belly":"core"}
  })
];
