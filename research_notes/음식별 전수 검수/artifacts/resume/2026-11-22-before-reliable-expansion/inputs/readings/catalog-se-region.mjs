import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  seFlyI: ["https://www.ica.se/recept/flygande-jakob-med-kokosmjolk-blomkal-och-cashewnotter-716174/","sv","Buffé recipe 2013, ingredients, garnish and vegetarian substitution","코코넛밀크·마늘·콜리플라워·캐슈너트 배합과 닭 대신 넣는 채소 선택.","ICA Swedish test kitchen","2026-11-17"],
  seFlySv: ["https://sv.wikipedia.org/wiki/Flygande_Jacob","sv","Varianter","생선형·채식형·훈제 돼지고기형에는 구별되는 이름이 있다.","Wikipedia contributors","2026-11-17"],
  seIProd: ["https://andersson-tillman.se/produkt/smalandsk-isterband/","sv","Småländska isterband, Ingredienser","제조사가 쇠고기·돼지고기·양파·보릿쌀·감자·올스파이스·백후추를 함께 기재한다.","Andersson & Tillman, Swedish sausage maker, own product recipe","2026-11-17"],
  seJPlant: ["https://www.ica.se/recept/vegansk-janssons-frestelse-722919/","sv","Ingredienser and steps, vegan Jansson","귀리 크림·귀리음료·케이퍼·해바라기씨·무유 마가린으로 만든 조리형.","ICA Swedish test kitchen","2026-11-17"],
  seSoupStock: ["https://svensktkott.se/recept/kttsoppa-med-klimp/","sv","Köttsoppa med klimp, Ingredienser and Till servering","뼈 붙은 쇠고기·양파·리크·뿌리채소와 달걀·밀가루 경단.","Svenskt Kött, Swedish meat-sector culinary organisation, own recipe","2026-11-17"],
  seMoose: ["https://svenskjakt.se/uncategorized/algkottsoppa-med-klimp/","sv","Älgköttsoppa med klimp, ingredients and method","스웨덴 수렵협회 발행 잡지의 조리란은 말코손바닥사슴 고기와 수렵육 육수로 구분한다.","Svenska Jägareförbundet, Svensk Jakt culinary column, own recipe","2026-11-17"],
  sePizP: ["https://pinoccio.se/meny","sv","Pizza, Kebabpizza, 125 kr, distinct from kebab plate","케밥피자에서 돼지고기 또는 쇠고기를 명시한다.","Pinocchio Restaurang & Pizzeria, Sweden, own kitchen menu","2026-11-17"],
  seBearn: ["https://en.wikipedia.org/wiki/B%C3%A9arnaise_sauce","en","Ingredients and flavorings","정제 버터·달걀노른자·에샬롯·백포도주 식초·후추·타라곤을 쓴 소스.","Wikipedia contributors","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP7_EU_120",
    name: "Flygande Jacob",
    scope: "닭·바나나 캐서롤 플뤼간데 야코브와 이름이 명시된 변형",
    country: "스웨덴 음식표와 스웨덴어 변형 설명에서 유래·서빙을 확인했다.",
    limits: "기본형의 베이컨·닭과 생선·채소 대체형을 구별한다. 칠리소스의 개별 상표 배합은 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("seFly", "기본 캐서롤과 따로 내는 밥·샐러드.", ["chicken","cream","chili sauce","banana","peanut","bacon"], [["rice","쌀밥"],["green salad","그린샐러드"]]),
      group("seFlySv", "별도 이름의 생선 대체형·훈제 돼지고기형.", [], [["fish","생선"],["smoked pork loin","훈제 돼지 등심"]]),
      group("seFlyI", "ICA 코코넛형과 채소 대안.", [], [["garlic","마늘"],["cauliflower","콜리플라워"],["coconut milk","코코넛밀크"],["mango chutney","망고 처트니"],["lime juice","라임즙"],["cashews","캐슈너트"],["curry powder","카레 가루"],["tomato purée","토마토퓌레"],["oil","기름"],["salt","소금"],["bell pepper","피망"],["carrot","당근"],["broccoli","브로콜리"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P001","possible","bacon"],["P003","possible","fish"],["P008","possible","garlic"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP7_EU_121",
    name: "Inkokt lax",
    scope: "식초와 양파 조리액에 익혀 차갑게 내는 연어",
    country: "스웨덴 음식표와 스웨덴 수산 조리점의 같은 메뉴를 대조했다.",
    limits: "딜 마요네즈와 감자는 곁들임이다. 업소에서 사용하는 마요네즈의 달걀 유무는 개별 확인 대상이다.",
    readDate: "2026-11-17",
    groups: [
      group("seCuisine", "재료를 넣는 조리액과 레몬·딜 마요네즈 서빙.", ["salmon","onion","carrot","vinegar","sugar"], [["water","물"],["salt","소금"],["lemon","레몬"],["dill","딜"],["mayonnaise","마요네즈"]]),
      group("seLaxI", "양파와 끓이는 조리액과 따로 먹는 감자.", [], [["white peppercorns","백후추"],["bay leaf","월계수 잎"],["potatoes","감자"]]),
      group("seLaxM", "조리점이 표기한 구체 배합.", [], [["red onion","적양파"],["red wine vinegar","적포도주 식초"]]),
      group("seMay", "마요네즈를 쓰는 서빙에서 일반 유화 재료.", [], [["egg yolk","달걀노른자"],["oil","기름"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","salmon"],["P008","core","onion"]],
    unknown: "E005 P001 P002",
    presence: {"salmon":"core","onion":"core"}
  }),
  makeFood({
    id: "WP7_EU_122",
    name: "Isterband meal",
    scope: "스몰란드식 이스테르반드 소시지 식사",
    country: "스웨덴 소시지 항목의 스몰란드형과 육가공 조리기관의 제품 배합을 대조했다.",
    limits: "돼지고기 기본. 쇠고기·양파는 명시된 제품 또는 곁들임에 따라 다르다.",
    readDate: "2026-11-17",
    groups: [
      group("seIster", "기본 소시지와 흔한 딜 감자·피클, 사진의 튀긴 양파.", ["pork","barley","potato"], [["creamed dill potatoes","딜 크림 감자"],["pickled beetroot","절인 비트"],["fried onion","튀긴 양파"],["pickled cucumber","오이 피클"]]),
      group("seIProd", "특정 제조사 소시지에 추가되는 재료.", [], [["beef","쇠고기"],["onion","양파"],["salt","소금"],["dextrose","포도당"],["souring culture","발효 종균"],["allspice","올스파이스"],["white pepper","백후추"],["sodium nitrite","아질산나트륨"],["ascorbic acid","아스코르브산"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P002","possible","beef"],["P008","possible","fried onion"]],
    unknown: "P003",
    presence: {"pork":"core"}
  }),
  makeFood({
    id: "WP7_EU_123",
    name: "Janssons frestelse",
    scope: "스웨덴·핀란드의 얀손 감자 캐서롤과 생선 없는 조리형",
    country: "같은 음식이 핀란드에서 janssoninkiusaus라는 이름으로도 흔하다고 음식 본문이 명시한다.",
    limits: "스웨덴 ansjovis는 보통 절인 스프랫이다. 앤초비·청어 대안과 채식·비건 배합의 크림 원료를 구분한다.",
    readDate: "2026-11-17",
    groups: [
      group("seJans", "두 나라의 기본 조리와 작은 청어 대안.", ["potato","onion","cream","sprat"], [["small herring","작은 청어"],["salt","소금"],["pepper","후추"]]),
      group("seJAlt", "현지 조리팀이 제시한 대체 생선.", [], [["anchovies","앤초비"]]),
      group("seJVeg", "절인 양파를 쓰는 유제품 포함 배합.", [], [["pickled onions","절인 양파"],["milk","우유"],["butter","버터"],["breadcrumbs","빵가루"],["bay leaf","월계수 잎"]]),
      group("seJPlant", "귀리 배합과 씨앗.", [], [["oat cream","귀리 크림"],["oat drink","귀리 음료"],["dairy-free margarine","무유 마가린"],["capers","케이퍼"],["sunflower seeds","해바라기씨"],["allspice","올스파이스"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","sprat"],["P008","core","onion"]],
    unknown: "E005 P001 P002",
    presence: {"onion":"core"}
  }),
  makeFood({
    id: "WP7_EU_124",
    name: "Kåldolmar",
    scope: "스웨덴식 양배추말이의 고기·쌀 소와 대두 다짐육 변형",
    country: "스웨덴어 조리 설명과 스웨덴 조리팀의 전통형·대체 재료를 확인했다.",
    limits: "포도잎 돌마와 구분했다. 대두 소를 선택해도 소스·버터·달걀까지 바뀐다는 근거는 없다.",
    readDate: "2026-11-17",
    groups: [
      group("seDol", "양배추 잎의 전통 쌀·고기 소, 곁들임.", ["cabbage"], [["minced meat","다진 고기"],["rice","쌀"],["salt","소금"],["pepper","후추"],["syrup","시럽"],["potatoes","감자"],["lingonberries","링곤베리"]]),
      group("seDolI", "ICA 소의 배합·갈색 소스·대안.", [], [["onion","양파"],["egg","달걀"],["milk","우유"],["butter","버터"],["beef mince","다진 쇠고기"],["pork mince","다진 돼지고기"],["soy mince","대두 다짐육"],["pea mince","완두 다짐육"],["veal stock","송아지 육수"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","minced meat"],["P001","possible","pork mince"],["P002","possible","beef mince"],["P008","possible","onion"]],
    unknown: "P003"
  }),
  makeFood({
    id: "WP7_EU_125",
    name: "Köttsoppa med klimp",
    scope: "스웨덴식 뿌리채소 고깃국과 클림프 경단",
    country: "스웨덴 음식표의 쇠고기형, 현지 육류 조리기관, 수렵협회 조리란의 별칭을 대조했다.",
    limits: "쇠고기형과 말코손바닥사슴형을 구분했다. 대체 우유·지방을 쓰는 사례와 경단을 통째로 생략하는 제공 방식은 별개다.",
    readDate: "2026-11-17",
    groups: [
      group("seCuisine", "쇠고기와 뿌리채소를 끓여 경단을 얹는 스웨덴식 고깃국.", ["beef","root vegetables"], [["meat in soup","국물용 고기"]], "core"),
      group("seKlimpI", "쇠고기 국물·경단과 선택 재료.", [], [["leek","리크"],["carrot","당근"],["rutabaga","루타바가"],["celeriac","뿌리셀러리"],["parsnip","파스닙"],["potatoes","감자"],["stock cubes","육수 큐브"],["soy sauce","간장"],["bay leaf","월계수 잎"],["salt","소금"],["butter","버터"],["wheat flour","밀가루"],["milk","우유"],["egg","달걀"],["parsley","파슬리"],["bitter almond","쓴아몬드"]]),
      group("seSoupStock", "뼈 붙은 쇠고기를 삶는 양파와 별도 서빙.", [], [["onion","양파"],["crispbread","바삭한 호밀빵"],["cheese","치즈"]]),
      group("seMoose", "별칭이 붙은 수렵육 국물과 경단 향신료.", [], [["moose meat","말코손바닥사슴 고기"],["game stock","수렵육 육수"],["thyme","타임"],["marjoram","마조람"],["allspice","올스파이스"],["white pepper","백후추"],["nutmeg","육두구"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","meat in soup"],["P002","possible","beef"],["P008","possible","leek"]],
    unknown: "P001 P003"
  }),
  makeFood({
    id: "WP7_EU_126",
    name: "Räksmörgås",
    scope: "스웨덴의 오픈 새우 샌드위치",
    country: "스웨덴어 원문에 1950년대 외레순 페리에서 시작해 현지 식당의 전채로 자리 잡은 이력이 있다.",
    limits: "새우는 기본이고 초기형은 달걀을 쓰지 않았다. 마요네즈와 캐비아 등은 선택 토핑이다.",
    readDate: "2026-11-17",
    groups: [
      group("seShr", "기본 새우와 빵, 흔한 달걀·소스 및 고명.", ["shrimp","egg","mayonnaise"], [["bread","빵"],["caviar","어란"],["lemon","레몬"]]),
      group("seCuisine", "흔히 올리는 채소와 딜.", [], [["lettuce","양상추"],["tomato","토마토"],["cucumber","오이"],["dill","딜"]]),
      group("seMay", "일반 마요네즈의 노른자와 기름.", [], [["egg yolk","달걀노른자"],["oil","기름"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","shrimp"]],
    unknown: "E005 P001 P002 P008",
    presence: {"shrimp":"core"}
  }),
  makeFood({
    id: "WP7_EU_127",
    name: "Kebabpizza",
    scope: "스웨덴 피자 가게의 케밥피자와 업소별 토핑",
    country: "스웨덴에서 성립한 이민자 음식이다. 스웨덴 도서관 소장 메뉴의 기록과 현지 피자 주방 메뉴를 대조했다.",
    limits: "돼지고기·쇠고기·닭과 식물성 케밥이 있다. 흰 소스·베아르네즈·치즈·감자튀김은 업소별로 달라진다.",
    readDate: "2026-11-17",
    groups: [
      group("seKeb", "스웨덴의 기본 토핑·역사적 메뉴·식물성 변형.", ["pizza","beef","chicken","seitan","soy kebab","onions","friggitelli","kebab sauce","yogurt","sour cream","spices","french fries","lettuce"], [["tomato sauce","토마토소스"],["cheese","치즈"],["bell pepper","피망"],["garlic sauce","마늘소스"],["mushrooms","버섯"],["béarnaise sauce","베아르네즈 소스"],["mozzarella","모차렐라"]]),
      group("seBearn", "초기 메뉴에 나온 베아르네즈를 쓴 경우의 재료.", [], [["clarified butter","정제 버터"],["egg yolk","달걀노른자"],["shallot","에샬롯"],["tarragon","타라곤"],["white wine vinegar","백포도주 식초"],["black pepper","흑후추"]]),
      group("sePizP", "현지 주방의 케밥피자 돼지고기·쇠고기 선택.", [], [["pork","돼지고기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef"],["P001","possible","pork"],["P008","possible","onions"]],
    unknown: "P003",
    promote: ["pizza","beef","chicken","seitan","soy kebab","onions","friggitelli","kebab sauce","yogurt","sour cream","spices","french fries","lettuce"]
  })
];
