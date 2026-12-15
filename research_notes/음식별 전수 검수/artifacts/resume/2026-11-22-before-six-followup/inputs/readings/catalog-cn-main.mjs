import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  cnMapo: ["https://en.wikipedia.org/wiki/Mapo_tofu","en","Lead; Ingredients; Variations","중국 쓰촨 두부 요리. 쇠고기·돼지고기형과 고기를 쓰지 않는 버섯형을 구분한다. 두반장도 역사상 모든 배합의 필수는 아니다.","Wikipedia contributors","2026-11-18"],
  cnMapoLkk: ["https://hk.lkk.com/zh-hk/recipes/ma-po-tofu","zh-hk","材料·調味料·烹調步驟","제조사 레시피는 돼지 다짐육·마늘·파·생강과 명명된 팬더 굴소스를 사용한다. 이 조리형의 가능 성분이다.","李錦記香港（조미료 제조사의 조리 레시피）","2026-11-18"],
  cnPanda: ["https://hk.lkk.com/zh-hk/products/panda-brand-oyster-flavored-sauce","zh-hk","成份","마파두부 레시피가 명시한 팬더 굴소스 성분표에서 굴즙의 굴·물·소금, 설탕·전분·밀가루 등을 확인했다. 모든 굴소스 제품에 전용하지 않는다.","李錦記香港（명명 제품 제조사 성분표）","2026-11-18"],
  cnJian: ["https://en.wikipedia.org/wiki/Jianbing","en","Lead; Regional variations in China","중국 아침 크레페의 반죽·달걀·소스와 산둥/톈진 곁들임 차이를 확인했다. 영미권 퓨전 토핑은 제외한다.","Wikipedia contributors","2026-11-18"],
  cnTang: ["https://en.wikipedia.org/wiki/Tangyuan_(food)","en","Lead; Ingredients; China geographical differences","중국 남부 탕위안의 찹쌀 반죽과 단맛/짠맛/무소 형태를 구분한다. 위안샤오와 제조법 차이도 명시한다. 성분 절 인용 보강 경고를 보존한다.","Wikipedia contributors","2026-11-18"],
  cnTangGov: ["https://www.kaiping.gov.cn/tkzrmzf/xwdt/content/post_3221069.html","zh","塘口镇“双百”社工站举办冬至系列活动: cooking paragraph","개평 탕커우 정부의 직접 행사 기록은 닭·종 미상 살코기·무·표고·마른 새우·어묵·파·후추를 넣는 짠 탕위안을 설명한다. 기사에서 가루를 포괄어로 쓰므로 밀가루라고 확정하지 않는다.","開平市塘口鎮人民政府（자체 행사·조리 기록）","2026-11-18"],
  cnBuddha: ["https://en.wikipedia.org/wiki/Buddha's_delight","en","Lead; Tradition; Ingredients; Seasonings","중국 불교식 채소 요리와 재료별 선택 목록. 일부 해산물·달걀 형태 진술과 전통 절의 출처 부족 경고를 함께 보존하며 정통 불교식 전체의 재료라고 강제하지 않는다.","Wikipedia contributors","2026-11-18"],
  cnBuddhaLkk: ["https://hk.lkk.com/zh-hk/recipes/stir-fry-vegetables---buddhas-delight","zh-hk","材料·醃料·steps","이금기 홍콩의 라한재 레시피는 채소·두부·버섯·채식 굴소스·검은 참기름 조리형이다. 蜜糖豆는 꼬투리 완두이며 꿀이 아니다. 芋絲는 원문 명칭을 보존한다.","李錦記香港（조미료 제조사의 조리 레시피）","2026-11-18"],
  cnLiang: ["https://en.wikipedia.org/wiki/Liangpi","en","Lead; Preparation; Types","중국 산시의 밀/쌀 량피와 친전·한중·참깨장 변형. 문서의 추가 인용 필요 경고를 보존한다.","Wikipedia contributors","2026-11-18"],
  cnCongee: ["https://en.wikipedia.org/wiki/Congee","en","Preparation; regional varieties: China only","중국의 쌀·곡물 죽과 흰죽/짠죽/단죽, 피단 돼지고기형을 확인했다. 다른 나라의 죽 구성을 중국형으로 전용하지 않는다.","Wikipedia contributors","2026-11-18"],
  cnZhou: ["https://zh.wikipedia.org/wiki/%E7%B2%A5","zh","種類: 廣東粥·潮汕粥·福建粥","광둥의 쇠고기·생선·돼지 내장·해산물 및 파·생강, 차오산의 굴 다짐육죽과 푸젠 짠죽을 확인했다. 치료 효능이나 역사 속 특이 식재료는 판정 근거로 채택하지 않는다.","Wikipedia contributors","2026-11-18"],
  cnKung: ["https://en.wikipedia.org/wiki/Kung_Pao_chicken","en","Lead; Sichuan version; Guizhou version","중국 쓰촨 닭고기 볶음의 땅콩·산초·고추, 구이저우의 마늘·생강·풋마늘 형태를 구분한다. 다른 단백질의 궁보 요리는 별도다.","Wikipedia contributors","2026-11-18"],
  cnXiao: ["https://en.wikipedia.org/wiki/Xiaolongbao","en","Lead; Ingredients; Serving; Shanghai/Changzhou regional varieties","중국 장난의 소룡포와 돼지·새우·게, 채식 및 치즈·마늘 창작 속을 구분한다. 다른 고기의 종류는 열거가 완결되지 않았다.","Wikipedia contributors","2026-11-18"],
  cnJiao: ["https://en.wikipedia.org/wiki/Jiaozi","en","Lead; Types; Fillings and dips","중국 자오쯔의 반죽·고기/채소 속과 조리 방식, 달걀피 변형 및 양념을 확인했다.","Wikipedia contributors","2026-11-18"],
  cnWonton: ["https://en.wikipedia.org/wiki/Wonton","en","Preparation and fillings; Cantonese/Sichuan/Yangtze/Shanghai variants","중국 완탕의 달걀피·돼지/닭/새우 속과 광둥 육수, 상하이 삼선의 소 간을 확인했다. 서구 크림치즈 완탕은 별도다.","Wikipedia contributors","2026-11-18"],
  cnDan: ["https://en.wikipedia.org/wiki/Dandan_noodles","en","Lead and Chengdu/Hong Kong variants","중국 쓰촨 단단면은 밀면·매운 소스와 통상 돼지고기·절임·파·땅콩, 홍콩 국물형의 참깨장·땅콩버터 변형을 명시한다.","Wikipedia contributors","2026-11-18"],
  cnDanLkk: ["https://hk.lkk.com/zh-hk/cooking-stories/thick-to-stick-on-quick-to-move-on","zh-hk","擔擔麵濃湯 paragraph","홍콩 제조사가 제안한 단단면 조리법은 상하이 면·돼지고기 다짐육·파와 땅콩/참깨 맛의 명명 국물을 쓴다. 상품 전체 성분표는 확인하지 못했다.","李錦記香港（제조사의 직접 조리 설명）","2026-11-18"],
  cnZha: ["https://en.wikipedia.org/wiki/Zhajiangmian","en","Lead; mainland/Hong Kong variations; vegetarian/Islamic forms; preparation","중국 자장면의 발효장과 지역별 고기·달걀·두부 대안을 확인했다. 쓰촨 자장과의 관계는 문서가 불명확하다고 하므로 합치지 않았다.","Wikipedia contributors","2026-11-18"],
  cnPeking: ["https://en.wikipedia.org/wiki/Peking_duck","en","Lead; cooking the duck; serving","중국 베이징 오리 구이와 꿀/맥아당 시럽·간장·오향 가루, 파·오이·전병·첨면장 곁들임을 확인했다.","Wikipedia contributors","2026-11-18"],
  cnZong: ["https://en.wikipedia.org/wiki/Zongzi","en","Description; fillings; mainland regional variations","중국 쭝쯔의 찹쌀 및 황미·가루 변형과 단맛/짠맛 소를 구분한다. 잎·끈은 포장 재료다.","Wikipedia contributors","2026-11-18"],
  cnZongGov: ["https://www.jinjiang.gov.cn/yxjj/mljj/czjj/202012/t20201212_2477730.htm","zh","烧肉粽: 制作原料和制作工艺 and 小吃小品","진장시 공공 소개의 돼지고기 쭝쯔는 돼지기름·마른 파뿌리(干葱头)·새우·표고·연자·닭 또는 돼지 조림, 선택 노른자와 육수를 사용한다. 이는 진장 지역형의 조리 근거다.","晋江市人民政府（지방 음식·조리 소개）","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D014",
    name: "Mapo tofu",
    scope: "마파두부의 쓰촨 고기형 및 문서에 명명된 채식·홍콩 조리형",
    country: "Wikipedia가 중국 쓰촨 음식으로 명시한다. 해외 현지화의 재료를 중국의 필수 구성으로 합치지 않는다.",
    limits: "전통 쇠고기형, 돼지고기형, 버섯 대체형을 분리했다. 두반장·두치·국물과 제품 조성은 모든 식당에서 동일하지 않다.",
    readDate: "2026-11-18",
    groups: [
      group("cnMapo", "Lead; Ingredients; vegetarian substitution", ["tofu","douchi (fermented black beans)","minced meat","beef","fermented broad beans","chili"], [["Sichuan pepper","쓰촨 산초"],["chili oil","고추기름"],["garlic","마늘"],["ginger","생강"],["green onion","파"],["water","물"],["stock","육수(원료 미상)"],["sugar","설탕"],["starch","전분"],["shiitake","표고"],["plant-based meat","식물성 고기 대체품"],["zha cai","짜차이"],["ya cai","야차이"],["water chestnut","마름"],["onion","양파"],["wood ear","목이버섯"]]),
      group("cnMapoLkk", "Specific pork recipe and named Panda sauce", [], [["minced pork","다진 돼지고기"],["Panda oyster sauce","팬더 굴소스"],["sesame oil","참기름"]]),
      group("cnPanda", "Ingredient declaration for the named sauce", [], [["oyster","소스 속 굴"],["salt","소금"],["wheat flour","소스 속 밀가루"],["modified corn starch","소스 속 변성 옥수수 전분"],["MSG","소스 속 글루탐산나트륨"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef"],["P001","possible","minced pork"],["P003","possible","oyster"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"minced meat":"variant_only","beef":"variant_only"}
  }),
  makeFood({
    id: "WP_D015",
    name: "Jianbing",
    scope: "중국 젠빙과 산둥·톈진의 반죽 및 속 변형",
    country: "중국 아침 음식으로 명시되며 산둥과 톈진 조리형을 구분한다.",
    limits: "달걀·고기와 소스는 지역별 형태에 귀속시켰다. 영국·미국의 치즈·연유·참치 토핑을 중국 음식의 근거로 옮기지 않았다. 소스와 햄의 전체 원료는 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("cnJian", "Lead and preparation: wrappers, sauces and optional fillings", ["egg","sauces","ham","scallions","coriander","youtiao","wheat flour","grain flour"], [["mustard pickles","겨자채 절임"],["baocui","바삭한 튀김 과자"],["chili sauce","고추 소스"],["hoisin sauce","해선장"],["soybeans","대두"],["mung beans","녹두"],["black beans","검은콩"],["lettuce","상추"],["peanuts","땅콩"]]),
      group("cnJian", "Shandong and Tianjin forms", [], [["corn flour","옥수수가루"],["sorghum flour","수수가루"],["millet flour","기장가루"],["sweet potato","고구마"],["pork","돼지고기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P008","possible","scallions"]],
    unknown: "P002 P003",
    presence: {"egg":"typical"}
  }),
  makeFood({
    id: "WP_D016",
    name: "Tangyuan",
    scope: "중국 탕위안의 단맛·짠맛·무소 형태와 개평 겨울 행사 조리형",
    country: "Wikipedia는 중국 남부 기원과 지역별 형태를 명시한다. 개평 정부 기록은 현재 지역 조리형을 보완한다.",
    limits: "위안샤오는 별도 제조법이며 모든 부재료를 하나의 레시피로 합치지 않는다. 민허우 정부가 재게시한 건강기사는 원작성 기관의 조리 전문성이 불명확해 채택하지 않았다. 지역 국물과 가공 속의 완전 조성은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("cnTang", "Ingredients: sweet and savoury fillings; China geographical differences", ["glutinous rice flour","red bean paste","minced meat","dried shrimp","black sesame","sugar","peanuts"], [["lard","돼지기름"],["date paste","대추 소"],["lotus seed paste","연자 소"],["pumpkin","호박"],["black bean paste","검은콩 소"],["mushroom","버섯"],["cabbage","양배추"],["Chinese sausage","중국식 소시지"],["cilantro","고수"],["radish","무"],["ginger","생강"],["rock sugar","얼음설탕"],["fermented glutinous rice","발효 찹쌀"],["osmanthus","목서"],["butter","초콜릿 소의 버터"],["cocoa","초콜릿 소의 코코아"],["matcha","말차"],["custard","커스터드"],["taro","토란"],["coconut","코코넛"]]),
      group("cnTangGov", "Kaiping savoury soup: cooking narrative", [], [["chicken","닭고기"],["lean meat","살코기(동물 종 미상)"],["shiitake","표고"],["fish balls","생선 완자"],["scallion","파"],["pepper","후추"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","lard"],["P002","unknown","minced meat"],["P003","possible","dried shrimp"],["P008","possible","scallion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D017",
    name: "Buddha's delight",
    scope: "라한재의 불교식 채소형 및 문서에 언급된 비전통 변형",
    country: "Wikipedia는 중국 불교에서 발전한 요리와 중국·홍콩에서 먹는 형태를 명시한다.",
    limits: "Wikipedia의 해산물·달걀 예는 가능성 보류에만 쓰며 모든 불교식의 성분이라고 단정하지 않는다. 전통의 파류 회피 설명으로 업소의 무파류를 인증하지 않는다. 채식 굴소스를 굴 성분으로 오독하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("cnBuddha", "Lead, common and less common ingredients, seasonings", ["vegetables","fungi","soy sauce","seafood","egg"], [["bamboo shoots","죽순"],["bamboo fungus","망태버섯"],["bean curd sticks","말린 두부 껍질"],["shiitake","표고"],["carrot","당근"],["glass noodles","당면"],["daylily buds","원추리 꽃봉오리"],["fat choy","팟초이"],["ginkgo","은행"],["lotus seeds","연자"],["napa cabbage","배추"],["peanuts","땅콩"],["snow peas","꼬투리 완두"],["fried tofu","튀긴 두부"],["water chestnut","마름"],["wheat gluten","밀 글루텐"],["wood ear","목이버섯"],["ginger","생강"],["MSG","글루탐산나트륨"],["vegetable oil","식물성 기름"],["vegetarian oyster sauce","채식 굴소스"],["fermented tofu","발효 두부"],["salt","소금"],["starch","전분"],["sugar","설탕"],["bean sprouts","콩나물류"],["bok choy","청경채"],["cauliflower","콜리플라워"],["Chinese celery","중국 셀러리"],["lotus root","연근"],["potato","감자"],["kelp","다시마"],["baby corn","어린 옥수수"]]),
      group("cnBuddhaLkk", "Specific vegetarian recipe", [], [["brown sugar","황설탕"],["sugar snap peas","스냅 완두"],["dried tofu","말린 두부"],["straw mushrooms","풀버섯"],["芋絲","위쓰(원문 표기·가공 원료 미확정)"],["black sesame oil","검은 참기름"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","seafood"]],
    unknown: "E005 P001 P002 P008",
    presence: {"seafood":"variant_only","egg":"variant_only"}
  }),
  makeFood({
    id: "WP_D018",
    name: "Liangpi",
    scope: "량피의 밀가루형·쌀가루형과 지역별 양념",
    country: "중국 산시 기원 및 중국 내 확산을 Wikipedia가 명시한다.",
    limits: "밀과 쌀은 대안이다. 본문의 동물성 재료 없음은 기록된 면·양념 설명의 범위로만 읽으며 모든 업소나 복합 소스의 부재 판정으로 전환하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cnLiang", "Preparation and Qinzhen/Hanzhong/Majiang liangpi", ["wheat flour","rice flour","water","salt","gluten","seasonal vegetables","cucumber","vinegar","sauce","garlic juice","MSG","sesame oil","chili oil","garlic","Chinese sesame paste"], [["Sichuan pepper","쓰촨 산초"],["fennel","회향"]])
    ],
    predicates: [["P008","possible","garlic juice"]],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003",
    promote: ["garlic juice"]
  }),
  makeFood({
    id: "WP_D019",
    name: "Congee",
    scope: "중국의 흰죽 및 광둥·차오산·푸젠 등 명명된 죽 변형",
    country: "영문 China 절과 중문 지역별 죽 절로 중국 음식 문맥을 확인했다.",
    limits: "밥과 물의 기본형에 모든 고기·토핑이 필수인 것은 아니다. 별도 반찬과 죽 안에 넣는 재료를 구분했다. 다른 국가의 죽, 역사적 조리형 및 의학적 효능 주장은 적용하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cnCongee", "Preparation and China section", ["rice","water","salt","broth","meat","fish","pickled vegetables"], [["pork","돼지고기"],["century egg","피단"],["millet","기장"],["sorghum","수수"],["corn","옥수수"],["glutinous rice","찹쌀"],["red bean paste","팥소"],["osmanthus syrup","목서 시럽"],["brown sugar","흑설탕"],["turnip","순무"],["carrot","당근"],["radish","무"],["celery","셀러리"]]),
      group("cnZhou", "Cantonese and Chaozhou congee ingredients; Fujian seasoned congee", [], [["beef","쇠고기"],["pork liver","돼지 간"],["pork intestine","돼지 창자"],["pork kidney","돼지 콩팥"],["pork blood","선지(돼지)"],["dried scallop","마른 가리비"],["crab","게"],["scallion","파"],["ginger","생강"],["soy sauce","간장"],["white pepper","백후추"],["ginkgo","은행"],["dried tangerine peel","말린 귤껍질"],["bean curd sticks","말린 두부 껍질"],["youtiao","유탸오"],["squid","오징어"],["peanuts","땅콩"],["oyster","굴"],["shiitake","표고"],["dried flounder","말린 가자미류"],["dried shrimp","마른 새우"],["cilantro","고수"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","fish"],["P008","possible","scallion"]],
    unknown: "",
    presence: {"rice":"typical","broth":"variant_only","meat":"variant_only","fish":"variant_only"}
  }),
  makeFood({
    id: "WP_D198",
    name: "Kung Pao chicken",
    scope: "중국 궁바오지딩의 닭고기형과 쓰촨·구이저우 양념",
    country: "중국 쓰촨에서 유래한 닭고기 요리와 구이저우 변형을 명시한다.",
    limits: "궁보새우·궁보개구리 등 같은 양념의 다른 요리는 닭고기 ID에 포함하지 않는다. 영미 현지화 배합도 중국의 공통 재료로 상속하지 않는다. 복합 양념의 전 성분은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("cnKung", "Lead and Chinese regional versions", ["chicken","peanuts","vegetables","chili peppers","Sichuan peppercorns"], [["Shaoxing wine","사오싱주"],["Welsh onion","대파"],["garlic","마늘"],["ginger","생강"],["green garlic","풋마늘"],["green onion","파"],["ciba chili paste","츠바 고추장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","Welsh onion"]],
    unknown: "P001 P002 P003",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP_D199",
    name: "Xiaolongbao",
    scope: "중국 소룡포의 돼지고기·해산물·채식·창작 속 변형",
    country: "Wikipedia는 중국 장난 및 상하이·난징·쑤저우·우시 등의 지역 형태를 명시한다.",
    limits: "38단계의 가능 성분 판정과 다른 고기 종류 미확정 보류를 보존했다. 새우·게 분리 표시도 유지한다. 젤라틴 고기 국물의 종과 가공 속의 전 재료는 미확정이다. 바닥에 까는 잎을 필수 섭취 재료로 넣지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cnXiao", "Ingredients: traditional and modern fillings", ["flour dough","minced pork","cheese filling","garlic filling","shrimp","crab"], [["other meats","기타 고기(동물 종 미상)"],["meat-stock aspic","고기 육수 젤리(동물 종 미상)"]]),
      group("cnXiao", "Ingredients and serving: named creative fillings and condiments", [], [["sea urchin","성게"],["foie gras","푸아그라"],["truffle","송로버섯"],["yam","마 소"],["red bean paste","팥소"],["chocolate","초콜릿 소"],["taro","토란 소"],["black sesame","검은깨 소"],["vinegar","식초"],["chili crisp","고추기름 양념"],["ginger","생강"]])
    ],
    promote: ["shrimp","crab"],
    predicates: [["E001 E004","possible","minced pork","shrimp or crab filling","cheese filling"],["E002 E003","possible","minced pork","shrimp or crab filling"],["E005 P001","possible","minced pork"],["P003","possible","shrimp or crab filling"],["P008","possible","garlic filling"],["P002","prior_unresolved","other meats"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D200",
    name: "Jiaozi",
    scope: "중국 자오쯔의 고기·채소 속, 밀반죽·달걀피 및 조리 방식",
    country: "Wikipedia가 중국 유래와 중국의 삶기·찌기·굽기 조리형을 명시한다.",
    limits: "소 재료와 피, 찍는 소스를 분리했다. 역사 속 약선 기원 설화를 현재 배합 근거로 쓰지 않으며 한 가지 고기나 파류를 전 형태의 필수로 간주하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cnJiao", "Lead; types; fillings and dips", ["dough","ground meat","vegetables"], [["pork","돼지고기"],["beef","쇠고기"],["chicken","닭고기"],["shrimp","새우"],["fish","생선"],["egg","달걀피 또는 굽기 달걀"],["napa cabbage","배추"],["scallion","파"],["celery","셀러리"],["leek","리크"],["spinach","시금치"],["mushroom","버섯"],["carrot","당근"],["garlic chives","부추"],["black fungus","목이버섯"],["vinegar","식초"],["soy sauce","간장"],["garlic","마늘"],["ginger","생강"],["rice wine","쌀술"],["hot sauce","매운 소스"],["sesame oil","참기름"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","shrimp"],["P008","possible","garlic chives"]],
    unknown: "",
    presence: {"ground meat":"variant_only"}
  }),
  makeFood({
    id: "WP_D201",
    name: "Wonton",
    scope: "중국 완탕의 지역별 속·피·국물 및 소스",
    country: "중국의 광둥·쓰촨·장강 델타·상하이 형태를 해당 절에서 확인했다.",
    limits: "일반 배합과 지역별 속·국물을 구분했다. 서구 크림치즈 랑군을 중국 완탕의 공통 재료로 합치지 않는다. 한 가지 피 배합을 모든 제조사의 필수로 확대하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cnWonton", "Preparation and fillings", ["flour","egg","water","salt","pork","chicken","shrimp"], [["garlic","마늘"],["scallion","파"]]),
      group("cnWonton", "Regional Chinese forms: Cantonese soup; Sichuan sauce; Shanghai sanxian", [], [["shrimp shells","새우 껍질 육수"],["pork bones","돼지뼈 육수"],["dried flounder","말린 가자미류 육수"],["sesame paste","참깨장"],["chili oil","고추기름"],["seaweed","해조류"],["mustard greens","겨자채"],["shepherds purse","냉이"],["chicken soup","닭 육수"],["beef liver","쇠간"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef liver"],["P003","possible","shrimp"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"pork":"variant_only","chicken":"variant_only","shrimp":"variant_only","egg":"typical"}
  }),
  makeFood({
    id: "WP_D202",
    name: "Dandan noodles",
    scope: "중국 청두 비빔형 및 홍콩 국물형 단단면",
    country: "Wikipedia는 중국 쓰촨 기원과 홍콩 국물형의 중국 내 이용을 명시한다.",
    limits: "통상 돼지고기와 양념을 가능한 성분으로 보존한다. 같은 소스를 쓰는 방방지·만두나 일본 탄탄멘을 이 면의 재료로 합치지 않는다. 이금기 연계 개별 레시피는 404였고 명명 국물의 전 성분은 확인되지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("cnDan", "Lead: usual sauce and toppings; Hong Kong additions", ["wheat noodles","spicy sauce","chili oil","Sichuan pepper","pickled vegetables","minced pork","scallion","peanuts"], [["zha cai","짜차이"],["ya cai","야차이"],["sesame paste","참깨장"],["peanut butter","땅콩버터"]]),
      group("cnDanLkk", "Specific paragraph for Hong Kong dandan soup", [], [["dandan noodle soup base","단단면 농축 국물(세부 조성 미확정)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","minced pork"],["P008","possible","scallion"]],
    unknown: "P002 P003",
    presence: {"minced pork":"typical","scallion":"typical"}
  }),
  makeFood({
    id: "WP_D203",
    name: "Zhajiangmian",
    scope: "중국 자장면의 베이징·산둥·둥베이·홍콩 및 채식/이슬람 변형",
    country: "Wikipedia는 중국의 발효장 비빔면과 명명된 지역형을 설명한다.",
    limits: "돼지고기·쇠고기·양고기·닭고기·달걀·두부는 변형에 따라 다르다. 쓰촨 자장면과의 불명확한 관계, 한국·일본 등 해외 현지화의 재료는 일반형에 합치지 않았다. 문서의 출처 보강 경고를 보존한다.",
    readDate: "2026-11-18",
    groups: [
      group("cnZha", "Lead and Shandong/Beijing versions", ["noodles","tianmianjiang","yellow soybean paste","pork","scallion","vegetables"], [["cucumber","오이"],["radish","무"],["bean sprouts","콩나물류"],["celery","셀러리"],["soybeans","대두"]]),
      group("cnZha", "Northeast; vegetarian; Islamic; ingredient preparations", [], [["egg","달걀"],["green chili","풋고추"],["ketchup","케첩"],["chili sauce","고추 소스"],["smoked tofu","훈제 두부"],["edamame","풋콩"],["eggplant","가지"],["tofu","두부"],["beef","쇠고기"],["lamb","양고기"],["chicken","닭고기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P008","possible","scallion"]],
    unknown: "P003",
    presence: {"pork":"variant_only","yellow soybean paste":"variant_only","tianmianjiang":"variant_only"}
  }),
  makeFood({
    id: "WP_D204",
    name: "Peking duck",
    scope: "베이징 오리구이와 문서에 명명된 표면 양념·곁들임",
    country: "Wikipedia는 중국 베이징 대표 오리 요리와 전통 가마 조리형을 명시한다.",
    limits: "오리는 기본 구성이나 꿀·양념·곁들임은 조리형 범위로 기록한다. 껍질 소스와 남은 뼈 수프를 모두 필수 재료로 합치지 않으며 해외의 다른 크리스피 덕 메뉴도 분리한다.",
    readDate: "2026-11-18",
    groups: [
      group("cnPeking", "Lead and serving", ["duck","scallion","cucumber","sweet bean sauce","pancakes"], [["sugar","설탕"]]),
      group("cnPeking", "Cooking the duck: glazing/marinade", [], [["honey","꿀 글레이즈"],["maltose","맥아당"],["soy sauce","간장"],["five-spice powder","오향 가루"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","duck"],["P008","possible","scallion"]],
    unknown: "P001 P002 P003",
    presence: {"duck":"core"}
  }),
  makeFood({
    id: "WP_D206",
    name: "Zongzi",
    scope: "중국 쭝쯔의 단맛·짠맛 지역형과 진장 고기 쭝쯔",
    country: "Wikipedia에서 중국 및 자싱·광둥·차오저우·샤먼·쓰촨·산시 등 지역형을 확인했다.",
    limits: "찹쌀만 있는 형태와 속을 넣는 형태, 지역별 곡물 대안을 구분했다. 타이완 등의 조리형을 중국에 강제로 상속하지 않았다. 포장 잎과 묶는 풀은 섭취 재료에서 제외했다. 육수·소시지의 전 성분은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("cnZong", "Fillings and mainland regional forms", ["glutinous rice","red bean paste","pork belly","Chinese sausage"], [["ham","햄"],["salted duck egg","소금에 절인 오리알"],["taro","토란"],["pork fat","돼지기름"],["shiitake","표고"],["sugar","설탕"],["mung bean","녹두"],["lotus seed paste","연자 소"],["jujube","대추"],["soy sauce","간장"],["egg","달걀"],["pork","돼지고기"],["dried scallop","말린 가리비"],["chicken","닭고기"],["chestnut","밤"],["peanuts","땅콩"],["water chestnut","마름"],["duck","오리"],["dried shrimp","마른 새우"],["Sichuan pepper","쓰촨 산초"],["chili","고추"],["salt","소금"],["yellow glutinous millet","노란 찰기장"],["alkaline water","알칼리수"]]),
      group("cnZongGov", "Jinjiang pork zongzi specific recipe and narrative", [], [["shallot","간충터우(샬롯류)"],["pork shank","돼지 사태"],["lotus seeds","연자"],["MSG","글루탐산나트륨"],["five-spice powder","오향 가루"],["Shaoxing wine","사오싱주"],["stock","육수(원료 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork belly"],["P003","possible","dried shrimp"],["P008","possible","shallot"]],
    unknown: "P002",
    presence: {"glutinous rice":"typical","pork belly":"variant_only"}
  })
];
