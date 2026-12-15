import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  fiCook: ["https://en.wikipedia.org/wiki/Finnish_cuisine","en","Fish, meat, typical Finnish dishes","현지 여름 통벤데이스·마늘 소스, 튀긴 발트 청어·감자, 미트볼과 순록고기.","Wikipedia contributors","2026-11-17"],
  fiSal: ["https://en.wikipedia.org/wiki/Lohikeitto","en","Ingredients and serving","핀란드 연어·감자·리크·당근 수프, 크림·전유와 딜·올스파이스.","Wikipedia contributors","2026-11-17"],
  fiMacF: ["https://fi.wikipedia.org/wiki/Makaronilaatikko","fi","Historia ja valmistus","옛날에는 고기 없는 곁들임이었고 고기·생선·대두·채소 등 대안과 달걀·우유 혼합물이 있다.","Wikipedia contributors","2026-11-17"],
  fiPeas: ["https://fi.wikipedia.org/wiki/Hernekeitto","fi","Suomalainen hernekeitto","녹색 완두콩·돼지고기형과 고기 없는 형태, 지역별 훈연 여부, 겨자·마조람·양파·당근.","Wikipedia contributors","2026-11-17"],
  fiMeatMac: ["https://www.martat.fi/reseptit/liha-makaronilaatikko/","fi","Liha-makaronilaatikko","양파와 볶은 고기, 달걀·우유 결합재, 치즈와 뿌리채소 대안.","Marttaliitto, Finnish home economics organisation, own recipe","2026-11-17"],
  fiPulseMac: ["https://www.martat.fi/reseptit/hernerouhe-makaronilaatikko/","fi","Hernerouhe-makaronilaatikko","완두 다짐과 채소 육수, 양파·마늘·치즈·씨앗 배합.","Marttaliitto, Finnish home economics organisation, own recipe","2026-11-17"],
  fiMeatM: ["https://snellman.fi/fi/reseptit/makaronilaatikko/","fi","Liha-makaronilaatikko, lihavaihtoehdot","쇠고기만 쓰거나 다진 쇠고기·돼지고기를 함께 쓰는 배합.","Snellman, Finnish culinary and meat producer, own recipe","2026-11-17"],
  fiMeatPea: ["https://www.martat.fi/reseptit/hernekeitto/","fi","Hernekeitto","훈제 햄·족·베이컨과 육수 큐브, 마늘을 추가할 수 있다.","Marttaliitto, Finnish home economics organisation, own recipe","2026-11-17"],
  fiVegPea: ["https://www.martat.fi/reseptit/kasvishernekeitto/","fi","Kasvishernekeitto","순수 채소형에 양파·당근·파스닙·뿌리셀러리·겨자를 사용한다.","Marttaliitto, Finnish home economics organisation, own recipe","2026-11-17"],
  fiBrothPea: ["https://www.s-kaupat.fi/tuote/hernekeitto/2006211400002","fi","Hernekeitto, Ainesosat and Valmistaja","라흐티 Holma Kitchen & Cafe 제조사 표기. 완두콩 수프의 육수분말에 소뼈·쇠기름·쇠고기 분말을 구체적으로 열거한다.","Holma Kitchen & Cafe, named Finnish producer; ingredient declaration republished by S-kaupat","2026-11-17"],
  fiCabF: ["https://fi.wikipedia.org/wiki/Kaalilaatikko","fi","Kasvikset ja lisukkeet","핀란드의 양배추·다짐육·쌀 캐서롤과 향신료·링곤베리·코티지치즈 서빙.","Wikipedia contributors","2026-11-17"],
  fiCabM: ["https://www.martat.fi/reseptit/tomaattinen-kaalilaatikko/","fi","Tomaattinen kaalilaatikko","쇠고기·토마토·육수, 쌀이나 보리·바질.","Marttaliitto, Finnish home economics organisation, own recipe","2026-11-17"],
  fiCabP: ["https://snellman.fi/fi/reseptit/kaalilaatikko/","fi","Kaalilaatikko, sika-nauta","돼지고기와 소고기를 함께 쓴 식품 조리팀 배합.","Snellman, Finnish culinary and meat producer, own recipe","2026-11-17"],
  fiCabV: ["https://www.martat.fi/reseptit/kasviskaalilaatikko/","fi","Kasviskaalilaatikko","고기 대신 귀리나 누에콩을 쓰고, 보리와 일반 크림 또는 귀리 크림을 넣는다.","Marttaliitto, Finnish home economics organisation, own recipe","2026-11-17"],
  fiDeer: ["https://en.wikipedia.org/wiki/Saut%C3%A9ed_reindeer","en","Sápmi food, Finnish serving and alternative fat","순록을 기름에 볶고 물·크림·맥주와 익힌다. 핀란드형은 오이절임도 곁들인다.","Wikipedia contributors","2026-11-17"],
  fiDeerF: ["https://fi.wikipedia.org/wiki/Poronk%C3%A4ristys","fi","Paistorasva","순록지방·버터·식물성 지방 외에 돼지 비계를 쓰기도 한다.","Wikipedia contributors","2026-11-17"],
  fiDeerK: ["https://www.k-ruoka.fi/reseptit/poronkaristys","fi","Poronkäristys, raaka-aineet and steps","순록고기와 베이컨·양파·버터를 볶아 맥주로 익히는 핀란드 조리팀 배합.","K-Ruoka, Finnish test kitchen","2026-11-17"],
  fiBallF: ["https://fi.wikipedia.org/wiki/Lihapulla","fi","Taikina ja tarjoilu","고기·빵가루·양파·달걀을 넣은 완자와 감자·파스타·케첩 곁들임.","Wikipedia contributors","2026-11-17"],
  fiHot: ["https://en.wikipedia.org/wiki/Karelian_hot_pot","en","Meat alternatives, vegetables and regional origin","카렐리야 고깃국의 쇠고기·돼지고기 조합 및 양·말코손바닥사슴 대안과 선택 채소.","Wikipedia contributors","2026-11-17"],
  fiHotF: ["https://fi.wikipedia.org/wiki/Karjalanpaisti","fi","Perusohje ja muunnelmat","축종 대안, 물·양파·당근·감자, 간·콩팥을 쓰는 배합.","Wikipedia contributors","2026-11-17"],
  fiLoaf: ["https://en.wikipedia.org/wiki/Kalakukko","en","Flour, fish, serving","사보니아 쿠오피오의 호밀빵 속 생선·돼지고기와 감자 또는 루타바가·돼지고기로 대체하는 형태.","Wikipedia contributors","2026-11-17"],
  fiLoafM: ["https://www.martat.fi/reseptit/kaupunkilaisen-kalakukko/","fi","Taikina ja täyte","도시형 반죽에 버터 또는 마가린, 소에 벤데이스 또는 농어와 돼지 옆구리살.","Marttaliitto, Finnish home economics organisation, own recipe","2026-11-17"],
  fiBloodS: ["https://en.wikipedia.org/wiki/Mustamakkara","en","Tampere origin, ingredients and serving","탐페레의 돼지 피와 돼지고기·호밀 혈액 소시지 및 링곤베리잼.","Wikipedia contributors","2026-11-17"],
  fiBloodTap: ["https://www.tapola.fi/tuotteet/tapolan-mustamakkara/mustamakkara/","fi","Ainesosat ja makkarankuori","탐페레 생산자 배합에서 돼지피 단백질·돼지장 케이싱·비계·돼지껍질·양파가루를 명시한다.","Tapola, Finnish producer of mustamakkara, own recipe label","2026-11-17"],
  fiVFish: ["https://www.martat.fi/reseptit/paistetut-muikut/","fi","Paistaminen","호밀가루·빵가루를 입힌 벤데이스를 버터·유채유로 부치는 조리표.","Marttaliitto, Finnish home economics organisation, own recipe","2026-11-17"],
  fiVMash: ["https://www.valioaimo.fi/reseptit/muikkuja-ja-pottuvoita/","fi","Muikkuja ja pottuvoita","벤데이스를 호밀가루로 덮어 버터에 부쳐 으깬 감자와 내는 단체 조리법.","Valio Aimo Finnish professional test kitchen","2026-11-17"],
  fiFriedH: ["https://www.martat.fi/reseptit/perinteiset-silakkapihvit/","fi","Silakkapihvit, filling and frying","두 필레 사이에 딜 또는 차이브를 넣고 호밀가루를 입혀 부치는 지짐형.","Marttaliitto, Finnish home economics organisation, own recipe","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP5_EUX_036",
    name: "Lohikeitto",
    scope: "핀란드식 크림 또는 전유 연어수프",
    country: "개별 문서에서 핀란드의 흔한 요리로 기록하며 핀란드 음식 자료와도 대조했다.",
    limits: "기록된 리크·연어형이다. 개별 식당의 국물 배합과 유제품 대체 여부는 미확인이다.",
    readDate: "2026-11-17",
    groups: [
      group("fiSal", "기본 연어와 채소·유제품, 향신료.", ["salmon","potatoes","carrots","leeks","cream","whole milk","dill"], [["allspice","올스파이스"],["salt","소금"],["black pepper","흑후추"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","salmon"],["P008","core","leeks"]],
    unknown: "E005 P001 P002",
    presence: {"salmon":"core","leeks":"core"},
    refs: ["fiCook"]
  }),
  makeFood({
    id: "WP5_EUX_037",
    name: "Makaronilaatikko",
    scope: "핀란드 마카로니 캐서롤의 고기·생선·완두·채소형",
    country: "핀란드어 음식 문서에 헬싱키 조리학교 기록과 현대 가정식으로 정착한 이력이 있다.",
    limits: "달걀·우유 결합재가 흔하지만 채소육수로 익히는 완두형도 있다. 고기 다짐의 축종도 조리법에 따라 다르다.",
    readDate: "2026-11-17",
    groups: [
      group("fiMacF", "마카로니·결합재와 선택 소·덮개.", ["macaroni","eggs","milk","minced meat"], [["fish","생선"],["chicken","닭고기"],["soy mince","대두 다짐육"],["cauliflower","콜리플라워"],["broccoli","브로콜리"],["breadcrumbs","빵가루"],["cheese","치즈"],["salt","소금"],["black pepper","흑후추"]]),
      group("fiMeatMac", "고기형의 향신료와 채소.", [], [["onion","양파"],["paprika powder","파프리카 가루"],["chili","고추"],["carrot","당근"],["parsnip","파스닙"],["celeriac","뿌리셀러리"],["zucchini","주키니"]]),
      group("fiMeatM", "생산자 조리팀의 쇠고기 또는 혼합 다짐.", [], [["pork mince","다진 돼지고기"],["beef mince","다진 쇠고기"]]),
      group("fiPulseMac", "완두형과 치즈·씨앗 토핑.", [], [["crushed peas","부순 완두콩"],["garlic","마늘"],["vegetable stock","채소 육수"],["oil","기름"],["herb seasoning","허브 양념"],["mixed seeds","혼합 씨앗"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","minced meat"],["P001","possible","pork mince"],["P002","possible","beef mince"],["P003","possible","fish"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP5_EUX_038",
    name: "Hernekeitto (Finnish green pea soup)",
    scope: "핀란드의 녹색 완두콩 수프와 채소형",
    country: "핀란드어 문서에 공동 급식과 장터에서 먹는 형태, 동·서부 조리 차이가 기록돼 있다.",
    limits: "육류·훈연·육수는 배합에 따른다. 라흐티의 제조사 배합은 소뼈로 낸 육수를 쓴다.",
    readDate: "2026-11-17",
    groups: [
      group("fiPeas", "말린 완두콩과 지역형, 고기·채소·향신료.", ["green peas","pork","onions","herbs"], [["smoked pork","훈제 돼지고기"],["marjoram","마조람"],["mustard","겨자"],["carrot","당근"],["salt","소금"],["black pepper","흑후추"]]),
      group("fiMeatPea", "선택 육수 큐브·베이컨·마늘.", [], [["meat stock cube","고기 육수 큐브"],["bacon","베이컨"],["garlic","마늘"]]),
      group("fiVegPea", "채소형 보충 재료·서빙.", [], [["parsnip","파스닙"],["celeriac","뿌리셀러리"],["red onion","적양파"]]),
      group("fiBrothPea", "라흐티 제조사의 표기된 소 유래 육수 성분.", [], [["beef bone broth powder","소뼈 육수 분말"],["beef fat","쇠기름"],["beef powder","쇠고기 분말"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef bone broth powder"],["P008","possible","onions"]],
    unknown: "P003"
  }),
  makeFood({
    id: "WP7_EU_132",
    name: "Kaalilaatikko",
    scope: "핀란드 양배추 캐서롤의 고기·귀리 또는 콩 단백질 변형",
    country: "핀란드어 문서와 가정요리기관의 두 조리법, 현지 육류 조리팀의 혼합육형을 대조했다.",
    limits: "핀란드어 굴절형을 원문 표기대로 연결했다. 고기와 채소형, 반찬의 코티지치즈를 나눴다.",
    readDate: "2026-11-17",
    groups: [
      group("fiCabF", "기존 핀란드어의 양배추·다진 고기·쌀·양파·마조람·시럽, 서빙.", ["kaalista","jauhelihasta","riisistä","sipulista","meiramista","siirappia"], [["lingonberry jam","링곤베리잼"],["grated carrot","간 당근"],["cottage cheese","코티지치즈"]]),
      group("fiCabM", "토마토 쇠고기형.", [], [["minced beef","다진 쇠고기"],["barley groats","보릿쌀"],["crushed tomatoes","으깬 토마토"],["meat stock cube","고기 육수 큐브"],["salt","소금"],["black pepper","흑후추"],["basil","바질"]]),
      group("fiCabP", "혼합 다짐의 돼지고기.", [], [["minced pork","다진 돼지고기"]]),
      group("fiCabV", "고기 없는 대안과 두 크림.", [], [["oat mince","귀리 다짐"],["fava bean protein","누에콩 단백질"],["garlic","마늘"],["rapeseed oil","유채유"],["cream","크림"],["oat cream","귀리 크림"],["thyme","타임"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","jauhelihasta"],["P001","possible","minced pork"],["P002","possible","minced beef"],["P008","possible","sipulista"]],
    unknown: "P003",
    promote: ["kaalista","jauhelihasta","riisistä","sipulista","meiramista","siirappia"]
  }),
  makeFood({
    id: "WP7_EU_133",
    name: "Poronkäristys",
    scope: "사미 지역의 얇게 썬 순록고기 볶음과 핀란드 서빙",
    country: "핀란드 북부 사미 음식으로 순록을 쓰며 핀란드어 원문과 현지 조리팀 배합을 확인했다.",
    limits: "돼지비계와 베이컨은 실제 가능한 조리 지방·추가 고기이고, 모든 순록 배합에 들어가지는 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("fiDeer", "기본 순록과 지방·조림 액체 및 곁들임.", ["reindeer"], [["reindeer fat","순록 지방"],["butter","버터"],["oil","기름"],["water","물"],["cream","크림"],["beer","맥주"],["black pepper","흑후추"],["salt","소금"],["mashed potatoes","으깬 감자"],["lingonberries","링곤베리"],["sugar","설탕"],["pickled cucumber","오이 피클"]]),
      group("fiDeerF", "현대 조리 지방 대안.", [], [["pork fat","돼지비계"]]),
      group("fiDeerK", "현지 주방의 베이컨·양파 배합.", [], [["bacon","베이컨"],["onion","양파"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","reindeer"],["P001","possible","pork fat"],["P008","possible","onion"]],
    unknown: "P002 P003",
    presence: {"reindeer":"core"}
  }),
  makeFood({
    id: "WP7_EU_134",
    name: "Lihapullat",
    scope: "핀란드식 고기완자와 축종별 대안",
    country: "핀란드 음식표의 쇠고기·돼지고기 혼합형, 미트볼 문서의 핀란드 단락과 현지어 문서를 함께 읽었다.",
    limits: "쇠고기만 쓰거나 순록·말코손바닥사슴도 사용한다. 한 사진에 든 두 육종을 모든 미트볼의 필수로 판정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("fiCook", "사진 속 핀란드 혼합육 조리형과 으깬 감자·소스·잼.", ["beef","pork"], [["mashed potatoes","으깬 감자"],["lingonberry jam","링곤베리잼"],["cream gravy","크림 그레이비"]]),
      group("fiBallF", "고기완자 자체의 정의.", [], [["ground meat","다진 고기"]], "core"),
      group("fiBallF", "전통 완자 반죽·동반 요리.", [], [["egg","달걀"],["breadcrumbs","빵가루"],["pasta","파스타"],["ketchup","케첩"]]),
      group("seWorldBall", "핀란드 단락의 축종 대안·유제품과 양파·육수.", [], [["reindeer meat","순록고기"],["elk meat","말코손바닥사슴 고기"],["milk","우유"],["viili","발효유 비일리"],["beef stock","쇠고기 육수"],["onion","양파"],["onion soup mix","양파수프 믹스"],["white pepper","백후추"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","ground meat"],["P001","possible","pork"],["P002","possible","beef"],["P008","possible","onion"]],
    unknown: "P003",
    presence: {"pork":"variant_only","beef":"variant_only"}
  }),
  makeFood({
    id: "WP7_EU_266",
    name: "Paistetut muikut",
    scope: "통째로 부친 핀란드 여름 벤데이스와 곁들임",
    country: "핀란드 음식표의 여름 식사와 핀란드 조리기관의 통생선 조리법을 대조했다.",
    limits: "감자와 마늘소스는 곁들임이다. 마늘소스의 우유나 달걀은 해당 이름만으로 확정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("fiCook", "통벤데이스와 흔한 마늘 소스.", ["vendace","garlic sauce"]),
      group("fiVMash", "으깬 감자와 함께 내는 전문주방형.", ["mashed potatoes"]),
      group("fiVFish", "시험주방의 튀김옷·지방.", [], [["rye flour","호밀가루"],["breadcrumbs","빵가루"],["salt","소금"],["butter","버터"],["rapeseed oil","유채유"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","vendace"],["P008","possible","garlic sauce"]],
    unknown: "E005 P001 P002",
    presence: {"vendace":"core"},
    promote: ["vendace","garlic sauce","mashed potatoes"]
  }),
  makeFood({
    id: "WP7_EU_267",
    name: "Karelian hot pot",
    scope: "카렐리야식 고기 오븐 스튜",
    country: "카렐리야의 조리법이 이주민과 함께 핀란드 전역에 퍼진 이력을 핀란드어 본문에서 확인했다.",
    limits: "고기는 공통이고 축종 조합, 내장, 채소와 향신료의 사용은 다르다.",
    readDate: "2026-11-17",
    groups: [
      group("fiHot", "육종 대안, 양념과 지역별 채소.", ["pork","beef","elk","lamb","black peppercorns","salt","bay leaves","allspice","carrots","onions","root vegetables"], [["stew meat","스튜용 고기"]], "core"),
      group("fiHotF", "다른 배합에 들어가는 내장과 채소, 조리액.", [], [["liver","간"],["kidney","콩팥"],["potatoes","감자"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","stew meat"],["P001","possible","pork"],["P002","possible","beef"],["P008","possible","onions"]],
    unknown: "P003",
    promote: ["pork","beef","elk","lamb","black peppercorns","salt","bay leaves","allspice","carrots","onions","root vegetables"]
  }),
  makeFood({
    id: "WP7_EU_268",
    name: "Kalakukko",
    scope: "사보니아 생선 호밀빵과 문헌의 뿌리채소·돼지고기 소 대안",
    country: "핀란드 사보니아, 특히 쿠오피오의 음식이며 마르타트 가정조리법도 확인했다.",
    limits: "생선을 넣은 소와 감자 또는 루타바가와 돼지고기를 넣은 대체 소가 있다. 생선만 명시한 설명도 있어 돼지고기 부재나 보편성을 확정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("fiLoaf", "곡물 반죽·생선과 지역 대안·서빙.", ["rye flour","wheat","fish","pork","bacon","salt","vendace","European perch","salmon","potato","rutabaga"], [["smelt","빙어"],["loach","미꾸리류"],["buttermilk","버터밀크"],["butter","버터"]]),
      group("fiLoafM", "반죽의 선택 지방과 돼지 옆구리살.", [], [["margarine","마가린"],["pork belly slices","돼지 옆구리살"],["water","물"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","possible","fish"],["E005 P001","possible","pork"]],
    unknown: "P002 P008",
    promote: ["rye flour","wheat","fish","pork","bacon","salt","vendace","European perch","salmon","potato","rutabaga"]
  }),
  makeFood({
    id: "WP7_EU_269",
    name: "Mustamakkara",
    scope: "탐페레 무스타마카라 돼지 피 소시지",
    country: "현지 시장에서 링곤베리잼과 먹는 탐페레 음식이며 현지 제조사 타폴라 표기도 확인했다.",
    limits: "소시지 속의 양파가루는 현지 한 제조사 기록이다. 다른 제조사에도 필수라는 근거는 없다.",
    readDate: "2026-11-17",
    groups: [
      group("fiBloodS", "전통 고기·피·호밀 소시지와 서빙.", ["ground pork","pig blood","crushed rye","flour","intestine","lingonberry jam"]),
      group("fiBloodTap", "돼지장 케이싱과 제조사 표시.", [], [["pork rind","돼지껍질"],["pork fat","돼지비계"],["pork blood protein","돼지피 단백질"],["onion powder","양파가루"],["salt","소금"],["water","물"],["diphosphates","이인산염"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","ground pork"],["P008","possible","onion powder"]],
    unknown: "P002 P003",
    presence: {"ground pork":"core"},
    promote: ["ground pork","pig blood","crushed rye","flour","intestine","lingonberry jam"]
  }),
  makeFood({
    id: "WP9_EU_007",
    name: "Fried Baltic herring (Finland)",
    scope: "핀란드 발트 청어 지짐과 두 필레를 포개는 실라카피흐비형",
    country: "핀란드 음식 문서에서 흔한 감자 곁들임을 명시하고 핀란드 가정조리기관이 두 필레형의 조리 순서를 수록한다.",
    limits: "차이브 또는 딜은 두 필레 사이에 넣는 조리형의 선택이다. 오븐 토마토 청어의 양파를 이 음식의 필수로 연결하지 않았다.",
    readDate: "2026-11-17",
    groups: [
      group("fiCook", "발트 청어와 삶은 감자 또는 으깬 감자.", ["Baltic herring","boiled potatoes","mashed potatoes"]),
      group("fiFriedH", "두 필레형의 허브, 팬 조리 지방·튀김옷.", [], [["chives","차이브"],["dill","딜"],["rye flour","호밀가루"],["salt","소금"],["white pepper","백후추"],["butter","버터"],["margarine","마가린"],["salad","샐러드"]])
    ],
    predicates: [["E001 E002 E003 E004 P003","core","Baltic herring"],["P008","possible","chives"]],
    unknown: "E005 P001 P002",
    presence: {"Baltic herring":"core"},
    promote: ["boiled potatoes","mashed potatoes"]
  })
];
