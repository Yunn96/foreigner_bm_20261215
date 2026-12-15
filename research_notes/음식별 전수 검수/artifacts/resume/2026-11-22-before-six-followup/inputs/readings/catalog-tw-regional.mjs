import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  twWiki0: ["https://en.wikipedia.org/wiki/Pineapple_cake","en","개요와 Variations, Regional differences 141–179행","파인애플 소, 달걀노른자·설탕·버터 반죽과 전통 라드형, 동과·건과류 변형.","Wikipedia contributors","2026-11-17"],
  twWiki1: ["https://en.wikipedia.org/wiki/Ba-wan","en","개요, History·Preparation 130–161행","전분·쌀가루 껍질, 고기 소, 죽순·표고, 옛 고구마전분 단독 껍질.","Wikipedia contributors","2026-11-17"],
  twWiki3: ["https://en.wikipedia.org/wiki/Chiayi_turkey_rice","en","개요와 Preparation 128–139행","자이 칠면조 밥과 육즙·간장, 라드·샬롯을 쓰는 지역형, 무절임 곁들임.","Wikipedia contributors","2026-11-17"],
  twWiki4: ["https://en.wikipedia.org/wiki/Lard","en","개요·돼지 지방의 정의","라드는 돼지 지방을 가공한 식재료.","Wikipedia contributors","2026-11-17"],
  twWiki5: ["https://en.wikipedia.org/wiki/Coffin_bread","en","개요·Preparation 114–124행","타이난의 튀기거나 구운 식빵 속을 닭·해물·내장·버섯 등의 스튜로 채운다.","Wikipedia contributors","2026-11-17"],
  twWiki6: ["https://en.wikipedia.org/wiki/A-gei","en","개요 및 original ageh 118–124행","단수이 튀긴 두부 안의 당면, 어육 마개와 옛 돼지고기 조림, 소스·곁들임 차이.","Wikipedia contributors","2026-11-17"],
  twWiki7: ["https://en.wikipedia.org/wiki/Iron_egg","en","개요 119–123행","단수이의 달걀·간장 졸임. 닭·메추리·비둘기 알을 사용할 수 있다.","Wikipedia contributors","2026-11-17"],
  twWiki9: ["https://en.wikipedia.org/wiki/Pumpkin_rice_vermicelli","en","Ingredients 및 Preparation 122–146행","펑후·대만 남부의 호박 쌀국수, 말린 해산물·돼지고기·돼지기름 및 식물성 기름 대안.","Wikipedia contributors","2026-11-17"],
  twWiki13: ["https://en.wikipedia.org/wiki/Oyster_vermicelli","en","125–127행 조리형과 국수","굴과 미수아 국수. 돼지 대창이 굴을 대체한 국수와 구분.","Wikipedia contributors","2026-11-17"],
  twWiki14: ["https://en.wikipedia.org/wiki/Danbing","en","개요와 Variations 129–142행","대만 아침 달걀전병 반죽, 파전 기원, 참치·돼지고기·옥수수 소와 소스.","Wikipedia contributors","2026-11-17"],
  twWiki15: ["https://en.wikipedia.org/wiki/Suncake_(Taiwan)","en","개요·기원 142–148행","타이중의 여러 겹 껍질과 맥아당 소를 넣은 과자.","Wikipedia contributors","2026-11-17"],
  twWiki17: ["https://en.wikipedia.org/wiki/Taiwanese_fried_chicken","en","개요·Preparation 128–147행","대만 야시장의 닭조각, 마늘과 바질, 양념과 달걀·전분 옷.","Wikipedia contributors","2026-11-17"],
  twWiki18: ["https://en.wikipedia.org/wiki/Small_sausage_in_large_sausage","en","개요와 고급형 조미료 122–123행","대만식 돼지고기 소시지를 찹쌀에 싸고 고급형은 여러 양념을 곁들인다.","Wikipedia contributors","2026-11-17"],
  twWiki21: ["https://en.wikipedia.org/wiki/Tube_rice_pudding","en","개요와 성분표 113–117행","대통에 찐 대만 찹쌀밥, 버섯·육류·샬롯·달걀과 소스는 조리형에 따라 다르다.","Wikipedia contributors","2026-11-17"],
  twPlantPinecake: ["https://kangchiaobakery.com/products/純素無奶蛋鳳梨酥10顆","zh","제품명과 자체 원재료 표시 40·62행","대만 제과점의 무유제품·무달걀 제품. 파인애플·밀가루·맥아당·식물성 지방 및 대체재.","康橋烘焙 Kang Chiao Bakery","2026-11-17"],
  twChanghuaBawan: ["https://www.changhua.gov.tw/RowContent/84","zh","北門口肉圓 135–136행","장화시 소재 가게의 마늘·간장 소스, 돼지고기·오리알과 일부 상품의 가리비.","彰化市公所","2026-11-17"],
  twTainanShrimpBawan: ["https://www.twtainan.net/zh-tw/shop/consume/1076/","zh","友誠蝦仁肉圓 184행","타이난 찐 바완에서 다진 고기와 신선한 새우 사용.","臺南市政府觀光旅遊局","2026-11-17"],
  twCoffinChinese: ["https://zh.wikipedia.org/wiki/棺材板","zh","做法 148행","닭고기·완두·무·갑오징어를 육수에 끓이고 우유로 만든 속.","Wikipedia contributors","2026-11-17"],
  twTainanCreamFill: ["https://eng.taiwan.net.tw/m1.aspx?sno=0024013","en","Coffin Board 349행, Oyster Thin Noodles 226행, Danzai Noodles 271행","닭간·새우·당근·감자·우유를 넣는 관차이반, 전분 입힌 굴국수, 콩나물·고기·간장조림 달걀을 넣는 단짜이면을 각각 구분.","Taiwan Tourism Administration","2026-11-17"],
  twHTYCoffin: ["https://www.hty.com.tw/recipe.php?act=view&no=14","zh","臺味棺材板, 식재료 105–149행 및 조리 165–172행","신둥양 조리실의 햄·새우·양파·당근·풋콩·옥수수 및 버터·샬롯·크림 화이트소스와 모차렐라.","新東陽 Hsin Tung Yang 조리실","2026-11-17"],
  twAgehChinese: ["https://zh.wikipedia.org/wiki/淡水阿給","zh","145행","단수이 조리형은 당면을 채운 튀긴 두부를 생선 페이스트로 막고 찐다.","Wikipedia contributors","2026-11-17"],
  twAgehCity: ["https://newtaipei.travel/en/Shop/Detail/208384","en","A-Gei 114행","단수이점은 다진 돼지고기·당면·생선 페이스트와 새콤달콤한 소스를 명시.","New Taipei City Tourism","2026-11-17"],
  twIronCity: ["https://newtaipei.travel/zh-tw/Shop/Detail/206651","zh","阿婆鐵蛋 147–149행","단수이 해당 업체는 현지 알·한약재·기꼬만 간장으로 조린다.","新北市政府觀光旅遊局","2026-11-17"],
  twOysterChinese: ["https://zh.wikipedia.org/wiki/蚵仔麵線","zh","138–150행 대만 북부와 루강 표","대만 북부의 굴·돼지대창 혼합형, 가쓰오 육수, 루강형의 마른 새우, 마늘·고수·흑초 추가.","Wikipedia contributors","2026-11-17"],
  twSuncakeCity: ["https://travel.taichung.gov.tw/zh-tw/shop/consume/5867","zh","30–32행 古法·養生系列","전통 배합은 돼지기름, 맛별 소형 제품은 무수버터를 쓴다. 꿀·흑설탕·커피 등의 변형이 있다.","臺中市政府觀光旅遊局","2026-11-17"],
  twTubeChinese: ["https://zh.wikipedia.org/wiki/筒仔米糕","zh","134–136행","찹쌀을 볶는 양념, 대통에 넣는 고기·달걀, 말린 새우·연자·소금절임 알이 있는 변형.","Wikipedia contributors","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP_D022",
    name: "Pineapple cake",
    scope: "파인애플 소를 넣은 대만 펑리수. 통상의 달걀·버터 배합, 전통 라드형, 달걀과 유제품 대신 대체재를 쓰는 현지 제품을 구분했다.",
    country: "대만 제과점·선물 및 타이베이 축제의 과자.",
    limits: "무달걀 제품의 존재는 일반 펑리수 선택의 적합성을 보증하지 않는다. 버터·노른자·라드 중 어느 하나도 모든 제품에 고정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki0", "주재료·변형·전통 지방", ["butter","egg yolk","sugar","pineapple jam"], [["lard","돼지기름"],["winter melon","동과"],["preserved egg yolk","절인 달걀노른자"],["dried cranberries","건크랜베리"]]),
      group("twPlantPinecake", "제과점 자체 표시 62행", [], [["wheat flour","밀가루"],["maltose","맥아당"],["vegan butter substitute","식물성 버터 대체재"],["vegan egg powder","식물성 달걀 대체 분말"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","lard"]],
    unknown: "P002 P003 P008",
    presence: {"butter":"typical","egg yolk":"typical"}
  }),
  makeFood({
    id: "WP_D181",
    name: "Bah-uân (ba-wan)",
    scope: "대만의 고기 소 바완. 장화의 튀긴 바완, 타이난의 새우와 고기를 함께 넣고 찐 바완을 구분했다.",
    country: "장화현 베이더우 기원, 장화·타이난 매장과 대만 야시장의 판매.",
    limits: "장화의 오리알과 마늘소스 및 타이난의 새우는 지역이나 가게에 따라 다르다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki1", "정의와 지역별 껍질 및 소 재료", ["starch","rice flour","meat","vegetables"], [["pork","돼지고기"],["chicken","닭고기"],["corn starch","옥수수전분"],["sweet potato starch","고구마전분"],["bamboo shoots","죽순"],["shiitake mushrooms","표고버섯"]]),
      group("twChanghuaBawan", "장화 베이먼커우 가게 소스·토핑", [], [["garlic paste","다진 마늘"],["soy sauce","간장"],["duck egg","오리알"],["scallop","가리비"],["chili sauce","고추소스"]]),
      group("twTainanShrimpBawan", "타이난 새우·고기 소", [], [["fresh shrimp","새우"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","meat"],["P001","possible","pork"],["P003","possible","fresh shrimp"],["P008","possible","garlic paste"]],
    unknown: "P002",
    presence: {"rice flour":"typical","meat":"core"}
  }),
  makeFood({
    id: "WP_D182",
    name: "Turkey rice",
    scope: "자이식 칠면조밥. 밥 위에 찐 칠면조를 얹고 육즙을 끼얹는다. 돼지기름에 샬롯을 볶는 조리법과 무절임 곁들임을 구별했다.",
    country: "자이시의 향토식이며 대만 각지의 식당에서 판매한다.",
    limits: "가게마다 육즙 양념이 달라 라드와 샬롯은 기존 가능 판정을 유지한다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki3", "개요 및 조리 단락 128–139행", ["rice","turkey","turkey drippings","soy sauce","pickled radish","lard","shallot"])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","turkey"],["P001","possible","lard"],["P008","possible","shallot"]],
    unknown: "P002 P003",
    presence: {"soy sauce":"typical","turkey":"core"},
    refs: ["twWiki4"]
  }),
  makeFood({
    id: "WP_D183",
    name: "Coffin bread",
    scope: "타이난 관차이반. 식빵을 비워 걸쭉한 스튜를 넣는다. 닭·내장·해물·버섯형과 우유·새우를 넣는 배합, 신둥양의 햄·치즈형을 확인했다.",
    country: "타이난 시장의 음식이며 타이베이 야시장 판매도 기록되어 있다.",
    limits: "내장(tripe)의 축종은 해당 영어 문단에서 밝히지 않아 쇠고기 조건을 보류한다. 모든 속에 우유·햄·해물이 든 것으로 단정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki5", "Preparation 124행", ["white bread","creamy stew","chicken","seafood","tripe","mushroom"]),
      group("twCoffinChinese", "타이난 做法 148행", [], [["milk","우유"],["cuttlefish","갑오징어"],["peas","완두콩"]]),
      group("twTainanCreamFill", "Coffin Board 349행", [], [["chicken liver","닭간"],["shrimp","새우"],["potato","감자"],["carrot","당근"]]),
      group("twHTYCoffin", "햄과 화이트소스에 적힌 재료", [], [["ham","햄"],["onion","양파"],["shallot","샬롯"],["butter","버터"],["cream","크림"],["mozzarella","모차렐라"],["edamame","풋콩"],["corn","옥수수"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P001","possible","ham"],["P002","unknown","tripe"],["P003","possible","seafood"],["P008","possible","onion"]],
    unknown: "",
    refs: ["breadCuredHam"]
  }),
  makeFood({
    id: "WP_D184",
    name: "Tamsui ageh (a-gei)",
    scope: "단수이 아게이. 유부에 당면을 채우고 생선살 반죽으로 봉해 찐다. 원조형 당면에는 다진 돼지고기 조림을 쓴다.",
    country: "대만 신베이 단수이의 향토 간식과 판매점.",
    limits: "곁들이는 어묵국과 두유는 음식 자체의 재료에서 분리했다. 양념의 배합은 가게별 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki6", "개요·원조형·소스 118–124행", ["fried tofu","cellophane noodles"], [["stewed ground pork","조린 다진 돼지고기"],["carrot","당근"],["soy-based sauce","간장 소스"],["sweet chili sauce","스위트칠리소스"]]),
      group("twAgehChinese", "145행, 魚漿 마개", ["surimi"])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","surimi"],["E005 P001","possible","stewed ground pork"]],
    unknown: "P002 P008",
    presence: {"surimi":"core"},
    refs: ["twAgehCity"]
  }),
  makeFood({
    id: "WP_D185",
    name: "Iron egg",
    scope: "달걀을 간장·향신료에 여러 차례 조린 뒤 말린 단수이 철단. 닭·메추리·비둘기 알 형태가 기록돼 있다.",
    country: "신베이 단수이에서 유래한 간식으로 지역 업체의 조림 양념도 확인했다.",
    limits: "판매점 한 곳은 한약재를 명시하지만 개별 향신료나 동물 육수의 유래는 열거하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki7", "119–123행 알·향신료·간장 조림", ["egg","spices"], [["soy sauce","간장"],["chicken egg","닭의 알"],["quail egg","메추리알"],["pigeon egg","비둘기알"]]),
      group("twIronCity", "阿婆鐵蛋 149행", [], [["Chinese herbal seasoning","중약재 양념"]])
    ],
    predicates: [["E001 E003","core","egg"]],
    unknown: "E002 E004 E005 P001 P002 P003 P008",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP_D187",
    name: "Pumpkin rice vermicelli",
    scope: "펑후와 대만 남부의 호박 볶음 쌀국수. 호박과 쌀국수에 말린 해산물·파류·육류 또는 식물성 기름을 조합한다.",
    country: "펑후와 남부 가정, 지역 연회·러차오 식당.",
    limits: "돼지고기·새우·오징어·샬롯은 조리법에 따른다. 호박의 크리미한 질감을 유제품 사용으로 해석하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki9", "Ingredients와 Preparation 132–146행", ["rice vermicelli","pumpkin","garlic","shallot","dried shrimp","pork belly","mushroom"], [["dried squid","말린 오징어"],["lard","돼지기름"],["vegetable oil","식물성 기름"],["soy sauce","간장"],["salt","소금"],["white pepper","백후추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork belly"],["P003","possible","dried shrimp"],["P008","possible","garlic"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D193",
    name: "Oyster vermicelli",
    scope: "굴이 들어간 대만 굴국수. 북부의 굴·돼지대창 혼합형, 루강의 말린 새우 육수형을 구분했다.",
    country: "타이베이 다다오청과 북부·루강에서 기록한 조리형.",
    limits: "굴을 뺀 대창국수, 샤먼의 돼지피 배합은 이 굴국수 범위에서 제외했다. 대만식 뼈 육수의 축종은 확인되지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki13", "기본 구성 및 밀 국수 125–127행", ["oyster","misua"], [["wheat flour","밀가루"],["salt","소금"]]),
      group("twOysterChinese", "대만 지역표 138–150행", [], [["pork large intestine","돼지 대창"],["dried shrimp","건새우"],["bonito broth","가쓰오 육수"],["bone broth","축종 미상 뼈 육수"],["garlic","마늘"],["black vinegar","흑초"],["cilantro","고수"]]),
      group("twTainanCreamFill", "Oyster Thin Noodles 226행", [], [["potato starch","감자전분"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","oyster"],["E005 P001","possible","pork large intestine"],["P002","unknown","bone broth"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"oyster":"core"}
  }),
  makeFood({
    id: "WP_D194",
    name: "Danbing",
    scope: "대만 조식 단빙. 얇은 반죽에 달걀을 부치며 참치·다진 돼지고기·옥수수 또는 파를 쓰는 형태가 있다.",
    country: "대만 조식점·식당·야시장. 북부와 남부의 반죽과 식감 차이.",
    limits: "각 재료는 명시된 조리형에 연결했다. 냉동 반죽만 판매하는 제품과 달걀을 부친 완성 음식을 구분했다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki14", "129–142행 반죽과 지역 변형", ["egg","dough","flour","potato starch","glutinous rice flour"], [["water","물"],["cornstarch","옥수수전분"],["sweet potato flour","고구마 가루"],["scallion","파"],["tuna","참치"],["ground pork","다진 돼지고기"],["corn","옥수수"],["soy sauce","간장"],["sweet chili sauce","스위트칠리소스"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004 E005 P001","possible","ground pork"],["P003","possible","tuna"],["P008","possible","scallion"]],
    unknown: "P002",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP_D196",
    name: "Suncake",
    scope: "타이중 타이양빙. 층이 진 과자 속에 맥아당을 채우며, 시가 소개한 제과점은 전통형에 라드, 맛별 소형 제품에 무수버터를 사용한다.",
    country: "타이중 선강·서커우의 제과 전통과 시 관광망에 소개된 제과점.",
    limits: "꿀·흑설탕·커피 맛은 개별 제품에 한정한다. 몰트 소만 보고 채식 적합 판정을 하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki15", "정의와 형태 142–148행", ["flaky pastry","maltose filling"]),
      group("twSuncakeCity", "30–32행 해당 제과점의 전통·소형 제품", [], [["lard","돼지기름"],["butterfat","무수버터"],["honey","꿀"],["brown sugar","흑설탕"],["coffee","커피"],["pineapple","파인애플"],["trehalose","트레할로스"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","lard"]],
    unknown: "P002 P003 P008"
  }),
  makeFood({
    id: "WP_D668",
    name: "Taiwanese fried chicken",
    scope: "대만식 한입 닭튀김. 양념한 닭을 튀기며, 달걀물과 전분을 쓰는 형태 및 기호에 따라 마늘·바질을 더하는 형태.",
    country: "대만 야시장과 현지 간식·외식 메뉴.",
    limits: "다른 튀김을 함께 파는 점포의 튀김유 교차접촉은 음식 기록으로 판정할 수 없다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki17", "개요·양념·Preparation 125–147행", ["chicken","flour","salt","pepper","garlic","basil"], [["beaten egg","달걀물"],["sweet potato starch","고구마전분"],["soy sauce","간장"],["sugar","설탕"],["rice wine","쌀술"],["five-spice powder","오향가루"],["chili powder","고춧가루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","garlic"]],
    unknown: "P001 P002 P003",
    presence: {"flour":"typical","chicken":"core"}
  }),
  makeFood({
    id: "WP_D669",
    name: "Small sausage in large sausage",
    scope: "다창바오샤오창. 대만식 돼지고기 소시지에 찹쌀을 감싼 야시장 메뉴로 양념을 선택해 곁들인다.",
    country: "가오슝 류허야시장의 판매 사례와 대만 야시장.",
    limits: "밥은 고기 소시지와 구분했다. 채소절임·마늘·고추는 선택 토핑이며 찹쌀 소시지의 케이싱 재질은 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki18", "122–123행 소시지·찹쌀·deluxe condiments", ["pork sausage","sticky rice","garlic","pickled cucumber"], [["pickled bok choy","절인 청경채"],["hot pepper","매운 고추"],["wasabi","와사비"],["soy sauce paste","걸쭉한 간장 소스"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork sausage"],["P008","possible","garlic"]],
    unknown: "P002 P003",
    presence: {"pork sausage":"core"}
  }),
  makeFood({
    id: "WP_D1109",
    name: "Tube rice pudding",
    scope: "대만의 퉁쯔미가오. 대통 같은 통에 찹쌀을 넣어 찌며, 돼지고기·달걀·샬롯·표고, 지역형의 건새우 등을 곁들인다.",
    country: "대만 지역별 찹쌀 통밥 조리법.",
    limits: "육류와 달걀을 대신하거나 곁들이는 연자·절인 알 등이 있어 특정 소를 모든 통밥에 고정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki21", "성분표와 조리법 113–117행", ["glutinous rice","shiitake","minced pork","shallots","sweet chili sauce","eggs"]),
      group("twTubeChinese", "중문 조리 순서와 대체 재료 134–136행", [], [["dried shrimp","건새우"],["soy sauce","간장"],["salt","소금"],["cooking wine","조리용 술"],["oil","기름"],["cilantro","고수"],["dried radish","말린 무"],["lotus seed","연자"],["salted egg","절인 알"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","minced pork"],["P003","possible","dried shrimp"],["P008","possible","shallots"]],
    unknown: "P002"
  })
];
