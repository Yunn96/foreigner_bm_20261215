import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  twWiki2: ["https://en.wikipedia.org/wiki/Taiwanese_cuisine","en","Taiwanese cuisine 지역 음식 표 232–279행, 개별 항목","다시 두부·지룽의 달걀소시지·완롼 족발·단수이 어묵·타이난 기름밥·돼지피떡·무말랭이 달걀부침·오이 돼지고기찜·파인애플 새우의 서로 다른 조리형.","Wikipedia contributors","2026-11-17"],
  twEggSausage: ["https://en.wikipedia.org/wiki/Egg_sausage","en","Culinary Method 112–122행","지룽의 돼지 소장에 간한 달걀물을 채우는 완성형.","Wikipedia contributors","2026-11-17"],
  twEggFactory: ["https://www.agriharvest.tw/archives/93851/","zh","71–82행 명호 공장 생산자 인터뷰","지룽의 달걀소시지 제조자가 돼지 소장, 달걀·소금과 삶는 방법을 직접 설명.","農傳媒 / 名澔蛋腸 제조자 조리 시연","2026-11-17"],
  twDaxiChinese: ["https://zh.wikipedia.org/wiki/大溪豆干","zh","역사 125–127행","다시의 오래된 두부는 간을 한 흰 두부에 흑설탕 캐러멜로 색을 냈다.","Wikipedia contributors","2026-11-17"],
  twHuangShacha: ["https://www.hrstw.com.tw/product_d.php?id=126&lang=tw&tb=1","zh","沙茶豆乾 43–55행","황르샹 자사 사차두부의 원재료 표시. 소스 안 건어·마늘·건파·참깨 및 별도 가쓰오 가루와 향신료.","黃日香 전문 두부 제조사","2026-11-17"],
  twWanluanChinese: ["https://zh.wikipedia.org/wiki/萬巒豬腳","zh","123·128행","완롼식 돼지 앞다리를 삶고 간장·설탕·소금·다진 마늘과 향신료 사용.","Wikipedia contributors","2026-11-17"],
  twTamsuiKou: ["https://newtaipei.travel/zh-tw/shop/detail/206125","zh","可口魚丸 138행","현지 식당 어묵은 상어살·전분·다진 고기 소, 골육수와 셀러리. 육수는 축종 미상.","新北市政府觀光旅遊局 / 可口魚丸","2026-11-17"],
  twFishBallMaker: ["https://www.fish-ball.com.tw/product/fish-ball/","zh","經典熱銷 淡水魚丸 58행","상어·밀크피시 살, 돼지 뒷다리살, 카사바전분, 참기름·간장과 향신료를 실제 제품에 명시.","登峰食品 어묵 제조사","2026-11-17"],
  twBloodRiceChinese: ["https://zh.wikipedia.org/wiki/米血糕","zh","재료 및 지역별 조리법 138–154행","돼지피·찹쌀 형태, 대만 북부의 땅콩가루·고수·간장, 튀긴 형태의 파·마늘·양파 등을 구분.","Wikipedia contributors","2026-11-17"],
  twRadishChef: ["https://www.wecook123.com/recipe72/","zh","요리사 阿基師의 배합 40–53 및 62–72행","돼지기름과 파를 쓰는 菜脯蛋, 간장·참기름·백후추.","料理123 전문 조리팀 / 阿基師","2026-11-17"],
  twRadishCook: ["https://www.cookpot.com.tw/video/342.html","zh","23–28행","달걀·파·무말랭이·백후추·소금을 쓴 다른 조리형.","鍋寶 조리팀","2026-11-17"],
  twTaiwanOilRiceMOE: ["https://sutian.moe.edu.tw/zh-hant/su/4293/","zh","油飯 뜻풀이 24행","대만 교육부의 찹쌀 기름밥 정의. 건새우, 고기채, 라드, 표고, 튀긴 샬롯을 섞는다.","臺灣教育部","2026-11-17"],
  twCukeKimlan: ["https://www.kimlanfoods.com.tw/tw/recipes/81","zh","재료와 찌는 순서 25–40행","금란 조리학원의 돼지고기·절인 오이·달걀, 참기름과 걸쭉한 간장 양념.","金蘭食品 廚藝學院","2026-11-17"],
  twCukeYtower: ["https://www.ytower.com.tw/videos/mov-2886","zh","14행 基礎瓜仔肉餡 및 蒸瓜仔肉餅","대만 조리 시연의 찜 패티 배합에 파·마늘·흰자·간장·쌀술·오이절임 국물.","楊桃文化 조리팀","2026-11-17"],
  twShrimpHospital: ["https://wd.vghtpe.gov.tw/nutr/files/%E8%87%BA%E5%8C%97%E6%A6%AE%E7%B8%BD%E5%81%A5%E5%BA%B7%E5%B9%B4%E8%8F%9C.pdf","zh","건강 연회식 PDF 6쪽 232–247행","대만 병원 영양부 조리법에 새우·파인애플, 옥수수 시리얼, 달걀·전분과 요거트·마요네즈 드레싱.","臺北榮民總醫院營養部","2026-11-17"],
  twShrimpIcook: ["https://icook.tw/recipes/239831","zh","121–164행 주방 배합·조리","공식 조리팀 버전에 달걀노른자·전분·마요네즈·레몬즙.","愛料理官方品牌廚房","2026-11-17"],
  twHakkaSaute: ["https://zh.wikipedia.org/wiki/客家小炒","zh","119행 전통형과 현대형","전통은 소금절임 돼지고기·건오징어·셀러리·파·간장. 마른 두부·새우·홍고추·풋고추는 현대 변형.","Wikipedia contributors","2026-11-17"],
  twWugengChinese: ["https://zh.wikipedia.org/wiki/五更腸旺","zh","123–138행 음식명과 실제 재료","대만식 쓰촨 음식점의 조리형, 대장(돼지), 닭·오리·돼지 피에 따른 차이.","Wikipedia contributors","2026-11-17"],
  twWuKikkoman: ["https://kikkoman.com.tw/recipe_detal_%E4%BA%94%E6%9B%B4%E8%85%B8%E6%97%BA_1028","zh","조리담당 江麗珠 재료·양념 59–132행","오리피·대장과 겨자잎 절임·풋마늘·다진 마늘·생강·매운 두반장·쌀술.","龜甲萬台灣 조리개발팀","2026-11-17"],
  twBasilClams: ["https://tw.lkk.com/zh-hk/recipes/twnds15","zh","80–108행 조리와 소스","대만 이금기 마늘 조개볶음의 바질·고추·생강 및 지정한 프리미엄 굴소스.","李錦記台灣 조리팀","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP_D197",
    name: "Egg sausage",
    scope: "지룽의 달걀소시지. 돼지 소장에 간한 달걀물을 채워 삶는 형태.",
    country: "대만 북부 지룽의 노점·훠궈에서 쓰는 지역 음식.",
    limits: "양 창자는 개발 시도에서 폐기된 것으로 구분했다. 소시지를 삶아 먹는 훠궈 국물의 배합은 포함하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki2", "Keelung 표 235행", ["pig intestine casing","egg"]),
      group("twEggFactory", "생산자가 소금 넣은 달걀물 설명", [], [["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pig intestine casing"]],
    unknown: "P002 P003 P008",
    presence: {"pig intestine casing":"core"},
    refs: ["twEggSausage"]
  }),
  makeFood({
    id: "WP_D671",
    name: "Daxi dried tofu",
    scope: "타오위안 다시의 단단한 조림두부와 그 지역 제조사의 사차 양념 제품. 흑설탕 캐러멜을 입힌 예전 방식과 생선·파류가 든 소스 제품을 나누었다.",
    country: "다시 광산 노동자와 전통 두부 제조사의 기록, 해당 지역 연원을 지닌 黃日香의 제품.",
    limits: "건어와 가쓰오는 사차 제품에만 명시되어 있고, 흰 두부나 모든 양념 두부에 필수인 성분은 아니다. 가공 첨가물 유래는 별도 확인이 필요하다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki2", "Daxi 표 232행", ["firm tofu","soy-based sweet sauce"]),
      group("twDaxiChinese", "전통 형태 125행", [], [["brown sugar","흑설탕"]]),
      group("twHuangShacha", "沙茶豆乾 현재 배합 45–51행", [], [["soybeans","대두"],["maltose","맥아당"],["soybean oil","대두유"],["dried fish","건어"],["bonito powder","가쓰오 가루"],["garlic","마늘"],["dried scallion","말린 파"],["ginger powder","생강 가루"],["sesame","참깨"],["coconut powder","코코넛 가루"],["chili powder","고춧가루"],["star anise","팔각"],["cinnamon","계피"],["salt","소금"],["glycerol","글리세롤"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","dried fish"],["P008","possible","garlic"]],
    unknown: "E005 P001 P002"
  }),
  makeFood({
    id: "WP_D672",
    name: "Wanluan pork knuckle",
    scope: "핑둥 완롼식 돼지족발. 팔각·계피 등으로 앞다리를 삶고 간장·설탕·마늘을 사용한다.",
    country: "대만 핑둥현 완롼의 음식점과 지역 특산품.",
    limits: "향신료와 약재 전체 목록·비율은 업소별로 확인되지 않았다. 마늘은 명시된 조리형에서 확인했다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki2", "Pingtung 표 238행", ["pork hock","star anise","cinnamon"]),
      group("twWanluanChinese", "재료 128행", [], [["garlic paste","다진 마늘"],["soy sauce","간장"],["sugar","설탕"],["salt","소금"],["Chinese medicinal herbs","중약재"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork hock"],["P008","possible","garlic paste"]],
    unknown: "P002 P003",
    presence: {"pork hock":"core"}
  }),
  makeFood({
    id: "WP_D673",
    name: "Tamsui fish ball",
    scope: "단수이식 속을 채운 어묵. 고기와 마늘을 넣는 백과 조리형과 돼지 뒷다리를 쓰는 제조사 제품을 대조했다.",
    country: "대만 신베이 단수이의 지역 특산품이며 可口魚丸 점포의 어묵탕과 제조품 기록이 있다.",
    limits: "제품별 양념 목록에 차이가 있어 마늘을 모든 제품에 고정하지 않았다. 식당이 쓴 뼈 국물은 축종 미상이다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki2", "단수이 지역 표 246행", ["fish paste","meat","garlic","broth"]),
      group("twTamsuiKou", "관광자료의 해당 점포 어묵탕", [], [["shark meat","상어살"],["bone broth","축종 미상 뼈 국물"],["celery","셀러리"]]),
      group("twFishBallMaker", "제품 58행", [], [["milkfish","밀크피시"],["pork hind leg","돼지 뒷다리살"],["cassava starch","카사바 전분"],["sesame oil","참기름"],["soy sauce","간장"],["pepper","후추"],["five-spice powder","오향가루"],["chili","고추"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish paste"],["E005","core","meat"],["P001","possible","pork hind leg"],["P002","unknown","bone broth"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"garlic":"variant_only","fish paste":"core","meat":"core"}
  }),
  makeFood({
    id: "WP_D674",
    name: "Ti-hueh-kué (pig blood cake)",
    scope: "돼지피와 쌀로 만든 대만식 미혈고. 북부의 찐 꼬치와 남부의 조림, 튀긴 돼지피떡의 소스·가루를 구분했다.",
    country: "대만 노점과 지역별 조리법의 근거를 대조했다.",
    limits: "오리피·닭피로 만든 다른 미혈고는 돼지피로 특정한 이 항목에 섞지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki2", "돼지피떡 264행", ["pork blood","rice","peanut powder","cilantro","soy sauce"]),
      group("twBloodRiceChinese", "돼지피와 찹쌀, 지역별 소스·튀김 138–154행", [], [["glutinous rice","찹쌀"],["garlic","마늘"],["onion","양파"],["scallion","파"],["basil","바질"],["chili powder","고춧가루"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork blood"],["P008","possible","garlic"]],
    unknown: "P002 P003",
    presence: {"pork blood":"core"}
  }),
  makeFood({
    id: "WP_D675",
    name: "Dried radish omelet",
    scope: "보존 무를 잘게 잘라 달걀에 넣어 부친 차이푸단. 대만 요리사 배합에서 라드와 파를 따로 확인했다.",
    country: "대만 음식 표와 러차오 메뉴 조사, 대만 전문 조리팀 두 곳의 현지 조리법.",
    limits: "달걀은 이 오믈렛의 기본 재료다. 라드·파·참기름·간장은 특정 조리법에서 확인됐다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki2", "Dried radish omelet 269행", ["preserved white radish","omelet"]),
      group("twRadishChef", "阿基師 40–53행, 조리 62–72행", [], [["lard","돼지기름"],["scallion","파"],["sesame oil","참기름"],["soy sauce","간장"],["white pepper","백후추"]]),
      group("twRadishCook", "기본 배합·28행", [], [["chicken egg","달걀"],["salt","소금"]])
    ],
    predicates: [["E001 E003","core","omelet"],["E002 E004 E005 P001","possible","lard"],["P008","possible","scallion"]],
    unknown: "P002 P003",
    presence: {"omelet":"core"},
    refs: ["twWiki26"]
  }),
  makeFood({
    id: "WP_D1114",
    name: "Tainan oily rice",
    scope: "타이난식 유판. 쌀·기름·돼지고기채·버섯·건새우를 넣으며 대만 교육부의 유판 조리 설명에서 찹쌀·라드·튀긴 샬롯을 확인했다.",
    country: "타이난 이름을 명시한 백과 지역 표와 대만 재래시장의 유판 설명.",
    limits: "전국 유판의 기념일 용도를 모든 타이난 식당의 판매 빈도로 해석하지 않았다. 샬롯과 기름의 배합은 업소에 따라 다를 수 있다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki2", "Tainan 표 244행, oily rice 문장", ["rice","savory oils","shredded pork meat","mushrooms","dried shrimp"]),
      group("twTaiwanOilRiceMOE", "교육부 油飯 조리 문장", [], [["glutinous rice","찹쌀"],["lard","돼지기름"],["shiitake mushrooms","표고버섯"],["fried shallot","튀긴 샬롯"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","shredded pork meat"],["P003","core","dried shrimp"],["P008","possible","fried shallot"]],
    unknown: "P002",
    presence: {"shredded pork meat":"core","dried shrimp":"core"}
  }),
  makeFood({
    id: "WP_D1115",
    name: "Cucumber pork",
    scope: "대만식 오이절임 돼지고기찜. 다진 돼지고기에 오이절임을 섞어 찐다. 금란 조리형은 달걀·조미료, 양타오 조리형은 마늘·파·흰자를 넣는다.",
    country: "대만 음식문화 표와 금란의 대만 요리 강좌에서 같은 찜 조리형을 확인했다.",
    limits: "오이 돼지고기볶음·국수 토핑은 별도 조리로 구분했다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki2", "Cucumber pork 271행", ["minced pork","Taiwanese-style pickled cucumber"]),
      group("twCukeKimlan", "재료 및 조리 25–40행", [], [["egg","달걀"],["sesame oil","참기름"],["white pepper","백후추"],["rice wine","쌀술"],["starch","전분"],["soy paste","걸쭉한 간장"]]),
      group("twCukeYtower", "14행 기본 소와 찜 패티", [], [["garlic","마늘"],["scallion","파"],["egg white","달걀흰자"],["soy sauce","간장"],["cucumber pickling liquid","오이절임 국물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","minced pork"],["P008","possible","garlic"]],
    unknown: "P002 P003",
    presence: {"minced pork":"core"}
  }),
  makeFood({
    id: "WP7_AS_155",
    name: "Pineapple shrimp balls",
    scope: "대만 러차오 메뉴 펑리샤추. 튀기거나 구운 새우를 파인애플과 버무린다. 타이베이 보훈병원 조리형은 마요네즈에 요거트를 섞는다.",
    country: "대만 러차오 음식점의 메뉴와 타이베이 공립 병원 영양부의 현지 연회식 조리 자료.",
    limits: "새우는 기본 재료이며 달걀노른자·유제품은 명시된 배합에 한정한다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki2", "鳳梨蝦球 표 279행", ["shrimp","pineapple","mayonnaise"]),
      group("twShrimpHospital", "PDF 6쪽 조리표", [], [["yogurt","요거트"],["corn flakes","콘플레이크"],["starch","전분"],["salt","소금"]]),
      group("twShrimpIcook", "121–164행 달걀 양념", [], [["egg yolk","달걀노른자"],["lemon juice","레몬즙"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","shrimp"]],
    unknown: "E005 P001 P002 P008",
    presence: {"shrimp":"core"},
    refs: ["twWiki26"]
  }),
  makeFood({
    id: "WP7_AS_156",
    name: "Hakka stir-fry",
    scope: "대만 하카식 소초. 돼지고기와 말린 오징어를 채 썰어 볶으며 두부는 현대형에서 더한다. 전통 구성에는 셀러리·파·간장도 있다.",
    country: "대만 하카 취락과 러차오 식당 메뉴에서 확인했다.",
    limits: "민웨 출발과 대만 지역 정착을 구별했다. 레시피의 파 사용은 확인했으나 모든 현대형의 파·새우·두부를 고정하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki26", "러차오 메뉴 198행", ["squid","pork belly","tofu"]),
      group("twHakkaSaute", "119행 절인 돼지고기, 러차오 삼겹살 조리형과 공통인 축종", [], [["pork","돼지고기"]], "core"),
      group("twHakkaSaute", "119행 전통형과 현대형", [], [["dried squid","말린 오징어"],["salted pork","절인 돼지고기"],["celery","셀러리"],["scallion","파"],["soy sauce","간장"],["shrimp","새우"],["red chili","홍고추"],["green chili","풋고추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P003","core","squid"],["P008","possible","scallion"]],
    unknown: "P002",
    presence: {"tofu":"variant_only","pork belly":"typical","squid":"core"}
  }),
  makeFood({
    id: "WP7_AS_157",
    name: "Wu geng chang wang",
    scope: "우겅창왕. 대만식 쓰촨요리로 돼지 대장과 피를 조린다. 혈두부는 오리·돼지·닭 변형이 있고, 현지 조리팀은 오리피와 풋마늘을 쓴다.",
    country: "대만 러차오·쓰촨식 식당에 정착한 메뉴로, 대만에서 개발한 조리법을 구분했다.",
    limits: "돼지 대장은 해당 음식의 부위를 특정해 확인했다. 피의 동물종, 마늘과 소스의 배합은 모든 변형에 고정하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki26", "러차오 198행 대표형", ["duck blood","intestines"]),
      group("twWugengChinese", "136–138행 腸 및 旺 재료", [], [["pork large intestine","돼지 대창"]], "core"),
      group("twWugengChinese", "138행 혈두부 대안", [], [["pork blood","돼지피"],["chicken blood","닭피"]]),
      group("twWuKikkoman", "59–132행 레시피", [], [["garlic shoots","풋마늘"],["minced garlic","다진 마늘"],["pickled mustard greens","절인 갓"],["ginger","생강"],["chili pepper","고추"],["Sichuan pepper","화자오"],["spicy bean paste","매운 두반장"],["soy sauce","간장"],["rice wine","쌀술"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork large intestine"],["P008","possible","minced garlic"]],
    unknown: "P002 P003",
    presence: {"duck blood":"typical"}
  }),
  makeFood({
    id: "WP7_AS_159",
    name: "Taiwanese garlic stir-fried clams",
    scope: "대만 러차오의 마늘 조개볶음. 주방에서 조개·마늘과 바질·생강·굴소스를 쓰는 형태를 확인했다.",
    country: "대만 러차오 조개 메뉴와 대만 이금기 조리법.",
    limits: "생선요리용 간장은 상품명으로 기록한다. 해당 이름에서 생선 성분을 따로 추정하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("twWiki26", "192행 garlic-coated stir-fried clams", ["clams","garlic"]),
      group("twBasilClams", "80–108행 해당 조리팀의 양념 및 토핑", [], [["basil","바질"],["chili pepper","고추"],["ginger","생강"],["seasoned soy sauce","조미간장"],["oyster sauce","굴소스"],["oil","기름"],["water","물"]]),
      group("twLkkOysterSauce", "지정 제품 80행", [], [["oyster extract","굴 추출물"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","clams"],["P008","core","garlic"]],
    unknown: "E005 P001 P002",
    presence: {"clams":"core","garlic":"core"}
  })
];
