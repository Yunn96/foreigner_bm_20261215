import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  cn2Premium: ["https://hk.lkk.com/zh-hk/products/premium-oyster-flavored-sauce","zh-hk","成份","지삼선·사자두 조리표가 지정한 구장 특급 굴소스의 실제 성분은 굴즙(굴·물·소금), 설탕·밀가루·전분 등을 포함한다.","李錦記香港（제품 제조사 성분표）","2026-11-18"],
  cn2Di: ["https://en.wikipedia.org/wiki/Di_san_xian","en","Lead","중국 동북부의 감자·가지·피망 볶음과 선택 마늘·파를 명시한다.","Wikipedia contributors","2026-11-18"],
  cn2DiLkk: ["https://hk.lkk.com/zh-hk/recipes/stir-fried-eggplant-potato-and-green-bell-pepper","zh-hk","材料·調味料·steps","지삼선의 지정 제조사 레시피는 감자·가지·피망·마늘과 구장 특급 굴소스·참기름·전분·물을 쓴다. 채소 음식이라는 이름만으로 굴을 배제하지 않는다.","李錦記香港（전문 조리 레시피）","2026-11-18"],
  cn2Lu: ["https://en.wikipedia.org/wiki/L%C3%BCdagun","en","Lead; Modern and Traditional Lüdagun","중국 만주 및 베이징 떡. 현대 찹쌀·팥소형과 전통 기장·흑설탕 시럽형을 구분한다.","Wikipedia contributors","2026-11-18"],
  cn2Cong: ["https://en.wikipedia.org/wiki/Cong_you_bing","en","Lead; Variations and ingredients","중국 파전병의 밀반죽·파·기름과 선택 회향 잎·깨. 부추 전병과 해외 달걀형은 별도 이름이다.","Wikipedia contributors","2026-11-18"],
  cn2Sour: ["https://en.wikipedia.org/wiki/Hot_and_sour_soup","en","Lead; East Asia: China","중국 산라탕의 두부·버섯·죽순·고기 및 선택 돼지 피, 백후추·진강식초를 확인했다. 다른 국가의 수프 배합은 분리한다.","Wikipedia contributors","2026-11-18"],
  cn2SourZh: ["https://zh.wikipedia.org/wiki/%E9%85%B8%E8%BE%A3%E6%B1%A4","zh","Main composition paragraph and general infobox","중문 본문은 달걀꽃·표고·전분·참기름을 보완한다. 일반 구성표의 파는 가능 성분이며, 어육 반죽의 국가별 범위는 미분리여서 새 해산물 판정으로 쓰지 않는다. 쓰촨 기원 원연구 경고도 보존한다.","Wikipedia contributors","2026-11-18"],
  cn2Mala: ["https://en.wikipedia.org/wiki/Mala_xiang_guo","en","Lead; Description and ingredients; regional varieties","중국 볶음 마라샹궈의 고객 선택 고기·해산물·채소, 감자·연근·버섯·소/돼지/닭고기와 양파·생강을 직접 확인했다. 국물 마라탕 비교 절은 별개다.","Wikipedia contributors","2026-11-18"],
  cn2MalaSauce: ["https://hk.lkk.com/zh-hk/products/sichuan-style-spicy-stir-fry-sauce-mala-flavour","zh-hk","Product use instructions and 成份","이금기 마라샹궈 소스의 직접 조리법과 새우 분말·말린 마늘·생강·콩 발효장·참깨 등을 확인했다. 고객이 채소만 고르더라도 이 소스 변형은 새우 가능 근거가 있다.","李錦記香港（명명 요리용 제품의 조리법·성분표）","2026-11-18"],
  cn2LuGov: ["https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202203/t20220320_2634679.html","zh","护国寺小吃 managers interview paragraphs","베이징시가 재게시한 베이징일보의 점포 담당자 인터뷰에 흑설탕·목서 소스 복고형, 산사·말차형, 호두·말차형을 명시한다. 전체 배합이나 판매 수치 검증으로 확대하지 않는다.","北京市人民政府门户网站; 北京日报의 명명 점포 담당자 인터뷰","2026-11-18"],
  cn2Lion: ["https://en.wikipedia.org/wiki/Lion's_Head_(food)","en","Lead; modern variations; historical quotation distinguished","중국 화이양 사자두의 돼지·쇠고기·채식 변형 및 맑은/간장 조림을 명시한다. 옛 조리 인용을 현대 전 조리법의 필수로 사용하지 않는다.","Wikipedia contributors","2026-11-18"],
  cn2LionLkk: ["https://hk.lkk.com/zh-hk/recipes/braised-pork-meatballs---chinese-lions-head","zh-hk","材料·steps","이금기 사자두의 달걀흰자·양파·파·마늘·두부·생강·전분·굴소스 배합. 조리 단계에만 나오는 닭 조미분은 재료표 누락으로 명시하고 세부 제품은 알 수 없게 남긴다.","李錦記香港（전문 조리 레시피）","2026-11-18"],
  cn2Ant: ["https://en.wikipedia.org/wiki/Ants_climbing_a_tree","en","Lead and preparation","중국 쓰촨 다짐육 당면. 돼지고기는 고기 예이며 식초·간장·참기름·마늘·파·생강·고추장은 가능 조미다.","Wikipedia contributors","2026-11-18"],
  cn2Red: ["https://en.wikipedia.org/wiki/Red_braised_pork","en","Lead; variations","중국 홍샤오러우는 돼지 삼겹살 조림이다. 중국 각 성의 양념 차이, 상하이의 얼음설탕·사오싱주 및 선택 달걀을 확인했다.","Wikipedia contributors","2026-11-18"],
  cn2Sheng: ["https://en.wikipedia.org/wiki/Shengjian_mantou","en","Lead; Ingredients; Serving","중국 쑤저우·상하이의 생전 포자. 돼지·닭·돼지와 새우/게의 변형, 젤라틴·파·깨와 식초를 명시한다.","Wikipedia contributors","2026-11-18"],
  cn2Egg: ["https://en.wikipedia.org/wiki/Stir-fried_tomato_and_scrambled_eggs","en","Lead and Preparation","중국 가정식 토마토 달걀볶음의 달걀·토마토·기름·소금·설탕과 케첩 변형을 확인했다. 유사한 외국 요리는 제외한다.","Wikipedia contributors","2026-11-18"],
  cn2EggGov: ["https://www.shanghai.gov.cn/nw17239/20260706/49d19779e336481480716077134106d0.html","zh","第1–4步","상하이시의 토마토 달걀볶음 조리 설명은 물·토마토소스·쪽파와 닭 조미료(鸡精)를 쓴다. 조미료 상표나 원료표는 없으므로 성분을 추정하지 않는다.","上海市人民政府门户网站（조리 안내）","2026-11-18"],
  cn2Taro: ["https://en.wikipedia.org/wiki/Taro_cake","en","Lead; regional home-style; In other cultures","중국 남부·광둥 토란떡과 중국/홍콩 이용, 말레이시아의 yam cake 명칭을 확인했다. 돼지고기·버섯·소시지·파는 통상/선택 구성이다.","Wikipedia contributors","2026-11-18"],
  cn2TaroLkk: ["https://hk.lkk.com/zh-hk/flavours-that-bind/stories/the-chinese-new-year-dishes","zh-hk","中國的芋頭糕 paragraph","이금기 조리 설명은 중국 토란떡에 토란·염장육·마른 새우·가리비를 쓰는 형태와 차오저우 고추기름 곁들임을 제시한다. 다른 명절 음식 문단은 합치지 않는다.","李錦記香港（전문 조리·조미 설명）","2026-11-18"],
  cn2Liangfen: ["https://en.wikipedia.org/wiki/Liangfen","en","Lead; starch preparation; sauces; related dishes","중국 량펀의 녹두·완두·감자 전분 대안과 간장·식초·참깨장·마늘·당근·고추기름을 확인했다. 유사 병아리콩 요리 등과 구분한다.","Wikipedia contributors","2026-11-18"],
  cn2You: ["https://en.wikipedia.org/wiki/Youtiao","en","Lead and Chinese serving contexts","중국 유탸오의 밀가루 반죽·소금·튀김을 확인했다. 곁들이는 우유나 다른 나라의 속 채운 제품을 기본 반죽에 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  cn2YouAngel: ["https://dimsum.angelyeast.com/contents/4132/75180.html","zh","自制香酥油条 recipe; Q&A on hardening","안기효모의 전문 면점 조리 안내는 달걀·팽창제·물·설탕·기름을 쓰며, 굳음 방지 선택지로 버터·돼지기름·쇼트닝·달걀을 제시한다. 임의의 지방을 식물성으로 가정하지 않는다.","安琪酵母 安琪面点（전문 제빵·면점 기술 조리 안내）","2026-11-18"],
  cn2Mian: ["https://en.wikipedia.org/wiki/Mianwo","en","Lead","중국 후베이 우한의 튀김 고리. 콩물·쌀물·가루·깨·중국파와 단 고구마 변형을 명시한다.","Wikipedia contributors","2026-11-18"],
  cn2Lao: ["https://en.wikipedia.org/wiki/Laobing","en","Lead and preparation","중국 북부의 무발효 전병. 소금·가루·물의 기본형과 선택 파/흑설탕, 별도 차오빙 이용을 구분한다.","Wikipedia contributors","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D652",
    name: "Disanxian",
    scope: "중국 지삼선과 이금기의 굴소스 조리형",
    country: "Wikipedia는 중국 동북부 요리와 중국 북부 이용을 명시한다.",
    limits: "주재료 세 채소와 선택 향신채, 특정 조리법의 굴소스를 분리했다. 모든 지삼선의 굴 함유 또는 무육류 여부를 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Di", "Lead: three vegetables and optional aromatics", ["potato","eggplant","sweet pepper","garlic","spring onion"]),
      group("cn2DiLkk", "Specific recipe seasoning table", [], [["cooking oil","식용유"],["premium oyster sauce","구장 특급 굴소스"],["sesame oil","참기름"],["starch","전분"],["water","물"]]),
      group("cn2Premium", "Named sauce ingredient declaration", [], [["oyster","소스 속 굴"],["sugar","소스 속 설탕"],["salt","소스 속 소금"],["wheat flour","소스 속 밀가루"],["modified corn starch","소스 속 변성 옥수수 전분"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","oyster"],["P008","possible","garlic"]],
    unknown: "E005 P001 P002"
  }),
  makeFood({
    id: "WP_D653",
    name: "Lüdagun",
    scope: "뤼다군의 현대 찹쌀 팥소형과 기록된 전통 기장형",
    country: "중국 만주에서 유래해 베이징에서 알려진 간식이라는 본문을 확인했다.",
    limits: "원래 재료의 시럽은 현대 팥소형의 필수가 아니라 전통형의 소다. 동물성 재료가 열거되지 않았다는 사실을 무동물성 인증으로 쓰지 않는다. 가공 팥소의 기름·첨가물은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Lu", "Infobox and Modern/Traditional Lüdagun", ["glutinous rice flour","soybean flour","red bean paste","brown sugar syrup"], [["water","물"],["millet flour","전통형 기장가루"]]),
      group("cn2LuGov", "Named contemporary shop variants", [], [["osmanthus sauce","목서 소스"],["hawthorn cake","산사 과자"],["matcha","말차"],["walnuts","호두"]])
    ],
    predicates: [],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003 P008",
    presence: {"glutinous rice flour":"typical","red bean paste":"variant_only","brown sugar syrup":"variant_only"}
  }),
  makeFood({
    id: "WP_D654",
    name: "Cong you bing",
    scope: "중국 총유빙의 파를 겹쳐 넣는 기본형",
    country: "Wikipedia의 중국 밀반죽 전병 정의와 명명된 파 구성을 확인했다.",
    limits: "파는 이 음식 정의의 기본 구성이다. 타이완 단빙의 달걀 및 북미 찍는 소스를 중국 총유빙에 필수로 넣지 않았다. 튀김유와 가공 반죽의 원료는 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Cong", "Lead and variations", ["wheat dough","scallion","oil","sesame seeds"], [["fennel greens","회향 잎"]])
    ],
    predicates: [["P008","core","scallion"]],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003",
    presence: {"scallion":"core"}
  }),
  makeFood({
    id: "WP_D655",
    name: "Hot and sour soup",
    scope: "중국 산라탕의 육류·채소 배합과 문서의 선택 재료",
    country: "국가 연결은 영·중문이 중국으로 일치하나 성·지역 기원 설명은 일치하지 않아 특정 지역을 확정하지 않는다.",
    limits: "미국형 육수·일본형 다시를 상속하지 않았다. 중문 구성표의 생선 반죽은 국가별 범위가 불명확해 별도 해산물 확정 근거로 채택하지 않았다. 육수 동물종과 소스의 모든 성분은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Sour", "China section only", ["vinegar","white pepper","tofu","wood ear fungus","bamboo shoots","pork","pork blood"], [["daylily buds","원추리 꽃봉오리"],["carrot","당근"],["meat broth","고기 육수(동물 종 미상)"]]),
      group("cn2SourZh", "General composition paragraph; infobox scallion", [], [["egg","달걀꽃"],["shiitake","표고"],["starch","전분"],["sesame oil","참기름"],["dried chili","마른 고추"],["scallion","파"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","unknown","meat broth"],["P008","possible","scallion"]],
    unknown: "P003",
    presence: {"pork":"variant_only","pork blood":"variant_only"}
  }),
  makeFood({
    id: "WP_D656",
    name: "Mala xiang guo",
    scope: "고객이 재료를 고르는 중국 볶음 마라샹궈",
    country: "영문 정의와 볶음 재료 절이 중국 음식으로 명시한다. 국물 마라탕과 조리법을 구분한다.",
    limits: "42단계 해산물 가능 판정을 보존하고 표시 재료로 다시 연결했다. 고객 선택 고기들을 필수로 만들지 않는다. 특정 소스 속 새우·마늘은 제품 변형에만 귀속하며 국물형 비교 절의 재료를 상속하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Mala", "Direct stir-fry description and ingredient section; reopened seafood claim", ["Sichuan peppercorn","dried chili","tofu","potato","beef","pork","chicken","seafood"], [["lotus root","연근"],["cauliflower","콜리플라워"],["mushrooms","버섯"],["meatballs","고기 완자(동물 종 미상)"],["fuzhu","말린 두부 껍질"],["glass noodles","당면"],["bamboo shoots","죽순"],["onion","양파"],["ginger","생강"]]),
      group("cn2MalaSauce", "Specific sauce ingredient list and garlic stir-fry instructions", [], [["mala stir-fry sauce","마라샹궈 소스(명명 제품)"],["shrimp powder","소스 속 새우 분말"],["garlic","소스 속 마늘 및 볶기 마늘"],["soybean oil","대두유"],["soy sauce","간장"],["sesame paste","참깨장"],["sesame oil","참기름"],["sesame","깨"],["fermented soybean paste","발효 대두장"],["fermented broad bean paste","발효 잠두장"],["douchi","발효 검은콩"],["sugar","설탕"],["salt","소금"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","seafood"],["P008","possible","onion"]],
    unknown: "",
    presence: {"beef":"variant_only","pork":"variant_only","chicken":"variant_only"},
    showExisting: [["R42_WP_D656_I001","seafood","해산물","cn2Mala"]]
  }),
  makeFood({
    id: "WP_D657",
    name: "Lion's Head (food)",
    scope: "중국 사자두의 돼지·쇠고기·채식형과 이금기 돼지고기 조리형",
    country: "Wikipedia는 중국 화이양·양저우·전장 및 상하이 맥락을 명시한다.",
    limits: "돼지고기는 모든 변형의 필수가 아니다. 달걀흰자·굴소스·파류는 지정 현대 레시피로 보완했다. 닭 조미분은 재료표에는 없고 조리 단계에만 있어 양·상표·전체 배합은 미확정으로 보존한다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Lion", "Lead and modern variations", ["pork","beef","napa cabbage","soy sauce","water chestnut"], [["bamboo shoots","죽순"],["tofu","두부"]]),
      group("cn2LionLkk", "Specific meatball and sauce ingredient tables plus step-only chicken powder", [], [["onion","양파"],["ginger","생강"],["salt","소금"],["sugar","설탕"],["white pepper","백후추"],["premium oyster sauce","구장 특급 굴소스"],["Shaoxing wine","사오싱주"],["black sesame oil","검은 참기름"],["starch","전분"],["egg white","달걀흰자"],["scallion","파"],["water","물"],["garlic","마늘"],["red chili","붉은 고추"],["chicken powder","닭 조미분(제품·세부 배합 미상)"]]),
      group("cn2Premium", "Exact oyster sauce named in recipe", [], [["oyster","소스 속 굴"],["wheat flour","소스 속 밀가루"],["modified corn starch","소스 속 변성 옥수수 전분"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","oyster"],["P008","possible","onion"]],
    unknown: "",
    presence: {"pork":"variant_only","beef":"variant_only"}
  }),
  makeFood({
    id: "WP_D658",
    name: "Ants climbing a tree",
    scope: "마이상수의 다짐육과 당면을 볶는 기록 조리형",
    country: "Wikipedia가 중국 쓰촨 요리라고 명시한다.",
    limits: "다짐육은 기록된 기본 구성이나 동물종의 완결된 대안 집합은 없다. 돼지고기 예만으로 모든 배합을 돼지고기로 고정하지 않고 소고기는 종 미확정 보류로 남긴다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Ant", "Lead and preparation", ["ground meat","bean thread noodles","pork","soy sauce","garlic","scallion"], [["rice vinegar","쌀식초"],["vegetable oil","식물성 기름"],["sesame oil","참기름"],["ginger","생강"],["chili paste","고추장"]])
    ],
    predicates: [["E001 E002 E003 E004","core","ground meat"],["E005 P001","possible","pork"],["P002","unknown","ground meat"],["P008","possible","garlic"]],
    unknown: "P003",
    presence: {"pork":"variant_only","ground meat":"core"}
  }),
  makeFood({
    id: "WP_D659",
    name: "Red braised pork belly",
    scope: "중국 홍샤오러우의 돼지 삼겹살 조림과 지역 양념",
    country: "Wikipedia는 중국 후난·상하이를 포함한 지역 변형으로 명시한다.",
    limits: "돼지고기와 양념·달걀·채소를 분리했다. 밥과 따로 곁들이는 채소를 모두 필수 배합으로 합치지 않는다. 특정 정부 규격 설명을 전 중국 조리법 강제로 사용하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Red", "Lead, optional braised eggs, Shanghai variant", ["pork belly","ginger","garlic","sugar","soy sauce","rice wine","egg"], [["chili","고추"],["star anise","팔각"],["aromatic spices","향신료(세부 미상)"],["rock sugar","얼음설탕"],["Shaoxing wine","사오싱주"],["vegetables","조림 채소"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork belly"],["P008","possible","garlic"]],
    unknown: "P002 P003",
    presence: {"egg":"variant_only","pork belly":"core"}
  }),
  makeFood({
    id: "WP_D661",
    name: "Shengjian mantou",
    scope: "중국 생전만두의 돼지·닭·해산물 혼합 속",
    country: "Wikipedia는 쑤저우·상하이의 만두와 장강 델타 확산을 명시한다.",
    limits: "통상 돼지고기형과 닭고기·새우·게 변형을 구분했다. 젤라틴의 원료종은 명시하지 않아 소고기 여부를 확인하지 못한다. 별도 맑은 수프를 만두의 필수 재료로 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Sheng", "Ingredients and serving", ["dough","pork","gelatin","green onion","sesame"], [["chicken","닭고기"],["prawns","새우"],["crab meat","게살"],["cooking oil","식용유"],["water","물"],["vinegar","진강 식초"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","unknown","gelatin"],["P003","possible","prawns"],["P008","possible","green onion"]],
    unknown: "",
    presence: {"pork":"typical","green onion":"typical"}
  }),
  makeFood({
    id: "WP_D663",
    name: "Stir-fried tomato and scrambled eggs",
    scope: "중국 토마토 달걀볶음과 상하이 공공 조리 안내의 양념형",
    country: "Wikipedia가 중국 가정식으로 명시하고 상하이시 조리 안내가 현지형을 보완한다.",
    limits: "달걀은 기본 구성이다. 파와 닭 조미료는 공공 안내의 변형이며, 鸡精 제품의 동물성 원료·첨가물 배합은 미확정이라 관련 조건을 보류한다. 유사한 샥슈카·필리핀 요리의 양념은 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Egg", "Lead and preparation", ["egg","tomato","oil","salt","sugar"], [["ketchup","케첩"]]),
      group("cn2EggGov", "Specific cooking steps 1–4", [], [["water","물"],["scallion","쪽파"],["chicken seasoning","지징(鸡精·원료 배합 미상)"]])
    ],
    predicates: [["E001 E003","core","egg"],["P008","possible","scallion"],["E002 E004 E005 P001 P002 P003","unknown","chicken seasoning"]],
    unknown: "",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP_D664",
    name: "Taro cake",
    scope: "중국 토란떡과 말레이시아에서 yam cake라고 부르는 관련 음식",
    country: "Wikipedia가 중국/홍콩 및 말레이시아 명칭을 직접 연결한다. 말레이시아 모든 가정의 배합이 광둥형과 같다는 뜻은 아니다.",
    limits: "토란은 yam이라는 영어 메뉴명과 구별했다. 돼지고기·새우·파는 가능 성분이며 제품마다 달라질 수 있다. 특정 말레이시아 조리표를 새로 확보하지 못해 광둥 조리표를 말레이시아 필수 배합으로 단정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Taro", "Lead: taro/rice flour and usual additions", ["taro","rice flour","pork","Chinese mushroom","scallion"], [["Chinese sausage","중국식 소시지"]]),
      group("cn2TaroLkk", "China taro cake preparation description", [], [["cured meat","염장육(세부 원료 미상)"],["dried shrimp","마른 새우"],["dried scallop","말린 가리비"],["Chiu Chow chili oil","차오저우 고추기름(명명 제품)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","unknown","Chinese sausage"],["P003","possible","dried shrimp"],["P008","possible","scallion"]],
    unknown: "",
    presence: {"pork":"typical"}
  }),
  makeFood({
    id: "WP_D1100",
    name: "Liangfen",
    scope: "중국 량펀의 전분 젤리와 문서의 찬 양념형·란저우 볶음형",
    country: "Wikipedia가 중국 북부와 쓰촨·칭하이 이용을 명시한다.",
    limits: "전분 세 종류의 대안 구조를 보존했다. 과거 질경이씨 사용과 유사한 병아리콩 별도 요리를 현재 공통 재료로 합치지 않는다. 소스의 완전 조성과 업소별 기름은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Liangfen", "Lead and starch preparation", ["water","savory sauce","mung bean starch","pea starch","potato starch"]),
      group("cn2Liangfen", "Seasoned cold strips and Lanzhou stir-fry distinction", [], [["soy sauce","간장"],["vinegar","식초"],["sesame paste","참깨장"],["garlic","마늘"],["carrot","당근"],["chili oil","고추기름"]])
    ],
    predicates: [["P008","possible","garlic"]],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003"
  }),
  makeFood({
    id: "WP_D1101",
    name: "Youtiao",
    scope: "중국 유탸오 기본형과 안기효모의 달걀·유지 조리형",
    country: "Wikipedia가 중국 기원을 명시하며 중국 제빵 제조사의 실제 조리표로 반죽을 보완했다.",
    limits: "기본 밀반죽만 보고 달걀·유제품·돼지고기 부재를 단정하지 않는다. 쇼트닝의 원료종은 미확정이다. 간쑤 공공 PDF는 접근 실패하여 성분 근거로 쓰지 않았다. 별도 우유·콩국·죽은 반죽에 섞지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2You", "Lead", ["wheat flour dough","salt"]),
      group("cn2YouAngel", "Exact recipe and hardening Q&A", [], [["egg","달걀"],["rising agent","유탸오 팽창제(세부 조성 미상)"],["water","물"],["sugar","설탕"],["cooking oil","식용유"],["butter","버터"],["lard","돼지기름"],["shortening","쇼트닝(원료 유지 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","lard"],["P002 P003","unknown","shortening"]],
    unknown: "P008"
  }),
  makeFood({
    id: "WP_D1103",
    name: "Mianwo",
    scope: "우한 몐워의 짠 반죽과 고구마 변형",
    country: "Wikipedia는 중국 후베이 우한 음식으로 직접 명시한다.",
    limits: "soy milk와 rice milk는 우유로 번역하지 않았다. 단 고구마형에 파가 반드시 들어간다고 단정하지 않는다. flour의 곡물과 튀김유의 종류는 명시되지 않아 추정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Mian", "Lead named composition and sweet-potato variant", ["soy milk","rice milk","flour","sesame","Chinese scallion","sweet potato"])
    ],
    predicates: [["P008","possible","Chinese scallion"]],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003",
    presence: {"Chinese scallion":"typical","sweet potato":"variant_only"}
  }),
  makeFood({
    id: "WP_D1104",
    name: "Laobing",
    scope: "중국 라오빙의 기본형과 파·흑설탕 속 변형",
    country: "Wikipedia는 베이징을 포함한 중국 북부의 주식 전병으로 명시한다.",
    limits: "기존 37단계 파 가능 판정을 보존했다. 라오빙을 고기·채소와 다시 볶는 차오빙은 별도 요리여서 고기를 전병의 필수로 합치지 않는다. 가루·기름의 상세 원료는 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("cn2Lao", "Lead and plain/scallion/brown-sugar forms", ["flour","salt","water","scallions","brown sugar"])
    ],
    predicates: [["P008","possible","scallions"]],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003"
  })
];
