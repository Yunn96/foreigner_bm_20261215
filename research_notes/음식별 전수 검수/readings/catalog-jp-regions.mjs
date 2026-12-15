import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  jprCurry: ["https://en.wikipedia.org/wiki/Japanese_curry","en","lead / preparation / serving","일본 카레밥과 육류 선택, 루·사과·꿀 및 곁들이는 절임을 설명.","Wikipedia contributors","2026-11-18"],
  jprCurryLabel: ["https://housefoods.jp/products/catalog/cd_1%2C091399.html","ja","230g 中辛 原材料名","해당 버몬트 루의 소·돼지지방, 유제품, 꿀과 파류. 다른 규격/카레의 필수로 확대하지 않는다.","ハウス食品（指定製品製造元）","2026-11-18"],
  jprUdon: ["https://en.wikipedia.org/wiki/Udon","en","lead / Hot dishes / Regional varieties","밀국수 가케의 다시·간장·미림 및 선택 파·어묵, 키쓰네·기시멘·사누키 명칭.","Wikipedia contributors","2026-11-18"],
  jprKake: ["https://www.kikkoman.co.jp/homecook/search/recipe/00055372/","ja","材料・工程2 / 料理 キッコーマン","가케우동 조리팀 배합에서 기본 오카즈 쓰유와 선택 고명 사용.","キッコーマン（公式調理チーム）","2026-11-18"],
  jprOkazu: ["https://www.kikkoman.co.jp/products/K15/detail/K150502.html","ja","原材料名","지정 쓰유의 가쓰오·다시마 정의. 사용하는 음식 조리표와 연결한다.","キッコーマン（指定製品製造元）","2026-11-18"],
  jprSoba: ["https://en.wikipedia.org/wiki/Soba","en","Preparation / Serving / common hot dishes","메밀면의 밀 혼합 선택, 장·육수와 닭·돼지·생선·달걀·파의 명명 메뉴.","Wikipedia contributors","2026-11-18"],
  jprKatsu: ["https://en.wikipedia.org/wiki/Katsudon","en","lead / Preparation / Variations","돼지 커틀릿 덮밥과 달걀로 묶지 않는 지역형, 소·닭의 별도 명명형.","Wikipedia contributors","2026-11-18"],
  jprTareKatsu: ["https://www.kikkoman.co.jp/homecook/search/recipe/00057928/","ja","材料・工程1–2","돼지 커틀릿·밥·양배추에 가쓰오가 든 기본 오카즈 쓰유를 붓는 배합.","キッコーマン（公式調理チーム）","2026-11-18"],
  jprRegional: ["https://en.wikipedia.org/wiki/Japanese_regional_cuisine","en","Hokkaido / Tohoku / Kanto / Chubu / Kansai / Chugoku / Shikoku","지역 음식의 이름·국가 연결과 부분 구성을 대조. 개별 국물 배합은 별도 출처.","Wikipedia contributors","2026-11-18"],
  jprJingisukan: ["https://en.wikipedia.org/wiki/Jingisukan","en","lead","양고기·채소를 굽는 일본 징기스칸.","Wikipedia contributors","2026-11-18"],
  jprJingRecipe: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/jingisukan_hokkaido.html","ja","飲食方法・材料4人分・工程","어린양/성체양 대안, 양파·마늘 양념과 양기름.","農林水産省／「北海道の味」南部あき子","2026-11-18"],
  jprIshikari: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/ishikarinabe_hokkaido.html","ja","飲食方法・材料4人分・工程","연어전골의 지역 배합, 양파·파 및 가정별 버터 추가형.","農林水産省／「北海道の味」南部あき子","2026-11-18"],
  jprChanchan: ["https://www.maff.go.jp/hokkaido/press/syokuryo/keikaku/attach/pdf/260126-1.pdf","ja","冊子12頁（PDF index12）鮭のちゃんちゃん焼き・材料2人分","연어·버터·양파·마늘 된장구이. 같은 쪽 연어 건어물·절임 레시피는 분리.","農林水産省 北海道農政事務所","2026-11-18"],
  jprWanko: ["https://en.wikipedia.org/wiki/Wanko_soba","en","lead","이와테 모리오카·하나마키의 작은 그릇 소바 제공방식.","Wikipedia contributors","2026-11-18"],
  jprWankoJa: ["https://ja.wikipedia.org/wiki/わんこそば","ja","lead / 特徴","원문 출처부족 경고 보존. 고명 가쓰오·파·김·오징어젓과 지역별 찬 제공형.","Wikipedia contributors","2026-11-18"],
  jprWankoRecipe: ["https://www.location-research.co.jp/kyoudoryouri100/recipe/recipe/030026","ja","わんこそばのレシピ・東家 高橋","모리오카 전문점 조리자의 공개 레시피: 닭소보로·참치·파는 선택 고명.","ロケーションリサーチ／料理提供 東家 高橋","2026-11-18"],
  jprWankoMenu: ["https://wankosoba.jp/wankosoba/","ja","薬味・楽しみ方3","전문점 직접 메뉴로 레시피의 명명된 고명과 선택 방식을 교차 확인.","そば処 東家（料理提供元）","2026-11-18"],
  jprReimen: ["https://en.wikipedia.org/wiki/Morioka_reimen","en","lead / Characteristics","모리오카 면·쇠/닭 육수·차슈 또는 쇠고기 고명, 김치·달걀.","Wikipedia contributors","2026-11-18"],
  jprReimenJa: ["https://ja.wikipedia.org/wiki/盛岡冷麺","ja","概要・特徴","밀·감자전분이 주재료이며 메밀 포함형도 있다는 범위를 확인.","Wikipedia contributors","2026-11-18"],
  jprReimenMaker: ["https://www.pyonpyonsya.co.jp/remen/noodle/","ja","麺・スープ・キムチ・果物","전문 제조자의 소뼈·쇠고기·닭뼈 국물과 계절 과일.","中原商店・ぴょんぴょん舎（専門製麺・調理）","2026-11-18"],
  jprReimenLabel: ["https://item.rakuten.co.jp/pyon-pyon-sya/set003/","ja","原材料：盛岡冷麺の項のみ","제조자 공식점의 냉면 국물 가쓰오·파, 김치 마늘. 함께 파는 비빔·온면 성분은 쓰지 않는다.","中原商店・ぴょんぴょん舎 公式店","2026-11-18"],
  jprJajamen: ["https://en.wikipedia.org/wiki/Morioka_jajamen","en","Preparation","모리오카 육된장면과 달걀을 추가하는 식후 치탄탄. 세부배합 각주는 사용자 레시피이므로 공식 조리표와 대조.","Wikipedia contributors","2026-11-18"],
  jprJajamenRecipe: ["https://www.shimadaya.co.jp/recipe/category/cold-udon/recipe_id2796/","ja","材料・作り方","돼지 다짐육·양파·마늘·파·멘쓰유로 된장소를 만드는 전문 제면사 배합.","シマダヤ（専門製麺会社の自社レシピ）","2026-11-18"],
  jprJajamenLabel: ["https://www.todakyu.co.jp/lineup/article/?p=116","ja","JAN4975007827614 原材料名","대두단백질을 쓰는 명명 자자멘 제품. 제조자 표기상 돼지된장소와 다르므로 돼지 필수로 고정하지 않는다.","戸田久（専門製麺会社・製品製造元）","2026-11-18"],
  jprImoni: ["https://en.wikipedia.org/wiki/Imoni","en","lead / ingredients","도호쿠 토란 고깃국과 내륙 쇠고기·쇼나이 돼지고기 지역형.","Wikipedia contributors","2026-11-18"],
  jprImoniRecipe: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/imoni_yamagata.html","ja","飲食方法・材料4–5人分","현대의 쇠/돼지·된장 차이, 파와 선택 두부·산나물, 마무리 카레루 추가.","農林水産省／山形県","2026-11-18"],
  jprHarako: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/harako_meshi_miyagi.html","ja","材料4人分・工程1–7","연어를 조린 국물로 밥을 짓고 연어알을 얹는 지역 배합.","農林水産省／みやぎの食を伝える会","2026-11-18"],
  jprMonja: ["https://en.wikipedia.org/wiki/Monjayaki","en","lead / Ingredients","일본 간토 묽은 밀 반죽구이. 물/다시와 추가 육류·해물.","Wikipedia contributors","2026-11-18"],
  jprMonjaRecipe: ["https://www.otafuku.co.jp/recipe/howto/monjya/sauce/","ja","材料1回分・工程","명란·떡·치즈·지정 오징어튀김 부스러기와 오코노미소스형.","オタフクソース（専門調理教室・自社レシピ）","2026-11-18"],
  jprMonjaSauce: ["https://www.otafuku.co.jp/product/detail/995.html","ja","原材料名","레시피에 지정된 소스의 굴추출물·양파·육류추출물과 닭/돼지 함유 표기.","オタフクソース（指定製品製造元）","2026-11-18"],
  jprMonjaTenkasu: ["https://www.otafuku.co.jp/product/detail/994.html","ja","原材料名","레시피 지정 튀김부스러기의 오징어·밀가루·기름. 같은 공장 새우는 재료로 쓰지 않는다.","オタフクソース（指定製品製造元）","2026-11-18"],
  jprJibu: ["https://en.wikipedia.org/wiki/Jibu-ni","en","lead","가나자와·이시카와의 오리 또는 닭, 가루·밀글루텐·채소·버섯 조림.","Wikipedia contributors","2026-11-18"],
  jprJibuRecipe: ["https://www.alic.go.jp/koho/kikaku03_000203.html","ja","材料4人分・工程1–5","공공기관의 닭고기·감자전분·구루마부·채소 배합과 미지정 다시.","独立行政法人 農畜産業振興機構","2026-11-18"],
  jprJibuRice: ["https://www.maff.go.jp/j/seisan/kakou/mezamasi/recipe/recipe257.html","ja","材料2人分・工程","쌀가루 조림형: 닭·표고·당근·고마쓰나·미지정 멘쓰유.","農林水産省","2026-11-18"],
  jprKitsune: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/39_17_osaka.html","ja","材料2人分・工程1–5","생선포/니보시 국물, 유부를 익히는 2차 육수와 파·어묵.","農林水産省／うさみ亭マツバヤ・日本コナモン協会監修","2026-11-18"],
  jprDemiRecipe: ["https://www.bulldog.co.jp/recipe/2024080805.html","ja","材料2人分・工程","돼지 커틀릿·밥·양배추에 지정 데미소스를 붓는 제조자 조리표.","ブルドックソース（自社調理レシピ）","2026-11-18"],
  jprDemiLabel: ["https://www.bulldog.co.jp/products/home/item0301.html","ja","原材料・290g","소추출물/소기름·돼지 함유·볶은 양파 등 지정 데미소스 배합. 전체 알레르겐 목록을 포함 표시로 읽지 않는다.","ブルドックソース（指定製品製造元）","2026-11-18"],
  jprDemi: ["https://en.wikipedia.org/wiki/Demi-glace","en","lead / Preparation","데미소스의 쇠/닭 육수와 송아지 육수 대안. 일본 그릇에 특정 배합을 강제하지 않는다.","Wikipedia contributors","2026-11-18"],
  jprTonkatsu: ["https://en.wikipedia.org/wiki/Tonkatsu","en","lead / Preparation and serving","돼지 커틀릿의 일반 가루·달걀·빵가루옷. 모든 상품의 필수 달걀 판정은 아니다.","Wikipedia contributors","2026-11-18"],
  jprDote: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/42_4_hiroshima.html","ja","材料4人分・工程1–5","히로시마 굴전골의 파·된장·미지정 육수와 채소.","農林水産省／広島県食生活改善推進員団体連絡協議会","2026-11-18"],
  jprSanuki: ["https://en.wikipedia.org/wiki/Sanuki_udon","en","lead","가가와 밀국수와 니보시·가쓰오 국물 설명.","Wikipedia contributors","2026-11-18"],
  jprSanukiMenu: ["https://www.my-kagawa.jp/udon/feature/sanukiudon/mainmenu","ja","釜玉・肉・生じょうゆ・カレー・しっぽく","관광협회 명명 메뉴의 달걀·쇠고기·파와 지역별 선택.","香川県観光協会","2026-11-18"],
  jprSanukiRecipe: ["https://www.t-sanukiudon.com/how_to_eat.html","ja","おすすめの食べ方：かけ・ぶっかけ・釜揚げ・釜たま","전문제면사의 명명 조리법으로 달걀·파·생선 육수를 교차 확인.","高原通商店（讃岐うどん専門製造元）","2026-11-18"],
  jprNagoya: ["https://en.wikipedia.org/wiki/Nagoya_cuisine","en","list","일본 나고야의 기시멘과 된장소스 돼지커틀릿 정의.","Wikipedia contributors","2026-11-18"],
  jprKishimen: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/kishimen_aichi.html","ja","材料2人分・作り方・注記","파·가쓰오와 선택 닭고기/달걀형을 분리.","農林水産省／あいちの郷土料理レシピ50選","2026-11-18"],
  jprMisokatsu: ["https://www.city.yotsukaido.chiba.jp/b_education/elementary_middle/gakkokyuushoku/yshido202106023.files/0607misokatu.pdf","ja","1頁 材料4人分・工程・愛知県解説","시 학교영양사회의 미소카쓰. 물·밀가루옷과 일반 설명의 가쓰오 육수.","四街道市 学校栄養士会","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP5_AS_025",
    name: "Japanese curry rice",
    scope: "일본 카레밥의 일반 육류 선택형과 버몬트 중간매운맛 230g 루 사용형.",
    country: "Wikipedia 일본 음식 정의를 확인했다.",
    limits: "카레면·카레빵은 별도다. 특정 루의 소·돼지지방과 우유는 가능 성분이며 모든 카레 공통은 아니다. 조미료·튀김옷의 전체 배합과 해산물 부재는 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprCurry", "lead / preparation / serving", ["white rice","curry sauce","onion","carrot","potato","beef","pork","chicken"], [["curry powder","카레가루"],["flour","가루"],["oil","기름"],["apple","사과"],["honey","꿀"],["fukujinzuke","후쿠진즈케"],["rakkyo","락교"]]),
      group("jprCurryLabel", "230g中辛 原材料名", [], [["beef fat","쇠기름"],["pork fat","돼지기름"],["wheat flour","밀가루"],["milk powder","분유"],["cheese powder","치즈가루"],["whey powder","유청가루"],["garlic powder","마늘가루"],["soy","대두"],["sugar","설탕"],["salt","소금"],["banana paste","바나나페이스트"],["tomato powder","토마토가루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P008","possible","onion"]],
    unknown: "P003"
  }),
  makeFood({
    id: "WP5_AS_026",
    name: "Kake udon",
    scope: "기본 가케우동과 지정 쓰유·어묵·파 고명형.",
    country: "일본 우동 문서의 kake 정의와 전문 조리표를 확인했다.",
    limits: "다른 우동의 고기 토핑은 가케에 자동 복사하지 않는다. 파·어묵 고명은 선택이며 제품 배합 미지정 육수와 튀김부스러기의 성분은 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprUdon", "lead / Hot dishes", ["wheat flour noodles","dashi","soy sauce","mirin","scallions"], [["kamaboko","어묵"]]),
      group("jprKake", "材料・工程2", [], [["okazu tsuyu","오카즈 쓰유"],["tenkasu","튀김 부스러기"],["dashi granules","다시 가루"]]),
      group("jprOkazu", "原材料名：가케 조리표 지정제품", [], [["bonito flakes","가쓰오부시"],["kombu","다시마"],["sugar","설탕"],["salt","소금"],["sake","청주"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","bonito flakes"],["P008","possible","scallions"]],
    unknown: "E005 P001 P002",
    presence: {"scallions":"optional"}
  }),
  makeFood({
    id: "WP5_AS_027",
    name: "Soba",
    scope: "일본 메밀 소바. 순메밀/밀혼합 면과 문서에 명명된 국물·찍음장·고명형.",
    country: "Wikipedia의 일본 소바 정의와 지역 메뉴를 대조했다.",
    limits: "메밀면 자체와 완성 메뉴를 구분한다. 밀·장·국물은 모든 소바의 필수가 아니다. 카레소스 등 복합 양념 전체 배합·쇠고기/유제품 부재는 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprSoba", "Preparation / Serving / Hot dishes", ["buckwheat flour","wheat flour","dipping sauce","soup broth"], [["dashi","다시 육수"],["soy sauce","간장"],["mirin","미림"],["negi","파"],["wasabi","와사비"],["kamaboko","어묵"],["duck","오리고기"],["chicken","닭고기"],["pork","돼지고기"],["herring","청어"],["shrimp","새우"],["egg","달걀"],["wakame","미역"],["curry sauce","카레소스"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","herring"],["P008","possible","negi"],["P002","unknown","curry sauce"]],
    unknown: ""
  }),
  makeFood({
    id: "WP5_AS_028",
    name: "Katsudon",
    scope: "돼지 커틀릿 가쓰동의 달걀조림·타레·데미소스형.",
    country: "일본 가쓰동 문서의 기본 정의와 지역 변형을 확인했다.",
    limits: "쇠·닭 커틀릿은 별도 명명형으로 구분한다. 달걀로 덮지 않는 변형이 있어 달걀 표시를 가능으로 조정하되 튀김옷의 달걀 부재는 보장하지 않는다. 제품별 소스·빵가루 성분은 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprKatsu", "lead / Preparation / Variations", ["rice","pork cutlet","egg","vegetables","condiments"], [["onion","양파"],["flour","가루"],["panko","빵가루"],["dashi","다시 육수"],["soy sauce","간장"],["demiglace sauce","데미글라스 소스"]]),
      group("jprTareKatsu", "材料・工程", [], [["cabbage","양배추"],["okazu tsuyu","오카즈 쓰유"]]),
      group("jprOkazu", "原材料名：타레가쓰동 지정제품", [], [["bonito flakes","가쓰오부시"],["kombu","다시마"],["mirin","미림"],["sake","청주"],["sugar","설탕"],["salt","소금"]]),
      group("jprDemiLabel", "데미가쓰동에 지정된 제품의 명명 변형", [], [["beef extract","소추출물"],["beef fat","쇠기름"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork cutlet"],["P003","possible","bonito flakes"],["P008","possible","onion"],["P002","possible","beef extract"]],
    unknown: "",
    presence: {"egg":"variant_only","pork cutlet":"core"},
    refs: ["jprDemiRecipe"]
  }),
  makeFood({
    id: "WP7_AS_015",
    name: "Jingisukan",
    scope: "일본 징기스칸의 어린양/성체양 구이와 홋카이도 양념형.",
    country: "Wikipedia 일본 지역 음식과 징기스칸 문서, 농림수산성 홋카이도 배합을 대조했다.",
    limits: "어린양과 성체양을 동시에 필수로 놓지 않는다. 양파·마늘·양기름은 해당 배합이며 다른 고기 양념의 부재는 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprRegional", "Hokkaido", ["vegetables","lamb","mutton"]),
      group("jprJingisukan", "lead", [], [["sheep meat","양고기"]], "core"),
      group("jprJingRecipe", "材料・工程", [], [["onion","양파"],["garlic","마늘"],["eggplant","가지"],["pumpkin","호박"],["potato","감자"],["green pepper","피망"],["corn","옥수수"],["bean sprouts","콩나물류"],["soy sauce","간장"],["sake","청주"],["vinegar","식초"],["salt","소금"],["sugar","설탕"],["ginger","생강"],["apple","사과"],["pear","배"],["sesame","참깨"],["shichimi","칠미향신료"],["sheep fat","양기름"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","sheep meat"],["P008","possible","onion"]],
    unknown: "P001 P002 P003",
    refs: ["jprJingRecipe"]
  }),
  makeFood({
    id: "WP7_AS_016",
    name: "Ishikari nabe",
    scope: "홋카이도 이시카리 연어 된장전골과 가정별 버터형.",
    country: "Wikipedia 홋카이도 지역 정의와 농림수산성의 이시카리 전승을 확인했다.",
    limits: "연어는 필수지만 버터·양파·파와 개별 채소는 지역/가정 선택이다. 곤약·된장 등 상품 성분은 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprRegional", "Hokkaido", ["salmon","miso","vegetables"]),
      group("jprIshikari", "飲食方法・材料4人分", [], [["butter","버터"],["onion","양파"],["negi","파"],["salmon roe","연어알"],["salmon milt","연어 이리"],["tofu","두부"],["konjac","곤약"],["daikon","무"],["carrot","당근"],["shiitake","표고버섯"],["burdock","우엉"],["spinach","시금치"],["cabbage","양배추"],["green beans","그린빈"],["kombu","다시마"],["mirin","미림"],["sugar","설탕"],["salt","소금"],["sansho","산초"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","salmon"],["P008","possible","negi"]],
    unknown: "E005 P001 P002",
    presence: {"salmon":"core"}
  }),
  makeFood({
    id: "WP7_AS_017",
    name: "Chanchan-yaki",
    scope: "홋카이도 연어 찬찬야키와 농정사무소의 버터·마늘 된장구이.",
    country: "Wikipedia 홋카이도 목록과 정부 조리집12쪽을 대조했다.",
    limits: "버터·마늘은 명명 조리법에서 확인한 가능 재료다. 같은 쪽 별도 연어 요리의 마요네즈 등을 섞지 않는다. 모든 조리형의 완전 배합은 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprRegional", "Hokkaido", ["salmon","miso","vegetables"], [["bean sprouts","콩나물류"]]),
      group("jprChanchan", "12頁 ちゃんちゃん焼き 材料・作り方", [], [["butter","버터"],["onion","양파"],["garlic","마늘"],["potato","감자"],["cabbage","양배추"],["bell pepper","파프리카"],["salt","소금"],["pepper","후추"],["sugar","설탕"],["mirin","미림"],["sake","청주"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","salmon"],["P008","possible","garlic"]],
    unknown: "E005 P001 P002",
    presence: {"salmon":"core"}
  }),
  makeFood({
    id: "WP7_AS_018",
    name: "Wanko soba",
    scope: "이와테 완코소바의 면·국물과 아즈마야 선택 고명.",
    country: "Wikipedia 영·일문으로 이와테 모리오카/하나마키를 확인하고 현지 전문점의 공개 조리표·메뉴를 대조했다.",
    limits: "국물의 모든 원재료는 공개되지 않았다. 전문점 선택 닭고명은 가능 재료다. 다른 제면사의 찬 모둠 소바를 지역 필수 배합으로 사용하지 않는다. 원문 출처부족 경고와 제품별 조리 차이는 남는다.",
    readDate: "2026-11-18",
    groups: [
      group("jprWanko", "lead", ["soba noodles"]),
      group("jprWankoJa", "特徴", [], [["bonito flakes","가쓰오부시"],["negi","파"],["nori","김"],["daikon","무"],["yam","마"],["squid shiokara","오징어젓"],["tempura","튀김"]]),
      group("jprWankoRecipe", "材料・工程4–5", [], [["chicken soboro","닭고기 소보로"],["tuna sashimi","참치회"],["nameko","나메코버섯"],["sesame","참깨"],["isshozuke","잇쇼즈케"],["soba tsuyu","소바 쓰유"]]),
      group("jprSoba", "Preparation：해당 소바면 정의", [], [["buckwheat flour","메밀가루"],["wheat flour","밀가루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken soboro"],["P003","possible","bonito flakes"],["P008","possible","negi"]],
    unknown: "P001 P002",
    refs: ["jprWankoMenu"]
  }),
  makeFood({
    id: "WP7_AS_019",
    name: "Morioka reimen",
    scope: "모리오카 냉면, 차슈/쇠고기 고명 선택과 뿅뿅샤 명명 제품형.",
    country: "Wikipedia 영·일문 모리오카 정의, 현지 전문 제조자 국물·면과 제조사 표기를 대조했다.",
    limits: "영문 메밀 표현을 모든 면의 필수로 채택하지 않는다. 쇠·닭 육수는 설명된 기본 조리형이고 다른 제품 차이를 고려해 가능으로 기록한다. 같은 세트의 비빔·온면 재료는 전파하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jprReimen", "lead / Characteristics", ["noodles"], [["wheat flour","밀가루"],["potato starch","감자전분"],["buckwheat flour","메밀가루"],["beef stock","쇠고기 육수"],["chicken stock","닭 육수"],["soy sauce","간장"],["shiitake","표고버섯"],["beef shank","쇠고기 사태"],["chashu pork","돼지고기 차슈"],["egg","달걀"],["cucumber","오이"],["kimchi","김치"],["apple","사과"],["watermelon","수박"]]),
      group("jprReimenMaker", "スープ・果物", [], [["beef bones","소뼈"],["chicken bones","닭뼈"],["pear","배"]]),
      group("jprReimenLabel", "原材料：盛岡冷麺のみ", [], [["bonito flakes","가쓰오부시"],["negi","파"],["garlic","마늘"],["radish","무"],["cabbage","양배추"],["ginger","생강"],["sesame oil","참기름"],["sesame","참깨"],["kombu","다시마"],["mirin","미림"],["sugar","설탕"],["salt","소금"],["vinegar","식초"],["chili","고추"],["starch syrup","물엿"],["baking soda","중조"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef stock"],["P001","possible","chashu pork"],["P003","possible","bonito flakes"],["P008","possible","negi"]],
    unknown: "",
    refs: ["jprReimenJa"]
  }),
  makeFood({
    id: "WP7_AS_020",
    name: "Morioka jajamen",
    scope: "모리오카 자자멘의 돼지된장소와 대두단백 제품형, 식후 치탄탄 선택.",
    country: "Wikipedia의 모리오카 정체성과 전문 제면사 2곳의 조리표·제품을 확인했다.",
    limits: "Wikipedia 세부재료 각주를 전문 조리표와 대조했다. 돼지소가 모든 제품의 필수는 아니며 명시 안 된 멘쓰유의 생선/육류 배합은 미확인. 달걀 국물은 식후 선택이다.",
    readDate: "2026-11-18",
    groups: [
      group("jprJajamen", "Preparation", ["noodles"], [["egg","달걀"]]),
      group("jprJajamenRecipe", "材料・作り方", [], [["pork","돼지고기"],["onion","양파"],["negi","파"],["garlic","마늘"],["cucumber","오이"],["red pickled ginger","붉은 절임생강"],["shiitake","표고버섯"],["sesame oil","참기름"],["ginger","생강"],["sesame","참깨"],["sugar","설탕"],["miso","된장"],["mentsuyu","멘쓰유"],["chili oil","고추기름"],["vinegar","식초"]]),
      group("jprJajamenLabel", "原材料名", [], [["wheat flour","밀가루"],["soy protein","대두단백질"],["tianmianjiang","톈몐장"],["salt","소금"],["fermented seasoning","발효조미료"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P008","possible","onion"],["P003","unknown","mentsuyu"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP7_AS_021",
    name: "Imoni",
    scope: "도호쿠 이모니의 토란·고기 기본과 야마가타 쇠/돼지 지역형.",
    country: "Wikipedia 도호쿠 정의와 농림수산성 야마가타 지역별 기록을 확인했다.",
    limits: "토란과 육류를 필수로 유지하고 육종은 지역별 선택이다. 과거 기원설의 건대구를 현대 필수로 옮기지 않는다. 마무리 카레루의 상세 배합은 미지정.",
    readDate: "2026-11-18",
    groups: [
      group("jprImoni", "lead / ingredients", ["taro","meat"], [["beef","쇠고기"],["pork","돼지고기"],["konjac","곤약"],["soy sauce","간장"],["miso","된장"],["negi","파"],["burdock","우엉"],["daikon","무"],["carrot","당근"],["Chinese cabbage","배추"],["mushrooms","버섯"],["tofu","두부"],["mirin","미림"]]),
      group("jprImoniRecipe", "飲食方法・材料", [], [["sugar","설탕"],["sake","청주"],["fried tofu","튀긴 두부"],["udon","우동"],["curry roux","카레루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","meat"],["P001","possible","pork"],["P002","possible","beef"],["P008","possible","negi"]],
    unknown: "P003",
    presence: {"taro":"core","meat":"core"}
  }),
  makeFood({
    id: "WP7_AS_022",
    name: "Harako meshi",
    scope: "미야기 하라코메시: 연어 조림 국물에 지은 밥과 연어알.",
    country: "Wikipedia 도호쿠 하라코메시와 농림수산성 미야기 배합을 대조했다.",
    limits: "일반 생연어덮밥과 구분한다. 연어·알은 생선성분이며 닭달걀로 분류하지 않는다. 간장·미림 제품 전체 성분과 파류 부재는 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprRegional", "Tohoku Harako meshi", ["rice","salmon","salmon roe"]),
      group("jprHarako", "材料・工程", [], [["soy sauce","간장"],["sake","청주"],["sugar","설탕"],["mirin","미림"],["salmon cooking liquid","연어 조림 국물"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","salmon"]],
    unknown: "E005 P001 P002 P008",
    presence: {"salmon roe":"core","salmon":"core"}
  }),
  makeFood({
    id: "WP7_AS_023",
    name: "Monjayaki",
    scope: "간토 몬자야키와 오타후쿠 명란·치즈·떡 및 지정소스형.",
    country: "Wikipedia의 일본 간토 반죽구이 정의와 전문 조리교실 운영 제조사 조리표를 확인했다.",
    limits: "식감이 녹은 치즈 같다는 비유를 성분 근거로 쓰지 않는다. 치즈는 실제 레시피로만 보강했다. 소스 육류추출물의 모든 동물종과 선택고기 배합은 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprMonja", "Ingredients", ["batter"], [["wheat flour","밀가루"],["cabbage","양배추"],["meat","육류"],["seafood","해산물"],["mentaiko","명란"],["dashi","다시 육수"]]),
      group("jprMonjaRecipe", "材料・工程", [], [["cheese","치즈"],["mochi","떡"],["nori","김"],["okonomi sauce","오코노미소스"],["squid tenkasu","오징어 튀김부스러기"]]),
      group("jprMonjaSauce", "原材料名：지정소스", [], [["oyster extract","굴추출물"],["onion","양파"],["meat extract","육류추출물"],["pork ingredient","돼지 유래 성분"],["chicken ingredient","닭 유래 성분"],["tomato","토마토"],["dates","대추야자"],["sugar","설탕"],["vinegar","식초"],["soy sauce","간장"],["salt","소금"],["kombu","다시마"],["shiitake","표고버섯"]]),
      group("jprMonjaTenkasu", "原材料名：지정튀김부스러기", [], [["squid","오징어"],["vegetable oil","식물유"],["chili","고추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork ingredient"],["P003","possible","oyster extract"],["P008","possible","onion"],["P002","unknown","meat extract"]],
    unknown: ""
  }),
  makeFood({
    id: "WP7_AS_024",
    name: "Jibuni",
    scope: "가나자와 지부니의 오리/닭 조림과 공공기관 닭·전분/쌀가루형.",
    country: "Wikipedia가 이시카와 가나자와 지역 음식으로 명시하며 공공 조리표와 대조했다.",
    limits: "오리와 닭은 대안이다. 육종 선택과 밀글루텐 없는 쌀가루 변형을 구분한다. 미지정 다시·멘쓰유를 생선 필수로 단정하지 않고 해산물 배합 미확인으로 보류한다.",
    readDate: "2026-11-18",
    groups: [
      group("jprJibu", "lead", ["wheat gluten","duck","chicken"], [["poultry meat","가금류 고기"]], "core"),
      group("jprJibuRecipe", "材料・工程", [], [["potato starch","감자전분"],["bamboo shoots","죽순"],["carrot","당근"],["shimeji","만가닥버섯"],["komatsuna","고마쓰나"],["dashi","다시 육수"],["soy sauce","간장"],["mirin","미림"],["sugar","설탕"],["wasabi","와사비"]]),
      group("jprJibuRice", "材料・工程", [], [["rice flour","쌀가루"],["shiitake","표고버섯"],["mentsuyu","멘쓰유"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","poultry meat"],["P003","unknown","dashi"]],
    unknown: "P001 P002 P008"
  }),
  makeFood({
    id: "WP7_AS_025",
    name: "Kitsune udon",
    scope: "오사카 키쓰네우동: 우동과 단맛 유부, 마쓰바야 계열의 국물 조리형.",
    country: "Wikipedia 간사이 설명과 농림수산성의 오사카·전문점 감수 배합을 대조했다.",
    limits: "유부 자체와 유부를 조리는 생선 육수를 따로 기록한다. 국물의 생선은 조리형 가능이며 모든 업소의 필수로 고정하지 않는다. 어묵 세부 배합 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprRegional", "Kansai Kitsune udon", ["udon noodles","aburaage"]),
      group("jprKitsune", "材料2人分・工程", [], [["fish flakes","생선포"],["niboshi","말린 작은 생선"],["kombu","다시마"],["soy sauce","간장"],["sugar","설탕"],["salt","소금"],["mirin","미림"],["sake","청주"],["negi","파"],["kamaboko","어묵"],["yuzu","유자"]]),
      group("jprUdon", "lead：면 정의", [], [["wheat flour","밀가루"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","fish flakes"],["P008","possible","negi"]],
    unknown: "E005 P001 P002"
  }),
  makeFood({
    id: "WP7_AS_026",
    name: "Demi-katsudon",
    scope: "오카야마 돼지 데미가쓰동과 불도그 지정 소스형.",
    country: "Wikipedia 주고쿠의 오카야마 정의 및 전문 제조자의 조리표·제품을 확인했다.",
    limits: "소스라는 이름만으로 소고기 필수로 정하지 않는다. 이 제품의 쇠·돼지 성분은 직접 확인한 가능 재료다. 달걀은 통상 튀김옷이고 빵가루·튀김유의 전체 배합은 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprRegional", "Chugoku Demi-katsudon", ["rice","pork cutlet","demiglace sauce"]),
      group("jprDemiRecipe", "材料・工程", [], [["cabbage","양배추"]]),
      group("jprDemiLabel", "290g 原材料", [], [["beef extract","소추출물"],["beef fat","쇠기름"],["veal stock powder","송아지 육수가루"],["pork ingredient","돼지 유래 성분"],["onion","양파"],["tomato paste","토마토페이스트"],["wheat flour","밀가루"],["sugar","설탕"],["vinegar","식초"],["salt","소금"],["Marsala wine","마르살라 와인"],["red wine","레드와인"],["carrot extract","당근추출물"],["celery extract","셀러리추출물"]]),
      group("jprTonkatsu", "Preparation：커틀릿 정의", [], [["egg","달걀"],["panko","빵가루"],["frying oil","튀김유"],["pepper","후추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork cutlet"],["P002","possible","beef extract"],["P008","possible","onion"]],
    unknown: "P003",
    presence: {"pork cutlet":"core"}
  }),
  makeFood({
    id: "WP7_AS_027",
    name: "Dote nabe",
    scope: "히로시마 굴 도테나베의 된장·두부·채소 전골.",
    country: "Wikipedia 주고쿠와 농림수산성 히로시마 설명을 확인했다.",
    limits: "나고야의 소/돼지 내장 도테와 혼동하지 않는다. 다시 배합과 가공식품의 전체 성분은 미확인이고 파는 조리형 가능이다.",
    readDate: "2026-11-18",
    groups: [
      group("jprRegional", "Chugoku Dote nabe", ["oysters","tofu","vegetables"]),
      group("jprDote", "材料・工程", [], [["miso","된장"],["negi","파"],["dashi","다시 육수"],["shiitake","표고버섯"],["enoki","팽이버섯"],["carrot","당근"],["shungiku","쑥갓"],["Chinese cabbage","배추"],["konjac noodles","곤약면"],["sake","청주"],["mirin","미림"],["sugar","설탕"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","oysters"],["P008","possible","negi"]],
    unknown: "E005 P001 P002",
    presence: {"oysters":"core"}
  }),
  makeFood({
    id: "WP7_AS_028",
    name: "Sanuki udon",
    scope: "가가와 사누키우동의 면 및 가케·가마아게·가마타마·쇠고기형.",
    country: "Wikipedia 가가와 정의와 관광협회 명명 메뉴, 현지 제면사의 조리법을 대조했다.",
    limits: "면과 제공 메뉴를 분리한다. 달걀·쇠고기·생선국물·파는 선택형이다. 카레 메뉴의 루 배합과 모든 토핑·제품의 유제품/돼지성분은 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprRegional", "Shikoku Sanuki udon", ["udon noodles"]),
      group("jprSanuki", "lead", [], [["wheat flour","밀가루"],["salt","소금"],["niboshi","말린 작은 생선"],["bonito flakes","가쓰오부시"]]),
      group("jprSanukiMenu", "釜玉・肉・生じょうゆ・カレー", [], [["beef","쇠고기"],["egg","달걀"],["negi","파"],["soy sauce","간장"],["ginger","생강"],["sesame","참깨"],["curry sauce","카레소스"]]),
      group("jprSanukiRecipe", "釜揚げ・ぶっかけ", [], [["kombu","다시마"],["shiitake","표고버섯"],["daikon","무"],["tenkasu","튀김부스러기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef"],["P003","possible","niboshi"],["P008","possible","negi"],["P001","unknown","curry sauce"]],
    unknown: ""
  }),
  makeFood({
    id: "WP7_AS_029",
    name: "Kishimen",
    scope: "나고야/아이치 납작 우동 기시멘과 선택 닭고기·달걀형.",
    country: "Wikipedia 나고야 음식 정의와 농림수산성 아이치 배합을 대조했다.",
    limits: "납작한 면과 국물·고명은 구분한다. 가쓰오·파·닭·달걀은 해당 지역 조리형의 가능한 배합이며 모든 제품의 필수는 아니다. 어묵 성분은 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprNagoya", "Kishimen", ["udon noodles"]),
      group("jprKishimen", "材料・工程・注記", [], [["spinach","시금치"],["kamaboko","어묵"],["aburaage","유부"],["negi","파"],["soy sauce","간장"],["sugar","설탕"],["dashi","다시 육수"],["mirin","미림"],["salt","소금"],["bonito flakes","가쓰오부시"],["chicken","닭고기"],["egg","달걀"]]),
      group("jprUdon", "lead / regional Kishimen", [], [["wheat flour","밀가루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P003","possible","bonito flakes"],["P008","possible","negi"]],
    unknown: "P001 P002"
  }),
  makeFood({
    id: "WP7_AS_030",
    name: "Miso katsu",
    scope: "나고야 미소카쓰: 된장소스 돼지 커틀릿과 시 학교영양사회 조리형.",
    country: "Wikipedia 나고야 명칭과 공공 조리표의 아이치 음식 설명을 확인했다.",
    limits: "물·밀가루옷 조리표와 일반 돈가쓰 달걀옷을 구분한다. 된장소스의 가쓰오 국물은 가능하며 학교 배합 자체는 물을 쓴다. 빵가루·된장 제품 및 파류 부재는 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jprNagoya", "Miso katsu", ["pork cutlet","miso sauce"]),
      group("jprMisokatsu", "材料・工程・解説", [], [["wheat flour","밀가루"],["panko","빵가루"],["frying oil","튀김유"],["pepper","후추"],["red miso","붉은 된장"],["sugar","설탕"],["mirin","미림"],["sesame","참깨"],["bonito dashi","가쓰오 육수"]]),
      group("jprTonkatsu", "Preparation：통상 달걀옷", [], [["egg","달걀"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork cutlet"],["P003","possible","bonito dashi"]],
    unknown: "P002 P008",
    presence: {"pork cutlet":"core"}
  })
];
