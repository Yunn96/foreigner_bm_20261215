import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  sePyttProfileCheck: ["https://en.wikipedia.org/wiki/Pyttipanna","en","Definition128–131, cream alternative129","크림형의 존재를 재확인했다. 크림은 유제품 허용 E003의 충돌 근거가 아니며 별도의 고기·생선·달걀 근거는 보존한다.","Wikipedia contributors","2026-11-18"],
  seMashPot: ["https://svensktkott.se/recept/flsklgg-med-hemlagat-rotmos/","sv","Ingredienser, kokspad och rotmos","리크·월계수 잎·통 올스파이스를 돼지 정강이와 끓여 그 국물을 뿌리채소에 쓴다.","Svenskt Kött, Swedish meat-sector culinary organisation, own recipe","2026-11-17"],
  seFiskProd: ["https://www.abba.se/produkt/fiskbullar-i-hummersas/","sv","Fiskbullar i Hummersås, ingredienser","생선완자의 바닷가재 소스에 들어가는 천연향료의 구성 성분으로 마늘을 명시한다.","Abba / Orkla Foods Sverige, own fish-product declaration","2026-11-17"],
  seRaggFish: ["https://www.ica.se/recept/potatis-och-blomkalsraggmunk-med-varmrokt-lax-och-graslok-i-creme-fraiche-750450/","sv","Potatis- och blomkålsraggmunk, laxröra and substitution","감자·콜리플라워전 위에 온훈 연어·차이브 크림을 얹으며, 우유·버터·크렘프레슈를 무유 대체품으로 바꾸는 조리 지침이 있다.","ICA Sweden test kitchen","2026-11-17"],
  seCuisine: ["https://en.wikipedia.org/wiki/Swedish_cuisine","en","Husmanskost, traditional dishes table","스웨덴 음식표의 콩·돼지고기, 생선 완자, 팬케이크, 연어, 소시지, 양배추말이와 수프를 개별 행과 대조했다.","Wikipedia contributors","2026-11-16"],
  sePea: ["https://sv.wikipedia.org/wiki/%C3%84rtsoppa","sv","Ingredienser, gröna och vegetariska varianter, tradition","노란 완두콩·양파·돼지고기 삶은 물을 쓰는 형태와 돼지고기·육수를 생략하는 채식형.","Wikipedia contributors","2026-11-16"],
  seBall: ["https://sv.wikipedia.org/wiki/K%C3%B6ttbullar","sv","Sverige, meat types and specific Wretman recipe","지역별 쇠고기·돼지고기 비중, 닭·송아지·사냥고기와 고기 없는 미트볼형, 크림·달걀·빵가루.","Wikipedia contributors","2026-11-16"],
  seWorldBall: ["https://en.wikipedia.org/wiki/Meatball","en","Europe, Sweden and Finland, named accompaniments","스웨덴·핀란드형의 다진 고기, 불린 빵가루, 양파, 그레이비와 감자 곁들임.","Wikipedia contributors","2026-11-16"],
  seSt: ["https://sv.wikipedia.org/wiki/Korv_Stroganoff","sv","Swedish sausage stroganoff, ingredients and serving","팔루코르브를 양파·토마토퓌레·크림과 익히고 쌀 또는 감자로 낸다.","Wikipedia contributors","2026-11-16"],
  seFal: ["https://sv.wikipedia.org/wiki/Falukorv","sv","Ingredienser","팔루코르브에는 쇠고기·돼지고기·말고기 등 육종 대안과 지방·감자전분·양파가 있다.","Wikipedia contributors","2026-11-16"],
  seMash: ["https://sv.wikipedia.org/wiki/Rotmos","sv","Ingredienser, tillagning och servering","스웨덴 뿌리채소 으깬 요리와 돼지 정강이 및 그 육수.","Wikipedia contributors","2026-11-16"],
  seFisk: ["https://sv.wikipedia.org/wiki/Fiskbullar","sv","Svenska fiskbullar, fiskfärs och såser","대구·해덕·사이테를 우유와 전분에 섞는 완자, 딜·바닷가재 등 소스.","Wikipedia contributors","2026-11-16"],
  sePalt: ["https://sv.wikipedia.org/wiki/Palt","sv","Palt i Norrland, flatpalt, kams och servering","돼지고기 소와 소 없는 형태, 곡물가루 대안 및 버터·유청 치즈 곁들임.","Wikipedia contributors","2026-11-16"],
  sePaltEn: ["https://en.wikipedia.org/wiki/Palt","en","Blodpalt and pitepalt","지역별 감자·곡물 경단과 순록 또는 소·돼지 피를 사용하는 혈액 경단의 차이.","Wikipedia contributors","2026-11-17"],
  seRag: ["https://sv.wikipedia.org/wiki/Raggmunk","sv","Smet, ägg alternativt, servering och rårakor","우유·밀가루 반죽에 간 감자와 선택 달걀, 돼지고기와 링곤베리 곁들임.","Wikipedia contributors","2026-11-16"],
  sePytt: ["https://en.wikipedia.org/wiki/Pyttipanna","en","Preparation, Nordic countries and variants","스웨덴·핀란드에 유통되는 볶음. 고기 없는 형태, 볶은 뒤 넣는 크림과 계란·비트 고명.","Wikipedia contributors","2026-11-16"],
  sePyttSv: ["https://sv.wikipedia.org/wiki/Pyttipanna","sv","Pyttipanna, ingredienser och varianter","감자·양파·고기, 선택 우스터소스와 전통 서빙의 생노른자 또는 프라이.","Wikipedia contributors","2026-11-16"],
  seKal: ["https://sv.wikipedia.org/wiki/Kalops","sv","Definition, vegetables and sides","쇠고기·양파·당근·올스파이스·월계수 잎 스튜.","Wikipedia contributors","2026-11-16"],
  seKrop: ["https://en.wikipedia.org/wiki/Kroppkaka","en","Regional fillings and serving","스몰란드와 욀란드 등의 감자 경단과 돼지고기·베이컨·장어·바닷새 소.","Wikipedia contributors","2026-11-16"],
  seBeans: ["https://sv.wikipedia.org/wiki/Bruna_b%C3%B6nor","sv","Bruna bönor med fläsk","식초·시럽·소금·전분을 넣은 갈색콩과 별도 구운 돼지고기.","Wikipedia contributors","2026-11-16"],
  sePan: ["https://sv.wikipedia.org/wiki/Fl%C3%A4skpannkaka","sv","Swedish oven pancake and the separately named French style","밀가루·달걀·우유와 염장·훈제 또는 생삼겹살을 굽는 스웨덴 팬케이크.","Wikipedia contributors","2026-11-16"],
  seFly: ["https://en.wikipedia.org/wiki/Flying_Jacob","en","Main ingredients, preparation and creation","닭고기·베이컨·크림·칠리소스·바나나·볶은 땅콩 캐서롤, 쌀과 샐러드 곁들임.","Wikipedia contributors","2026-11-16"],
  seIster: ["https://en.wikipedia.org/wiki/Isterband","en","Småland sausage, fermentation and traditional accompaniments","돼지고기·보릿쌀·감자 소시지와 딜크림 감자, 비트 절임.","Wikipedia contributors","2026-11-16"],
  seJans: ["https://en.wikipedia.org/wiki/Jansson's_temptation","en","Swedish and Finnish preparation and meaning of ansjovis","감자·양파·크림·스프랫. 작은 청어 대안과 핀란드명도 확인했다.","Wikipedia contributors","2026-11-16"],
  seDol: ["https://sv.wikipedia.org/wiki/K%C3%A5ldolmar","sv","Tillagning och tillbehör","양배추 잎에 다진 고기·쌀을 싸고 시럽과 익혀 소스·감자·링곤베리와 먹는다.","Wikipedia contributors","2026-11-16"],
  seShr: ["https://sv.wikipedia.org/wiki/R%C3%A4ksm%C3%B6rg%C3%A5s","sv","Pålägg och historik","새우 샌드위치에 흔히 더하는 달걀·마요네즈·캐비아·레몬과 달걀이 없던 초기형.","Wikipedia contributors","2026-11-16"],
  seKeb: ["https://en.wikipedia.org/wiki/Kebab_pizza","en","Swedish pizzerias, pizza toppings and vegan version","쇠고기·닭·세이탄·대두 대안과 발효유 소스·고추·감자, 시기별 스웨덴 업소 및 축구대표팀 배합.","Wikipedia contributors","2026-11-16"],
  seMay: ["https://en.wikipedia.org/wiki/Mayonnaise","en","Ingredients and alternatives","일반 마요네즈의 달걀노른자·기름·산성 성분과 달걀 없는 형태.","Wikipedia contributors","2026-11-17"],
  seStA: ["https://www.arla.se/recept/korv-stroganoff/","sv","Korv Stroganoff, potatismos and salad","버터·유채유에 볶아 크림을 넣고 우유·버터 감자와 토마토 샐러드를 곁들인다.","Arla Sweden test kitchen","2026-11-16"],
  seStV: ["https://www.anamma.eu/recept/vegansk-korv-stroganoff/","sv","Vegansk Korv Stroganoff, ingredients and method","현지 전문 조리팀의 대두 소시지와 식물성 크림·겨자 배합.","Anamma, Swedish food producer, own culinary recipe","2026-11-17"],
  seRagI: ["https://www.ica.se/recept/raggmunk-och-flask-676371/","sv","Raggmunk och fläsk","우유와 달걀 반죽을 버터에 구워 돼지고기와 낸다.","ICA Swedish test kitchen","2026-11-16"],
  seKalI: ["https://www.ica.se/recept/klassisk-kalops-632631/","sv","Klassisk kalops, till servering","송아지 육수·옥수수전분·버터와 기름, 절인 비트와 감자.","ICA Swedish test kitchen","2026-11-17"],
  seLaxI: ["https://www.ica.se/recept/inkokt-lax-715542/","sv","Inkokningslag, serving suggestions and egg-free adaptation","양파·식초·백후추·월계수·딜의 조리액과 따로 내는 딜 마요네즈.","ICA Swedish test kitchen","2026-11-16"],
  seLaxM: ["https://melanders.se/produkt/inkokt-lax-portion/","sv","Inkokt lax, ingredients of the salmon portion","조리 전문점의 양파·적양파·적포도주 식초·설탕 배합.","Melanders, Swedish fish specialist and restaurant, own recipe label","2026-11-16"],
  seJAlt: ["https://www.arla.se/artiklar/janssons-frestelse-utan-ansjovis-sa-gor-du/","sv","Substitutions and home pickling spice","청어·앤초비 대안과 절임용 향신료 배합.","Arla Sweden test kitchen","2026-11-16"],
  seJVeg: ["https://www.arla.se/recept/vegetarisk-jansson/","sv","Vegetarisk Jansson, layers and cream","생선을 넣지 않고 양파절임과 감자를 겹쳐 굽는 배합.","Arla Sweden test kitchen","2026-11-17"],
  seDolI: ["https://www.ica.se/recept/klassiska-kaldolmar-634365/","sv","Klassiska kåldolmar, filling, gravy and climate substitutions","간 고기·쌀·달걀·우유·양파, 송아지 육수 소스. 돼지고기나 대두 다짐육 대안.","ICA Swedish test kitchen","2026-11-16"],
  seKlimpI: ["https://www.ica.se/recept/kottsoppa-med-klimp-718228/","sv","Köttsoppa med klimp, beef soup, dumplings and adaptations","수프의 리크·쇠고기와 경단의 버터·우유·달걀·밀가루·파슬리·쓴아몬드를 확인했다.","ICA Swedish test kitchen","2026-11-16"]
};

export const foods=[
  makeFood({
    id: "WP5_EUX_027",
    name: "Ärtsoppa (Swedish yellow pea soup)",
    scope: "노란 완두콩·양파 수프. 돼지고기와 삶은 국물을 쓰는 형, 고기와 육수를 모두 빼는 채식형.",
    country: "스웨덴의 목요일 완두콩 수프. 핀란드의 녹색 완두콩 수프는 별도 음식으로 대조했다.",
    limits: "콩 수프라는 이름만으로 고기를 배제할 수 없다. 돼지고기를 건져도 그 육수를 그대로 쓰는 배합이 있다.",
    readDate: "2026-11-17",
    groups: [
      group("sePea", "노란 콩과 돼지 삶은 국물, 양파·허브와 겨자.", ["yellow peas","pork","onions","thyme","marjoram"], [["pork cooking broth","돼지고기 삶은 국물"],["pepper","후추"],["mustard","겨자"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P008","core","onions"]],
    unknown: "P002 P003",
    presence: {"pork":"variant_only","onions":"core"}
  }),
  makeFood({
    id: "WP5_EUX_028",
    name: "Köttbullar (Swedish meatballs)",
    scope: "스웨덴 미트볼·곁들임과 같은 음식명으로 부르는 고기 없는 조리형.",
    country: "스웨덴 남부에는 돼지고기, 북부에는 쇠고기 비중이 큰 배합이 문서에 나온다.",
    limits: "달걀·유제품·돼지고기는 레시피마다 다르다. 육즙 소스와 절인 오이는 곁들임이다.",
    readDate: "2026-11-17",
    groups: [
      group("seBall", "Sverige, 쇠고기·돼지고기 비율, 닭·야생육과 고기 없는 형태.", ["ground beef","ground pork","eggs","breadcrumbs","onions"], [["ground chicken","다진 닭고기"],["veal","송아지고기"],["game meat","야생 고기"],["cream","크림"]]),
      group("seWorldBall", "Sweden의 빵가루를 적시는 재료와 서빙.", ["milk"], [["salt","소금"],["white pepper","백후추"],["allspice","올스파이스"],["gravy","그레이비"],["potatoes","감자"],["lingonberry jam","링곤베리 잼"],["pickled cucumber","오이절임"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","ground beef"],["P001","possible","ground pork"],["P008","possible","onions"]],
    unknown: "P003",
    presence: {"ground beef":"variant_only","ground pork":"variant_only","eggs":"typical","milk":"typical","onions":"typical"}
  }),
  makeFood({
    id: "WP5_EUX_029",
    name: "Korv Stroganoff",
    scope: "팔루코르브로 만드는 크림·토마토 스튜와 대두 소시지·식물성 크림형.",
    country: "스웨덴 음식 목록과 현지 조리 문서에서 같은 음식명을 확인했다.",
    limits: "육류 소시지의 동물 종은 제품에 따라 다르다. 스웨덴 조리팀의 비건형은 별도로 기록했다.",
    readDate: "2026-11-17",
    groups: [
      group("seCuisine", "Korv Stroganoff 행의 소시지와 소스.", ["sausage","creamy tomato sauce"]),
      group("seSt", "볶은 양파·소스와 쌀·감자 곁들임.", [], [["falukorv","팔루코르브"],["tomato purée","토마토퓌레"],["wheat flour","밀가루"],["Dijon mustard","디종겨자"],["cream","크림"],["sour cream","사워크림"],["rice","쌀밥"],["potatoes","감자"],["green salad","그린샐러드"]]),
      group("seFal", "팔루코르브의 육종 대안과 부재료.", [], [["beef (falukorv)","쇠고기(팔루코르브)"],["pork (falukorv)","돼지고기(팔루코르브)"],["horse meat (falukorv)","말고기(팔루코르브)"],["potato starch","감자전분"]]),
      group("seStA", "아를라의 볶는 기름과 곁들임.", [], [["butter","버터"],["rapeseed oil","유채유"],["milk (mash)","우유(으깬 감자)"],["tomatoes","토마토"],["salt","소금"],["black pepper","후추"]]),
      group("seStV", "아남마가 명시한 대두 소시지·식물성 크림형.", [], [["soy sausage","대두 소시지"],["plant-based cream","식물성 크림"],["sweet mustard","단맛 겨자"],["parsley","파슬리"]]),
      group("seSt", "기본 설명과 두 조리형에 공통인 다진 양파.", [], [["onion","양파"]], "core")
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef (falukorv)"],["P001","possible","pork (falukorv)"],["P008","core","onion"]],
    unknown: "P003",
    presence: {"sausage":"typical"}
  }),
  makeFood({
    id: "WP7_EU_001",
    name: "Rotmos med fläsk",
    scope: "으깬 뿌리채소와 염장 돼지고기를 한 접시에 내는 로트모스 메드 플레스크.",
    country: "스웨덴 음식 목록과 현지 조리 문서에서 같은 음식명을 확인했다.",
    limits: "감자 퓌레의 일반 조리법을 대입하지 않았다. 돼지 정강이를 삶은 국물로 농도를 맞출 수 있다. 별도 생선 로트모스를 돼지고기 접시와 합치지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("seCuisine", "Rotmos med fläsk 행의 채소와 돼지고기.", ["pork","potato","carrot","rutabaga"]),
      group("seMash", "스웨덴 로트모스 조리·서빙.", [], [["salted pork shank","염장 돼지 정강이"],["pork broth","돼지고기 육수"],["celeriac","뿌리셀러리"],["parsnip","파스닙"],["water","물"],["salt","소금"],["white pepper","백후추"],["ginger","생강"],["mustard","겨자"]]),
      group("seMashPot", "돼지 정강이 육수에 들어가는 리크·향신료.", [], [["leek","리크"],["bay leaf","월계수 잎"],["allspice","올스파이스"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P008","possible","leek"]],
    unknown: "P002 P003"
  }),
  makeFood({
    id: "WP7_EU_002",
    name: "Fiskbullar",
    scope: "흰살생선 살을 갈아 만든 스웨덴 생선 완자. 통조림 소스 변형을 포함한다.",
    country: "스웨덴 음식 목록과 현지 조리 문서에서 같은 음식명을 확인했다.",
    limits: "바닷가재 소스와 해산물 소스는 선택이다. 부재료를 알 수 없는 국물의 육종은 보류했다. 아시아식 어묵 배합은 별개다.",
    readDate: "2026-11-17",
    groups: [
      group("seFisk", "Svenska fiskbullar에서 갈아 쓴 생선·전분·우유·소스를 직접 열거한다.", ["fish"], [["cod","대구"],["haddock","해덕"],["saithe","사이테"],["milk","우유"],["potato starch","감자전분"],["brine","소금물"],["spices","향신료"],["dill sauce","딜 소스"],["lobster sauce","바닷가재 소스"],["shellfish sauce","갑각류·조개류 소스"],["lemon sauce","레몬 소스"],["broth (unspecified)","육종 미상 국물"],["potatoes","감자"],["rice","쌀밥"],["pasta","파스타"]]),
      group("seFiskProd", "스웨덴 제조사 바닷가재 소스의 마늘과 명시된 조미 재료.", [], [["garlic","마늘"],["lobster meat","바닷가재 살"],["tomato purée","토마토퓌레"],["paprika","파프리카"],["nutmeg","육두구"],["cream","크림"],["rapeseed oil","유채유"],["cornstarch","옥수수전분"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish"],["E005 P001 P002","unknown","broth (unspecified)"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP7_EU_003",
    name: "Palt",
    scope: "스웨덴 북부 감자 경단 팔트의 돼지고기·소시지 소, 속 없는 플라트팔트와 블로드팔트.",
    country: "피테오의 보리·밀가루형과 베스테르보텐의 호밀형을 구분했다.",
    limits: "혈액을 쓰는 블로드팔트는 별도 변형이다. 쇠고기 판정은 혈액으로 추론하지 않고 문헌에 낱개로 명명된 팔루코르브의 쇠고기 배합 가능성을 썼다.",
    readDate: "2026-11-17",
    groups: [
      group("sePalt", "Norrland의 속과 가루 대안, 곁들임.", ["potato","meat"], [["salted pork","염장 돼지고기"],["falukorv","팔루코르브"],["hot dog sausage","핫도그용 소시지"],["barley flour","보리가루"],["wheat flour","밀가루"],["rye flour","호밀가루"],["butter","버터"],["lingonberry jam","링곤베리 잼"],["whey cheese","유청 치즈"],["salt","소금"],["water","물"],["syrup","시럽"]]),
      group("seFal", "팔루코르브 소를 쓰는 팔트에 한정한 소시지 구성.", [], [["beef (falukorv)","쇠고기(팔루코르브)"],["onion (falukorv)","양파(팔루코르브)"]]),
      group("sePaltEn", "Blodpalt의 혈액은 지역에 따라 달라진다.", [], [["cattle blood","소 피"],["pig blood","돼지 피"],["reindeer blood","순록 피"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","salted pork"],["P002","possible","beef (falukorv)"],["P008","possible","onion (falukorv)"]],
    unknown: "P003",
    presence: {"meat":"variant_only"}
  }),
  makeFood({
    id: "WP7_EU_004",
    name: "Raggmunk",
    scope: "간 감자·가루·우유 반죽으로 굽는 라그뭉크와 흔한 돼지고기 곁들임.",
    country: "스웨덴 외스테르예틀란드 향토 음식으로 명시된다.",
    limits: "달걀은 선택이며 돼지고기는 접시 옆에 내거나 오븐형에 얹는다. 반죽이 다른 감자전 뢰라코르는 별개다.",
    readDate: "2026-11-17",
    groups: [
      group("seRag", "도입부의 감자전, 반죽 및 서빙.", ["potato"], [["flour","가루"],["eggs","달걀"],["fried pork","구운 돼지고기"],["lingonberry jam","링곤베리 잼"]]),
      group("seRag", "해당 라그뭉크 반죽에 명시된 우유.", [], [["milk","우유"]]),
      group("seRagI", "ICA 조리팀의 밀가루·달걀 반죽과 버터 굽기.", [], [["wheat flour","밀가루"],["sugar","설탕"],["salt","소금"],["white pepper","백후추"],["butter","버터"]]),
      group("seRaggFish", "콜리플라워를 더한 감자전과 따로 얹는 연어·차이브 크림, 유제품 대체안.", [], [["cauliflower","콜리플라워"],["hot-smoked salmon","온훈 연어"],["chives","차이브"],["crème fraîche","크렘프레슈"],["lemon","레몬"],["salad","샐러드"],["milk-protein-free replacements","우유 단백질 무함유 대체품"]])
    ],
    predicates: [["E001 E004","possible","milk"],["E002 E003 E005 P001","possible","fried pork"],["P008","possible","chives"],["P003","possible","hot-smoked salmon"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP7_EU_005",
    name: "Pyttipanna",
    scope: "스웨덴·핀란드식 감자·양파 볶음. 남은 고기·생선 또는 채식형과 고명.",
    country: "스웨덴의 피티판나와 핀란드 피튀판누로 명시되어 있다.",
    limits: "기존 제외·보류를 보존하면서 E003 근거의 크림 연결만 삭제하고 이전 결정 전체를 이력에 남긴다. E003은 유제품을 허용한다. 고기·생선·크림·달걀은 모든 접시의 고정 재료가 아니다.",
    readDate: "2026-11-17",
    groups: [
      group("seCuisine", "Pyttipanna 행에서 명시한 연어 대안·베이컨.", ["bacon","salmon"]),
      group("sePyttSv", "다진 고기·양파와 소스 예시.", ["onion","meat","sausages","beef"], [["Worcestershire sauce","우스터소스"],["raw egg yolk","생 달걀노른자"],["HP sauce","HP 소스"],["parsley","파슬리"]]),
      group("sePytt", "Nordic versions, cooking and sides.", ["potato","fried egg","cream"], [["ham","햄"],["meatballs","미트볼"],["pickled beetroot","비트절임"],["pickled gherkin","오이절임"],["capers","케이퍼"],["ketchup","케첩"],["brown sauce","브라운소스"]])
    ],
    predicates: [["E001","possible","beef","salmon","fried egg","cream"],["E003","possible","beef","salmon","fried egg"],["E002","possible","beef","salmon"],["E004","possible","beef","salmon","cream"],["E005","possible","beef","bacon"],["P001","possible","bacon"],["P002","possible","beef"],["P003","possible","salmon"],["P008","core","onion"]],
    unknown: "",
    presence: {"onion":"core"},
    refs: ["sePyttProfileCheck"],
    reAdjudications: {"E003":{"expected":{"id":"R37_WP7_EU_005_E003","kind":"possible","ingredientIds":["WP7_EU_005_C_R37B_001","WP7_EU_005_C_R37B_002","WP7_EU_005_C_R37B_003","WP7_EU_005_C_R37B_004"]},"kind":"possible","mode":"remove_permitted_product_proof","targetIngredientIds":["WP7_EU_005_C_R37B_001","WP7_EU_005_C_R37B_002","WP7_EU_005_C_R37B_003"],"reason":"E003은 달걀을 제외하지만 유제품을 허용한다. 원문에 확인된 크림은 이 옵션의 충돌 근거가 아니므로 해당 증거만 빼고 소고기·연어·달걀 가능 충돌과 보류를 보존한다.","sourceKeys":["sePyttProfileCheck"]}}
  }),
  makeFood({
    id: "WP7_EU_006",
    name: "Kalops",
    scope: "쇠고기와 양파·올스파이스를 오래 끓이는 스웨덴 칼롭스.",
    country: "스웨덴 음식 목록과 현지 조리 문서에서 같은 음식명을 확인했다.",
    limits: "고기라는 기존 표기를 쇠고기로 좁힐 근거를 확인했다. 버터·송아지 육수·전분은 스웨덴 조리팀이 사용한 배합이다.",
    readDate: "2026-11-17",
    groups: [
      group("seCuisine", "Kalops 행의 고기·양파.", ["meat","onion"]),
      group("seKal", "이름이 일치하는 쇠고기 스튜.", [], [["beef","쇠고기"]], "core"),
      group("seKal", "당근·향신료 및 스튜 옆의 감자·비트.", [], [["carrot","당근"],["allspice","올스파이스"],["bay leaf","월계수 잎"],["potato","감자"],["pickled beetroot","비트절임"]]),
      group("seKalI", "ICA의 쇠고기 조리표.", [], [["butter","버터"],["oil","기름"],["water","물"],["veal stock","송아지 육수"],["corn starch","옥수수전분"],["salt","소금"],["pepper","후추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P008","core","onion"]],
    unknown: "P001 P003",
    presence: {"onion":"core"}
  }),
  makeFood({
    id: "WP7_EU_007",
    name: "Kroppkakor",
    scope: "감자 반죽의 남부 스웨덴 경단. 돼지고기 소와 지역별 장어·바닷새 소.",
    country: "스몰란드·욀란드·블레킹에의 지역형을 확인했다.",
    limits: "나열된 소를 한 경단에 합치지 않았다. 버터·크림·링곤베리 잼은 곁들임이다.",
    readDate: "2026-11-17",
    groups: [
      group("seKrop", "지역별 소, 반죽의 밀가루·소금·양파, 서빙.", ["potato","onion","pork"], [["wheat flour","밀가루"],["salt","소금"],["minced meat","다진 고기(육종 미상)"],["bacon","베이컨"],["eel (regional filling)","장어(지역 소)"],["seabird (regional filling)","바닷새(지역 소)"],["butter","버터"],["heavy cream","진한 크림"],["lingonberry jam","링곤베리 잼"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P003","possible","eel (regional filling)"],["P008","possible","onion"],["P002","unknown","minced meat"]],
    unknown: "",
    presence: {"pork":"variant_only","onion":"typical"}
  }),
  makeFood({
    id: "WP7_EU_118",
    name: "Bruna bönor och fläsk",
    scope: "시럽·식초로 간한 갈색콩과 구운 돼지고기를 함께 내는 접시.",
    country: "스웨덴 음식 목록과 현지 조리 문서에서 같은 음식명을 확인했다.",
    limits: "이 음식명에는 돼지고기가 포함된다. 별도로 판매하는 갈색콩 통조림에는 같은 판정을 적용하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("seBeans", "스웨덴 bruna bönor med fläsk의 절임 돼지고기와 새콤달콤한 콩.", ["beans","pork"], [["water","물"],["salt","소금"],["potato starch","감자전분"],["spirit vinegar","양조 식초"],["syrup","시럽"],["salted pork belly","염장 돼지 삼겹살"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"]],
    unknown: "P002 P003 P008"
  }),
  makeFood({
    id: "WP7_EU_119",
    name: "Fläskpannkaka",
    scope: "달걀·우유·밀가루 반죽에 돼지고기를 넣어 오븐에 굽는 스웨덴 팬케이크.",
    country: "스웨덴 음식 목록과 현지 조리 문서에서 같은 음식명을 확인했다.",
    limits: "염장·훈제·생삼겹살은 대안이다. 위키백과가 프랑스식이라고 명시한 양파·마늘형은 이 스웨덴 접시에 전용하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("sePan", "스웨덴 반죽과 돼지고기, 전통 서빙.", ["pork"], [["eggs","달걀"],["milk","우유"],["wheat flour","밀가루"],["salt","소금"]], "core"),
      group("sePan", "삼겹살 형태 및 곁들임.", [], [["salted pork belly","염장 삼겹살"],["smoked pork belly","훈제 삼겹살"],["lingonberry jam","링곤베리 잼"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"]],
    unknown: "P002 P003 P008"
  })
];
