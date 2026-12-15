import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  jpnWiki640: ["https://en.wikipedia.org/wiki/Agedashi_tofu","en","lead / preparation","일본 두부 튀김. 전분, 다시·미림·간장 국물과 파·무·가쓰오 고명을 설명한다.","Wikipedia contributors","2026-11-18"],
  jpnAgedashi: ["https://www.kikkoman.co.jp/homecook/search/recipe/00001658/","ja","材料4人分・つくり方1–3 / KCC 표기","KCC 조리: 가쓰오 육수·쌀가루·생강을 사용한다.","キッコーマン（公式調理チーム／KCC）","2026-11-18"],
  jpnAgedashiOptional: ["https://www.marusaya.co.jp/recipe_008","ja","材料2人分・工程6","육수 제조사의 자사 조리표. 파·무·칠미 고명을 취향 선택으로 명시한다.","マルサヤ（鰹節・だし製造元、自社レシピ）","2026-11-18"],
  jpnWiki641: ["https://en.wikipedia.org/wiki/Kenchin-jiru","en","lead / Overview / History","일본 뿌리채소·두부 국. 돼지·닭 추가형을 따로 설명한다.","Wikipedia contributors","2026-11-18"],
  jpnKenchin: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/28_24_iwate.html","ja","主な食材・材料6人分・作り方5–9","이와테 전승자 우스기누 하루코 조리표. 육수에 다시마·건어·가쓰오와 고명 파.","農林水産省／岩手県食の匠 薄衣ハル子","2026-11-18"],
  jpnWiki642: ["https://en.wikipedia.org/wiki/H%C5%8Dt%C5%8D","en","lead / noodle preparation / soup / variations","야마나시 밀국수. 건어 육수·계절 채소·선택 육류, 팥국물과 음식점 변형을 구분한다.","Wikipedia contributors","2026-11-18"],
  jpnWiki643: ["https://en.wikipedia.org/wiki/Noppe","en","lead / ingredients","일본 지역별 채소 조림. 닭·생선 선택형과 지역별 걸쭉함 차이를 명시한다.","Wikipedia contributors","2026-11-18"],
  jpnNoppe: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/noppe_niigata.html","ja","歴史・主な食材・材料6人分・作り方","니가타시 조리집 배합의 가리비·연어·어묵·연어알과 조미료.","農林水産省／新潟市「続々伝えたい新潟の味」","2026-11-18"],
  jpnWiki644: ["https://en.wikipedia.org/wiki/Kinpira","en","lead / overview","긴피라는 조림·볶음 방법이며 우엉·다른 채소 및 육류를 쓸 수 있다.","Wikipedia contributors","2026-11-18"],
  jpnKinpira: ["https://www.kikkoman.co.jp/homecook/search/recipe/00055355/","ja","材料2–3人分・工程1–4","우엉 긴피라에 기본 오카즈 쓰유를 쓰는 조리팀 배합.","キッコーマン（公式調理チーム／KCC）","2026-11-18"],
  jpnKinpiraBeef: ["https://www.kikkoman.co.jp/homecook/search/recipe/00002547/","ja","材料2人分・工程1–3","우엉·당근·감자·쇠고기의 명명 긴피라형.","キッコーマン（公式調理チーム／KCC）","2026-11-18"],
  jpnKinpiraPork: ["https://www.kikkoman.co.jp/homecook/search/recipe/00059307/","ja","材料4人分・工程1–3","모리노 쿠마하치 조리사의 돼지고기 우엉 긴피라형.","キッコーマン（公式調理チーム／KCC）","2026-11-18"],
  jpnOkazuProduct: ["https://www.kikkoman.co.jp/products/K15/detail/K150502.html","ja","商品説明・原材料名","레시피가 직접 지정한 기본 오카즈 쓰유에는 간장·미림·설탕·소금·청주·가쓰오부시·다시마가 있다. 다른 제품으로 전파하지 않는다.","キッコーマン（指定製品の製造元）","2026-11-18"],
  jpnWiki645: ["https://en.wikipedia.org/wiki/Goma-ae","en","lead","참깨 양념 채소 반찬. 시금치·그린빈, 간장·설탕 등 선택을 설명한다.","Wikipedia contributors","2026-11-18"],
  jpnGoma: ["https://www.kikkoman.co.jp/homecook/search/recipe/00057932/","ja","材料2–3人分・工程1–2","시금치 참깨무침 조리표가 기본 오카즈 쓰유 제품을 직접 지정한다.","キッコーマン（公式調理チーム／KCC）","2026-11-18"],
  jpnWiki646: ["https://en.wikipedia.org/wiki/Takikomi_gohan","en","lead / Variations / Ryukyu Islands","일본 재료를 함께 익히는 밥. 닭·생선·게·돼지 지역형과 식물성 재료형을 구분한다.","Wikipedia contributors","2026-11-18"],
  jpnWiki647: ["https://en.wikipedia.org/wiki/Tamagoyaki","en","lead / Ingredients / Preparation","일본 달걀말이. 다시마키에는 가쓰오·다시마 육수, 다른 배합에는 새우·마를 설명한다.","Wikipedia contributors","2026-11-18"],
  jpnWiki648: ["https://en.wikipedia.org/wiki/Y%C5%8Dkan","en","lead / Types / History","일본 현재 양갱. 팥·흰강낭콩, 단맛 재료의 꿀 대안과 기타 첨가를 설명한다.","Wikipedia contributors","2026-11-18"],
  jpnWiki649: ["https://en.wikipedia.org/wiki/Anmitsu","en","lead / composition / variants","일본 한천·팥·완두·과일 디저트. 규히·시라타마와 크림 안미쓰 변형.","Wikipedia contributors","2026-11-18"],
  jpnIceCream: ["https://en.wikipedia.org/wiki/Ice_cream","en","lead","우유·크림의 일반 아이스크림과 식물성 대안을 모두 설명한다. 안미쓰의 선택 토핑을 분해하는 정의 자료이며 해당 제품 배합 확정은 아니다.","Wikipedia contributors","2026-11-18"],
  jpnWiki650: ["https://en.wikipedia.org/wiki/Yakisoba","en","lead / Preparation / Serving","밀 중화면의 일본 볶음면. 돼지고기·야채와 고명·소스 설명.","Wikipedia contributors","2026-11-18"],
  jpnYakisobaJa: ["https://ja.wikipedia.org/wiki/焼きそば","ja","材料 / 種類","소금형과 육류를 넣지 않는 관동 전통 점포형을 설명. 달걀·오징어를 선택 재료로 명시.","Wikipedia contributors","2026-11-18"],
  jpnYakisobaSauce: ["https://www.otafuku.co.jp/product/detail/1035.html","ja","原材料名・注意書き・300g/500g","해당 소스 제품의 굴·생선·육류 추출물과 마늘·양파. 2.2kg/1200g와 배합이 다르다고 명시.","オタフクソース（指定製品の製造元）","2026-11-18"],
  jpnWiki651: ["https://en.wikipedia.org/wiki/Z%C5%8Dni","en","lead / Variations: Stock, Mochi, Additions","일본 새해 국. 맑은 국·된장·팥국, 떡의 토란/두부 대안, 닭·생선·완자 선택.","Wikipedia contributors","2026-11-18"],
  jpnWiki1092: ["https://en.wikipedia.org/wiki/Tororo_(food)","en","lead / Production / Uses in food","일본 생마를 간 토로로. 그대로 또는 다시·된장·간장·파를 더한 형태를 구분한다.","Wikipedia contributors","2026-11-18"],
  jpnTororo: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/36_4_shizuoka.html","ja","飲食方法・材料4人分・作り方1–4","시즈오카 토로로지루에 지역별 달걀 추가와 선택 파·김.","農林水産省／しずおかのおかず","2026-11-18"],
  jpnWiki1093: ["https://en.wikipedia.org/wiki/Ganmodoki","en","lead / composition / naming","일본 두부·채소 튀김. 달걀은 가능하며 거위는 이름의 비유.","Wikipedia contributors","2026-11-18"],
  jpnGanmo: ["https://www.kikkoman.co.jp/homecook/search/recipe/00002737/","ja","材料4人分・工程1–6 / 料理 田口成子","조리사 田口成子의 배합. 새우·달걀·마·아사쓰키 또는 파를 넣는다.","キッコーマン（公式調理チーム／KCC）","2026-11-18"],
  jpnWiki1094: ["https://en.wikipedia.org/wiki/Hiyayakko","en","lead / Variety of toppings / gallery","일본 찬 두부. 가쓰오부시·파의 표준 조합도 가정·업소별로 달라진다고 명시.","Wikipedia contributors","2026-11-18"],
  jpnWiki1095: ["https://en.wikipedia.org/wiki/Tonjiru","en","lead / Common ingredients","돼지고기·채소 된장국. 일반 추가 채소, 베이컨 대체와 지역 이름을 설명.","Wikipedia contributors","2026-11-18"],
  jpnTonjiruWater: ["https://www.maff.go.jp/j/seisan/kakou/mezamasi/recipe/recipe215.html","ja","材料1人分・作り方","돼지·버섯·뿌리채소를 물에서 익히는 조리법. 아사쓰키를 마지막에 얹는다.","農林水産省","2026-11-18"],
  jpnTonjiruDashi: ["https://www.kikkoman.co.jp/homecook/search/recipe/00001977/","ja","材料4人分・工程1–3","가쓰오 육수를 쓰는 기본 돈지루 배합.","キッコーマン（公式調理チーム／KCC）","2026-11-18"],
  jpnWiki1096: ["https://en.wikipedia.org/wiki/Hiyashi_chūka","en","lead / toppings and sauces","일본 중국식 냉면. 햄·닭·차슈·달걀 고명, 식초간장/참깨마요 소스 선택.","Wikipedia contributors","2026-11-18"],
  jpnHiyashi: ["https://www.kikkoman.co.jp/enjoys/kcc/recipe/kobayashi0804.html","ja","冷やし中華～竹爐山房風～材料・工程1–5 / 講師紹介","조리사 고바야시 다케시의 강습. 닭육수·마늘·참깨·미림 소스. 같은 페이지의 탄탄면 재료는 쓰지 않는다.","キッコーマンKCC／小林武志（料理学校講師経験のシェフ）","2026-11-18"],
  jpnHamDefinition: ["https://en.wikipedia.org/wiki/Ham","en","lead","햄의 돼지 뒷다리 정의. 히야시추카에 실제 명시된 햄 토핑 분해에만 연결.","Wikipedia contributors","2026-11-18"],
  jpnWiki1097: ["https://en.wikipedia.org/wiki/Satsuma-age","en","lead / Composition / Varieties","일본 사쓰마 생선튀김. 생선 반죽과 채소·해산물·삶은 달걀 변형.","Wikipedia contributors","2026-11-18"],
  jpnWiki1098: ["https://en.wikipedia.org/wiki/Oyaki","en","lead / History","나가노의 속을 넣은 만두. 메밀 반죽과 채소·과일·팥소 설명.","Wikipedia contributors","2026-11-18"],
  jpnOyaki: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/oyaki_nagano.html","ja","歴史・食習・飲食方法・材料20個分・工程","나가노 농촌문화협회 배합. 밀·쌀 등 지역 반죽과 부추형, 가지된장소를 구분한다.","農林水産省／長野県農村文化協会","2026-11-18"],
  jpnWiki1099: ["https://en.wikipedia.org/wiki/Chikuzenni","en","lead / History / Preparation","규슈 닭고기·채소 조림. 현재 닭을 사용하며 과거 자라 어원은 역사설이다.","Wikipedia contributors","2026-11-18"],
  jpnGameni: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/gameni_gukuoka.html","ja","材料4–5人分・工程1–6","나카무라가쿠엔대 영양과학부 제공 후쿠오카 배합. 감자 또는 토란·생강·양념.","農林水産省／中村学園大学栄養科学部","2026-11-18"],
  jpnChikuzenDashi: ["https://www.kikkoman.co.jp/homecook/search/recipe/00055969/","ja","材料2–3人分・工程1–4","기본 오카즈 쓰유를 직접 사용하는 치쿠젠니.","キッコーマン（公式調理チーム／KCC）","2026-11-18"],
  jpnChikuzenWater: ["https://www.kikkoman.co.jp/homecook/washoku/033/","ja","材料2–3人分・工程7 / 調理 小田真規子","물·표고 불린 물 조림 배합. 별도 생선 육수 필수라는 해석을 막는 비교 조리형.","キッコーマン（公式調理チーム／KCC）","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D640",
    name: "Agedashi tofu",
    scope: "일본식 전분옷 두부튀김과 국물. 고명 선택형을 포함한다.",
    country: "Wikipedia에서 일본 두부 요리로 명시하고 일본 제조사 조리표를 교차 확인했다.",
    limits: "고명의 파는 필수가 아니다. 가쓰오 국물형이 확인되지만 모든 다시를 생선으로 고정하지 않는다. 튀김유·제공업소 성분 부재는 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki640", "lead / preparation", ["tofu","dashi","mirin","soy sauce","spring onion"], [["potato starch","감자전분"],["corn starch","옥수수전분"],["grated daikon","무즙"],["bonito flakes","가쓰오부시"]]),
      group("jpnAgedashi", "材料・工程3", [], [["bonito dashi","가쓰오 육수"],["rice flour","쌀가루"],["ginger","생강"],["frying oil","튀김유"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","bonito flakes"],["P008","possible","spring onion"]],
    unknown: "E005 P001 P002",
    presence: {"spring onion":"optional"},
    refs: ["jpnAgedashiOptional"]
  }),
  makeFood({
    id: "WP_D641",
    name: "Kenchin-jiru",
    scope: "두부·뿌리채소 켄친지루, 육류 추가형 및 이와테 생선 육수형.",
    country: "일본 음식 정의와 농림수산성 이와테 조리형을 확인했다.",
    limits: "사찰 기원을 현재 모든 배합의 채식 보증으로 쓰지 않는다. 돼지·닭·생선 육수·파는 조리형별 가능이며 쇠고기·유제품·달걀 부재는 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki641", "lead / Overview", ["root vegetables","tofu","burdock root","daikon radish","shiitake","dashi","sesame oil","pork","chicken"], [["konnyaku","곤약"],["taro","토란"],["sweet potato","고구마"],["carrot","당근"]]),
      group("jpnKenchin", "材料6人分・工程5–9", [], [["fried tofu","유부"],["fern shoots","산나물 고사리류"],["bamboo shoots","죽순"],["negi","파"],["dried fish","말린 생선"],["bonito flakes","가쓰오부시"],["kombu","다시마"],["soy sauce","간장"],["sake","청주"],["mirin","미림"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","bonito flakes"],["P008","possible","negi"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D642",
    name: "Hōtō",
    scope: "야마나시 호토. 된장국물형과 팥국물형 및 명명된 음식점 변형.",
    country: "Wikipedia가 야마나시의 지역 음식으로 설명한다.",
    limits: "된장국물은 모든 변형의 필수가 아니다. 육류·생선 육수·파는 가능으로 묶고 단일 음식점형을 전국의 필수 배합으로 확대하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki642", "lead / Soup preparation / Variations", ["flat noodles","miso soup","pumpkin","onion","potato","pork","chicken"], [["wheat flour","밀가루"],["niboshi","말린 작은 생선"],["negi","파"],["taro","토란"],["carrot","당근"],["Chinese cabbage","배추"],["shiitake","표고버섯"],["shimeji","만가닥버섯"],["azuki beans","팥"],["oysters","굴"],["crab","게"],["turtle","자라"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","niboshi"],["P008","possible","onion"]],
    unknown: "P002",
    presence: {"miso soup":"variant_only"}
  }),
  makeFood({
    id: "WP_D643",
    name: "Noppe",
    scope: "전국 놋페 설명과 니가타 지역의 채소·해산물 조림.",
    country: "Wikipedia의 일본 지역 요리와 농림수산성 니가타 전승 기록을 확인했다.",
    limits: "니가타의 조림과 다른 지역의 국은 구별한다. 원문이 간장·소금까지 증점제로 묶은 표현은 사용하지 않고 조미료로 기록했다. 어묵 세부배합은 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki643", "lead / ingredient paragraph", ["vegetables","sesame oil","taro","carrot","shiitake","fried tofu","chicken","fish"], [["radish","무"],["konjac","곤약"],["starch","전분"],["soy sauce","간장"],["salt","소금"]]),
      group("jpnNoppe", "材料6人分・工程1–8", [], [["scallops","가리비"],["salmon","연어"],["salmon roe","연어알"],["kamaboko","어묵"],["bamboo shoots","죽순"],["ginkgo nuts","은행"],["sake","청주"],["sugar","설탕"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P003","possible","fish"]],
    unknown: "P001 P002 P008"
  }),
  makeFood({
    id: "WP_D644",
    name: "Kinpira gobō",
    scope: "우엉 긴피라와 우엉을 유지하는 돼지·쇠고기 추가형.",
    country: "Wikipedia의 일본 조리법 설명과 일본 조리팀의 우엉 긴피라를 대조했다.",
    limits: "우엉 없는 다른 긴피라를 같은 음식으로 합치지 않는다. 육류와 가쓰오 쓰유는 가능한 배합이며 모든 긴피라의 필수가 아니다. 양념량과 고추는 레시피별로 달라진다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki644", "lead / examples / seasoning", ["burdock root","soy sauce","mirin","sugar","chili peppers","wheat gluten","chicken"]),
      group("jpnKinpira", "材料・工程", [], [["carrot","당근"],["sesame oil","참기름"],["sesame seeds","참깨"],["okazu tsuyu","오카즈 쓰유"]]),
      group("jpnKinpiraBeef", "材料・工程", [], [["beef","쇠고기"],["potato","감자"]]),
      group("jpnKinpiraPork", "材料・工程", [], [["pork","돼지고기"]]),
      group("jpnOkazuProduct", "原材料名：앞의 긴피라 조리표 지정 제품", [], [["bonito flakes","가쓰오부시"],["kombu","다시마"],["sake","청주"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","bonito flakes"]],
    unknown: "P008",
    presence: {"sugar":"typical","chili peppers":"typical"}
  }),
  makeFood({
    id: "WP_D645",
    name: "Goma-ae",
    scope: "일본 참깨무침과 지정 가쓰오 쓰유를 쓰는 시금치형.",
    country: "일본 반찬 정의와 일본 공식 조리표를 확인했다.",
    limits: "서양 일본식당에서 흔한 시금치형이라는 문장을 일본 내 빈도 수치로 바꾸지 않는다. 참깨소스라는 이름만으로 생선성분 부재를 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki645", "lead", ["vegetables","sesame dressing","spinach","green beans","soy sauce","sugar"], [["miso","된장"]]),
      group("jpnGoma", "材料・工程", [], [["okazu tsuyu","오카즈 쓰유"],["sesame seeds","참깨"]]),
      group("jpnOkazuProduct", "原材料名：앞의 시금치무침에서 지정한 제품", [], [["bonito flakes","가쓰오부시"],["kombu","다시마"],["mirin","미림"],["sake","청주"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","bonito flakes"]],
    unknown: "E005 P001 P002 P008"
  }),
  makeFood({
    id: "WP_D646",
    name: "Takikomi gohan",
    scope: "일본 다키코미고항의 함께 익히는 방식과 원문에 명명된 계절·오키나와형.",
    country: "Wikipedia의 일본 식사·오사카 및 오키나와 지역 이름을 확인했다.",
    limits: "마제고항처럼 밥을 따로 익혀 섞는 방식과 구분한다. meat의 동물종과 모든 국물의 배합은 미확인. 돼지형은 쿠파 주시로 한정한다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki646", "lead / Variations / Ryukyu Islands", ["rice","dashi","soy sauce","mushrooms","vegetables","meat","fish"], [["chicken","닭고기"],["pork","돼지고기"],["scallops","가리비"],["sea bream","도미"],["sweetfish","은어"],["crab","게"],["shiitake","표고버섯"],["bamboo shoots","죽순"],["burdock","우엉"],["carrot","당근"],["konnyaku","곤약"],["chestnut","밤"],["matsutake","송이버섯"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","fish"],["P002","unknown","meat"]],
    unknown: "P008"
  }),
  makeFood({
    id: "WP_D647",
    name: "Tamagoyaki",
    scope: "달걀을 말아 익힌 일본 다마고야키와 다시마키 변형.",
    country: "일본 기원과 일본 아침식사 이용을 Wikipedia에서 확인했다.",
    limits: "달걀은 필수이며 육수·간장·미림은 형식에 따라 다르다. 비슷한 별도 음식 다테마키의 어묵을 전부 복사하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki647", "lead / Ingredients / Preparation", ["egg"], [["sugar","설탕"],["salt","소금"],["soy sauce","간장"],["mirin","미림"],["dashi","다시 육수"],["bonito flakes","가쓰오부시"],["kombu","다시마"],["shrimp","새우"],["mountain yam","마"],["sake","청주"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004 P003","possible","bonito flakes"]],
    unknown: "E005 P001 P002 P008",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP_D648",
    name: "Yōkan",
    scope: "팥 또는 흰강낭콩 양갱, 꿀·고구마·밤 등 원문 변형.",
    country: "Wikipedia가 현대 일본 화과자로 정의한다.",
    limits: "기원의 양고기국을 현대 양갱 재료로 옮기지 않는다. milky는 흰색 표현이며 우유 성분의 근거가 아니다. 꿀은 가능한 감미료이고 모든 상품의 필수는 아니다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki648", "lead / Types", ["red bean paste","agar","sugar","white kidney bean paste","honey","chestnut"], [["persimmon","감"],["fig","무화과"],["sweet potato","고구마"],["brown sugar","흑설탕"],["molasses","당밀"],["salt","소금"],["green tea powder","녹차가루"]])
    ],
    predicates: [["E001","possible","honey"]],
    unknown: "E002 E003 E004 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D649",
    name: "Anmitsu",
    scope: "팥소를 얹는 일본 안미쓰 및 아이스크림 토핑형.",
    country: "일본 화과자 정의를 원문에서 확인했다.",
    limits: "팥소 없는 미쓰마메는 별도 음식이다. 선택 아이스크림의 우유 가능성을 기록한다. 아이스크림 제품의 달걀 여부·다른 첨가제는 미확인으로 보류한다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki649", "lead / composition / variants", ["agar jelly","azuki bean paste","peas","fruit","black syrup","ice cream"], [["gyuhi","규히 떡"],["shiratama dango","시라타마 경단"],["water","물"],["fruit juice","과즙"]]),
      group("jpnIceCream", "lead: 안미쓰에 명시된 아이스크림 중 유제품형 구성", [], [["milk","우유"],["cream","유크림"]])
    ],
    predicates: [["E001 E004","possible","milk"],["E003","unknown","ice cream"]],
    unknown: "E002 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D650",
    name: "Yakisoba",
    scope: "일본 밀 중화면 야키소바. 돼지고기·무고기·소금 양념형 및 명명 소스 제품형.",
    country: "일본 기원과 지역별 현지 조리법을 영어·일본어 원문에서 대조했다.",
    limits: "돼지고기와 우스터형 소스는 모든 변형의 필수가 아니다. 소스 성분표의 전체 알레르겐 선택 목록을 실제 함유로 읽지 않는다. 지정 제품의 배합만 분리했다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki650", "lead / Preparation", ["wheat-flour Chinese-style noodles","pork","cabbage","onion","Worcestershire-style sauce","bonito flakes","mayonnaise"], [["bean sprouts","숙주"],["carrot","당근"],["pickled ginger","초절임 생강"],["aonori","파래"]]),
      group("jpnYakisobaJa", "材料", [], [["egg","달걀"],["squid","오징어"],["soy sauce","간장"],["salt","소금"]]),
      group("jpnYakisobaSauce", "原材料名：해당 소스 사용형에 한정", [], [["oyster extract","굴 추출물"],["fish extract","생선 추출물"],["meat extract","육류 추출물"],["garlic extract","마늘 추출물"],["kombu","다시마"],["tomato","토마토"],["apple","사과"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","bonito flakes"],["P008","possible","onion"]],
    unknown: "P002",
    presence: {"pork":"variant_only","Worcestershire-style sauce":"variant_only"}
  }),
  makeFood({
    id: "WP_D651",
    name: "Zōni",
    scope: "일본 조니의 지역별 국물·떡 대체·고명형.",
    country: "일본 새해 음식으로 명시하고 관동·관서·돗토리 등 지역형을 구분했다.",
    limits: "떡도 일부 지역에서 토란·두부로 대체돼 전형으로 보존한다. 고기완자의 동물종은 확인하지 못했다. 명절 역할을 일상 점심·저녁 빈도로 바꾸지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki651", "Variations / Stock / Mochi / Additions", ["mochi","taro","tofu","bonito flakes","kombu","miso","chicken","fish"], [["meatballs","고기완자"],["soy sauce","간장"],["azuki beans","팥"],["komatsuna","소송채"],["spinach","시금치"],["mitsuba","파드득나물"],["kamaboko","어묵"],["carrot","당근"],["yuzu peel","유자껍질"],["shichimi","칠미 향신료"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P003","possible","fish"],["P001 P002","unknown","meatballs"]],
    unknown: "P008"
  }),
  makeFood({
    id: "WP_D1092",
    name: "Tororo",
    scope: "일본 생마 토로로, 시즈오카 토로로지루 양념·달걀 추가형.",
    country: "일본 토로로 정의와 시즈오카 전승 조리표를 확인했다.",
    limits: "토로로가 얹힌 별도 생선 요리 전체를 기본 토로로로 합치지 않는다. 다시의 종류는 해당 조리표에서 미상이다. 생마 자체와 추가 물·양념은 분리한다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki1092", "lead / Production / Uses in food", ["water","wasabi","dashi","spring onions","yamaimo","nagaimo"], [["soy sauce","간장"],["miso","된장"]]),
      group("jpnTororo", "飲食方法・材料・工程4", [], [["egg","달걀"],["nori","김"]])
    ],
    predicates: [["E001 E003","possible","egg"],["E002 E004 P003","unknown","dashi"],["P008","possible","spring onions"]],
    unknown: "E005 P001 P002",
    presence: {"water":"variant_only"}
  }),
  makeFood({
    id: "WP_D1093",
    name: "Ganmodoki",
    scope: "일본 두부튀김 간모도키, 새우와 달걀을 더하는 명명 조리형.",
    country: "Wikipedia가 일본 음식과 서일본의 별칭을 밝힌다. 일본 전문 조리사의 배합을 교차 확인했다.",
    limits: "거위는 이름의 어원이며 실제 재료로 넣지 않는다. 두부 요리라도 새우·달걀·파 가능형이 있다. 아사쓰키와 파는 같은 배합에서 선택 대안이다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki1093", "lead / composition", ["tofu","vegetables","carrots","lotus roots","burdock","egg"]),
      group("jpnGanmo", "材料・工程2–6", [], [["shrimp","새우"],["yam","마"],["wood ear","목이버섯"],["asatsuki","아사쓰키 파"],["green onion","파"],["daikon","무"],["soy sauce","간장"],["mirin","미림"],["wheat flour","밀가루"],["salt","소금"],["frying oil","튀김유"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","shrimp"],["P008","possible","green onion"]],
    unknown: "E005 P001 P002"
  }),
  makeFood({
    id: "WP_D1094",
    name: "Hiyayakko",
    scope: "일본 찬 두부 히야얏코와 원문에 명명된 선택 고명.",
    country: "Wikipedia의 일본 음식 정의와 가정·식당의 고명 설명을 확인했다.",
    limits: "두부 자체와 고명을 구별한다. 생선·파가 흔한 조합이어도 필수라고 고정하지 않는다. 어묵을 고르는 경우 세부 첨가제는 제품별 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki1094", "lead / Variety of toppings / gallery", ["chilled tofu","green onion","dried skipjack tuna flakes","soy sauce","shiso leaf"], [["yuzu rind","유자껍질"],["daikon radish","무"],["myoga ginger","양하"],["ginger","생강"],["okra","오크라"],["plum paste","매실 페이스트"],["crab kamaboko","게맛 어묵"],["shirasu","흰 치어"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","dried skipjack tuna flakes"],["P008","possible","green onion"]],
    unknown: "E005 P001 P002"
  }),
  makeFood({
    id: "WP_D1095",
    name: "Tonjiru",
    scope: "일본 돼지고기·채소 된장국. 물로 익히는 형과 가쓰오 육수형.",
    country: "일본 돈지루·부타지루 정의와 농림수산성·일본 조리팀의 직접 배합을 확인했다.",
    limits: "돼지는 정의상 재료다. 다시는 모든 조리법의 필수로 고정하지 않는다. 가쓰오·파는 선택 조리형에 들어가며 제품 베이컨의 전체 배합은 미확인.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki1095", "lead / Common ingredients", ["pork","vegetables","miso","dashi stock","burdock root","konjac"], [["spring onion","파"],["daikon","무"],["carrot","당근"],["tofu","두부"],["fried tofu","유부"],["potato","감자"],["taro","토란"],["sweet potato","고구마"],["shiitake","표고버섯"],["shimeji","만가닥버섯"],["bacon","베이컨"]]),
      group("jpnTonjiruWater", "材料・마지막 공정", [], [["asatsuki","아사쓰키 파"]]),
      group("jpnTonjiruDashi", "材料・공정2", [], [["bonito dashi","가쓰오 육수"],["soy sauce","간장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P003","possible","bonito dashi"],["P008","possible","spring onion"]],
    unknown: "P002",
    presence: {"dashi stock":"variant_only","pork":"core"}
  }),
  makeFood({
    id: "WP_D1096",
    name: "Hiyashi chūka",
    scope: "일본 히야시추카와 고바야시 조리사의 냉면 소스 배합.",
    country: "중국식 일본 음식이며 일본 센다이 기원을 원문에서 확인했다.",
    limits: "중국 계열 이름을 이유로 목적지 연결을 새로 만들지 않는다. 햄·닭·달걀은 고명 선택이다. 소스 속 닭육수와 마늘까지 분리했으며 같은 강습의 다른 면요리 재료는 옮기지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki1096", "lead / toppings and sauces", ["Chinese alkaline wheat noodles","tare sauce","various toppings"], [["ham","햄"],["chicken","닭고기"],["char siu","차슈"],["egg","달걀"],["cucumber","오이"],["tomato","토마토"],["menma","발효 죽순"],["pickled ginger","초절임 생강"],["soy sauce","간장"],["rice vinegar","쌀식초"],["sesame seeds","참깨"],["mayonnaise","마요네즈"]]),
      group("jpnHiyashi", "冷やし中華 材料・タレ", [], [["chicken stock","닭육수"],["garlic","마늘"],["sesame paste","참깨 페이스트"],["sesame oil","참기름"],["mirin","미림"],["ginger juice","생강즙"],["chili oil","고추기름"],["bean sprouts","숙주"]]),
      group("jpnHamDefinition", "lead: 원문 햄 토핑의 일반 정의", [], [["pork (ham topping)","돼지고기 햄 고명"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P001","possible","pork (ham topping)"],["P008","possible","garlic"]],
    unknown: "P002 P003"
  }),
  makeFood({
    id: "WP_D1097",
    name: "Satsuma-age",
    scope: "가고시마 기원의 일본 생선튀김과 양파·달걀 등 명명 변형.",
    country: "Wikipedia가 일본 가고시마·사쓰마 기원과 일본 내 지역 명칭을 구분한다.",
    limits: "원문의 flour는 밀로 한정하지 않는다. 생선 종은 선택이며 지역별 별칭 덴푸라를 일반 덴푸라 반죽과 혼합하지 않는다. 국외 유사품의 모든 배합은 이 행에 붙이지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki1097", "lead / Composition / Varieties", ["surimi","flour","salt","sugar","wood ear","onion","squid"], [["Welsh onion","대파"],["octopus","문어"],["shrimp","새우"],["egg","달걀"],["burdock","우엉"],["ginger","생강"],["soy sauce","간장"],["mustard","겨자"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","surimi"],["P008","possible","onion"]],
    unknown: "E005 P001 P002",
    presence: {"surimi":"core"}
  }),
  makeFood({
    id: "WP_D1098",
    name: "Oyaki",
    scope: "나가노 속넣은 오야키의 메밀·밀·쌀 지역 반죽과 채소소형.",
    country: "일본 나가노의 음식 정체성과 농림수산성 지역 전승 기록을 확인했다.",
    limits: "다른 지역에서 오야키라고 부르는 이마가와야키는 제외한다. 메밀 반죽을 모든 오야키의 필수로 고정하지 않는다. 모든 판매 소의 동물성 양념·첨가물 부재는 확인하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki1098", "lead / composition", ["buckwheat dough","Japanese vegetables","fruit","anko bean paste"]),
      group("jpnOyaki", "歴史・食習・飲食方法・材料", [], [["wheat flour","밀가루"],["rice flour","쌀가루"],["corn flour","옥수수가루"],["garlic chives","부추"],["eggplant","가지"],["mushrooms","버섯"],["pumpkin","호박"],["dried daikon","말린 무"],["miso","된장"],["soy sauce","간장"],["sugar","설탕"],["vegetable oil","식물성 기름"],["mugwort","쑥"]])
    ],
    predicates: [["P008","possible","garlic chives"]],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003",
    presence: {"buckwheat dough":"variant_only"}
  }),
  makeFood({
    id: "WP_D1099",
    name: "Chikuzenni",
    scope: "일본 치쿠젠니·가메니의 닭고기 채소 조림과 비교 배합.",
    country: "일본 북부 규슈의 정의, 후쿠오카 지역 자료와 조리사의 배합을 대조했다.",
    limits: "과거 자라 기원설을 현재 필수 재료로 넣지 않는다. 채소별·국물별 선택을 보존하며 가쓰오 쓰유형은 가능이다. 마늘·파 및 돼지·쇠고기 부재는 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jpnWiki1099", "lead / ingredients / Preparation", ["chicken","vegetables","shiitake","lotus root","burdock root","carrots","dashi","snap peas"]),
      group("jpnGameni", "材料・工程", [], [["potato","감자"],["taro","토란"],["bamboo shoots","죽순"],["green beans","그린빈"],["konnyaku","곤약"],["soy sauce","간장"],["mirin","미림"],["sugar","설탕"],["salt","소금"],["ginger","생강"],["oil","기름"]]),
      group("jpnChikuzenDashi", "材料・工程3", [], [["okazu tsuyu","오카즈 쓰유"]]),
      group("jpnOkazuProduct", "原材料名：위 치쿠젠니 조리표의 지정 제품", [], [["bonito flakes","가쓰오부시"],["kombu","다시마"],["sake","청주"]]),
      group("jpnChikuzenWater", "材料・工程7", [], [["shiitake soaking water","표고 불린 물"],["sesame oil","참기름"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P003","possible","bonito flakes"]],
    unknown: "P001 P002 P008",
    presence: {"dashi":"variant_only","shiitake":"typical","lotus root":"typical","burdock root":"typical","carrots":"typical","chicken":"core"}
  })
];
