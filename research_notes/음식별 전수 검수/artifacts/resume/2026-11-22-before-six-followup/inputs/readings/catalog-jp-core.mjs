import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  jp43Onigiri: ["https://en.wikipedia.org/wiki/Onigiri","en","lead; Rice and shapes; Fillings; Variants L177–292","일본 밥 주먹밥의 흰쌀·현미·찹쌀 대안, 생선·돼지고기·달걀·치즈·파류 속과 구이 조미 변형.","Wikipedia contributors","2026-11-18"],
  jp43Miso: ["https://en.wikipedia.org/wiki/Miso_soup","en","lead; Miso; Stock; Other ingredients L174–209","미소와 다시, 다시마·버섯/생선 육수 차이, 조개·돼지고기 및 파류 지역형.","Wikipedia contributors","2026-11-18"],
  jp43Goya: ["https://en.wikipedia.org/wiki/G%C5%8Dy%C4%81_chanpur%C5%AB","en","redirect Chanpurū: Gōyā section L150","오키나와 여주·달걀·두부 볶음의 스팸·삼겹살·참치 대안.","Wikipedia contributors","2026-11-18"],
  jp43GoyaMaff: ["https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/47_11_okinawa.html","ja","식문화·조리·재료 L298–351","류큐요리 연구가 安次富順子의 오키나와 조리형. 돼지삼겹·달걀·두부·여주·기름·소금과 설명의 간장.","일본 농림수산성, うちの郷土料理","2026-11-18"],
  jp43GoyaShimaya: ["https://www.shimaya.co.jp/recipe/print/898.html","ja","재료와 조리 L65–86","시마야 자체 조리형은 가쓰오부시와 다시 분말을 사용한다.","株式会社シマヤ, 자사 조리법","2026-11-18"],
  jp43GoyaWiener: ["https://www.maff.go.jp/j/seisan/kakou/mezamasi/recipe/recipe009.html","ja","재료·조리 L262–275","두부 대신 소시지·여주·달걀·멘쓰유·기름을 쓰는 간편 조리형. 소시지 육종과 멘쓰유 상세 원료는 미명시.","일본 농림수산성","2026-11-18"],
  jp43Daifuku: ["https://en.wikipedia.org/wiki/Daifuku","en","lead and Varieties L146–191","찹쌀떡·속재료와 팥·딸기·크림·푸딩·아이스크림 변형을 구분한다.","Wikipedia contributors","2026-11-18"],
  jp43CaramelDefinition: ["https://en.wikipedia.org/wiki/Cr%C3%A8me_caramel","en","infobox and preparation L174–205","커스터드형 크렘카라멜의 달걀·우유·설탕. 분말 응고 대체형도 있어 모든 푸딩의 필수로 확대하지 않는다.","Wikipedia contributors","2026-11-18"],
  jp43Gyudon: ["https://en.wikipedia.org/wiki/Gy%C5%ABdon","en","lead; fast food; custom orders L147–185","일본 쇠고기·양파 덮밥과 다시 소스, 선택 달걀·치즈·파·김치. 양파 빼기 주문도 명시.","Wikipedia contributors","2026-11-18"],
  jp43Oyakodon: ["https://en.wikipedia.org/wiki/Oyakodon","en","lead and Variations L136–152","닭·달걀·밥에 파 또는 양파와 간장·국물. 다닌동·연어친자덮밥은 별도 명명.","Wikipedia contributors","2026-11-18"],
  jp43OyakodonMaff: ["https://www.maff.go.jp/j/yusyutu_kokusai/kokuchi/middle_east/japan-cuisine/ja/japan/9/index.html","ja","재료·덮밥 소스·조리 L269–302","닭·달걀·양파·파·표고에 가쓰오 다시·간장·미림풍 조미료·설탕을 넣은 공개 배합.","일본 농림수산성, 일본 음식 조리법","2026-11-18"],
  jp43Chazuke: ["https://en.wikipedia.org/wiki/Chazuke","en","lead L129–142","밥에 차·다시·물을 붓는 일본 요리와 생선·해산물·파·절임 토핑.","Wikipedia contributors","2026-11-18"],
  jp43Omurice: ["https://en.wikipedia.org/wiki/Omurice","en","lead and Ingredients L144–167","달걀과 밥, 닭고기·쇠고기 육수·돼지커틀릿·소스 변형. 오무소바는 다른 면 요리.","Wikipedia contributors","2026-11-18"],
  jp43OmuriceKikkoman: ["https://www.kikkoman.com/en/cookbook/recipe/00007328.html","en","Ingredients and Directions L68–131","기꼬만의 닭 오므라이스 배합에는 양파·버터·두유·올리브유·간장·케첩이 있다. 두유와 버터를 별도로 확인.","Kikkoman Corporation, 자체 조리법","2026-11-18"],
  jp43Hayashi: ["https://en.wikipedia.org/wiki/Hayashi_rice","en","lead; Ingredients/popularity L132–149","일본 하야시라이스의 쇠고기·양파·버섯·데미글라스·와인·토마토 및 크림 변형.","Wikipedia contributors","2026-11-18"],
  jp43HayashiKikkoman: ["https://www.kikkoman.com/en/cookbook/recipe/00001142.html","en","Ingredients and Directions L68–130","기꼬만 간편형의 버터·밀가루·간장·케첩·물. 완제품 데미글라스를 넣지 않는 명명된 레시피.","Kikkoman Corporation, 자체 조리법","2026-11-18"],
  jp43Nikujaga: ["https://en.wikipedia.org/wiki/Nikujaga","en","lead L134–138","고기·감자·양파 조림. 쇠고기와 돼지고기 지역 대안, 다시·간장·미림·설탕.","Wikipedia contributors","2026-11-18"],
  jp43NikujagaMaff: ["https://www.maff.go.jp/j/yusyutu_kokusai/kokuchi/middle_east/japan-cuisine/ja/japan/12/index.html","ja","재료·조리 L272–301","농림수산성 배합은 쇠고기·양파·감자·당근·완두와 다시마 국물을 사용한다.","일본 농림수산성","2026-11-18"],
  jp43NikujagaRiken: ["https://sozairyoku.jp/肉じゃが","ja","재료·조리 L26–53","리켄 배합은 돼지고기와 가쓰오 다시를 사용한다.","Riken Vitamin, 素材力だし 자체 레시피; 하단 회사명 확인","2026-11-18"],
  jp43Sukiyaki: ["https://en.wikipedia.org/wiki/Sukiyaki","en","lead; Ingredients; Preparation L154–183","쇠고기 중심 전골의 돼지·닭·생선 명명형, 두부·파·채소·버섯·곤약면·달걀 및 동서 양념법.","Wikipedia contributors","2026-11-18"],
  jp43Takoyaki: ["https://en.wikipedia.org/wiki/Takoyaki","en","lead/history L159–174","오사카 밀반죽 구이의 문어·튀김부스러기·생강·파·소스·마요·가쓰오부시 및 치즈 변형.","Wikipedia contributors","2026-11-18"],
  jp43TakoyakiOtafuku: ["https://www.otafuku.co.jp/takoyaki/howto/flour/","ja","재료와 반죽 L126–196","오타후쿠 밀가루 배합은 달걀과 우유를 넣는다.","Otafuku Sauce, 자체 조리법","2026-11-18"],
  jp43TakoyakiVariety: ["https://www.otafuku.co.jp/recipe/detail/756.html","ja","재료와 단계3 L138–177","오타후쿠는 문어 대신 소시지·치즈·김치·초콜릿·해산물·떡 등을 넣는 변형을 명시한다. 소시지 육종은 미명시.","Otafuku Sauce, 자체 조리법","2026-11-18"],
  jp43TakoyakiKakomu: ["https://www.otafuku.co.jp/recipe/detail/700.html","ja","소개·재료·조리 L119–180","달걀·우유·밀을 쓰지 않는 자사 믹스 조리법. 문어·파·물·기름을 넣는다.","Otafuku Sauce, 자체 조리법","2026-11-18"],
  jp43Tempura: ["https://en.wikipedia.org/wiki/Tempura","en","Preparation; Ingredients; Serving L198–292","밀가루·달걀·물 반죽과 채소·해산물 대안, 기름·텐쓰유 제공 형태.","Wikipedia contributors","2026-11-18"],
  jp43TempuraJa: ["https://ja.wikipedia.org/wiki/天ぷら","ja","衣 L222–225; タネ L262","달걀 없는 사찰·지역형과 쌀가루·전분 반죽, 닭고기 토리텐 지역형을 구분.","Wikipedia contributors","2026-11-18"],
  jp43Oden: ["https://en.wikipedia.org/wiki/Oden","en","lead and Japan regional variations L151–173","지역·가정별 오뎅 내용물, 나고야 미소형과 시즈오카 쇠고기 육수·생선가루형.","Wikipedia contributors","2026-11-18"],
  jp43Shabu: ["https://en.wikipedia.org/wiki/Shabu-shabu","en","lead; Preparation; Sauces; Regional variations L153–209","일본 쇠고기 중심 샤부샤부와 돼지·닭·양·오리·해산물·미역 지역형. 두부·채소·다시마와 선택 소스.","Wikipedia contributors","2026-11-18"],
  jp43Chawan: ["https://en.wikipedia.org/wiki/Chawanmushi","en","lead L138–143","달걀·다시·간장·미림의 짭짤한 찜에 버섯·어묵·백합근·은행·새우 등.","Wikipedia contributors","2026-11-18"],
  jp43ChawanMaff: ["https://www.maff.go.jp/j/yusyutu_kokusai/kokuchi/middle_east/japan-cuisine/ja/japan/19/index.html","ja","재료·다시·방법 L271–297","닭다리살·새우·달걀과 다시마·가쓰오부시 육수를 직접 설명한다.","일본 농림수산성","2026-11-18"],
  jp43ChawanNagasaki: ["https://www.city.nagasaki.lg.jp/page/3122.html","ja","재료·조리 L219–250","琴海味の学び会의 봄 조리형에 닭·파·감자·우엉·곤약·한펜·죽순과 닭뼈·말린 생선·다시마 국물.","나가사키시 수산농림정책과, 지역 요리 모임 조리법","2026-11-18"],
  jp43Dorayaki: ["https://en.wikipedia.org/wiki/Dorayaki","en","lead and varieties L146–166","카스텔라형 팬케이크 사이 팥소, 푸딩·과일·파르페 등 속 변형.","Wikipedia contributors","2026-11-18"],
  jp43DorayakiJa: ["https://ja.wikipedia.org/wiki/どら焼き","ja","배합 L166; 生どら L231–240; 주1 L300","현대 기본 반죽의 밀가루·달걀·설탕 삼동할과 꿀·미림 배합, 생크림·커스터드 변형.","Wikipedia contributors","2026-11-18"],
  jp43Taiyaki: ["https://en.wikipedia.org/wiki/Taiyaki","en","lead; Ingredients; Gallery L148–190","일본 생선 모양 구운 과자. 팥소 외 소시지·교자·아이스크림 속과 팬케이크형 반죽.","Wikipedia contributors","2026-11-18"],
  jp43TaiyakiJa: ["https://ja.wikipedia.org/wiki/たい焼き","ja","구성 L164–171; 흰 타이야키 L237–238","밀가루·설탕·달걀 및 달걀흰자·타피오카/쌀가루 배합과 크림·고기 속 변형.","Wikipedia contributors","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D009",
    name: "Onigiri",
    scope: "오니기리의 기본 밥과 명명된 속·구이·튀김·오키나와형.",
    country: "Wikipedia의 JP 연결과 편의점·슈퍼·전문점·식사 이용 설명을 대조했다.",
    limits: "흰쌀 외 쌀 종류도 있고, 속을 넣지 않는 소금형도 있다. 참치 마요와 돼지고기형의 재료를 모든 주먹밥에 적용하지 않는다. 재료별 부재와 업소의 전체 배합은 미확정.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Onigiri", "lead L177–181", ["white rice","nori","salted salmon","umeboshi","bonito flakes","kombu tsukudani","pollock roe"]),
      group("jp43Onigiri", "Rice; Fillings; Variants L219–292", [], [["brown rice","현미"],["glutinous rice","찹쌀"],["salt","소금"],["sesame","참깨"],["tuna","참치"],["shrimp","새우"],["mayonnaise","마요네즈"],["pork","돼지고기"],["egg","달걀"],["cheese","치즈"],["green onion","파"],["soy sauce","간장"],["miso","미소"]]),
      group("jp43Onigiri", "Rice L221", [], [["rice","쌀밥"]], "core")
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","salted salmon"],["P008","possible","green onion"]],
    unknown: "P002",
    presence: {"white rice":"variant_only"}
  }),
  makeFood({
    id: "WP_D011",
    name: "Miso soup",
    scope: "미소국의 다시·조개·채소 육수와 명명된 추가 재료; 돼지고기형은 돈지루로 명칭을 구분한다.",
    country: "Wikipedia가 JP 정식·아침식사·지역 조리 맥락을 설명한다. 외국의 닭 육수형은 일본 표준형으로 옮기지 않는다.",
    limits: "다시는 다시마·표고버섯형도 있고 조개 자체로 맛을 내는 조리에서는 준비된 다시를 생략한다. 고명·육수별 배합을 분리했으며 성분 부재와 전체 레시피는 미확정.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Miso", "lead/Miso L174–184", ["miso (fermented soybeans)","dashi stock","wakame","tofu","negi","mushrooms"], [["fermented soybeans","발효 대두"],["salt","소금"],["rice","쌀"],["barley","보리"]]),
      group("jp43Miso", "Stock/Other ingredients L197–209", [], [["niboshi","말린 정어리"],["kombu","다시마"],["katsuobushi","가쓰오부시"],["dried shiitake","말린 표고버섯"],["clams","조개"],["shrimp","새우"],["fish","생선"],["pork","돼지고기"],["onion","양파"],["nira","부추"],["daikon","무"],["potato","감자"],["aburaage","유부"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","katsuobushi"],["P008","possible","negi"]],
    unknown: "P002",
    presence: {"dashi stock":"variant_only"}
  }),
  makeFood({
    id: "WP_D012",
    name: "Gōyā chanpurū",
    scope: "고야찬푸루의 여주 볶음과 돼지·참치·소시지 대체 조리형.",
    country: "Wikipedia의 JP 오키나와 연결과 농림수산성의 가정·음식점 이용을 확인했다.",
    limits: "영문 문서는 일반 찬푸루로 이동하므로 고야 항목만 재료 근거로 쓴다. 소시지 간편형은 두부를 쓰지 않으며, 소시지 원육·멘쓰유 원료는 모른다. 모든 변형을 완결 대안으로 단정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Goya", "Gōyā section L150", ["bitter melon","egg","shima tofu"], [["pork belly","돼지삼겹살"],["Spam","스팸"],["canned tuna","참치 통조림"],["carrot","당근"]]),
      group("jp43GoyaMaff", "ingredients and preparation", [], [["soy sauce","간장"],["cooking oil","조리용 기름"],["salt","소금"]]),
      group("jp43GoyaShimaya", "ingredients L74–78", [], [["bonito flakes","가쓰오부시"],["dashi powder","다시 분말"],["pepper","후추"]]),
      group("jp43GoyaWiener", "ingredient list", [], [["wiener sausage","비엔나 소시지"],["mentsuyu","멘쓰유"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004 E005 P001","possible","pork belly"],["P003","possible","canned tuna"]],
    unknown: "P002 P008",
    presence: {"shima tofu":"variant_only","egg":"core"}
  }),
  makeFood({
    id: "WP_D013",
    name: "Daifuku",
    scope: "다이후쿠의 팥·과일·크림·푸딩·아이스크림 속과 표면 전분.",
    country: "Wikipedia의 JP 화과자 연결 및 명명된 변형을 확인했다.",
    limits: "속은 모두 단팥이 아니며 소금형의 무가당 팥도 있다. 달걀·우유는 크렘카라멜 속의 정의에 연결한 가능 재료다. 모든 크림·분말푸딩 제품의 배합과 부재는 미확정.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Daifuku", "lead/Varieties L146–191", ["glutinous rice","sweet filling","sweetened azuki bean paste"], [["rice starch","쌀 전분"],["corn starch","옥수수 전분"],["potato starch","감자 전분"],["strawberry","딸기"],["cream","크림"],["ice cream","아이스크림"],["crème caramel filling","크렘카라멜 소"],["mugwort","쑥"],["soybeans","대두"],["chestnut","밤"],["foxtail millet","조"]]),
      group("jp43CaramelDefinition", "Definition applied only to Purin daifuku filling named in Daifuku", [], [["egg","달걀"],["milk","우유"]])
    ],
    predicates: [["E001 E004","possible","milk"],["E003","possible","egg"]],
    unknown: "E002 E005 P001 P002 P003 P008",
    presence: {"sweet filling":"variant_only","sweetened azuki bean paste":"variant_only"}
  }),
  makeFood({
    id: "WP_D166",
    name: "Gyūdon",
    scope: "규동의 쇠고기 덮밥과 양파·소스·토핑 선택형. 부타동은 별도 음식명이다.",
    country: "Wikipedia가 JP 규동 전문점·일상 식사와 주문 조정을 구체적으로 설명한다.",
    limits: "양파는 기본형에서 쓰지만 neginuki 요청도 원문에 있어 모든 주문의 필수로 확정하지 않는다. 다시의 생선 배합과 선택 토핑을 일반화하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Gyudon", "lead L150–151", ["rice","beef","onion","dashi","soy sauce","mirin","egg","cheese"], [["negi","파"],["kimchi","김치"],["pickled ginger","생강절임"]]),
      group("jp43Gyudon", "lead describes fish and seaweed dashi", [], [["fish stock","생선 육수"],["seaweed","해조류"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P003","possible","fish stock"],["P008","possible","onion"]],
    unknown: "P001",
    presence: {"onion":"variant_only","beef":"core"}
  }),
  makeFood({
    id: "WP_D167",
    name: "Oyakodon",
    scope: "오야코동의 닭고기·달걀 덮밥 조리형. 연어와 연어알의 sake oyakodon 및 다닌동은 별도 이름으로 구분한다.",
    country: "Wikipedia의 JP 요리·도쿄 기원·전국 이용 설명과 농림수산성 배합을 대조했다.",
    limits: "파와 양파는 문헌상 대안으로, 둘 중 어느 것을 써도 파류다. 국물의 생선 성분은 농림수산성 배합에서 직접 확인한 가능 재료이며 모든 업소에 필수로 확대하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Oyakodon", "lead L136–140", ["rice","chicken","egg","soy sauce","stock","scallion","onion"]),
      group("jp43Oyakodon", "scallion or regular onion L140", [], [["allium (scallion or onion)","파류(파 또는 양파)"]], "core"),
      group("jp43OyakodonMaff", "stock ingredients and cooking L269–302", [], [["bonito dashi","가쓰오 다시"],["shiitake mushrooms","표고버섯"],["mirin-style seasoning","미림풍 조미료"],["sugar","설탕"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P003","possible","bonito dashi"],["P008","core","allium (scallion or onion)"]],
    unknown: "P001 P002",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP_D168",
    name: "Chazuke",
    scope: "차즈케의 차·다시·뜨거운 물 대안과 선택 토핑.",
    country: "Wikipedia의 JP 및 교토 bubuzuke 연결, 간편 식사 이용을 확인했다.",
    limits: "다시를 항상 생선 육수로 고정하지 않는다. 생선·해산물 고명은 선택형이므로 밥·차만 있는 형태에도 필수로 적용하지 않는다. 모든 조미료와 부재는 미확정.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Chazuke", "lead L129–134", ["cooked rice","green tea","dashi","hot water","nori","sesame seeds","salted salmon"], [["scallions","파"],["shiokara","시오카라(염장 해산물)"],["pollock roe","명란"],["wasabi","와사비"],["umeboshi","우메보시"],["pickled vegetables","채소절임"],["furikake","후리카케"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","salted salmon"],["P008","possible","scallions"]],
    unknown: "E005 P001 P002"
  }),
  makeFood({
    id: "WP_D169",
    name: "Omurice",
    scope: "오므라이스의 달걀·볶음밥 기본형과 닭고기·볼가라이스 등 명명된 변형.",
    country: "Wikipedia가 JP 가정·어린이 식사·음식점 이용을 연결한다. 기꼬만 공개 배합으로 일부 재료를 보완했다.",
    limits: "쌀 대신 면을 쓰는 오무소바는 별도 요리다. 두유가 들어간 레시피라도 같은 배합에 버터가 있어 유제품 부재로 볼 수 없다. 닭고기·쇠고기 육수·돼지커틀릿은 각 변형의 가능 재료다.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Omurice", "lead and Ingredients L144–167", ["rice","egg","ketchup"], [["chicken","닭고기"],["beef stock","쇠고기 육수"],["pork cutlet","돼지 커틀릿"],["demi-glace","데미글라스"],["white sauce","화이트소스"],["Spam","스팸"]]),
      group("jp43OmuriceKikkoman", "Ingredients L68–131", [], [["onion","양파"],["butter","버터"],["soymilk","두유"],["olive oil","올리브유"],["soy sauce","간장"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004 E005","possible","chicken"],["P001","possible","pork cutlet"],["P002","possible","beef stock"],["P008","possible","onion"]],
    unknown: "P003",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP_D171",
    name: "Hayashi rice",
    scope: "하야시라이스의 데미글라스 기본형 및 공개된 간편 소스형.",
    country: "Wikipedia의 JP 가정·외식 이용과 기꼬만 자체 조리법을 확인했다.",
    limits: "데미글라스·적포도주는 흔하지만 간편형에는 없으므로 보편 필수로 확정하지 않는다. 소스의 복합 원료와 모든 변형의 육종·성분 부재는 미확정.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Hayashi", "lead L132–134", ["rice","demi-glace","beef","onion","button mushrooms","red wine","tomato sauce","cream"], [["sake","사케"],["soy sauce","간장"]]),
      group("jp43HayashiKikkoman", "Ingredients/Directions L68–130", [], [["butter","버터"],["flour","밀가루"],["tomato ketchup","토마토 케첩"],["water","물"],["parsley","파슬리"],["black pepper","후추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef"],["P008","possible","onion"]],
    unknown: "P001 P003",
    presence: {"demi-glace":"variant_only"}
  }),
  makeFood({
    id: "WP_D172",
    name: "Nikujaga",
    scope: "니쿠자가의 쇠고기·돼지고기 조림과 명명된 다시 배합.",
    country: "Wikipedia의 JP 가정·이자카야 이용과 동서 육종 차이를 확인하고 농림수산성·리켄 조리법을 대조했다.",
    limits: "육류는 이 기록 조리형의 구성이고 쇠고기/돼지고기 각각은 대안이다. 다시마만의 국물과 가쓰오 국물은 별도 배합이며 생선 성분을 공통 필수로 만들지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Nikujaga", "lead L134–138", ["meat","potato","onion","dashi","soy sauce","mirin","sugar","konjac noodles"], [["beef","쇠고기"],["pork","돼지고기"],["carrot","당근"]]),
      group("jp43NikujagaMaff", "재료 L272–301", [], [["kombu","다시마"],["water","물"],["snow peas","완두"]]),
      group("jp43NikujagaRiken", "本かつおだし L37–48", [], [["bonito dashi","가쓰오 다시"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","meat"],["P001","possible","pork"],["P002","possible","beef"],["P003","possible","bonito dashi"],["P008","core","onion"]],
    unknown: "",
    presence: {"meat":"core","onion":"core"}
  }),
  makeFood({
    id: "WP_D173",
    name: "Sukiyaki",
    scope: "스키야키의 간토·간사이 조리법과 원문에 명명된 돼지·닭·생선형.",
    country: "Wikipedia가 JP 전골·겨울·연말 식사와 지역형을 연결한다.",
    limits: "문헌에 생선형도 있어 육류를 모든 명명형의 필수로 두지 않는다. 날달걀은 별도 찍는 재료이고 국물·양념은 동서 방식이 다르다. 제공 여부와 전체 소스 배합은 미확정.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Sukiyaki", "lead L154–161", ["meat","vegetables","soy sauce","sugar","mirin","beef","raw egg"]),
      group("jp43Sukiyaki", "Ingredients and Preparation L167–183", [], [["pork","돼지고기"],["chicken","닭고기"],["fish","생선"],["tofu","두부"],["negi","파"],["Chinese cabbage","배추"],["chrysanthemum greens","쑥갓"],["shiitake","표고버섯"],["enoki","팽이버섯"],["konjac noodles","곤약면"],["sake","사케"],["dashi","다시"],["udon","우동면"],["mochi","떡"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef"],["P001","possible","pork"],["P003","possible","fish"],["P008","possible","negi"]],
    unknown: "",
    presence: {"meat":"variant_only","mirin":"variant_only"}
  }),
  makeFood({
    id: "WP_D174",
    name: "Takoyaki",
    scope: "타코야키의 기본 문어형과 오타후쿠의 대체 속·대체 반죽형.",
    country: "Wikipedia의 JP 오사카·노점·전문점·편의점 이용과 일본 제조사의 자체 조리법을 확인했다.",
    limits: "우유·달걀을 쓰는 반죽과 쓰지 않는 명명형을 구분한다. 소시지 원육과 믹스·소스의 전체 원료는 미명시다. 원문의 서구 베이컨형을 일본 표준형으로 전용하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Takoyaki", "lead/history L159–174", ["wheat flour batter","octopus","tempura scraps","pickled ginger","scallion","takoyaki sauce","mayonnaise","bonito flakes"], [["cheese","치즈"],["aonori","파래"]]),
      group("jp43TakoyakiOtafuku", "batter L126–196", [], [["egg","달걀"],["milk","우유"],["water","물"],["cooking oil","조리용 기름"],["sesame oil","참기름"]]),
      group("jp43TakoyakiVariety", "toppings L168–177", [], [["wiener sausage","비엔나 소시지"],["mochi","떡"],["kimchi","김치"],["chocolate","초콜릿"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","octopus"],["E005 P001 P002","unknown","wiener sausage"],["P008","possible","scallion"]],
    unknown: "",
    presence: {"wheat flour batter":"variant_only"},
    refs: ["jp43TakoyakiKakomu"]
  }),
  makeFood({
    id: "WP_D175",
    name: "Tempura",
    scope: "덴푸라의 채소·해산물·닭고기 지역형과 달걀 유무가 다른 반죽.",
    country: "영·일 Wikipedia의 JP 나가사키·에도 및 일상 판매·전문점 연결을 확인했다.",
    limits: "달걀이 흔한 반죽 재료지만 일본어 원문에 달걀 없는 형태가 명시되어 필수 판정을 완화한다. 달걀을 추가하지 않는다는 믹스 사용법만으로 분말에도 달걀이 없다고 해석하지 않는다. 현재 배합·기름 공유는 미확정.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Tempura", "Preparation/Ingredients L198–279", ["wheat flour","egg","water","vegetables","seafood"], [["onion","양파"],["shrimp","새우"],["squid","오징어"],["fish","생선"],["sweet potato","고구마"],["lotus root","연근"],["mushrooms","버섯"],["sesame oil","참기름"],["vegetable oil","식물성기름"],["baking powder","베이킹파우더"]]),
      group("jp43Tempura", "Serving L291–292", [], [["tentsuyu","텐쓰유"],["dashi","다시"],["mirin","미림"],["soy sauce","간장"],["daikon","무"]]),
      group("jp43TempuraJa", "batter and regional chicken variant L224–262", [], [["rice flour","쌀가루"],["starch","전분"],["chicken","닭고기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P003","possible","seafood"],["P008","possible","onion"]],
    unknown: "P001 P002",
    presence: {"egg":"variant_only"}
  }),
  makeFood({
    id: "WP_D176",
    name: "Oden",
    scope: "일본 오뎅의 다시·미소 국물과 지역별 내용물.",
    country: "Wikipedia의 JP 노점·편의점·전문점 및 나고야·시즈오카·가가와 지역형을 대조했다.",
    limits: "국물과 건더기는 지역별로 다르며 쇠고기 육수는 시즈오카형이다. 외국 오뎅의 돼지고기를 일본형에 옮기지 않는다. 고른 건더기만으로 같이 끓인 국물의 성분 부재를 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Oden", "lead L151–158", ["dashi broth","egg","daikon","konjac","fish cakes","soy seasoning"]),
      group("jp43Oden", "Japanese regional variants L167–173", [], [["miso","미소"],["tofu","두부"],["beef stock","쇠고기 육수"],["ground sardine","정어리 가루"],["ground mackerel","고등어 가루"],["katsuobushi","가쓰오부시"],["aonori","파래"],["mustard","겨자"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef stock"],["P003","possible","fish cakes"]],
    unknown: "P001 P008",
    presence: {"dashi broth":"variant_only"}
  }),
  makeFood({
    id: "WP_D177",
    name: "Shabu-shabu",
    scope: "샤부샤부의 육류·해산물·미역 지역형 및 별도 찍는 소스.",
    country: "Wikipedia가 JP 오사카 기원·전국 식당 이용과 지역별 명명형을 연결한다.",
    limits: "고기 중심 정의 외에 해산물·미역형이 있어 육류는 변형별로 분리한다. 폰즈·참깨소스의 완제품 배합은 별도이며 다시마 국물만 보고 모든 성분 부재를 확정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Shabu", "lead and Preparation L153–172", ["meat","vegetables","water","dipping sauce"], [["beef","쇠고기"],["pork","돼지고기"],["chicken","닭고기"],["lamb","양고기"],["duck","오리고기"],["crab","게"],["lobster","바닷가재"],["tofu","두부"],["Chinese cabbage","배추"],["onion","양파"],["shiitake","표고버섯"],["enoki","팽이버섯"],["kombu","다시마"],["ponzu","폰즈"],["sesame sauce","참깨 소스"]]),
      group("jp43Shabu", "Regional variations L201–209", [], [["yellowtail","방어"],["octopus","문어"],["wakame","미역"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef"],["P001","possible","pork"],["P003","possible","crab"],["P008","possible","onion"]],
    unknown: "",
    presence: {"meat":"variant_only"}
  }),
  makeFood({
    id: "WP_D178",
    name: "Chawanmushi",
    scope: "차완무시의 달걀찜 기본형과 농림수산성·나가사키의 명명 배합.",
    country: "Wikipedia의 JP 요리 연결과 나가사키시 지역 요리단체의 조리법을 확인했다.",
    limits: "달걀은 기록된 기본 찜 구성이다. 닭·생선 육수·파는 보완 조리형에 있으며 모든 차완무시의 필수로 적용하지 않는다. 전체 업소 배합과 성분 부재는 미확정.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Chawan", "lead L138–143", ["egg","soy sauce","dashi","mirin","shiitake","fish cake","lily root","ginkgo seeds","shrimp"]),
      group("jp43ChawanMaff", "ingredients/stock preparation L271–297", [], [["chicken","닭고기"],["bonito flakes","가쓰오부시"],["kombu","다시마"]]),
      group("jp43ChawanNagasaki", "local ingredients and method L219–250", [], [["negi","파"],["chicken stock","닭 육수"],["dried small fish","말린 작은 생선"],["potato","감자"],["burdock","우엉"],["konjac","곤약"],["bamboo shoots","죽순"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004 E005","possible","chicken"],["P003","possible","shrimp"],["P008","possible","negi"]],
    unknown: "P001 P002",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP_D179",
    name: "Dorayaki",
    scope: "도라야키의 카스텔라형 반죽·팥소와 명명된 크림·푸딩 변형.",
    country: "영·일 Wikipedia의 JP 화과자·간사이 미카사 및 지역 상품형 연결을 대조했다.",
    limits: "팥소가 아닌 형태도 있어 팥을 보편 필수로 만들지 않는다. 현대 기본 반죽의 달걀과 크림형의 유제품을 분리하며 전통 명칭이 같은 모든 제법의 완결성을 주장하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Dorayaki", "lead and varieties L146–159", ["castella pancakes","adzuki bean paste"], [["chestnut","밤"],["fruit","과일"],["rice cake","떡"]]),
      group("jp43DorayakiJa", "basic formulation L166 and footnote1 L300; cream variants L231–240", [], [["wheat flour","밀가루"],["egg","달걀"],["sugar","설탕"],["honey","꿀"],["mirin","미림"],["fresh cream","생크림"],["custard cream","커스터드크림"]])
    ],
    predicates: [["E001 E003","possible","egg"],["E004","possible","fresh cream"]],
    unknown: "E002 E005 P001 P002 P003 P008",
    presence: {"adzuki bean paste":"variant_only"}
  }),
  makeFood({
    id: "WP_D180",
    name: "Taiyaki",
    scope: "타이야키의 반죽·단팥 및 짭짤한 속·크림·흰 반죽 변형.",
    country: "영·일 Wikipedia의 JP 도쿄·노점·지역 제과 연결을 확인했다.",
    limits: "생선 모양은 생선 원료 증거가 아니다. 달걀과 크림은 가능한 배합이고 소시지·고기 속의 육종은 미명시다. 흰 반죽도 달걀흰자를 쓰는 형태가 있어 색만 보고 달걀 부재로 판단하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("jp43Taiyaki", "lead/ingredients/gallery L148–190", ["batter","adzuki bean paste"], [["sausage","소시지"],["gyoza filling","교자 소"],["matcha ice cream","말차 아이스크림"],["sweet potato","고구마"]]),
      group("jp43TaiyakiJa", "ingredients and variants L164–171,237–238", [], [["wheat flour","밀가루"],["sugar","설탕"],["egg","달걀"],["egg white","달걀흰자"],["tapioca flour","타피오카 가루"],["rice flour","쌀가루"],["cream","크림"],["meat filling","고기 소"]])
    ],
    predicates: [["E001 E003","possible","egg"],["E002 E004 E005","possible","meat filling"],["P001 P002","unknown","meat filling"]],
    unknown: "P003 P008"
  })
];
