import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  norC: ["https://en.wikipedia.org/wiki/Norwegian_cuisine","en","Daily meals, meats and fish dishes","도시락 오픈샌드위치, 양배추·양고기, 돼지 구이, 쌀 스튜, 감자·대구, 생선 지짐·수프, 미트볼의 명시된 노르웨이 조리형.","Wikipedia contributors","2026-11-17"],
  norSand: ["https://www.matprat.no/artikler/tema/snitter-og-smorbrod-til-alle-anledninger/","no","Snitter og smørbrød","로스트비프·돼지구이·새우·브리·햄과 스크램블드에그·달걀과 토마토 각각의 서빙.","MatPrat, Norwegian Information Office for Eggs and Meat, own culinary publication","2026-11-17"],
  norSandB: ["https://www.matprat.no/oppskrifter/gjester/snitter-med-roastbiff/","no","Snitter med roastbiff, steps","버터 바른 빵에 쇠고기·레물라드·오이 절임·적양파를 올린다.","MatPrat, Norwegian Information Office for Eggs and Meat, own culinary publication","2026-11-17"],
  norSandP: ["https://www.matprat.no/oppskrifter/gjester/snitter-med-skinkestek/","no","Snitter med skinkestek","돼지 구이·절인 양배추·적양파·자두·허브 곁들임.","MatPrat, Norwegian Information Office for Eggs and Meat, own culinary publication","2026-11-17"],
  norFar: ["https://en.wikipedia.org/wiki/F%C3%A5rik%C3%A5l","en","Norwegian national dish, preparation","뼈 붙은 양고기·양배추·통후추를 익혀 감자와 내며 밀가루는 선택이다.","Wikipedia contributors","2026-11-17"],
  norFarG: ["https://www.coop.no/oppskrifter/kjott/lam/faarikaal-med-hvitlok","no","Fårikål med hvitløk","에샬롯을 버터에 볶고 양배추 위에 마늘을 넣는 지역 유통사 조리팀의 변형.","Coop Extra Norway culinary team","2026-11-17"],
  norSoup: ["https://www.godfisk.no/oppskrifter/torsk/fiskesuppe-med-torsk-og-reker/","no","Fiskesuppe med torsk og reker","대구·새우·양파·감자·당근·육수와 채소 대안.","Godfisk, Norwegian Seafood Council, own culinary recipe","2026-11-17"],
  norSoupB: ["https://toms-matprat.no/oppskrift/fiskesuppe-med-bacon/","no","Fiskesuppe med bacon","생선 육수·크림·리크·베이컨을 쓰고 새우와 차이브를 고를 수 있다.","Toms Matprat, Norwegian catering kitchen, own recipe","2026-11-17"],
  norSoupOrg: ["https://toms-matprat.no/catering-info-og-menyer/","no","Catering info og menyer","레시피를 발행하는 조리팀의 직접 운영 케이터링 안내.","Toms Matprat, Norway","2026-11-17"],
  norPork: ["https://www.matprat.no/oppskrifter/tradisjon/klassisk-skinkestek-med-surkal/","no","Klassisk skinkestek med surkål","돼지구이·양파·마늘·체리, 양배추의 육수, 자두와 크림 그레이비를 구분했다.","MatPrat, Norwegian Information Office for Eggs and Meat, own culinary publication","2026-11-17"],
  norGilde: ["https://www.gilde.no/oppskrifter/klassisk-skinkestek","no","Brun saus, oksekraft eller kraften fra steken","돼지고기 구이의 갈색 소스에 소 육수 또는 고기에서 나온 육즙을 선택할 수 있다.","Gilde, Norwegian meat-producer test kitchen","2026-11-17"],
  norToro: ["https://www.toro.no/produkter/meksikansk-gryte/","no","Tilberedning og ingredienser","다짐육을 더하는 노르웨이 가정용 쌀·토마토 스튜 제품의 채소·콩·양념.","TORO Norwegian culinary producer, own recipe and declaration","2026-11-17"],
  norTveg: ["https://www.toro.no/slik-kan-du-erstatte-kjott/","no","Meksikansk vegetargryte med bønner og kikerter","같은 조리팀이 이 제품군의 채식형에는 콩·병아리콩을 쓴다고 명시한다.","TORO Norwegian culinary team","2026-11-17"],
  norGryP: ["https://www.rema.no/oppskrifter/kjottdeig/hverdagsgryte-med-kylling-svinekjottdeig/","no","Hverdagsgryte med kylling-/svinekjøttdeig","돼지 또는 닭 다짐육과 토마토·채소 조림을 쌀과 내는 노르웨이 주방 조리법.","REMA 1000 Norway test kitchen","2026-11-17"],
  norCod: ["https://www.godfisk.no/oppskrifter/torsk/kokt-torsk-med-gulrotstuing-og-bacon/","no","Gulrotstuing, torsk og bacon","데친 대구·감자 접시의 베이컨과 당근 스튜 속 우유·밀가루·마가린.","Godfisk, Norwegian Seafood Council, own culinary recipe","2026-11-17"],
  norCodAll: ["https://www.godfisk.no/oppskrifter/torsk/kokt-torsk-med-brokkolikrem-og-glaserte-gulrotter/","no","Poaching liquid, vegetables and potatoes","대구와 함께 먹는 채소, 감자, 삶는 물 속 양파·오렌지 껍질·통향신료.","Godfisk, Norwegian Seafood Council, own culinary recipe","2026-11-17"],
  norFried: ["https://www.godfisk.no/oppskrifter/torsk/stekt-torsk-med-syltet-rodlok/","no","Stekt torsk med syltet rødløk","생선을 베이컨과 함께 굽고 별도로 버터에 익힌 적양파 절임을 곁들인다.","Godfisk, Norwegian Seafood Council, own culinary recipe","2026-11-17"],
  norRas: ["https://en.wikipedia.org/wiki/Raspeball","en","Norwegian regional forms, fillings and serving","지역별 감자·가루 경단, 돼지·양·소시지 곁들임과 생선·돼지 피·소 피 변형.","Wikipedia contributors","2026-11-17"],
  norBland: ["https://norsktradisjonsmat.no/oppskrift/blandaball/","no","Blandaball, Nordmøre / Sør-Trøndelag recipe and preparation","생선·감자·양파를 갈아 우유·밀가루·감자전분을 넣고 돼지 비계와 낸다.","Norges Bygdekvinnelag, Norsk Tradisjonsmat culinary archive; regional cookbook recipe","2026-11-17"],
  norBalls: ["https://www.matprat.no/oppskrifter/tradisjon/kjottkaker/","no","Kjøttkaker, brun saus og kålstuing","고기완자의 물 또는 우유, 감자전분과 향신료, 따로 끓이는 고기 육수 갈색 소스와 양배추 스튜.","MatPrat, Norwegian Information Office for Eggs and Meat, own culinary publication","2026-11-17"],
  norMeatMix: ["https://produkter.matinfo.no/Unil-AS/Kj%C3%B8ttkaker/07035620014499","no","Folkets Kjøttkaker, ingredienser","판매자 Unil의 노르웨이 혼합형은 소·돼지 다짐육과 양파·마늘을 사용한다.","Unil AS / Folkets, Norwegian producer declaration via Matinfo","2026-11-17"],
  norBrown: ["https://en.wikipedia.org/wiki/Espagnole_sauce","en","Composition and stock","고전 에스파뇰은 갈색 루·소 또는 송아지 갈색 육수와 토마토를 쓴다.","Wikipedia contributors","2026-11-17"],
  norCake: ["https://en.wikipedia.org/wiki/Fishcake","en","Norway, fish species and serving","노르웨이식 생선완자는 해덕·청어 등 여러 생선으로 만들고 감자 또는 파스타·브로콜리·간 당근과 갈색 소스를 곁들인다.","Wikipedia contributors","2026-11-17"],
  norMack: ["https://www.godfisk.no/oppskrifter/makrell/fiskekake-med-makrell/","no","Mackerel cake, patty and sandwich assembly","고등어·우유·감자전분 패티의 서빙에 베이컨과 적양파를 얹는다.","Godfisk, Norwegian Seafood Council, own culinary recipe","2026-11-17"],
  norPack: ["https://fiskemannen.no/varer/fiskekaker-7035620048074","no","Fiskekaker 65%, ingress and ingredienser","대구·사이테·해덕, 양파·마늘·타피오카전분·향신료를 쓰는 제조사 배합.","Fiskemannen, Norwegian fish producer, own product declaration","2026-11-17"],
  norGr: ["https://fiskemannen.no/oppskrifter/fiskekaker/fiskekaker-i-brun-saus","no","Fiskekaker i brun saus","생선완자를 얹는 갈색 소스에 명시한 고기 육수와 밀가루·버터, 완두 퓌레.","Fiskemannen, Norwegian fish producer, own recipe","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP5_EUX_030",
    name: "Norwegian open sandwich",
    scope: "노르웨이식 한쪽 빵 샌드위치의 간단한 도시락·여러 토핑 조리형",
    country: "노르웨이 음식표는 평일 도시락과 여러 토핑을 쓴 스뫼르브뢰드를 구분한다. 현지 조리기관이 같은 종류의 모둠 서빙을 기록했다.",
    limits: "같은 접시에 놓아도 돼지·소·수산물·치즈·달걀은 별도 토핑 선택지다.",
    readDate: "2026-11-17",
    groups: [
      group("norSandB", "빵·버터와 로스트비프 조합.", ["bread","butter"], [["roast beef","로스트비프"],["red onion","적양파"],["remoulade","레물라드"],["pickled cucumber","오이 피클"],["lettuce","양상추"]]),
      group("norSandP", "돼지 구이 토핑과 곁들임.", [], [["roast pork","구운 돼지고기"],["pickled cabbage","절인 양배추"],["prunes","건자두"]]),
      group("norSand", "모둠에서 서로 다른 샌드위치 토핑.", [], [["shrimp","새우"],["brie","브리 치즈"],["cured ham","생햄"],["scrambled egg","스크램블드에그"],["tomato","토마토"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","roast beef"],["P001","possible","roast pork"],["P003","possible","shrimp"],["P008","possible","red onion"]],
    unknown: "",
    refs: ["norC"]
  }),
  makeFood({
    id: "WP5_EUX_031",
    name: "Fårikål",
    scope: "양고기와 양배추를 오래 익히는 포리콜",
    country: "노르웨이 전국 음식인 포리콜의 개별 원문과 현지 조리팀의 마늘형을 대조했다.",
    limits: "밀가루는 선택, 감자는 곁들임이다. 마늘·에샬롯은 명명된 현지 변형에서 쓴다.",
    readDate: "2026-11-17",
    groups: [
      group("norFar", "기본형의 양고기·배추·후추와 걸쭉하게 하는 가루.", ["mutton","cabbage","black pepper","potatoes","wheat flour"]),
      group("norFarG", "에샬롯을 버터에 볶고 마늘을 양배추에 올리는 배합.", [], [["shallots","에샬롯"],["garlic","마늘"],["butter","버터"],["salt","소금"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","mutton"],["P008","possible","garlic"]],
    unknown: "P001 P002 P003",
    presence: {"mutton":"core"}
  }),
  makeFood({
    id: "WP5_EUX_032",
    name: "Fiskesuppe (Norwegian milk-based fish soup)",
    scope: "노르웨이식 흰 생선수프와 크림·베이컨 변형",
    country: "노르웨이 음식표의 우유·채소 생선수프와 수산위원회, 현지 조리팀의 두 배합을 대조했다.",
    limits: "새우·베이컨은 조리형별 선택이다. 일반 수프의 육수 큐브에 쓰인 축종은 원문에서 확인되지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("norC", "흰 우유 수프의 흔한 채소와 생선.", ["fish","milk","vegetables","carrots","onions","potatoes"]),
      group("norSoup", "수산위원회 조리팀의 대구·새우형.", [], [["cod","대구"],["shrimp","새우"],["oil","기름"],["stock cube","육수 큐브"],["broccoli","브로콜리"]]),
      group("norSoupB", "생선 육수의 크림·베이컨 조리형과 선택 조미료.", [], [["fish stock","생선 육수"],["cream","크림"],["leek","리크"],["bacon","베이컨"],["butter","버터"],["chives","차이브"],["vinegar","식초"],["salt","소금"],["hot sauce","매운 소스"],["cornstarch","옥수수전분"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish"],["E005 P001","possible","bacon"],["P008","possible","onions"]],
    unknown: "P002",
    presence: {"fish":"core"},
    refs: ["norSoupOrg"]
  }),
  makeFood({
    id: "WP7_EU_128",
    name: "Svinestek",
    scope: "노르웨이의 일요일 돼지고기 구이와 갈색 소스",
    country: "노르웨이 음식 문서는 일요일 식사로 설명한다. 현지 육류 교육기관과 생산자 조리팀의 소스를 따로 대조했다.",
    limits: "돼지고기만으로 차린다는 이름과 달리 소 육수를 선택한 갈색 소스가 있다. 사과·자두·양배추는 곁들임이다.",
    readDate: "2026-11-17",
    groups: [
      group("norC", "전통 돼지 구이와 양배추·그레이비·감자.", ["pork"], [["pickled cabbage","절인 양배추"],["gravy","그레이비"],["potatoes","감자"]]),
      group("norPork", "오븐 채소·양배추 조림·소스에 넣는 재료.", [], [["onion","양파"],["garlic","마늘"],["carrot","당근"],["celery","셀러리"],["cherries","체리"],["apples","사과"],["caraway","캐러웨이"],["vinegar","식초"],["sugar","설탕"],["prunes","건자두"],["meat stock","고기 육수"],["butter","버터"],["wheat flour","밀가루"],["cream","크림"],["salt","소금"]]),
      group("norGilde", "그레이비의 쇠고기 육수 또는 돼지구이 육즙 선택.", [], [["beef stock","쇠고기 육수"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P002","possible","beef stock"],["P008","possible","onion"]],
    unknown: "P003",
    presence: {"pork":"core"}
  }),
  makeFood({
    id: "WP7_EU_129",
    name: "Gryterett",
    scope: "노르웨이 가정식 쌀·토마토 스튜 그뤼테레트",
    country: "노르웨이 요리 문서의 1970년대 보급 기록과 토로의 배합, 현지 주방의 돼지·닭 다짐육형을 확인했다.",
    limits: "멕시코풍이라는 제품명은 이 음식의 기원 국가를 바꾸지 않는다. 고기·콩 대안과 쌀을 따로 내는 형을 구분한다.",
    readDate: "2026-11-17",
    groups: [
      group("norC", "쌀이나 파스타, 향신료와 채소·육종 대안.", ["rice","tomato"], [["ground beef","다진 쇠고기"],["lamb","양고기"],["pasta","파스타"],["bell peppers","피망"],["onion","양파"],["kidney beans","강낭콩"],["mushrooms","버섯"]]),
      group("norToro", "노르웨이 가정용 제품의 재료와 서빙.", [], [["garlic","마늘"],["brown beans","갈색콩"],["chili","고추"],["paprika","파프리카"],["oregano","오레가노"],["cornstarch","옥수수전분"],["rapeseed oil","유채유"],["salt","소금"],["sugar","설탕"],["lemon","레몬"],["spring onion","파"]]),
      group("norTveg", "다짐육 대신 넣는 채식형 콩.", [], [["chickpeas","병아리콩"]]),
      group("norGryP", "현지 조리팀의 닭 또는 돼지 다짐육형.", [], [["minced pork","다진 돼지고기"],["minced chicken","다진 닭고기"],["cream","크림"],["stock cubes","육수 큐브"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","ground beef"],["P001","possible","minced pork"],["P008","possible","onion"]],
    unknown: "P003"
  }),
  makeFood({
    id: "WP7_EU_130",
    name: "Torsk med poteter",
    scope: "살짝 삶은 대구와 감자·녹인 버터",
    country: "노르웨이 전통 대구 식사와 노르웨이 수산위원회의 데친 대구·감자 조리법을 대조했다.",
    limits: "베이컨은 대구 본체가 아닌 실제 곁들임이다. 양파를 넣은 조리액이 있어 파류도 보류한다.",
    readDate: "2026-11-17",
    groups: [
      group("norC", "기본 대구·감자와 선택 고명.", ["cod","potato","butter"], [["fried bacon","구운 베이컨"],["carrot","당근"],["fish roe","어란"],["cod liver","대구 간"]]),
      group("norCod", "당근 소스에 쓰는 재료.", [], [["milk","우유"],["wheat flour","밀가루"],["margarine","마가린"],["nutmeg","육두구"]]),
      group("norCodAll", "양파와 오렌지 껍질, 향신료를 넣는 조리액과 채소.", [], [["onion","양파"],["orange zest","오렌지 껍질"],["parsley stems","파슬리 줄기"],["black peppercorns","흑후추"],["coriander seeds","고수씨"],["fennel seeds","회향씨"],["star anise","팔각"],["broccoli","브로콜리"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","cod"],["E005 P001","possible","fried bacon"],["P008","possible","onion"]],
    unknown: "P002",
    presence: {"cod":"core"}
  }),
  makeFood({
    id: "WP7_EU_131",
    name: "Stekt fisk",
    scope: "버터에 익혀 감자를 내는 노르웨이 생선 지짐",
    country: "노르웨이 음식표의 생선 지짐과 수산위원회의 적양파·베이컨 대구 조리형.",
    limits: "모든 기름·소스·곁들임이 동일하다는 근거는 없다. 데치는 대구와 지지는 생선을 나눴다.",
    readDate: "2026-11-17",
    groups: [
      group("norC", "밀가루·소금·후추를 입힌 생선, 버터 또는 크림 소스와 감자.", ["fish","flour","butter","potato"], [["salt","소금"],["black pepper","흑후추"],["cream","크림"]]),
      group("norFried", "대구를 베이컨과 익혀 절인 적양파와 내는 조리형.", [], [["cod","대구"],["bacon","베이컨"],["red onion","적양파"],["tomato","토마토"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish"],["E005 P001","possible","bacon"],["P008","possible","red onion"]],
    unknown: "P002",
    presence: {"fish":"core"}
  }),
  makeFood({
    id: "WP7_EU_270",
    name: "Raspeball",
    scope: "노르웨이 지역별 감자 경단 라스페발과 생선·선지형",
    country: "남부·서부·트뢰넬라그의 여러 이름과 서부의 목요일 식사 기록, 지역 조리서의 블란다발을 대조했다.",
    limits: "경단 반죽의 생선·혈액과 접시에 별도로 내는 고기·유제품을 구분했다.",
    readDate: "2026-11-17",
    groups: [
      group("norRas", "감자·가루 경단, 지역별 곁들임과 생선·혈액 반죽.", ["potato","flour"], [["barley flour","보리가루"],["wheat flour","밀가루"],["pork","돼지고기"],["lamb","양고기"],["bacon","베이컨"],["sausage","소시지"],["butter","버터"],["carrot","당근"],["rutabaga","루타바가"],["sour cream","사워크림"],["kefir","케피르"],["soured milk","발효유"],["brown cheese sauce","브라운치즈 소스"],["fish","생선"],["pork blood","돼지 피"],["beef blood","소 피"]]),
      group("norBland", "블란다발의 양파·우유와 반죽 재료.", [], [["onion","양파"],["milk","우유"],["potato starch","감자전분"],["salt","소금"],["haddock","해덕"],["pollack","유럽 폴락"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef blood"],["P003","possible","fish"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP9_EU_002",
    name: "Kjøttkaker",
    scope: "노르웨이식 쇠고기 고기완자와 같은 이름의 혼합육형",
    country: "노르웨이 요리 문서에 식사의 공통 구성이 나오며 현지 육류 교육기관 및 판매자의 실제 혼합육형을 확인했다.",
    limits: "양파가 흔하나 교육기관의 반죽·소스에서는 확인되지 않는다. 돼지고기는 소·돼지 혼합형에 한한다.",
    readDate: "2026-11-17",
    groups: [
      group("norC", "기본 쇠고기 완자와 갈색 소스·채소, 링곤베리.", ["ground beef","onion","salt","pepper","sauce espagnole"], [["potatoes","감자"],["stewed peas","익힌 완두콩"],["cabbage","양배추"],["carrot","당근"],["lingonberry jam","링곤베리잼"]]),
      group("norBalls", "반죽의 우유 또는 물과 소스.", [], [["potato starch","감자전분"],["nutmeg","육두구"],["ginger","생강"],["water","물"],["milk","우유"],["butter","버터"],["wheat flour","밀가루"],["meat stock","고기 육수"]]),
      group("norBrown", "고전 에스파뇰로 낼 때의 갈색 루·육수.", [], [["brown roux","갈색 루"],["beef stock","쇠고기 육수"],["veal stock","송아지 육수"],["tomato paste","토마토 페이스트"]]),
      group("norMeatMix", "현지 혼합육 제품의 구체 배합.", [], [["pork","돼지고기"],["garlic","마늘"],["potato fibre","감자 식이섬유"],["bamboo fibre","대나무 식이섬유"],["paprika","파프리카"],["parsley","파슬리"],["coriander","고수"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","ground beef"],["P001","possible","pork"],["P008","possible","onion"]],
    unknown: "P003",
    presence: {"ground beef":"core","onion":"typical"}
  }),
  makeFood({
    id: "WP9_EU_006",
    name: "Fiskekaker (Norway)",
    scope: "노르웨이 생선완자와 갈색 소스 또는 고등어 샌드위치 서빙",
    country: "생선케이크 문서의 노르웨이 단락, 노르웨이 수산위원회와 수산식품 업체의 주방 조리법을 대조했다.",
    limits: "노르웨이 생산자의 갈색 소스에는 축종을 쓰지 않은 고기 육수가 들어간다. 베이컨은 고등어 완자 샌드위치에 더한 별도 재료다.",
    readDate: "2026-11-17",
    groups: [
      group("norCake", "생선과 표준 곁들임, 현지 어종 대안.", ["fish","potatoes","pasta","broccoli","raw grated carrot","brown sauce"], [["haddock","해덕"],["herring","청어"],["wolffish","늑대고기"],["salmon","연어"],["trout","송어"]]),
      group("norMack", "고등어 패티 반죽과 샌드위치 서빙.", [], [["mackerel","고등어"],["potato starch","감자전분"],["milk","우유"],["thyme","타임"],["bacon","베이컨"],["red onion","적양파"],["bread","빵"],["tomato","토마토"],["lettuce","양상추"],["margarine","마가린"]]),
      group("norPack", "명명된 수산업체의 세 어종 배합과 향신료.", [], [["cod","대구"],["saithe","사이테"],["tapioca starch","타피오카전분"],["rapeseed oil","유채유"],["onion","양파"],["garlic","마늘"],["lovage","러비지"],["allspice","올스파이스"]]),
      group("norGr", "소스의 축종 미상 육수와 루, 곁들임.", [], [["meat stock","고기 육수"],["wheat flour","밀가루"],["butter","버터"],["pea purée","완두 퓌레"],["parsley","파슬리"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","fish"],["E005 P001","possible","bacon"],["P002","unknown","meat stock"],["P008","possible","red onion"]],
    unknown: "",
    presence: {"fish":"core"}
  })
];
