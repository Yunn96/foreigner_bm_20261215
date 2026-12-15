import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  twWiki10: ["https://en.wikipedia.org/wiki/Milkfish_congee","en","111–116행","타이난 아침 식사인 밀크피시 뱃살죽. 생선뼈 육수·후추·파를 대조했다.","Wikipedia contributors","2026-11-17"],
  twWiki11: ["https://en.wikipedia.org/wiki/Danzai_noodles","en","128–137행","타이난 노점의 단짜이면, 새우 국물과 다진 돼지고기·마늘·고수의 통상형.","Wikipedia contributors","2026-11-17"],
  twWiki16: ["https://en.wikipedia.org/wiki/Taro_ball","en","117–119행","주펀 토란경단. 토란·물에 고구마 또는 감자 가루, 곁들이는 시럽 등.","Wikipedia contributors","2026-11-17"],
  twWiki19: ["https://en.wikipedia.org/wiki/Moon_shrimp_cake","en","115행","대만의 윈난·태국 음식점에서 파는 새우전병. 새우·돼지 지방·마늘을 다진 문단.","Wikipedia contributors","2026-11-17"],
  twWiki20: ["https://en.wikipedia.org/wiki/Chicken_wing_rice_roll","en","110·115행","대만 야시장형 닭날개에 볶음밥을 채워 굽거나 지지는 방식, 버섯·당근과 김치·카레밥 변형.","Wikipedia contributors","2026-11-17"],
  twWiki23: ["https://en.wikipedia.org/wiki/Scallion_bread","en","113–118행","대만의 파빵, 전통 라드와 달걀물.","Wikipedia contributors","2026-11-17"],
  twWiki24: ["https://en.wikipedia.org/wiki/Kiâm-nn̄g-ko","en","106–108행","타이중 펑위안의 짠 스펀지케이크. 조린 돼지고기·샬롯·죽순을 사이에 넣어 찐다.","Wikipedia contributors","2026-11-17"],
  twWiki25: ["https://en.wikipedia.org/wiki/Taiwan_Railway_Bento","en","136·145행","대만 철도 돼지고기 배달 도시락의 판매·밥·돼지고기와 달걀·두부·무 곁들임.","Wikipedia contributors","2026-11-17"],
  twWiki26: ["https://en.wikipedia.org/wiki/Rechao","en","Rechao dishes 192·198행","대만 러차오 메뉴 조사에서 파 소고기 볶음 및 조개볶음을 이름으로 직접 대조.","Wikipedia contributors","2026-11-17"],
  twAnpingCongee: ["https://web.tainan.gov.tw/tnanping/cp.aspx?n=20620&s=7329","zh","虱目魚粥 310–312행","안핑 구청이 밀크피시 뼈와 돼지뼈를 함께 고는 방법을 명시. 굴·새우살 등의 추가형도 구분.","臺南市安平區公所","2026-11-17"],
  twDanzaiChinese: ["https://zh.wikipedia.org/wiki/擔仔麵","zh","156행 주요 재료","밀 면 또는 쌀국수, 콩나물·고수·마늘·식초·새우·고기 소스를 넣는 타이난식.","Wikipedia contributors","2026-11-17"],
  twJiufenBalls: ["https://newtaipei.travel/zh-tw/shop/detail/206796","zh","九份 老友號 140–144행","주펀 토란경단 집. 마·녹차 맛 변형, 붉은콩·생강·땅콩 등의 곁들임.","新北市政府觀光旅遊局","2026-11-17"],
  twMoonFDA: ["https://www.fda.gov.tw/tc/includes/GetFile.ashx?id=f638421414617039380&type=1","zh","月亮蝦餅 原料列表 2386–2422행","대만 식약서 조리 예시의 새우·생선 페이스트, 춘권피, 라드·참기름·전분·백후추.","臺灣衛生福利部食品藥物管理署","2026-11-17"],
  twMoonCookClass: ["https://material.hle.com.tw/wp-content/uploads/2021/12/國中綜合-家政活動學習單合併.pdf","zh","중학교 가정 조리실습 29쪽 1050–1074행","월량하병 5인분의 새우·흰자·어육 또는 갑오징어 페이스트, 소금·설탕·후추·피. 라드·마늘 없이 만드는 분량과 전 조리 순서.","翰林出版 가정과 조리실습 교재","2026-11-17"],
  twWingShop: ["https://www.lioncook.com.tw/lioncook/index.php?action=product_detail&prod_no=P0108800188652","zh","總舖獅來酷客 자체 黃金翅包飯 조리·표시 105–117행","제조 조리팀의 황금 닭날개밥은 마늘·쌀·찹쌀·간장·향신료를 명시.","總舖獅來酷客 전문 조리팀","2026-11-17"],
  twScallionBreadMoA: ["https://taft.moa.gov.tw/cp-1050-1979-8088d-1.html","zh","蔥麵包 재료 52행과 파소 76행","대만 농업부 조리법에 달걀·분유·연유·버터, 파소의 라드 또는 올리브유 대안.","臺灣農業部","2026-11-17"],
  twFengyuanSavory: ["https://www.specialtreasure.com.tw/products/savorycake2","zh","寶才食品 박스형 솜케이크 성분 39–52행","펑위안 제과점의 달걀·우유·버터·돼지고기·표고·마요네즈·튀긴 샬롯과 양념.","寶才食品 전문 제과점","2026-11-17"],
  twRailTaichung: ["https://www.railway.gov.tw/tra-tip-web/tip/tip004/tip421/dishes/1987","zh","臺中 經典排骨便當 505–507행","대만 철도 타이중 지부의 돼지갈비 도시락에 두부피, 달걀, 튀김 또는 어육 가공품.","國營臺灣鐵路股份有限公司","2026-11-17"],
  twRailRound: ["https://www.railway.gov.tw/tra-tip-web/tip/tip004/tip421/dishes/3","zh","排骨便當 圓盒 533행","원형 도시락의 대만산 돼지고기, 두부·달걀·제철 채소.","國營臺灣鐵路股份有限公司","2026-11-17"],
  twLkkScallionBeef: ["https://tw.lkk.com/zh-hk/recipes/twnds19","zh","재료·양념·조리법 80–98 및 111–115행","대만 이금기 파소고기볶음의 굴소스 품명과 마늘·양파·달걀흰자·간장.","李錦記台灣 조리팀","2026-11-17"],
  twLkkOysterSauce: ["https://tw.lkk.com/zh-hk/products/premium-oyster-sauce","zh","실제 사용한 舊庄特級蠔油의 표시 80행","굴·물·소금으로 만든 굴즙을 명시한 해당 제품.","李錦記台灣 제품 원재료","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP_D188",
    name: "Milkfish congee",
    scope: "대만 타이난 밀크피시 뱃살죽. 생선뼈 국물과 안핑에서 생선뼈·돼지뼈를 함께 달이는 조리형을 구분했다.",
    country: "안핑 구청이 타이난·안핑의 아침 식사로 기록했다.",
    limits: "죽에 돼지고기 건더기가 보이지 않아도 안핑식 국물에는 돼지뼈가 들어갈 수 있다. 굴·다른 해물을 더하는 것은 선택이다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki10", "개요·Preparation", ["rice","milkfish","fish bone broth","pepper","scallion"]),
      group("twAnpingCongee", "안핑식 돼지뼈 혼합 육수·선택 재료", [], [["pork bones","돼지뼈"],["oysters","굴"],["shrimp","새우"],["cuttlefish","갑오징어"],["clams","조개"],["crab meat","게살"],["bamboo shoots","죽순"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","milkfish"],["P008","possible","scallion"],["P001 E005","possible","pork bones"]],
    unknown: "P002",
    presence: {"milkfish":"core"}
  }),
  makeFood({
    id: "WP_D189",
    name: "Tàⁿ-á-mī (Danzai noodles)",
    scope: "타이난 단짜이면. 대표형은 새우 향 국물과 새우·고기 소를 쓴다. 관광청은 고기 또는 간장에 조린 달걀을 얹는 형태도 설명하며, 면에는 쌀국수 대안이 있다.",
    country: "타이난에서 유래한 작은 그릇의 국수로 노점 이용이 기록되어 있다.",
    limits: "국물의 새우와 위에 올리는 다진 고기를 구분했다. 각 업소의 고기 소스, 마늘 양과 세부 배합은 확인할 수 없다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki11", "성분표·통상형 128–132행", ["wheat noodles","shrimp-flavored soup","shrimp","minced pork","coriander","garlic"]),
      group("twDanzaiChinese", "156행 면 대안과 토핑", [], [["rice vermicelli","쌀국수"],["vinegar","식초"],["bean sprouts","숙주"]]),
      group("twTainanCreamFill", "관광청 Danzai Noodles 271행", [], [["soy-braised egg","간장 조림 달걀"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","shrimp"],["E005 P001","possible","minced pork"],["P008","possible","garlic"]],
    unknown: "P002",
    presence: {"wheat noodles":"typical","minced pork":"typical","coriander":"typical","garlic":"typical","shrimp":"core"}
  }),
  makeFood({
    id: "WP_D667",
    name: "Taro ball",
    scope: "토란을 으깨 고구마 또는 감자 가루와 물로 빚은 대만 경단. 기본 경단과 함께 파는 토핑·다른 맛 경단을 구분했다.",
    country: "주펀의 전문점과 대만 전역의 토란경단 디저트.",
    limits: "시럽·빙수·더우화와의 조합은 주문별로 달라 토란경단 자체의 필수 재료가 아니다. 별도로 내는 우유 음료·빙수의 성분을 확정할 수 없다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki16", "개요·조리법 117–119행", ["taro","water"], [["sweet potato flour","고구마 가루"],["potato flour","감자 가루"],["syrup","시럽"]]),
      group("twJiufenBalls", "주펀점에서 판매하는 맛 변형 및 곁들임 141–142행", [], [["green tea","녹차"],["yam","마"],["red beans","팥"],["ginger","생강"],["peanut","땅콩"]])
    ],
    predicates: [],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D670",
    name: "Moon shrimp cake",
    scope: "월량하병. 대만의 윈난·태국 음식점에서 새우를 두 장의 피 사이에 넣는다. 백과와 식약서의 돼지 지방 배합, 가정과 조리실습의 흰자·해물 배합을 구분했다.",
    country: "대만 현지 식당의 간식 및 대만 가정과 조리 실습 음식.",
    limits: "두 조리표의 차이를 반영해 라드와 마늘을 모든 제품의 필수 성분으로 단정하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki19", "115행 새우전병 조리", ["shrimp","garlic","pork fat","spring roll wrapper","sweet chili sauce"]),
      group("twMoonFDA", "月亮蝦餅 原料 목록", [], [["fish paste","생선 페이스트"],["sesame oil","참기름"],["sugar","설탕"],["starch","전분"],["white pepper","백후추"],["monosodium glutamate","글루탐산나트륨"]]),
      group("twMoonCookClass", "가정과 실습 29쪽 반죽 배합", [], [["egg white","달걀흰자"],["cuttlefish paste","갑오징어 페이스트"],["corn flour","옥수수 가루"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","shrimp"],["E005 P001","possible","pork fat"],["P008","possible","garlic"]],
    unknown: "P002",
    presence: {"pork fat":"variant_only","garlic":"variant_only","shrimp":"core"}
  }),
  makeFood({
    id: "WP_D1108",
    name: "Chicken wing rice roll",
    scope: "대만식 닭날개밥. 뼈를 뺀 닭날개에 양념밥을 채워 굽는다. 김치·카레 볶음밥형과 마늘·찹쌀을 쓰는 대만 제조사 배합을 확인했다.",
    country: "대만 여러 야시장과 가오슝 루이펑의 변형을 확인했다.",
    limits: "김치나 카레라는 명칭만으로 생선소스·육류를 확정할 수 없다. 마늘은 제조사가 공개한 해당 배합에서 확인했다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki20", "개요와 지역 변형", ["chicken wings","fried rice","oil","mushrooms","carrots"], [["kimchi fried rice","김치볶음밥"],["curry rice","카레밥"]]),
      group("twWingShop", "제품 실제 배합 107·117행", [], [["garlic","마늘"],["glutinous rice","찹쌀"],["white rice","쌀"],["soy sauce","간장"],["salt","소금"],["sugar","설탕"],["star anise","팔각"],["cinnamon","계피"],["cloves","정향"],["fennel","회향"],["Sichuan pepper","화자오"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken wings"],["P008","possible","garlic"]],
    unknown: "P001 P002 P003",
    presence: {"chicken wings":"core"}
  }),
  makeFood({
    id: "WP_D1111",
    name: "Scallion bread",
    scope: "대만식 파빵. 빵에 파를 올리고 전통형은 돼지기름을 쓰며 농업부 조리법은 올리브유로 바꿀 수 있다고 명시한다.",
    country: "대만 제과점의 아침·간식 메뉴로 농업부의 파빵 조리법도 확인했다.",
    limits: "라드와 식물성 기름의 선택은 파소에 관한 것이다. 같은 농업부 조리법의 빵 반죽에는 달걀·버터·연유가 있다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki23", "113–118행 파와 전통형 라드·달걀물", ["bread","scallion","lard","egg wash"]),
      group("twScallionBreadMoA", "반죽 52행, 파소 76행", [], [["egg","달걀"],["milk powder","분유"],["condensed milk","연유"],["butter","버터"],["olive oil","올리브유"],["bread flour","강력분"],["plain flour","중력분"],["sugar","설탕"],["salt","소금"],["yeast","효모"],["water","물"],["white pepper","백후추"]])
    ],
    predicates: [["P008","core","scallion"],["E001 E002 E003 E004 E005 P001","possible","lard"]],
    unknown: "P002 P003",
    presence: {"lard":"variant_only","egg wash":"typical","scallion":"core"}
  }),
  makeFood({
    id: "WP_D1113",
    name: "Kiâm-nn̄g-ko",
    scope: "펑위안식 짭짤한 스펀지케이크. 돼지고기·샬롯·죽순을 케이크 사이에 채워 찐다. 바오차이 제품은 계란·우유·버터·마요네즈·표고도 명시한다.",
    country: "타이중 펑위안 유래의 향토 케이크와 현지 제과점의 제품 표시를 대조했다.",
    limits: "달걀이 든 케이크 반죽을 이름만 보고 추정하지 않고 실제 제품 재료로 확인했다. 브랜드별 분량과 마요네즈 배합은 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki24", "106–108행 기본 구성", ["flour","braised minced pork","shallots","minced bamboo shoots"]),
      group("twFengyuanSavory", "박스형 제품 표시 46행", [], [["egg","달걀"],["milk","우유"],["butter","버터"],["sugar","설탕"],["shiitake mushrooms","표고버섯"],["mayonnaise","마요네즈"],["soy sauce","간장"],["salt","소금"],["pepper","후추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","braised minced pork"],["P008","core","shallots"]],
    unknown: "P002 P003",
    presence: {"braised minced pork":"core","shallots":"core"}
  }),
  makeFood({
    id: "WP6_AS_002",
    name: "Taiwan Railway pork-chop bento",
    scope: "대만 철도의 돼지갈비 도시락. 밥과 돼지고기를 담는 상품 중 원형, 타이중 클래식형을 구분했다. 타이중 상품은 튀김 또는 어육 가공품을 명시한다.",
    country: "대만 철도 운영사의 실제 점심·저녁 상품과 철도 도시락 연혁을 확인했다.",
    limits: "철도 회사 전체 도시락에는 다른 주재료 상품도 있다. 이 기록은 돼지갈비 메뉴에 한정한다. 알레르기 안내를 근거로 특정 갑각류 토핑을 만들지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki25", "철도 돼지고기 도시락 136·145행", ["pork chop","rice","braised eggs","dried tofu","dried white radish"]),
      group("twRailTaichung", "經典排骨便當 타이중 배합 507행", [], [["fish paste product","어육 가공품"],["tofu skin","두부피"],["seasonal vegetables","제철 채소"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork chop"],["P003","possible","fish paste product"]],
    unknown: "P002 P008",
    presence: {"pork chop":"core"},
    refs: ["twRailRound"]
  }),
  makeFood({
    id: "WP7_AS_158",
    name: "Taiwanese scallion beef",
    scope: "대만 러차오 식당의 총바오뉴러우. 쇠고기·파를 볶고, 이금기 대만 조리법은 달걀흰자·양파·마늘과 실제 굴즙이 든 굴소스를 사용한다.",
    country: "대만 러차오 식당 음식 조사 198행에 직접 이름이 있고 대만 조리팀이 레시피를 제공한다.",
    limits: "해산물 관련 보류는 조리팀이 지정한 굴소스 제품의 굴 표시를 확인한 결과다. 모든 파소고기볶음에 굴을 넣는 것은 아니다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki26", "Rechao menu 198행 stir-fried beef with scallions", ["beef","scallions"]),
      group("twLkkScallionBeef", "조리팀 80–98행 재료와 양념", [], [["onion","양파"],["garlic","마늘"],["chili pepper","고추"],["premium oyster sauce","굴소스"],["rice wine","쌀술"],["soy sauce","간장"],["egg white","달걀흰자"],["starch","전분"]]),
      group("twLkkOysterSauce", "지정 제품 80행 굴즙의 구성", [], [["oyster extract","굴 추출물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P008","core","scallions"],["P003","possible","oyster extract"]],
    unknown: "P001",
    presence: {"beef":"core","scallions":"core"}
  })
];
