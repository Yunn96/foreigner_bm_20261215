import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  twWiki8: ["https://en.wikipedia.org/wiki/Peanut_ice_cream_roll","en","재료표와 본문 105–112행","이란의 얇은 밀피·땅콩엿·빙과·고수. 토란 또는 타피오카 바부를 쓰는 식물성 조리형이 있다.","Wikipedia contributors","2026-11-17"],
  twKindPeanutWrap: ["https://www.kindfoodtw.com/blogs/homekitchen/130821","zh","23–33행 레시피","대만 아이스크림 제조사의 땅콩빙과롤에 자사 해염 땅콩 빙과 한 스쿱. 고수는 선택.","KIND FOOD 康福先生 조리팀","2026-11-17"],
  twKindPeanutIce: ["https://www.kindfoodtw.com/products/低卡高蛋白冰淇淋-海鹽花生","zh","동일 제품 52–59행 성분과 함유 표시","유청단백·크림·땅콩버터를 명시하고 달걀과 유제품을 함유한다고 별도로 표시한다. 달걀 부위나 사용 공정은 특정하지 않는다.","KIND FOOD 康福先生 제조사","2026-11-17"],
  twWiki12: ["https://en.wikipedia.org/wiki/Taiwanese_beef_noodle_soup","en","재료표·역사·조리형 115–135행","대만식 홍샤오 소고기국수의 간장 국물, 소고기와 면, 채소와 절임·파. 돼지창자는 따로 주문할 수 있는 반찬이다.","Wikipedia contributors","2026-11-17"],
  twBeefStyles: ["https://zh.wikipedia.org/wiki/臺灣牛肉麵","zh","역사와 조리형 147·160행","대만에서 발달한 산둥·쓰촨풍 홍샤오의 두반장 사용 차이.","Wikipedia contributors","2026-11-17"],
  twDinTaiBeef: ["https://www.dintaifung.com.tw/food_show.php?cid=9","zh","홍샤오 소고기국수 메뉴 23–29행","딘타이펑의 소뼈 국물·소힘줄·소고기와 자가제 달걀 면.","鼎泰豐 대만 레스토랑","2026-11-17"],
  twBeefTaiyuan: ["https://food-safety.tycg.gov.tw/TYFoodProductDetail.aspx?id=aa685ced-3934-ef11-a201-005056b7f485&n=1075&pid=093aad37-825f-ef11-a202-005056b7f485&sms=0","zh","자체 주방 원재료 242–279행","타오위안 시 공개 조리 자료에서 소뼈와 고기, 양파·무·당근·배추·고추·간장을 확인.","桃園市政府 식품안전 플랫폼 / 공급 주방","2026-11-17"],
  twShiweiGuanBeef: ["https://www.shiweiguantw.com/product/braised-beef/","zh","홍샤오 우육면 배합 153–162행","대만 제조사 면은 밀가루·소금·물. 소고기 국물 농축 분말의 복합 조미료에 유당이 기재돼 있다.","十味觀 대만 식품 조리·제조사","2026-11-17"],
  twWiki22: ["https://en.wikipedia.org/wiki/QQ_egg","en","재료표 및 지역명 105–118행","대만 야시장의 고구마·타피오카·설탕 경단 튀김. 단은 달걀 모양을 가리키는 음식명으로 달걀 원재료가 열거되지 않는다.","Wikipedia contributors","2026-11-17"],
  twKkyCheeseBalls: ["https://www.kky.com.tw/en/product-detail/100/","en","제품 설명 17–22행","타이난 생산자의 타이눙 57호 고구마로 만든 QQ 볼의 속은 치즈소스.","瓜瓜園 K.K. Orchard 고구마 제조사","2026-11-17"],
  twCheeseSauceDefinition: ["https://en.wikipedia.org/wiki/Cheese_sauce","en","치즈소스 정의 132·138행","보통 치즈 또는 가공치즈를 주재료로 한다. 개별 제품 속의 정확한 치즈 종류는 알 수 없다.","Wikipedia contributors","2026-11-17"],
  twTripodPot: ["https://www.tripodking.com.tw/question.php?cID=2","zh","매장 32–45행","딩왕 매장 기본 마라탕 냄비에 오리피와 두부를 제공한다.","鼎王麻辣鍋 대만 식당","2026-11-17"],
  twTripodBase: ["https://www.tripodking.com.tw/story.php?Key=3","zh","대표 마라 국물 38–42행","딩왕 마라 국물에 쇠기름·채소와 과일·향신료, 우유 함유 표기가 있다.","鼎王麻辣鍋 대만 식당","2026-11-17"],
  twWowPot: ["https://wangmart.wowprime.com/products/chinhuajiao-spicy-hot-pot-soup-base","zh","青花驕 750g 鴨血鍋 58–66행","왕핀 제품의 오리피, 마라 소스 속 돼지뼈·유당·분유·파류, 조미분 속 가쓰오. 같은 공장 표시와 제품 성분은 구분한다.","王品集團 青花驕 대만 조리팀","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP_D186",
    name: "Peanut ice cream roll",
    scope: "이란 야시장의 땅콩빙과롤. 밀전병으로 엿에 굳힌 땅콩 부스러기와 빙과를 만다. 전통 바부와 대만 조리팀의 유청·크림 빙과를 구분했다.",
    country: "대만 이란 야시장·사원 축제에서 먹는 간식.",
    limits: "달걀은 특정 빙과의 함유 표시에서 확인했다. 바부 배합이나 전병에 달걀이 필수라는 뜻은 아니다. 고수는 뺄 수 있다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki8", "이란 기원, 재료표와 바부 107–112행", ["wheat wrapper","peanut brittle","malt sugar","ice cream","cilantro"], [["taro","토란"],["tapioca","타피오카"]]),
      group("twKindPeanutWrap", "레시피 25–33행에 지정한 빙과", [], [["sea salt peanut ice cream","해염 땅콩 아이스크림"]]),
      group("twKindPeanutIce", "해당 빙과 53·58행, 달걀은 함유 표시", [], [["whey protein concentrate","농축 유청 단백질"],["cream","크림"],["egg (manufacturer declares contains)","달걀(제조사 함유 표시)"],["peanut butter","땅콩버터"],["sugar","설탕"],["sea salt","천일염"]])
    ],
    predicates: [["E001 E004","possible","whey protein concentrate"],["E003","possible","egg (manufacturer declares contains)"]],
    unknown: "E002 E005 P001 P002 P003 P008",
    presence: {"cilantro":"optional","ice cream":"core","wheat wrapper":"core","peanut brittle":"core"}
  }),
  makeFood({
    id: "WP_D192",
    name: "Taiwanese red-braised beef noodle soup",
    scope: "대만에서 발달한 간장 홍샤오 소고기국수. 산둥풍과 쓰촨풍, 딘타이펑 달걀면과 물로 반죽한 제조사 면을 구분했다.",
    country: "대만 현지의 두 지역 전승과 타이베이 우육면 축제, 타오위안 공공 조리기록 및 대만 식당 메뉴.",
    limits: "맑은탕·별도 토마토탕은 범위 밖이다. 돼지창자는 별도 반찬으로만 등장하며 확인한 국물의 돼지고기·해산물 유무는 업소별로 확인해야 한다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki12", "115–135행 홍샤오 국물과 고명", ["beef","soy sauce","vegetables","Chinese noodles"], [["scallion","파"],["pickled mustard greens","겨자잎 절임"]]),
      group("twBeefStyles", "산둥·쓰촨풍 147행", [], [["doubanjiang","두반장"]]),
      group("twDinTaiBeef", "식당 메뉴 29행", [], [["beef bone broth","소뼈 육수"],["beef tendon","소힘줄"],["egg noodles","달걀면"]]),
      group("twBeefTaiyuan", "자체 주방 242–277행", [], [["onion","양파"],["white radish","무"],["carrot","당근"],["napa cabbage","배추"],["chili","고추"],["brown sugar","흑설탕"],["soybean oil","대두유"]]),
      group("twShiweiGuanBeef", "154–155행 소스·조미료와 면", [], [["beef tallow","쇠기름"],["garlic","마늘"],["ginger","생강"],["lactose","유당"],["wheat flour","밀가루"],["salt","소금"],["water","물"],["Sichuan pepper","화자오"],["star anise","팔각"],["rice wine","쌀술"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P008","possible","scallion"]],
    unknown: "P001 P003",
    presence: {"Chinese noodles":"core","soy sauce":"core","vegetables":"typical","beef":"core"}
  }),
  makeFood({
    id: "WP_D1110",
    name: "QQ egg",
    scope: "고구마 기반 대만 야시장 경단 튀김. 기본 전분 반죽과 타이난 생산자의 치즈소스 속 제품을 구분한다.",
    country: "대만 중부·남부에서 QQ단, 북부에서는 고구마볼로 불리는 야시장 음식.",
    limits: "이름만으로 달걀을 성분으로 판정하지 않는다. 치즈소스의 세부 품종이나 전체 제품군의 달걀·유제품 부재는 확인하지 못했다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki22", "기본 반죽 111–113행", ["sweet potato flour","tapioca starch","sugar"]),
      group("twKkyCheeseBalls", "치즈소스 속 제품 17–22행", [], [["yellow sweet potato","노란 고구마"],["cheese sauce","치즈소스"]])
    ],
    predicates: [["E001 E004","possible","cheese sauce"]],
    unknown: "E002 E003 E005 P001 P002 P003 P008",
    refs: ["twCheeseSauceDefinition"]
  }),
  makeFood({
    id: "WP7_AS_154",
    name: "Taiwanese mala hotpot",
    scope: "쓰촨에서 유래해 대만에서 현지화된 얼얼한 훠궈. 타이베이의 식사 형태, 대만 식당의 기본 국물, 대만산 포장 배합을 따로 기록했다.",
    country: "대만 요리 표에서 특히 타이베이에서 먹는다고 밝힌 쓰촨 기원 메뉴. 현지 딩왕 및 왕핀의 마라훠궈를 대조했다.",
    limits: "손님이 골라 넣는 재료를 모든 냄비에 필수로 보지 않는다. 같은 공장에서 취급한다는 달걀·갑각류 표시는 배합에서 제외했다. 측면의 독립된 산차이 국물을 섞지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki2", "대만식 마라훠궈 272행", ["spiced broth"], [["Chinese medicinal spices","중약계 향신료"]]),
      group("twTripodPot", "기본 제공하는 두부·오리피 34행", [], [["duck blood","오리피"],["tofu","두부"]]),
      group("twTripodBase", "딩왕 마라 국물 40–41행", [], [["beef tallow","쇠기름"],["milk products","우유 성분"]]),
      group("twWowPot", "왕핀 조미 소스·분말 63행과 65–66행", [], [["pork bone extract","돼지뼈 추출물"],["pork extract","돼지고기 추출물"],["lard","돼지기름"],["bonito powder","가쓰오 가루"],["milk powder","분유"],["lactose","유당"],["chicken extract","닭 추출물"],["scallion","파"],["garlic","마늘"],["onion","양파"],["ginger","생강"],["soy sauce","간장"],["chili","고추"],["Sichuan pepper","화자오"],["doubanjiang","두반장"],["black bean","검정콩"],["rice wine","쌀술"],["sesame oil","참기름"],["cinnamon","계피"],["clove","정향"],["star anise","팔각"],["fennel","회향"],["bay leaf","월계수잎"],["soybean oil","대두유"],["salt","소금"],["sugar","설탕"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","duck blood"],["P001","possible","pork bone extract"],["P002","possible","beef tallow"],["P003","possible","bonito powder"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"spiced broth":"core"}
  })
];
