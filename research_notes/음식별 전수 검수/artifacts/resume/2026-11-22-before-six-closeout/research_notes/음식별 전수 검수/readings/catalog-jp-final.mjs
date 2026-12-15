import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  jpfOko: ["https://en.wikipedia.org/wiki/Okonomiyaki","en","Lead; Kansai/Hiroshima/regional variations","일본 철판 부침과 간사이·히로시마 변형, 자카르타 노점 판매를 명시한다. 재료는 지역별 선택이며 간사이의 달걀·파·돼지고기·해산물을 모든 형태의 필수로 확대하지 않는다.","Wikipedia contributors","2026-11-18"],
  jpfTon: ["https://en.wikipedia.org/wiki/Tonkatsu","en","Lead; Preparation and serving; Variations","돼지고기 커틀릿 정의와 안심/등심 대안, 통상 달걀 튀김옷, 치즈 속·양념 선택을 확인했다. 역사 속 소고기 커틀릿을 현행 돈카츠 재료로 옮기지 않는다.","Wikipedia contributors","2026-11-18"],
  jpfTonSauce: ["https://en.wikipedia.org/wiki/Tonkatsu%20sauce","en","Lead and History","돈카츠에 쓰는 소스 종류로 어장·양파 등이 들어갈 수 있음을 명시한다. 모든 일본 제품의 필수 성분이라는 뜻은 아니다.","Wikipedia contributors","2026-11-18"],
  jpfNiko: ["https://en.wikipedia.org/wiki/Nagoya%20cuisine","en","List: Miso-nikomi udon","나고야의 된장 국물 우동이다. 목록의 부분 구성만으로 국물과 부재료를 확정하지 않는다.","Wikipedia contributors","2026-11-18"],
  jpfNikoRecipe: ["https://www.san-j.co.jp/recipe/383","ja","みそ煮込みうどん: 材料・作り方","제조사의 지정 레시피는 닭고기·파·유부·달걀·가마보코·새우·다시를 쓴다. 다시 자체의 원료는 명시하지 않으며 이 조리법을 모든 나고야 우동에 강제하지 않는다.","サンジルシ醸造株式会社（조미료 제조사의 조리 레시피）","2026-11-18"],
  jpfHitsu: ["https://en.wikipedia.org/wiki/Hitsumabushi","en","Lead; How to eat","가바야키 장어와 밥의 일본 음식으로 명시하며 파·와사비·김·미쓰바와 다시/녹차는 먹는 방식별로 선택한다.","Wikipedia contributors","2026-11-18"],
  jpfOkinawa: ["https://en.wikipedia.org/wiki/Okinawa%20soba","en","Lead; preparation and toppings","메밀이 아닌 밀가루 국수와 돼지·생선 육수/토핑을 설명한다. 문서의 원문 근거 부족 경고를 공공 조리 자료로 보완했다.","Wikipedia contributors","2026-11-18"],
  jpfOkinawaMaff: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/47_20_okinawa.html","ja","歴史・飲食方法・材料・作り方","농림수산성/안지후 준코의 면 레시피는 밀가루·간수·소금·물·타피오카 덧가루다. 본문은 돼지와 가쓰오 육수의 혼합 및 돼지 육수만 쓰는 방식, 삼겹살·가마보코·파·홍생강을 구분한다.","일본 농림수산성; 琉球料理研究家 安次富順子","2026-11-18"],
  jpfRafu: ["https://en.wikipedia.org/wiki/Rafute","en","Lead and infobox","오키나와의 껍질 붙은 돼지고기 조림으로 삼겹살과 다시·간장·미림·흑설탕·술을 명시한다.","Wikipedia contributors","2026-11-18"],
  jpfRafuMaff: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/47_6_okinawa.html","ja","歴史・飲食方法・材料・作り方","농림수산성/안지후 준코의 삼겹살 조리형은 가쓰오 다시·아와모리·설탕·간장을 쓴다. 가쓰오는 이 명명 조리형의 직접 근거다.","일본 농림수산성; 琉球料理研究家 安次富順子","2026-11-18"],
  jpfTaco: ["https://en.wikipedia.org/wiki/Taco%20rice","en","Lead; creation and usage; flavour variants","오키나와에서 만든 타코 양념 쇠고기 밥, 치즈·상추·토마토·살사 및 간장계 변형을 설명한다.","Wikipedia contributors","2026-11-18"],
  jpfTacoMaff: ["https://www.maff.go.jp/j/pr/aff/2508/spe1_04.html","ja","人気の船メシレシピ: タコライス 温泉卵のせ; image alt ingredient/step text","농림수산성 선상 조리 소개의 온센 달걀 타코라이스는 돼지 다짐육·마늘·양파·달걀·치즈를 사용한다. 별도 샐러드와 수프의 성분은 합치지 않는다.","일본 농림수산성 aff 2025年8月号; 어업단속선 조리 소개","2026-11-18"],
  jpfKoro: ["https://en.wikipedia.org/wiki/Korokke","en","Lead; Varieties","일본 고로케는 감자/화이트소스와 고기·해산물·채소 변형을 포함하며 참치·호박·오카라·마카로니를 명명한다. 문서의 추가 인용 요청 경고를 보존한다.","Wikipedia contributors","2026-11-18"],
  jpfKoroKik: ["https://www.kikkoman.co.jp/homecook/washoku/047/","ja","コロッケ: 材料・6個分 and steps","제조사 기본 조리 교육 레시피의 감자 고로케에는 돼지 다짐육·양파·버터·우유·달걀·밀가루·빵가루가 들어간다.","キッコーマン ホームクッキング（전문 조리 레시피）","2026-11-18"],
  jpfKoroBeef: ["https://www.kyounoryouri.jp/recipe/6929_%E3%82%B3%E3%83%AD%E3%83%83%E3%82%B1.html","ja","城戸崎愛: 材料・つくり方","조리 강사 시로토자키 아이의 감자 고로케는 쇠고기 다짐육과 양파·달걀 옷을 사용한다. 댓글이나 다른 추천 레시피가 아닌 강사 본문이다.","NHK出版 みんなのきょうの料理; 조리 강사 城戸崎愛","2026-11-18"],
  jpfYaki: ["https://en.wikipedia.org/wiki/List%20of%20Japanese%20dishes","en","Yakimono: Yakizakana","일본 구이류에서 야키자카나를 구운 생선으로 명시하고 무즙 곁들임과 말린 홋케 예를 구분한다.","Wikipedia contributors","2026-11-18"],
  jpfYakiRecipe: ["https://www.kyounoryouri.jp/recipe/16762_%E3%81%95%E3%81%B0%E3%81%AE%E5%A1%A9%E7%84%BC%E3%81%8D.html","ja","髙城順子 さばの塩焼き: 材料・つくり方","조리 강사의 고등어 소금구이는 고등어·무·소금·식초·간장을 사용한다. 식초는 굽는 망에 바르는 공정용으로 명시한다.","NHK出版 みんなのきょうの料理; 조리 강사 髙城順子","2026-11-18"],
  jpfYasai: ["https://ja.wikipedia.org/wiki/%E9%87%8E%E8%8F%9C%E7%82%92%E3%82%81","ja","Lead; 日本人と野菜炒め; 材料","채소 볶음의 일본 가정식 맥락과 채소·육류·가공 생선 제품 선택을 확인했다. 다른 나라의 이름난 별도 요리를 일본 야사이 이타메에 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  jpfYasaiOyster: ["https://www.kikkoman.co.jp/products/K40/detail/K400505.html","ja","Product description and 原材料名","제조사는 이 굴소스의 야사이 이타메 사용을 명시한다. 정확한 제품 성분은 굴 추출물과 어장이며 알레르기 목록에 나열된 모든 항목을 사용 성분으로 읽지 않는다.","キッコーマン（자사 굴소스 성분·조리 용도）","2026-11-18"],
  jpfCham: ["https://en.wikipedia.org/wiki/Champon","en","Lead; Nagasaki preparation; regional homonym distinction","나가사키의 면·돼지고기·해산물·채소와 닭/돼지 육수를 확인했다. 오키나와의 동명 밥 요리는 별도다.","Wikipedia contributors","2026-11-18"],
  jpfChamMaff: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/46_8_nagasaki.html","ja","主な食材・飲食方法・材料・作り方","농림수산성은 넣는 재료의 자유와 계절 조개, 나가사키 돼지뼈/오바마 닭뼈 국물을 구분한다. 지정 레시피에는 돼지고기·새우·오징어·바지락·굴소스·닭 육수 분말이 들어간다.","일본 농림수산성 うちの郷土料理","2026-11-18"],
  jpfKara: ["https://en.wikipedia.org/wiki/Karaage","en","Lead; Disambiguation; regional forms","가라아게는 일반 튀김 기법이지만 무수식어 명칭은 보통 닭고기라고 설명한다. 이 기존 닭고기 ID의 범위를 보존한다.","Wikipedia contributors","2026-11-18"],
  jpfKaraRecipe: ["https://www.kyounoryouri.jp/recipe/32374_%E9%B6%8F%E3%81%AE%E3%81%8B%E3%82%89%E6%8F%9A%E3%81%92.html","ja","藤野嘉子 鶏のから揚げ: 材料・つくり方","조리 강사의 닭튀김 레시피는 마늘·간장·참기름·달걀·밀가루·감자 전분을 쓴다. 달걀과 마늘은 이 조리형 근거이며 모든 가라아게의 필수로 확대하지 않는다.","NHK出版 みんなのきょうの料理; 조리 강사 藤野嘉子","2026-11-18"],
  jpfNapo: ["https://en.wikipedia.org/wiki/Naporitan","en","Lead and infobox; Origin","일본 요코하마에서 발전한 케첩 스파게티로 양파·피망·버섯·소시지·베이컨을 설명한다.","Wikipedia contributors","2026-11-18"],
  jpfBacon: ["https://en.wikipedia.org/wiki/Bacon","en","Lead and separately named substitutes","무수식어 베이컨은 염지 돼지고기로 정의된다. 소·닭·식물성 대용품의 존재를 이 나폴리탄이 그 제품을 사용한다는 근거로 쓰지 않는다.","Wikipedia contributors","2026-11-18"],
  jpfNapoRecipe: ["https://www.kagome.co.jp/products/recipe/Z5417/","ja","彩り野菜のナポリタン: 材料・作り方","가고메 지정 레시피는 베이컨·양파·가지·주키니·파프리카와 버터·우유를 사용한다.","カゴメ株式会社（자사 식품을 사용하는 조리 레시피）","2026-11-18"],
  jpfHan: ["https://en.wikipedia.org/wiki/Hamburg%20steak","en","Japan subsection only","일본 함바그의 다짐육·양파·달걀·빵가루, 통상 돼지/소 혼합 및 쇠고기형과 소스/치즈 변형을 확인했다. 다른 국가 햄버그스테이크 구성은 제외한다.","Wikipedia contributors","2026-11-18"],
  jpfHanRecipe: ["https://park.ajinomoto.co.jp/recipe/card/708259/","ja","和風ハンバーグ: 材料・つくり方","아지노모토 와후 함바그 레시피의 우유·파·생강·혼다시·폰즈와 곁들임을 확인했다. 혼다시는 정확한 명명 제품이다.","味の素KK（자사 조리 레시피）","2026-11-18"],
  jpfHondashi: ["https://www.ajinomoto.co.jp/products/detail/?ProductName=hondashi","ja","ほんだし: 原材料名","명명된 일반 혼다시 제품에는 가쓰오 분말·추출물과 유당이 있다. 함바그 조리법이 지정한 제품에만 연결하며 모든 다시의 배합으로 일반화하지 않는다.","味の素株式会社（명명 제품의 제조사 성분표）","2026-11-18"],
  jpfMotsu: ["https://en.wikipedia.org/wiki/Motsunabe","en","Lead; ingredients and Fukuoka context","일본 후쿠오카 내장 전골이며 소·돼지·닭 내장과 양배추·부추, 마늘·고추·간장/된장, 마무리 면을 구분한다.","Wikipedia contributors","2026-11-18"],
  jpfMotsuRecipe: ["https://park.ajinomoto.co.jp/recipe/card/800855/","ja","あごだしもつ鍋: 材料・つくり方","아지노모토 조리법은 소 내장·양배추·부추·마늘·고추·간장·미림·사케와 혼다시 구운 날치 다시 제품을 지정한다.","味の素KK（자사 조리 레시피）","2026-11-18"],
  jpfAgo: ["https://www.ajinomoto.co.jp/products/detail/?ProductName=hondashi_8","ja","ほんだし 焼きあごだし: 原材料名","지정 구운 날치 다시 제품에 날치 분말과 유당을 직접 명시한다. 어종과 유제품 여부를 제품명 연상만으로 판단하지 않았다.","味の素株式会社（명명 제품의 제조사 성분표）","2026-11-18"],
  jpfKei: ["https://en.wikipedia.org/wiki/Keihan%20(dish)","en","Lead and ingredient list","가고시마 아마미의 닭고기 밥과 달걀·절임·표고·귤 껍질·김·국물 형태를 설명한다. 추가 인용 필요 경고는 공공 조리 자료로 보완했다.","Wikipedia contributors","2026-11-18"],
  jpfKeiMaff: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/keihan_kagoshima.html","ja","主な使用食材・歴史・材料・作り方","농림수산성의 학교영양사협의회 제공 조리법은 닭뼈/닭 안심 육수와 생강·파·표고·달걀·줄기콩·파파야 된장절임·귤껍질·김을 구분한다.","일본 농림수산성; 公益社団法人 全国学校栄養士協議会「郷土食の料理集」","2026-11-18"],
  jpfTori: ["https://en.wikipedia.org/wiki/Toriten","en","Lead and preparation","일본 오이타 닭고기 덴푸라로 간장·사케·마늘 가루 밑간과 폰즈·겨자·카보스 양념을 설명한다.","Wikipedia contributors","2026-11-18"],
  jpfToriMaff: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/toriten_oita.html","ja","飲食方法・材料・作り方","농림수산성은 밑간과 소스의 가정별 차이를 명시하며 지정 레시피는 닭·마늘·간장·설탕 및 밀가루·달걀·물의 튀김옷이다.","일본 농림수산성;「今こそ作ってみたいおおいたの郷土料理」","2026-11-18"],
  jpfTsuke: ["https://en.wikipedia.org/wiki/Tsukemen","en","Lead; preparation; ingredient examples","일본에서 면과 찍는 국물을 분리하는 츠케멘을 확인했다. 라멘과의 계통만으로 육수 원료를 상속하지 않는다. 문서 토핑 예시의 일부는 해외 식당도 포함한다.","Wikipedia contributors","2026-11-18"],
  jpfTsukeNissin: ["https://www.nissin.com/jp/product/items/13570/","ja","スープの達人 つけ麺用魚介豚骨醤油 1人前: 商品説明・原材料名","일본 판매용 츠케멘 소스의 제조사 성분은 돼지 추출물·돼지기름·생선 가루/향미유·닭 추출물·마늘 조미료다. 제품 전용 근거이며 모든 츠케멘 국물의 구성으로 일반화하지 않는다.","日清食品グループ（명명 츠케멘 소스 제조사 성분표）","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D008",
    name: "Okonomiyaki",
    scope: "밀가루 반죽 오코노미야키와 명명된 일본 지역 변형",
    country: "Wikipedia는 일본 음식 및 자카르타 판매를 명시한다. ID는 판매 목적지이며 인도네시아 고유 음식으로 바꾸지 않는다.",
    limits: "반죽·토핑·양념을 분리했다. 고기 종류, 다시 및 소스의 모든 성분은 미확정이며 희귀 변형·모든 업소의 구성을 완전 수집한 것은 아니다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfOko", "Lead common additions and toppings", ["wheat flour batter","cabbage","meat","seafood","okonomiyaki sauce","bonito flakes","mayonnaise"], [["aonori","파래 가루"],["pickled ginger","절인 생강"]]),
      group("jpfOko", "Kansai standard batter and optional additions; named regional forms", [], [["yam","마"],["dashi","다시 육수(원료 미상)"],["egg","달걀"],["green onion","파"],["pork belly","돼지 삼겹살"],["bacon","베이컨"],["octopus","문어"],["squid","오징어"],["shrimp","새우"],["vegetables","채소"],["konjac","곤약"],["mochi","떡"],["cheese","치즈"],["chicken","닭고기"],["tallow","수지(동물종 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork belly"],["P003","possible","bonito flakes"],["P008","possible","green onion"],["P002","unknown","meat"]],
    unknown: "",
    presence: {"meat":"variant_only","seafood":"variant_only","bonito flakes":"variant_only","mayonnaise":"variant_only","cabbage":"typical","okonomiyaki sauce":"typical"}
  }),
  makeFood({
    id: "WP_D010",
    name: "Tonkatsu",
    scope: "돼지고기 돈카츠와 소스·치즈 속 변형",
    country: "Wikipedia 돈카츠 본문은 일본의 돼지고기 커틀릿을 설명한다.",
    limits: "42단계 공통 돼지고기 판정을 보존했다. 달걀 옷과 치즈 속은 구분하며 정식의 된장국·별도 카레 메뉴를 이 커틀릿의 필수 재료로 넣지 않는다. 소스 부재나 소고기 성분 부재는 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfTon", "Preparation and serving; existing shared pork assertion reopened", ["panko breadcrumbs","cooking oil","flour (unspecified)","egg","pork fillet","pork loin","pork cutlet"], [["salt","소금"],["pepper","후추"],["cabbage","양배추"],["tonkatsu sauce","돈카츠 소스"],["mustard","겨자"],["lemon","레몬"],["ponzu","폰즈"],["daikon","무"],["cheese","치즈"],["shiso","시소"]]),
      group("jpfTonSauce", "Possible ingredients of the sauce served with tonkatsu", [], [["fish sauce","돈카츠 소스의 어장"],["onion","돈카츠 소스의 양파"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork cutlet"],["P003","possible","fish sauce"],["P008","possible","onion"]],
    unknown: "P002",
    showExisting: [["R42_WP_D010_I001","pork cutlet","돼지고기 커틀릿","jpfTon"]]
  }),
  makeFood({
    id: "WP7_AS_031",
    name: "Miso nikomi udon",
    scope: "나고야 미소 니코미 우동과 산지루시의 닭고기·새우 조리형",
    country: "Wikipedia Nagoya cuisine의 명명 항목으로 일본/나고야 연결을 확인했다.",
    limits: "된장과 우동의 기본 구성을 보존하고 보완 레시피의 부재료는 가능 성분으로 기록했다. 다시·가공 어묵의 전체 첨가물은 미확정이다. Gaspo의 돼지고기 예시는 운영사의 전문 조리기관 자격을 확인하지 못해 재료 근거에 채택하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfNiko", "Miso-nikomi udon named entry", ["udon noodles","miso"]),
      group("jpfNikoRecipe", "Specific recipe ingredient table and three preparation steps", [], [["chicken","닭고기"],["negi","파"],["aburaage","유부"],["egg","달걀"],["kamaboko","가마보코"],["shrimp","새우"],["dashi","다시 육수(원료 미상)"],["sugar","설탕"],["mirin","미림"],["soy sauce","간장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P003","possible","shrimp"],["P008","possible","negi"]],
    unknown: "P001 P002"
  }),
  makeFood({
    id: "WP7_AS_032",
    name: "Hitsumabushi",
    scope: "장어 가바야키를 잘라 밥에 얹는 히쓰마부시",
    country: "Wikipedia는 일본 도카이·나고야 음식으로 명시한다. 발상지 이설을 국가 연결 오류로 취급하지 않는다.",
    limits: "장어는 공통 구성이나 약미와 다시/차는 선택이다. 역사 속 유사 요리의 양념을 현재 모든 가바야키 소스 조성으로 복사하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfHitsu", "Lead: eel on rice", ["rice","eel"]),
      group("jpfHitsu", "How to eat: second and third servings", [], [["negi","파"],["wasabi","와사비"],["nori","김"],["mitsuba","미쓰바"],["dashi","다시 육수(원료 미상)"],["green tea","녹차"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","eel"],["P008","possible","negi"]],
    unknown: "E005 P001 P002",
    presence: {"eel":"core"}
  }),
  makeFood({
    id: "WP7_AS_033",
    name: "Okinawa soba",
    scope: "오키나와 밀가루 소바와 설명된 육수·토핑 변형",
    country: "Wikipedia와 일본 농림수산성은 오키나와 일상 면 음식으로 연결한다.",
    limits: "면 자체 레시피와 완성 그릇의 국물을 구분했다. 가쓰오가 모든 육수에 반드시 들어간다고 단정하지 않는다. 원문에 미확인한 메밀·달걀 부재나 업소 적합성은 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfOkinawa", "Lead: wheat noodle identity", ["wheat noodles"], [["kombu","다시마"]]),
      group("jpfOkinawaMaff", "Named toppings and soup variants; noodle recipe", [], [["pork broth","돼지 육수"],["bonito broth","가쓰오 육수"],["pork belly","돼지 삼겹살"],["kamaboko","가마보코"],["negi","파"],["pickled ginger","절인 생강"],["soy sauce","간장"],["awamori","아와모리"],["sugar","설탕"],["chili pepper","고추"],["wheat flour","밀가루"],["alkaline water","간수"],["salt","소금"],["water","물"],["tapioca starch","타피오카 덧가루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork broth"],["P003","possible","bonito broth"],["P008","possible","negi"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP7_AS_034",
    name: "Rafute",
    scope: "라후테의 돼지고기 조림과 가쓰오 다시를 쓰는 명명 조리형",
    country: "Wikipedia와 농림수산성에서 일본 오키나와 류큐 음식으로 확인했다.",
    limits: "공통 돼지고기와 명명된 부위·육수를 분리했다. 박물관의 다른 부위 검색 단서는 원문 열기 실패로 채택하지 않았다. 모든 라후테의 국물을 가쓰오로 고정하거나 파류 부재를 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfRafu", "Lead/infobox: pork belly is a pork cut; listed condiments", ["pork belly"], [["soy sauce","간장"],["mirin","미림"],["brown sugar","흑설탕"],["sake","사케"]]),
      group("jpfRafu", "Lead definition of pork-belly dish; shared animal identity", [], [["pork","돼지고기"]], "core"),
      group("jpfRafuMaff", "Specific ingredient table and preparation: katsuo dashi; source-specific fish basis for preserved dashi decision", ["dashi"], [["bonito broth","가쓰오 육수"],["awamori","아와모리"],["sugar","설탕"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P003","possible","dashi"]],
    unknown: "P002 P008",
    presence: {"pork belly":"variant_only","dashi":"typical"}
  }),
  makeFood({
    id: "WP7_AS_035",
    name: "Taco rice",
    scope: "오키나와 타코라이스와 돼지고기·온센 달걀 변형",
    country: "Wikipedia가 일본 오키나와의 음식과 현지 식당 판매를 명시한다. 보완 공공 자료의 선상 메뉴를 오키나와 모든 식당의 조리법으로 보지 않는다.",
    limits: "쇠고기만 필수라는 판정을 피하고 기록한 고기 밥 범위의 공통 다짐육을 분리했다. 살사·중농 소스의 세부 배합은 미확정이다. 온센 달걀과 치즈는 해당 변형/선택 구성이다. 일반적인 고기 표현만으로 육상 동물의 완결 대안 집합을 가정하지 않아 페스코는 쇠고기 가능 근거로 보류한다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfTaco", "Lead and flavour variants", ["rice"], [["ground beef","소고기 다짐육"],["cheese","치즈"],["lettuce","상추"],["tomato","토마토"],["salsa","살사"],["soy sauce","간장"],["mirin","미림"],["sake","사케"]]),
      group("jpfTaco", "Lead ground beef is ground meat; shared named meat preparation", [], [["ground meat","다짐육"]], "core"),
      group("jpfTacoMaff", "Taco-rice ingredient/step alt text only; adjacent dishes excluded", [], [["ground pork","돼지고기 다짐육"],["garlic","마늘"],["onion","양파"],["vegetable oil","식물성 식용유"],["onsen egg","온센 달걀"],["ketchup","케첩"],["chuno sauce","중농 소스(배합 미상)"],["chili powder","칠리 가루"],["cumin","쿠민"]])
    ],
    predicates: [["E001 E002 E003 E004","core","ground meat"],["P001","possible","ground pork"],["P002","possible","ground beef"],["P008","possible","garlic"],["E005","possible","ground beef"]],
    unknown: "P003"
  }),
  makeFood({
    id: "WP7_AS_036",
    name: "Korokke",
    scope: "일본 고로케의 감자·크림·채소·육류·생선 변형",
    country: "Wikipedia에서 프랑스 croquette와 구별한 일본 korokke 및 일본 판매 맥락을 확인했다.",
    limits: "기존 감자 하나로 전체를 대표하지 않게 했다. 크림과 고기 종류는 대안이며 특정 레시피의 돼지고기/쇠고기를 공통 필수로 확대하지 않는다. 화이트소스와 가공 양념의 모든 배합은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfKoro", "Lead and Varieties", ["potato"], [["meat","고기(동물종 미상)"],["seafood","해산물"],["vegetables","채소"],["white sauce","화이트소스"],["wheat flour","밀가루"],["egg","달걀"],["panko","빵가루"],["tuna","참치"],["pumpkin","호박"],["okara","비지"],["macaroni","마카로니"],["curry seasoning","카레 양념(배합 미상)"]]),
      group("jpfKoroKik", "Specific potato/pork recipe ingredients", [], [["ground pork","돼지고기 다짐육"],["onion","양파"],["butter","버터"],["milk","우유"],["soy sauce","간장"],["sugar","설탕"],["salt","소금"],["pepper","후추"],["frying oil","튀김 기름"]]),
      group("jpfKoroBeef", "Specific potato/beef recipe ingredients", [], [["ground beef","소고기 다짐육"],["nutmeg","육두구"],["cabbage","곁들이는 양배추"],["parsley","곁들이는 파슬리"],["Worcestershire sauce","곁들이는 우스터 소스"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","ground pork"],["P002","possible","ground beef"],["P003","possible","tuna"],["P008","possible","onion"]],
    unknown: "",
    presence: {"potato":"variant_only"}
  }),
  makeFood({
    id: "WP7_AS_037",
    name: "Yakizakana",
    scope: "일본 야키자카나 생선구이와 고등어 소금구이 예",
    country: "Wikipedia 일본 요리 목록의 구이류 항목으로 확인했다.",
    limits: "생선은 공통 원료다. 고등어 한 조리법을 모든 구이의 양념으로 확대하지 않으며 생선 외 성분이 자료에 없다는 이유로 고기·유제품·파류 부재를 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfYaki", "Yakizakana named entry", ["fish"], [["daikon","곁들이는 무"],["hokke","홋케"]]),
      group("jpfYakiRecipe", "Mackerel shioyaki ingredient table and grate treatment", [], [["mackerel","고등어"],["salt","소금"],["vinegar","굽는 망에 바르는 식초"],["soy sauce","곁들이는 간장"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish"]],
    unknown: "E005 P001 P002 P008",
    presence: {"fish":"core"}
  }),
  makeFood({
    id: "WP7_AS_038",
    name: "Yasai itame",
    scope: "일본 야사이 이타메 채소 볶음과 육류·어묵·굴소스 변형",
    country: "일본어 Wikipedia의 일본 가정 조리·학교 조리 실습 문맥을 확인했다. 전 세계 채소 볶음 전부를 일본 고유 음식으로 주장하지 않는다.",
    limits: "채소가 주재료라는 말은 육류나 어장을 쓰지 않는다는 뜻이 아니다. 일본어 목록의 선택 성분은 가능으로만 기록하고 역사적 버터 조리 설명을 모든 현대 조리의 필수로 옮기지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfYasai", "Lead: vegetables fried with a little fat", ["vegetables"], [["cooking fat","조리 지방(종류 미상)"]]),
      group("jpfYasai", "Material choices and Japanese home-cooking context", [], [["eggplant","가지"],["cabbage","양배추"],["onion","양파"],["bean sprouts","콩나물류"],["carrot","당근"],["bell pepper","피망"],["celery","셀러리"],["garlic chives","부추"],["bok choy","청경채"],["napa cabbage","배추"],["shiitake","표고버섯"],["pork","돼지고기"],["beef","소고기"],["chicken","닭고기"],["sausage","소시지"],["ham","햄"],["bacon","베이컨"],["fish sausage","생선 소시지"],["kamaboko","어묵"],["chikuwa","지쿠와"]]),
      group("jpfYasaiOyster", "Explicit yasai-itame use and exact oyster-sauce ingredient label", [], [["oyster sauce","굴소스"],["oyster extract","해당 굴소스의 굴 추출물"],["fish sauce","해당 굴소스의 어장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","oyster extract"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP7_AS_039",
    name: "Champon",
    scope: "나가사키·오바마 계열 짬뽕 면 요리",
    country: "Wikipedia와 농림수산성의 일본 나가사키 면 요리 연결을 확인했다.",
    limits: "오키나와의 동명 밥 요리나 해외 짬뽕의 성분을 복사하지 않는다. 해산물·고기·채소 종류와 국물 차이를 구분하며 원문이 자유 선택이라고 명시한 성분을 모든 조리법의 필수로 고정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfCham", "Nagasaki noodle dish", ["noodles","seafood","vegetables"], [["lard","돼지기름"]]),
      group("jpfChamMaff", "Named typical ingredients, broth alternatives and specific recipe", [], [["pork","돼지고기"],["shrimp","새우"],["squid","오징어"],["clams","조개"],["oysters","굴"],["kamaboko","가마보코"],["cabbage","양배추"],["negi","파"],["bean sprouts","콩나물류"],["carrot","당근"],["shiitake","표고버섯"],["egg","선택 달걀 토핑"],["pork bone broth","돼지뼈 육수"],["chicken bone broth","닭뼈 육수"],["chicken stock powder","닭 육수 분말"],["oyster sauce","굴소스"],["vegetable oil","식물성 식용유"],["sake","사케"],["sugar","설탕"],["salt","소금"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","shrimp"],["P008","possible","negi"]],
    unknown: "P002",
    presence: {"seafood":"variant_only","vegetables":"typical"}
  }),
  makeFood({
    id: "WP7_AS_040",
    name: "Karaage",
    scope: "기존 닭고기 가라아게와 명명된 닭튀김 조리형",
    country: "Wikipedia의 일본 조리 기법·보통 닭을 가리키는 명칭을 확인했다.",
    limits: "생선·두부 가라아게는 같은 기법의 다른 주재료 음식으로 기존 닭고기 ID를 무단 변경하지 않는다. 한국 닭강정 설명의 우유 등은 상속하지 않았다. 튀김 기름의 동물성 원료 부재는 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfKara", "Common unqualified karaage is chicken; Japanese marinade", ["chicken"], [["sake","사케"],["ginger","생강"],["scallion","파"]]),
      group("jpfKaraRecipe", "Specific chicken recipe ingredients and coating", [], [["garlic","마늘"],["salt","소금"],["pepper","후추"],["soy sauce","간장"],["sesame oil","참기름"],["egg","달걀"],["wheat flour","밀가루"],["potato starch","감자 전분"],["frying oil","튀김 기름"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","garlic"]],
    unknown: "P001 P002 P003",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP7_AS_041",
    name: "Naporitan",
    scope: "일본 나폴리탄과 가고메 채소·베이컨·유제품 조리형",
    country: "Wikipedia는 이탈리아 이름과 구별한 일본 요코하마 음식으로 설명한다.",
    limits: "소시지의 동물종은 원문에서 특정하지 않아 쇠고기 부재를 확정하지 않는다. 베이컨의 일반 돼지고기 정의는 가능 충돌에만 연결한다. 가고메의 우유·버터를 모든 나폴리탄에 필수로 넣지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfNapo", "Lead and generally used ingredients", ["spaghetti","ketchup","sausage","bacon"], [["onion","양파"],["mushrooms","버섯"],["bell pepper","피망"],["Tabasco sauce","타바스코 소스"]]),
      group("jpfNapoRecipe", "Specific recipe ingredients", [], [["butter","버터"],["milk","우유"],["zucchini","주키니"],["eggplant","가지"],["yellow pepper","노란 파프리카"],["salt","소금"],["pepper","후추"],["olive oil","올리브유"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","bacon"],["P002","unknown","sausage"],["P008","possible","onion"]],
    unknown: "P003",
    presence: {"sausage":"variant_only","bacon":"variant_only"},
    refs: ["jpfBacon"]
  }),
  makeFood({
    id: "WP7_AS_042",
    name: "Japanese hanbāgu",
    scope: "일본 함바그 다짐육 요리와 와후·치즈 변형",
    country: "Wikipedia Hamburg steak의 Japan 부분에서 일본 정착 음식임을 확인했다.",
    limits: "흔한 소/돼지 조합은 완결된 필수 대안 목록으로 선언하지 않는다. 일반 다짐육으로 채식 충돌을 확인하고 페스코·돼지·소는 구체 가능 성분으로 구분한다. 우유와 혼다시는 지정 와후 레시피의 성분이다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfHan", "Japan subsection standard composition and named variants", ["ground meat","onion","egg","breadcrumbs"], [["ground pork","돼지고기 다짐육"],["ground beef","소고기 다짐육"],["cheese","치즈"],["tomato sauce","토마토 소스"],["demi-glace","데미글라스 소스(배합 미상)"],["curry sauce","카레 소스(배합 미상)"]]),
      group("jpfHanRecipe", "Exact wafu-hamburg recipe and accompanying garnish", [], [["milk","우유"],["scallion","파"],["ginger","생강"],["shimeji","시메지 버섯"],["Hondashi","혼다시"],["soy sauce","간장"],["salt","소금"],["pepper","후추"],["shiso","시소"],["daikon","무"],["ponzu","폰즈"],["mizuna","미즈나"],["tomato","토마토"],["vegetable oil","식물성 식용유"]]),
      group("jpfHondashi", "Exact product specified in the wafu recipe", [], [["bonito powder","지정 혼다시의 가쓰오 분말"],["bonito extract","지정 혼다시의 가쓰오 추출물"],["lactose","지정 혼다시의 유당"]])
    ],
    predicates: [["E001 E002 E003 E004","core","ground meat"],["E005 P002","possible","ground beef"],["P001","possible","ground pork"],["P003","possible","bonito powder"],["P008","possible","onion"]],
    unknown: "",
    presence: {"onion":"typical","egg":"typical","ground meat":"core"}
  }),
  makeFood({
    id: "WP7_AS_043",
    name: "Motsunabe",
    scope: "후쿠오카 모쓰나베 내장 전골과 구운 날치 다시 조리형",
    country: "Wikipedia는 후쿠오카의 일본 음식과 일본 내 확산을 명시한다.",
    limits: "소 창자만을 공통 필수로 고정하지 않는다. 일반 내장은 네 채식 조건의 공통 충돌, 육상 동물별 구성은 가능으로 분리했다. 지정 조미료의 날치·유당은 해당 변형에만 연결한다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfMotsu", "Lead and ingredients; various offal types", ["offal","beef intestines","cabbage"], [["pork offal","돼지 내장"],["chicken giblets","닭 내장"],["garlic chives","부추"],["garlic","마늘"],["chili pepper","고추"],["soy sauce","간장"],["miso","된장"],["champon noodles","짬뽕 면"]]),
      group("jpfMotsuRecipe", "Specific flying-fish-stock recipe", [], [["Hondashi yaki-ago stock","혼다시 구운 날치 다시"],["mirin","미림"],["sake","사케"],["salt","소금"],["water","물"]]),
      group("jpfAgo", "Exact stock-product ingredient label", [], [["flying fish powder","지정 다시의 날치 분말"],["lactose","지정 다시의 유당"]])
    ],
    predicates: [["E001 E002 E003 E004","core","offal"],["E005 P002","possible","beef intestines"],["P001","possible","pork offal"],["P003","possible","flying fish powder"],["P008","possible","garlic chives"]],
    unknown: "",
    presence: {"beef intestines":"variant_only","cabbage":"typical","offal":"core"}
  }),
  makeFood({
    id: "WP7_AS_044",
    name: "Keihan",
    scope: "아마미 케이한 닭고기 밥과 닭 육수를 붓는 현대 조리형",
    country: "Wikipedia와 농림수산성에서 일본 가고시마 아마미의 향토식으로 확인했다.",
    limits: "닭고기를 공통 구성으로 두고 지단·약미·절임의 차이를 남겼다. 닭 육수라는 직접 근거를 생선 다시로 치환하지 않는다. 가공 절임과 간편 육수 분말의 모든 성분은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfKei", "Lead: rice with chicken and usual egg", ["rice","chicken","egg"]),
      group("jpfKeiMaff", "Specific ingredients and separate soup/garnish preparation", [], [["chicken carcass","육수용 닭뼈"],["ginger","생강"],["salt","소금"],["sake","사케"],["soy sauce","간장"],["mirin","미림"],["shiitake","표고버섯"],["shiitake soaking liquid","표고 우린 물"],["sugar","설탕"],["green beans","줄기콩"],["scallion","파"],["papaya miso pickle","파파야 된장절임"],["mandarin peel","귤 껍질"],["nori","김"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","scallion"]],
    unknown: "P001 P002 P003",
    presence: {"egg":"typical","chicken":"core"}
  }),
  makeFood({
    id: "WP7_AS_045",
    name: "Toriten",
    scope: "오이타 토리텐 닭고기 튀김과 가정별 밑간·소스 변형",
    country: "Wikipedia와 농림수산성에서 일본 오이타의 일반적인 식사 메뉴로 확인했다.",
    limits: "닭고기와 튀김옷을 나눴고 마늘과 소스의 가정별 차이를 보존했다. 텐푸라 가루라는 이름만으로 모든 제품의 달걀 또는 유제품 함유를 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfTori", "Lead preparation and sauces", ["chicken","tempura batter","soy sauce","garlic powder"], [["sake","사케"],["ponzu","폰즈"],["vinegar","소스의 식초"],["mustard","겨자"],["kabosu","카보스"]]),
      group("jpfToriMaff", "Specific coating, seasoning and side ingredients", [], [["garlic","마늘"],["sugar","설탕"],["wheat flour","밀가루"],["egg","달걀"],["water","물"],["frying oil","튀김 기름"],["cabbage","곁들이는 양배추"],["tomato","곁들이는 토마토"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","garlic powder"]],
    unknown: "P001 P002 P003",
    presence: {"garlic powder":"typical","soy sauce":"typical","chicken":"core"},
    reAdjudications: {"P008":{"expected":{"id":"R37_WP7_AS_045_P008","kind":"core","ingredientIds":["WP7_AS_C045_R37A_I001"]},"kind":"possible","reason":"이전 영문 Wikipedia의 마늘 밑간 조리형에서는 필수로 읽었으나, 이번 농림수산성 원문은 가정별 밑간과 소스 차이를 명시한다. 일반 토리텐 범위에서 마늘 사용 가능성을 보존한 채 필수에서 가능으로 재판정한다. 무파류 조리형이나 업소 적합성의 확인은 아니다.","sourceKeys":["jpfTori","jpfToriMaff"]}}
  }),
  makeFood({
    id: "WP9_AS_004",
    name: "Tsukemen",
    scope: "면과 국물이 분리된 일본 츠케멘과 명명된 어패류·돼지뼈 소스형",
    country: "Wikipedia의 도쿄 기원 및 일본 사용과 닛신 일본 판매용 소스의 사용 목적을 확인했다.",
    limits: "국수 가족이나 일반 다시 정의만으로 고기·생선 필수를 만들지 않는다. Wikipedia 토핑 예시는 선택이며 일부 해외 사용 근거임을 남겼다. 닛신 알레르기 표의 전체 항목 나열을 전부 함유로 읽지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpfTsuke", "Lead and additional ingredients; toppings include overseas examples", ["noodles","soup or broth","nori","chashu","menma","tamagoyaki","boiled eggs"], [["dashi","다시(원료 미상)"]]),
      group("jpfTsukeNissin", "Exact product ingredient label; not all allergen-table entries", [], [["pork extract","지정 소스의 돼지 추출물"],["pork fat","지정 소스의 돼지기름"],["fish flake powder","지정 소스의 생선 가루"],["seafood seasoning oil","지정 소스의 어패류 향미유"],["chicken extract","지정 소스의 닭 추출물"],["garlic seasoning","지정 소스의 마늘 조미료"],["soy sauce","간장"],["sugar","설탕"],["salt","소금"],["vinegar","식초"],["ginger seasoning","생강 조미료"],["spices","향신료(세부 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork extract"],["P003","possible","fish flake powder"],["P008","possible","garlic seasoning"]],
    unknown: "P002",
    presence: {"chashu":"variant_only","menma":"variant_only","tamagoyaki":"variant_only","boiled eggs":"variant_only","nori":"variant_only"}
  })
];
