import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  dkOpen: ["https://en.wikipedia.org/wiki/Sm%C3%B8rrebr%C3%B8d","en","Toppings and named combinations","덴마크의 호밀빵과 버터, 생선·고기·치즈·달걀 등 다양한 토핑. 수의사의 야식에는 염장 쇠고기와 고기 젤리가 들어간다.","Wikipedia contributors","2026-11-17"],
  dkCook: ["https://en.wikipedia.org/wiki/Danish_cuisine","en","Lunch, fish buffet, beef and meat dishes","일반 점심 오픈샌드위치, 식초에 재운 청어튀김, 소 둔부살 구이의 현지 사용과 식사 맥락.","Wikipedia contributors","2026-11-17"],
  dkFric: ["https://en.wikipedia.org/wiki/Frikadelle","en","Denmark","고기 배합, 우유나 물, 빵가루·귀리·밀가루, 돼지·소 지방 또는 식물유에 부치는 덴마크식 완자.","Wikipedia contributors","2026-11-17"],
  dkHak: ["https://da.wikipedia.org/wiki/Hakkeb%C3%B8f","da","Tilberedning og tilbehør","쇠고기패티와 볶은 양파·갈색소스·감자, 절인 채소.","Wikipedia contributors","2026-11-17"],
  dkStarD: ["https://da.wikipedia.org/wiki/Stjerneskud_(sm%C3%B8rrebr%C3%B8d)","da","Rødspættefileter og pynt","흰빵 위에 튀긴 가자미와 찐 가자미, 새우·캐비아·채소를 얹는다.","Wikipedia contributors","2026-11-17"],
  dkNatD: ["https://da.wikipedia.org/wiki/Dyrl%C3%A6gens_natmad","da","Sammensætning og den oprindelige udgave","호밀빵·버터 또는 지방·간 파테·염장육·젤리, 초기형은 양파·초록 고명 없이 제공했다.","Wikipedia contributors","2026-11-17"],
  dkLiver: ["https://da.wikipedia.org/wiki/Leverpostej","da","Hovedingredienser","주로 돼지 간, 송아지와 가금류의 간을 사용하기도 한다.","Wikipedia contributors","2026-11-17"],
  dkHashKitchen: ["https://www.arla.dk/opskrifter/hakkeboffer-med-blode-log/","da","Brun sauce and fresh sides","양파 볶은 물·크림·간장 소스와 완두·사과 샐러드.","Arla Denmark test kitchen","2026-11-17"],
  dkHerringKitchen: ["https://www.arla.dk/opskrifter/stegte-sild-i-eddike/","da","Frying, pickling and garnish","겨자·딜과 호밀가루를 입혀 버터에 지지고 양파·당근·갈색설탕 식초액에 담근다.","Arla Denmark test kitchen","2026-11-17"],
  dkCulKitchen: ["https://www.arla.dk/opskrifter/culottesteg/","da","Roasting and serving","소금·후추·버터로 굽는 조리팀의 기본 레시피.","Arla Denmark test kitchen","2026-11-17"],
  dkStarKitchen: ["https://www.arla.dk/opskrifter/stjerneskud/","da","Fish, dressing and assembly","빵가루·밀가루·달걀로 생선을 튀겨 새우·연어알·채소·크렘프레슈 드레싱과 먹는다.","Arla Denmark test kitchen","2026-11-17"],
  dkHerringB: ["https://www.danishcrown.com/da-dk/opskrifter/stegte-sild-med-sproedstegt-bacon/","da","Stegte sild med sprødstegt bacon","청어에 베이컨·훈제치즈·겨자·양파를 채우고 메추리알 노른자와 케이퍼 열매를 올린다.","Danish Crown culinary team, own recipe","2026-11-17"],
  dkCulGar: ["https://voresmad.dk/opskrifter/culottesteg-med-floedekartofler-og-ovnbagte-tomater/","da","Roast and gratin ingredients","고기에 마늘·타임을 얹어 굽고 크림·치즈·우유 감자 그라탱과 토마토를 곁들인다.","Landbrug & Fødevarer, Danish Agriculture & Food Council culinary program","2026-11-17"],
  dkStarGar: ["https://skagenfood.dk/da-dk/opskrifter/klassisk-stjerneskud-med-roedspaettefilet-rejer-og-asparges-3474","da","Dressing, named recipe by Christina Ovesen","마늘·마요네즈·크렘프레슈·파프리카·토마토·레몬 드레싱.","Skagenfood Danish fish kitchen, recipe by Christina Ovesen","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP5_EUX_033",
    name: "Smørrebrød (Danish open sandwich)",
    scope: "덴마크식 오픈샌드위치의 토핑 조합",
    country: "덴마크 음식 문서에서 평소 점심 및 차려내는 식사 형태를 확인했다.",
    limits: "밀빵을 쓰는 토핑도 있다. 한 판의 여러 토핑이 빵 한 조각에 모두 올라가는 것으로 처리하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("dkOpen", "토핑 표의 고기·생선·채소·서빙별 대안.", ["rye bread","butter","cold cuts","fish","cheese","hard-boiled egg"], [["pork liver pâté","돼지간 파테"],["roast beef","로스트비프"],["onion","양파"],["pickled herring","절인 청어"],["smoked salmon","훈제 연어"],["shrimp","새우"],["white bread","흰빵"],["horseradish","서양고추냉이"],["mayonnaise","마요네즈"],["remoulade","레물라드"],["cucumber","오이"],["tomato","토마토"],["lemon","레몬"],["fish roe","어란"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","roast beef"],["P001","possible","pork liver pâté"],["P003","possible","fish"],["P008","possible","onion"]],
    unknown: "",
    refs: ["dkCook"]
  }),
  makeFood({
    id: "WP5_EUX_034",
    name: "Frikadeller (Danish meat form)",
    scope: "덴마크의 다진 고기 프리카델레",
    country: "덴마크 지역 단락과 덴마크 음식 문서의 고기완자 항목을 대조했다.",
    limits: "콩·생선으로 따로 부르는 완자와 구별했다. 고기의 축종, 튀김 지방, 우유·물과 곡물 결합재는 대안이다.",
    readDate: "2026-11-17",
    groups: [
      group("dkFric", "덴마크의 고기·양파·결합재, 조리 지방과 곁들임.", ["ground meat","onions","eggs","milk","bread crumbs","oatmeal","flour"], [["veal","송아지고기"],["pork","돼지고기"],["beef","쇠고기"],["water","물"],["salt","소금"],["pepper","후추"],["pork fat","돼지기름"],["beef fat","쇠기름"],["butter","버터"],["margarine","마가린"],["vegetable oil","식물성 기름"],["potato salad","감자샐러드"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","ground meat"],["P008","possible","onions"],["P001","possible","pork"],["P002","possible","beef"]],
    unknown: "P003",
    presence: {"ground meat":"core"},
    refs: ["dkCook"]
  }),
  makeFood({
    id: "WP5_EUX_035",
    name: "Hakkebøf",
    scope: "동그랗게 빚은 쇠고기 패티 하케뵈프",
    country: "덴마크어 문서의 전통 음식 설명과 현지 조리팀의 양파 곁들임형을 확인했다.",
    limits: "양파·갈색소스는 패티와 분리해 낸다. 소스의 육수 종류를 간장·크림 조리법에서 일반화하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("dkHak", "팬 또는 그릴 조리, 전통 곁들임과 절임.", ["ground beef","onions","brown sauce","potatoes"], [["salt","소금"],["pepper","후추"],["pickled cucumber","오이 피클"],["pickled beetroot","절인 비트"],["red cabbage","적양배추"],["jam","잼"]]),
      group("dkHashKitchen", "조리팀의 갈색소스와 사과·완두 샐러드.", [], [["butter","버터"],["cooking cream","조리용 크림"],["soy sauce","간장"],["sauce thickener","소스 농후제"],["gravy browning","그레이비 색소"],["apples","사과"],["peas","완두"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","ground beef"],["P008","possible","onions"]],
    unknown: "P001 P003",
    presence: {"ground beef":"core"}
  }),
  makeFood({
    id: "WP7_EU_135",
    name: "Stegte sild",
    scope: "덴마크의 청어튀김과 식초 양념 또는 베이컨 소를 쓰는 서빙",
    country: "덴마크 음식 문서의 찬 뷔페와 덴마크 조리기관의 점심·저녁용 조리법을 확인했다.",
    limits: "청어는 필수다. 덴마크크라운 조리법의 베이컨·치즈·메추리알과 아를라의 식초 양념을 구분했다.",
    readDate: "2026-11-17",
    groups: [
      group("dkCook", "덴마크의 청어튀김과 호밀가루·식초액.", ["herring"], [["rye flour","호밀가루"],["vinegar","식초"]]),
      group("dkHerringKitchen", "튀김옷 속 양념과 식초에 절이는 채소, 서빙.", [], [["onion","양파"],["Dijon mustard","디종겨자"],["dill","딜"],["butter","버터"],["salt","소금"],["black pepper","흑후추"],["brown sugar","흑설탕"],["carrot","당근"],["bay leaf","월계수 잎"],["rye bread","호밀빵"]]),
      group("dkHerringB", "속을 채운 뒤 얹는 덴마크 현지 조리형.", [], [["bacon","베이컨"],["smoked cheese","훈제 치즈"],["quail egg yolk","메추리알 노른자"],["caper berries","케이퍼 열매"],["red onion","적양파"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","herring"],["E005 P001","possible","bacon"],["P008","possible","onion"]],
    unknown: "P002",
    presence: {"herring":"core"}
  }),
  makeFood({
    id: "WP7_EU_136",
    name: "Culottesteg",
    scope: "덴마크의 소 둔부살 오븐 구이",
    country: "덴마크 요리 문서에서 손님상 메뉴로 설명한다. 현지 조리기관 두 곳의 소 둔부살 조리법을 확인했다.",
    limits: "돼지고기에 별도 축종을 붙인 이름과 구별한다. 마늘은 한 조리법에서 고기 위에 직접 올리고 다른 조리법에는 없다.",
    readDate: "2026-11-17",
    groups: [
      group("dkCook", "손님상에 내는 쇠고기 둔부살 구이.", ["beef"]),
      group("dkCulKitchen", "기본형의 고기 표면 양념과 굽는 지방.", [], [["butter","버터"],["salt","소금"],["black pepper","흑후추"]]),
      group("dkCulGar", "고기에 올리는 마늘·타임, 토마토와 감자 그라탱 곁들임.", [], [["garlic","마늘"],["thyme","타임"],["potatoes","감자"],["tomatoes","토마토"],["milk","우유"],["cream","크림"],["cheese","치즈"],["nutmeg","육두구"],["bay leaf","월계수 잎"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P008","possible","garlic"]],
    unknown: "P001 P003",
    presence: {"beef":"core"}
  }),
  makeFood({
    id: "WP7_EU_137",
    name: "Stjerneskud",
    scope: "스티에르네스쿠드 생선 오픈샌드위치",
    country: "덴마크어 음식 항목과 덴마크 수산 조리팀의 같은 이름 조리법을 대조했다.",
    limits: "가자미가 기본이며 새우·캐비아·연어는 고명이다. 마늘 드레싱은 특정 서빙에서 확인했다.",
    readDate: "2026-11-17",
    groups: [
      group("dkStarD", "튀긴·찐 가자미와 흰빵, 장식 재료.", ["bread","fish","shrimp"], [["plaice","가자미"],["asparagus","아스파라거스"],["caviar","어란"],["salmon","연어"],["lemon","레몬"]]),
      group("dkStarGar", "별도 드레싱.", ["mayonnaise"], [["garlic","마늘"],["paprika","파프리카"]]),
      group("dkStarKitchen", "가자미 튀김옷, 드레싱과 고명.", [], [["breadcrumbs","빵가루"],["egg","달걀"],["wheat flour","밀가루"],["butter","버터"],["crème fraîche","크렘프레슈"],["ketchup","케첩"],["tomato purée","토마토퓌레"],["lettuce","양상추"],["salmon roe","연어알"],["cherry tomato","방울토마토"],["dill","딜"],["black pepper","흑후추"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish"],["P008","possible","garlic"]],
    unknown: "E005 P001 P002",
    presence: {"fish":"core"}
  }),
  makeFood({
    id: "WP7_EU_138",
    name: "Dyrlægens natmad",
    scope: "덴마크식 염장육·간 파테 오픈샌드위치",
    country: "코펜하겐의 스뫼레브뢰드 전문점 단골 수의사에게서 유래한 메뉴로 덴마크어 문서에 기록돼 있다.",
    limits: "현재 이름의 염장 쇠고기형을 대조했다. 돼지 간은 흔하지만 종은 달라질 수 있고 초기형에는 양파 고명이 없었다. 젤리의 배합은 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("dkNatD", "빵·파테·젤리와 양파를 뺀 초기형.", ["rye bread","liver pâté","meat jelly","onion"], [["butter","버터"],["fat spread","지방 스프레드"]]),
      group("dkOpen", "영문판의 해당 음식 행에 명시된 염장 쇠고기와 크레스.", ["beef"], [["garden cress","가든크레스"]]),
      group("dkLiver", "간 파테 자체의 흔한 돼지 간과 대안.", [], [["pork liver","돼지 간"],["veal liver","송아지 간"],["poultry liver","가금류 간"],["back fat","등지방"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P001","possible","pork liver"],["P008","possible","onion"]],
    unknown: "P003",
    presence: {"beef":"core"}
  })
];
