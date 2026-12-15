import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  twTeaEggNation: ["https://en.wikipedia.org/wiki/Tea_egg","en","중국·대만 157–167·193–198행","중국에서 먹는 삶은 달걀에 간을 들인 음식으로 대만 편의점에서도 판다. 차를 쓰지 않는 변형과 오향분 성분.","Wikipedia contributors","2026-11-17"],
  twTarroirTeaEgg: ["https://guide.michelin.com/hk/zh_HK/article/dining-in/recipe-tea-egg","zh","타이베이 態芮 셰프 30–43·49–68행","보이차와 간장·진피·팔각으로 익히는 달걀. 식당은 닭죽을 달걀 위에 붓지만 제공한 가정용 단품 레시피는 이를 생략한다.","臺北 態芮 요리사 何順凱 제공 레시피·인터뷰 / Michelin","2026-11-17"],
  twPepperBun: ["https://en.wikipedia.org/wiki/Hujiao_bing","en","푸저우 기원, 대만 노점·성형 123–143행","고기와 대파의 후추빵. 반죽에 라드·버터·기름을 추가하는 변형, 돼지고기·소고기 속.","Wikipedia contributors","2026-11-17"],
  twStinkyTofuStyle: ["https://en.wikipedia.org/wiki/Stinky_tofu","en","생산·중국 지역과 대만 제공법 168–176·231–237·252–267행","발효 소금물의 동물성 또는 지역별 채소형, 대만의 튀김·찜·구이와 마늘 소스.","Wikipedia contributors","2026-11-17"],
  twStinkyMinced: ["https://pmst.panasonic.com.tw/PanasonicCookingTW/Recipe/Detail/3821","zh","대만 조리팀 肉末清蒸臭豆腐 411–457행","찜 취두부 조리형의 돼지 다짐육, 마늘과 샬롯.","Panasonic Cooking Taiwan 조리팀","2026-11-17"],
  twStinkyShrimp: ["https://www.wecook123.com/recipe697/","zh","대만 조리사 92–125행","찐 취두부 위에 붓는 다진고기·건새우·검정콩·육수·대파와 마늘의 소스. 육수의 동물종은 특정되지 않는다.","料理123 吳秉承 요리사","2026-11-17"],
  twStinkyMeatless: ["https://www.serenity.com.tw/products/61ce0001","zh","제품 원재료 24행","대만 식당의 마라 취두부는 채소 육수·다시마·간장·바질·화자오 기름을 쓴다.","祥和蔬食 전문 식당","2026-11-17"],
  twAiyuJellyBoth: ["https://en.wikipedia.org/wiki/Aiyu_jelly","en","125–145행 씨앗·물과 제공법","대만과 말레이시아의 아이위. 무화과 씨에서 물로 추출한 겔과 꿀·레몬 제공형.","Wikipedia contributors","2026-11-17"],
  twAiyuMalaysia: ["https://www.ajinomoto.com.my/recipes/ai-yu-jelly","en","Ingredients and method 23–40행","말레이시아 요리팀의 분말 배합은 칼라만시·용안·레몬·저열량 감미료·얼음을 사용한다. 분말 내역은 미확인.","Ajinomoto Malaysia 조리팀","2026-11-17"],
  twAiyuTaipei: ["https://www.shop1688.com.tw/aom20200828002/","zh","가게 소개·메뉴 99–105·207–219행","타이베이 청광시장 식당이 산지 아이위 씨로 만든 젤리에 레몬즙을 더한다. 녹두·패션프루트·금귤도 별도 메뉴.","城市愛玉 타이베이 전문점","2026-11-17"],
  twChhauRice: ["https://en.wikipedia.org/wiki/Chhau-a-koe","en","정의와 푸젠·대만 속 157–159행","떡피에 떡쑥 또는 쑥, 짭짤한 소·콩소. 대만식에는 건새우·표고·무말랭이·튀긴 샬롯을 사용한다.","Wikipedia contributors","2026-11-17"],
  twChhauGov: ["https://dict.th.gov.tw/detailPage.aspx?Ca=32&ID=2281","zh","臺灣民俗文物辭典 草仔粿 12–17행","객가식 떡피에는 설탕을 조금 더할 수 있고 셀러리·건두부·밀글루텐을 넣는 채식 소도 있다.","國史館臺灣文獻館","2026-11-17"],
  twChhauMaker: ["https://hsikangfood.com/item/PD6673eda04dfb5","zh","타이중 생산자 재료 128·199행","쑥·찹쌀에 돼지고기·라드·건새우·표고·샬롯·무채를 넣은 배합.","鄉港食品 대만 쌀떡 제조사","2026-11-17"],
  twCifantuanRegions: ["https://en.wikipedia.org/wiki/Cifantuan","en","137–139행 상하이·대만 짠맛·단맛형","장난·상하이의 찹쌀·유탸오 아침밥. 돼지육송·짜차이형, 설탕·참깨형, 참치·김치·치즈 현대형.","Wikipedia contributors","2026-11-17"],
  twCifantuanTW: ["https://www.taiwan-rice-ball.com/","zh/en","40–57·194–198행","대만 밥집의 전통 유탸오·육송·무말랭이·조림달걀형과 참치·치즈 제품.","良城吉食 本丸三國志 식당","2026-11-17"],
  twCifantuanBeef: ["https://www.foodpanda.com.tw/restaurant/rtgh/ha-luo-xiao-pang-guan-cai-ban-andfan-tuan-zhuan-mai-dian","zh","판매자가 작성한 飯糰 165–193행","검은후추 소고기·사테 소고기 밥말이. 유탸오·육송·무절임·달걀, 사테형은 흑미·고춧가루. 별도의 관차이반 메뉴는 제외한다.","哈囉小胖 官財板＆飯糰專賣店 자체 메뉴 / foodpanda","2026-11-17"],
  twKimchiComposition: ["https://en.wikipedia.org/wiki/Kimchi","en","238·339행 김치 양념","김치 양념의 가능한 파·마늘과 생강. 개별 밥말이의 김치 성분은 미확인.","Wikipedia contributors","2026-11-17"],
  twLargePorkRice: ["https://en.wikipedia.org/wiki/Braised_pork_rice","en","138–152·158–160행","푸젠·대만의 큰 돼지고기 조각 덮밥. 삼겹살·장화 뒷다리살의 차이, 따로 먹는 절임.","Wikipedia contributors","2026-11-17"],
  twStewingPorkRice: ["https://icook.tw/recipes/399205","zh","小磨坊 레시피 47·59–104행","파·생강·간장·설탕을 큰 삼겹살 조각과 조리는 조리형.","小磨坊 대만 향신료 제조사 조리팀","2026-11-17"],
  twMincedPorkRice: ["https://en.wikipedia.org/wiki/Lo_bah_png","en","143–160행","푸젠 남부·대만의 다진 돼지고기 덮밥. 남부 지역명과 큰 고기 덮밥 구별. 샬롯·쌀술 등 조리형.","Wikipedia contributors","2026-11-17"],
  twMincedKaohsiung: ["https://khh.travel/zh-tw/shop/gourmet/1138/","zh","가오슝시 첸진 肉燥飯 설명 89–92행","돼지 등지방으로 만든 밥에 생선 보푸라기나 고기채를 더할 수 있고 반숙 오리알을 섞어 먹는다.","高雄市政府觀光局","2026-11-17"],
  twMincedChanghua: ["https://www.changhua.gov.tw/RowContent/92","zh","현지점 소개 133–139행","창화시가 소개한 점포는 다진 고기를 양파와 볶아 조린다.","彰化市公所","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP_D662",
    name: "Tea egg",
    scope: "찻물 또는 향신료 국물에 삶은 달걀을 익히는 차예단. 편의점 단품과 타이베이 셰프가 닭죽을 부어 완성하는 접시를 구분했다.",
    country: "중국 가정·노점·대만 편의점과 타이베이 식당의 명명된 변형.",
    limits: "다른 이름의 철단 및 인도네시아식 텔루르 핀당은 이 기록 밖이다. 차 없는 변형이 있어 차를 필수로 올리지 않았다. 셰프의 닭죽은 단일 매장의 제공 방식이다.",
    readDate: "2026-11-17",
    groups: [
      group("twTeaEggNation", "공통 삶은 달걀, 전통 배합과 변형 157–167행", ["egg","tea","soy sauce","five-spice powder"], [["black tea","홍차"],["cinnamon","계피"],["star anise","팔각"],["fennel seeds","회향씨"],["clove","정향"],["Sichuan pepper","화자오"]]),
      group("twTarroirTeaEgg", "41–43행 서빙, 51–63행 달걀찻물", [], [["chicken congee","닭죽"],["Pu-erh tea","보이차"],["rock sugar","빙당"],["dried tangerine peel","말린 귤껍질"],["salt","소금"],["water","물"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004 E005","possible","chicken congee"]],
    unknown: "P001 P002 P003 P008",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP_D195",
    name: "Hujiao bing",
    scope: "푸저우에서 전해진 후추빵의 고기·파 소와 화덕에 구운 밀피. 고기는 보통 돼지고기나 소고기이며 반죽 지방도 달라진다.",
    country: "푸젠성 푸저우·대만 야시장의 명시된 음식.",
    limits: "보통 쓰는 고기 두 종류를 모든 가능한 축종의 완결 목록으로 두지 않았다. 파를 별도로 넣는 명명된 성형법을 기준으로 검수했다.",
    readDate: "2026-11-17",
    groups: [
      group("twPepperBun", "일반 배합·반죽 지방·소와 파·깨 127,139–143행", ["flour dough","meat","scallion","pork","pepper","soy sauce","sugar","cooking wine"], [["beef","소고기"],["water","물"],["yeast","효모"],["baking powder","베이킹파우더"],["lard","돼지기름"],["butter","버터"],["oil","기름"],["sesame seeds","참깨"],["five-spice powder","오향분"],["curry powder","카레가루"]])
    ],
    predicates: [["E001 E002 E003 E004","core","meat"],["E005 P001","possible","pork"],["P002","possible","beef"],["P008","core","scallion"]],
    unknown: "P003",
    presence: {"meat":"core","scallion":"core"}
  }),
  makeFood({
    id: "WP_D665",
    name: "Stinky tofu",
    scope: "취두부의 발효액과 대만식으로 튀기거나 찌거나 구울 때 더하는 소스·고명을 분리했다. 중국 창사형의 죽순·누룩 소금물과 대만식 다짐육찜도 포함한다.",
    country: "중국 창사·난징·대만 선컹·대만 야시장과 현지 음식점·조리팀.",
    limits: "고기 또는 발효유가 들어간 발효액이 모든 취두부의 배합은 아니다. 쓴 육수 종류가 적히지 않은 찜에 소고기를 확정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("twStinkyTofuStyle", "발효 174–176행, 창사·대만의 제공 231–267행", ["tofu","fermented milk","meat","dried shrimp","garlic sauce"], [["mustard greens","겨자잎"],["bamboo shoots","죽순"],["amaranth greens","비름잎"],["pickled cabbage","절인 양배추"],["koji","누룩"],["shiitake","표고버섯"]]),
      group("twStinkyMinced", "다진 고기 찜 423–457행", [], [["ground pork","다진 돼지고기"],["garlic","마늘"],["shallot","샬롯"],["chili","고추"],["rice wine","쌀술"]]),
      group("twStinkyShrimp", "찜 양념 92–125행", [], [["stock of unspecified origin","종류 미상 육수"],["scallion","파"],["fermented black beans","발효 검정콩"],["spicy bean paste","매운 두반장"],["cilantro","고수"]]),
      group("twStinkyMeatless", "채식 식당 마라형 24행", [], [["vegetable stock","채소 육수"],["kelp powder","다시마 가루"],["basil","바질"],["Sichuan pepper oil","화자오 기름"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","ground pork"],["P003","possible","dried shrimp"],["P008","possible","garlic sauce"],["P002","unknown","stock of unspecified origin"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D666",
    name: "Aiyu jelly",
    scope: "아이위 씨를 물에 비벼 굳힌 젤리와 주문 시 얹는 시럽·과일을 구분했다. 말레이시아 요리팀의 분말 조리법은 별도로 기록했다.",
    country: "원문이 명시한 대만·말레이시아에 더해 타이베이 전문점과 말레이시아 현지 조리법에서 대조했다.",
    limits: "무화과 씨의 펙틴이 젤을 만들고, 꿀은 선택 시럽이다. 말레이시아 레시피에 쓰인 분말의 세부 원료와 다른 음료에 넣어 파는 경우의 성분은 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("twAiyuJellyBoth", "씨앗·물 및 서빙 125–145행", ["awkeotsang fig seeds","water"], [["honey","꿀"],["lemon juice","레몬즙"]]),
      group("twAiyuTaipei", "지역 가게 메뉴 207–219행", [], [["mung beans","녹두"],["passion fruit","패션프루트"],["kumquat","금귤"]]),
      group("twAiyuMalaysia", "말레이시아 레시피 25–40행", [], [["aiyu powder (unspecified composition)","아이위 분말(세부 성분 미상)"],["calamansi juice","칼라만시즙"],["longan","용안"],["lemon","레몬"],["low-calorie sweetener","저열량 감미료"],["ice","얼음"]])
    ],
    predicates: [["E001","possible","honey"]],
    unknown: "E002 E003 E004 E005 P001 P002 P003 P008",
    presence: {"awkeotsang fig seeds":"typical"}
  }),
  makeFood({
    id: "WP_D1112",
    name: "Chháu-á-kóe",
    scope: "푸젠·하카·대만의 청명 떡. 떡쑥 또는 쑥으로 물들인 떡피와 식물성 팥·콩소, 새우·고기·무채 소를 구분했다.",
    country: "푸젠과 대만 조리권에 걸친 청명·제례용 음식. 대만의 객가 민속사전과 타이중 제조사의 충전물을 확인했다.",
    limits: "떡쑥과 쑥은 둘 중 하나를 쓰는 대안이다. 대만 객가식은 설탕이 선택이다. 찔 때 받치는 잎은 식재료에서 제외했다.",
    readDate: "2026-11-17",
    groups: [
      group("twChhauRice", "157–159행 지역별 피와 소", ["glutinous rice flour","sugar","dried shrimp","shiitake mushrooms","dried white radish","deep-fried shallots","Gnaphalium affine","Chinese mugwort"], [["sweet bean paste","달콤한 콩소"]]),
      group("twChhauGov", "민속사전 17행 채식형·쌀과 물", [], [["water","물"],["japonica rice","멥쌀"],["celery","셀러리"],["dried tofu","건두부"],["fried tofu","튀긴 두부"],["wheat gluten","밀 글루텐"],["Chinese toon leaves","참죽잎"],["pepper","후추"]]),
      group("twChhauMaker", "돼지고기 원료 199행", [], [["pork","돼지고기"],["lard","돼지기름"],["soy sauce","간장"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","dried shrimp"],["P008","possible","deep-fried shallots"]],
    unknown: "P002",
    presence: {"Gnaphalium affine":"variant_only","Chinese mugwort":"variant_only","sugar":"optional","dried shrimp":"variant_only","shiitake mushrooms":"variant_only","dried white radish":"variant_only","deep-fried shallots":"variant_only"},
    promote: ["Gnaphalium affine","Chinese mugwort"]
  }),
  makeFood({
    id: "WP_D1102",
    name: "Cifantuan",
    scope: "유탸오를 찹쌀로 만 츠판퇀. 상하이에서 먹는 단맛·짠맛형과 대만식 고기·달걀·참치·치즈 밥말이를 구분했다.",
    country: "중국 장난·상하이에서 아침으로 먹는 음식이며 대만에서는 여러 현지 밥말이 전문점이 제공한다.",
    limits: "함께 마시는 두유는 밥말이 속에서 제외했다. 현대의 김치 소는 파류가 가능하지만 해당 업소의 배합은 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("twCifantuanRegions", "도입부 137–139행 공통과 현대형", ["glutinous rice","youtiao","zha cai","rousong (pork floss)","sugar","sesame"], [["purple rice","자색쌀"],["kimchi","김치"],["tuna","참치"],["cheese","치즈"]]),
      group("twCifantuanTW", "대만 전문점의 계란·절임·육송 40,194–198행", [], [["braised egg","조림 달걀"],["pickled radish","무절임"],["pickled mustard greens","겨자잎절임"],["fish floss","생선 보푸라기"]]),
      group("twCifantuanBeef", "소고기 밥말이 167–171·185–189행", [], [["beef","소고기"],["black pepper","후추"],["chili powder","고춧가루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","rousong (pork floss)"],["P002","possible","beef"],["P003","possible","tuna"],["P008","possible","kimchi"]],
    unknown: "",
    refs: ["twKimchiComposition"]
  }),
  makeFood({
    id: "WP_D021",
    name: "Braised pork rice",
    scope: "콩러우판은 큰 돼지고기 조각을 조려 밥 위에 올린다. 보통 삼겹살, 장화에서는 뒷다리라서 축종과 부위를 따로 기록했다.",
    country: "중국 푸젠 및 대만의 조리형. 대만의 식사 이용 근거는 노점·도시락과 장화. 중국의 식사빈도는 현재 대장대로 미확인이다.",
    limits: "남부 대만에서는 큰 고기 덮밥도 루러우판이라고 부른다. 다진 고기 덮밥과 구분하며 대개 따로 먹는 절임은 선택이다.",
    readDate: "2026-11-17",
    groups: [
      group("twLargePorkRice", "138–152·158–160행 일반형·장화형", ["pork belly","rice","soy sauce","sugar","Chinese pickles"], [["pork hind leg","돼지 뒷다리살"],["fermented bamboo shoots","발효 죽순"],["bitter melon","여주"]]),
      group("twLargePorkRice", "138·152행 공통 축종", [], [["pork","돼지고기"]], "core"),
      group("twStewingPorkRice", "대만 조리팀의 양념 63–104행", [], [["scallion","파"],["ginger","생강"],["rice wine","쌀술"],["brown sugar","흑설탕"],["scallion oil","파기름"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P008","possible","scallion"]],
    unknown: "P002 P003",
    refs: ["twMincedPorkRice"]
  }),
  makeFood({
    id: "WP5_AS_029",
    name: "Ló͘-bah-pn̄g (minced pork rice)",
    scope: "다진 고기 또는 작은 고깃조각을 간장에 조려 찐 밥에 올리는 루러우판. 큰 고기를 얹는 콩러우판과 분리했다.",
    country: "대만과 중국 남부 푸젠의 식사 연결을 원문의 분포 진술에서 확인하고 대만 남북 명칭 차이와 가오슝·장화 식당을 대조했다.",
    limits: "생선 보푸라기와 반숙 오리알은 남부의 특정 업소에서 손님이 골라 섞는 형태다. 모두에게 나오는 필수 토핑으로 보지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("twMincedPorkRice", "143·154–160행 기본과 지역 차이", ["pork","soy sauce","steamed rice","shallot"], [["sugar","설탕"],["rice wine","쌀술"],["pepper","후추"],["glutinous rice","찹쌀"],["pork belly","삼겹살"]]),
      group("twMincedKaohsiung", "91행 기본과 선택 토핑", [], [["pork back fat","돼지 등지방"],["fish floss","생선 보푸라기"],["duck egg","오리알"]]),
      group("twMincedChanghua", "139행 조리", [], [["onion","양파"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P003","possible","fish floss"],["P008","possible","shallot"]],
    unknown: "P002",
    presence: {"pork":"core"},
    refs: ["twLargePorkRice"]
  })
];
