import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  cn4Canton: ["https://en.wikipedia.org/wiki/Cantonese_cuisine","en","Traditional dishes and noodle dishes rows","광둥 음식 표의 팅자이죽·함단증육병·두시갈비·주후우남·탕수육·우육하분·우남면의 정확한 이름과 재료 행만 대조했다.","Wikipedia contributors","2026-11-18"],
  cn4Sampan: ["https://en.wikipedia.org/wiki/Sampan_congee","en","Introduction, ingredients and serving","광저우 죽의 쌀·돼지뼈·두부 바탕, 생선·새우·돼지고기·유탸오·파·땅콩·오징어·오리 등의 배합을 읽었다. 토핑과 별도 곁들임을 구분했다.","Wikipedia contributors","2026-11-18"],
  cn4SampanZh: ["https://zh.wikipedia.org/wiki/艇仔粥","zh","Ingredients paragraph","광저우·홍콩·마카오의 죽이며 소고기·돼지껍질·해파리 등 추가 재료를 가능한 구성으로 열거한다.","Wikipedia contributors","2026-11-18"],
  cn4DDCAuth: ["https://ent-fund.org/en/portfolio/hk/details/1","en","Portfolio description and investment identity","투자기관 자체 소개에서 DayDayCook의 조리 영상·레시피·요리 수업 사업을 확인했다. 음식 재료 출처로는 사용하지 않는다.","Alibaba Entrepreneurs Fund","2026-11-18"],
  cn4DDCAbout: ["https://daydaycook.shop/pages/關於我們","zh","About us","브랜드 자체 소개의 레시피·영상·식품 제작 활동을 확인했다. 개별 조리법은 DayDayCook 명의의 재료표만 채택했다.","DayDayCook","2026-11-18"],
  cn4Patty: ["https://www.daydaycook.com/zh-Hant/recipe/steamed-pork-patty-with-bitter-melon-and-salted-egg","zh","Named author DayDayCook; ingredient list and steps","쓴오이를 넣는 소금절임 달걀·돼지고기 찜의 파·달걀흰자·소흥주·간장·참기름·전분을 확인했다. 표의 돼지 부위와 단계의 삼겹살 표현 차이는 확정하지 않았다.","DayDayCook 전문 조리 콘텐츠 팀; 기관 범위는 투자기관 소개와 자체 소개에서 확인","2026-11-18"],
  cn4Ribs: ["https://zh.wikipedia.org/wiki/豉汁排骨","zh","Introduction and preparation","돼지갈비에 두시, 마늘·생강·파·고추, 간장·굴소스·조리주 등을 사용하는 광둥 배합이다. 소스 원료의 종은 이 문서만으로 전부 확인되지 않는다.","Wikipedia contributors","2026-11-18"],
  cn4Brisket: ["https://hk.lkk.com/zh-hk/foodservices/recipes/stewed-brisket-with-egg-noodles","zh","Foodservice recipe ingredient table and steps 1–5","소갈비양지·감자·샬롯·마늘·주후장·간장·전분·설탕을 조리는 단계와 생면 위에 얹는 단계를 구분했다. 중국어 재료표의 생면을 URL의 egg만으로 달걀면이라 판정하지 않았다.","이금기 홍콩 외식 전문 조리팀","2026-11-18"],
  cn4ChuHou: ["https://hk.lkk.com/zh-hk/foodservices/products/chu-hou-sauce","zh","Linked foodservice product composition","지정 외식용 7kg 주후장의 대두·밀·참깨·부유·알코올·효모추출물·생강·탈수마늘·전분·보존료를 확인했다. 소매 제품 전체에 확대하지 않는다.","이금기 제품 제조사; 해당 조리표 링크의 외식용 제품","2026-11-18"],
  cn4Sweet: ["https://zh.wikipedia.org/wiki/咕嚕肉","zh","Preparation; named pork dish only","돼지고기와 피망·양파, 토마토·산사·설탕·레몬 소스 배합을 확인했다. 두부·닭·새우 등의 별도 이름 음식으로 이 돼지고기 요리의 범위를 바꾸지 않았다.","Wikipedia contributors","2026-11-18"],
  cn4SweetRecipe: ["https://hk.lkk.com/zh-hk/recipes/sweet-and-sour-pork","zh","Ingredient table and method","돼지고기·달걀 밑간·피망·파인애플·전분과 지정 탕수소스의 배합을 읽었다. 표의 栗粉와 단계 粟粉의 차이는 전분으로 보수적으로 기록했다.","이금기 홍콩 전문 조리팀","2026-11-18"],
  cn4SweetSauce: ["https://hk.lkk.com/zh-hk/products/sauce-for-ss-pork-spare-ribs","zh","Composition and contains statement","해당 탕수소스의 파인애플 농축액·토마토·설탕·포도당시럽·옥수수전분·산미료·색소·안정제와 밀·대두 함유 표시를 확인했다. 소스의 채식 표시를 돼지고기 음식에 전파하지 않았다.","이금기 지정 소스 제조사","2026-11-18"],
  cn4Chow: ["https://en.wikipedia.org/wiki/Beef_chow_fun","en","Introduction and preparation","광둥식 소고기·쌀 하분·숙주 볶음이다. 다른 육류·해산물 하분류는 명명된 소고기형과 구별했다.","Wikipedia contributors","2026-11-18"],
  cn4ChowRecipe: ["https://hk.lkk.com/zh-hk/recipes/stir-fried-rice-noodles-with-dark-soy-sauce","zh","Ingredient list and seasoning","소고기·하분·콩나물에 황부추, 지정 구장특급 굴소스·간장·참기름·전분을 쓰는 배합이다. 다른 고기로 바꾸라는 팁은 이 소고기형의 필수 돼지고기 근거가 아니다.","이금기 홍콩 전문 조리팀","2026-11-18"],
  cn4Oyster: ["https://hk.lkk.com/zh-hk/products/premium-oyster-flavored-sauce","zh","Composition of exact premium sauce","조리표가 지정한 구장특급 굴소스에 실제 굴을 포함한 굴즙, 설탕·소금·전분·밀가루·색소가 명시됐다. 이 제품을 쓰는 변형에 한정했다.","이금기 지정 소스 제조사","2026-11-18"],
  cn4Paomo: ["https://en.wikipedia.org/wiki/Paomo","en","Introduction and preparation","시안·산시의 밀빵과 양 또는 소 고기탕, 뼈·향신료 국물·당면·양기름·고수·고추기름·절임마늘 구성을 확인했다. 양과 소는 서로 대안이다.","Wikipedia contributors","2026-11-18"],
  cn4Biang: ["https://en.wikipedia.org/wiki/Biangbiang_noodles","en","Introduction and Shaanxi identity","산시의 넓은 수타 국수라는 정체성을 확인했다. 영문 설명만으로 소스·고명의 완전 배합은 알 수 없다.","Wikipedia contributors","2026-11-18"],
  cn4BiangZh: ["https://zh.wikipedia.org/wiki/𰻞𰻞麵","zh","Preparation paragraph","밀가루로 넓게 뽑는 면과 사오쯔·뜨거운 고추기름을 기술한다. 사오쯔의 동물종은 단정하지 않았다.","Wikipedia contributors","2026-11-18"],
  cn4BiangRecipe: ["https://www.daydaycook.com/zh-Hant/recipe/biangbiang-noodle","zh","DayDayCook ingredient table: noodles, oil, sauce, garnish","밀가루·물 면, 파·마늘·화자오·커민·참깨·땅콩 소스와 달걀·오이·비트 고명의 현대 조리형을 확인했다. 모든 산시 배합의 필수로 확대하지 않는다.","DayDayCook 전문 조리 콘텐츠 팀; 기관 확인은 별도 근거","2026-11-18"],
  cn4Knife: ["https://en.wikipedia.org/wiki/Knife-cut_noodles","en","Introduction and preparation","산시 다퉁의 밀가루·물·기름 면으로 국물형과 볶음형을 구분했다. 수록 항목은 국물형이다.","Wikipedia contributors","2026-11-18"],
  cn4KnifeRecipe: ["https://www.haiweili.com/ltz218","zh","Manufacturer culinary technical service; sections I–IV","다퉁 면용 돼지고기 사오쯔의 파·마늘·향신료·간장·닭가루와 선택 뼈국물을 확인했다. 뼈국물은 물로 대체 가능하며 동물종은 미상이다. 香果·红寇는 종을 임의 번역하지 않았다.","정저우 하이웨이리 식품공업 공식 면점 기술 자료; 페이지 분류와 회사 표기 확인","2026-11-18"],
  cn4Wenchang: ["https://en.wikipedia.org/wiki/Wenchang_chicken","en","Introduction and preparation","중국 하이난 원창의 백절 닭과 마늘·생강·소금 양념을 확인했다. 사료로 먹이는 코코넛·땅콩겨를 음식 성분으로 옮기지 않았다.","Wikipedia contributors","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP7_AS_057",
    name: "Sampan congee",
    scope: "광저우 팅자이죽의 죽 바탕과 선택 해산물·육류 고명",
    country: "광둥 음식표 및 개별 영·중문에서 광저우와 광둥 문화권을 확인했다.",
    limits: "돼지뼈 바탕은 영문에 명시되지만 모든 지역·업소 배합의 필수로 넓히지 않는다. 생선·새우·소고기·파는 가능한 구성으로 기록하며 짜량 같은 별도 곁들임은 빼었다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Canton", "Sampan congee row", ["rice"]),
      group("cn4Sampan", "Base and serving paragraphs", [], [["pork bones","돼지뼈"],["tofu","두부"],["fish","생선"],["shrimp","새우"],["pork","돼지고기"],["fried peanuts","볶은 땅콩"],["youtiao","유탸오"],["scallion","파"],["squid","오징어"],["cooked duck","익힌 오리"],["soy sauce","간장"],["oil","식용유"],["ginger","생강"]]),
      group("cn4SampanZh", "Optional ingredients paragraph", [], [["beef","소고기"],["pork skin","돼지껍질"],["jellyfish","해파리"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork bones"],["P002","possible","beef"],["P003","possible","fish"],["P008","possible","scallion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP7_AS_058",
    name: "Steamed pork patty with salted egg",
    scope: "소금절임 오리알을 넣은 광둥 돼지고기 찜과 쓴오이 변형",
    country: "광둥 음식표의 해당 명명 찜과 홍콩 조리팀의 변형을 대조했다.",
    limits: "쓴오이 조리표의 돼지 부위 불일치는 부위 확정에 사용하지 않았다. 해산물·쇠고기 부재를 인증하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Canton", "Steamed pork patty with salted egg row", ["ground pork","salted duck egg"]),
      group("cn4Patty", "Ingredient table and steps", [], [["bitter melon","쓴오이"],["scallion","파"],["egg white","달걀흰자"],["water","물"],["Shaoxing wine","소흥주"],["light soy sauce","연간장"],["sesame oil","참기름"],["starch","전분"],["sugar","설탕"],["pepper","후추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","ground pork"],["P008","possible","scallion"]],
    unknown: "P002 P003",
    presence: {"ground pork":"core"},
    refs: ["cn4DDCAuth","cn4DDCAbout"]
  }),
  makeFood({
    id: "WP7_AS_059",
    name: "Black bean spare ribs",
    scope: "두시를 넣어 찐 광둥 돼지갈비",
    country: "광둥 음식표와 중문 두시갈비의 광둥·홍콩 연결을 확인했다.",
    limits: "굴소스의 정확한 제품·원료는 미확인이다. 일반 갈비나 다른 동물의 갈비로 범위를 넓히지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Canton", "Spare ribs steamed with fermented black beans row", ["pork ribs","fermented black beans"]),
      group("cn4Ribs", "Preparation", [], [["garlic","마늘"],["ginger","생강"],["scallion","파"],["red chili","붉은 고추"],["soy sauce","간장"],["oyster sauce","굴소스(제품 미상)"],["cooking wine","조리주"],["sesame oil","참기름"],["sugar","설탕"],["salt","소금"],["starch","전분"],["pepper","후추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork ribs"],["P003","unknown","oyster sauce"],["P008","possible","garlic"]],
    unknown: "P002",
    presence: {"pork ribs":"core"}
  }),
  makeFood({
    id: "WP7_AS_060",
    name: "Cantonese stewed beef brisket",
    scope: "주후장으로 조린 광둥 소양지",
    country: "광둥 음식표의 주후우남 또는 우남면 행과 홍콩 전문 외식 조리법을 대조했다.",
    limits: "면과 제공하는 원문에서 양지 조림 단계만 가져왔다. 면은 이 조림 자체의 필수 재료로 넣지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Canton", "Stewed brisket row", ["beef brisket"]),
      group("cn4Brisket", "Brisket component and steps 1–4 only", [], [["potato","감자"],["shallot","샬롯"],["garlic","마늘"],["sugar","설탕"],["light soy sauce","연간장"],["corn starch","옥수수전분"],["oil","식용유"],["salt","소금"],["chu hou sauce","주후장"],["rock sugar","빙당"],["water","물"]]),
      group("cn4ChuHou", "Composition of linked 7 kg foodservice sauce", [], [["soybean","대두"],["wheat flour","밀가루"],["sesame paste","참깨장"],["fermented tofu","발효두부"],["alcohol","알코올"],["yeast extract","효모추출물"],["soybean oil","대두유"],["ginger","생강"],["dehydrated garlic","탈수마늘"],["modified corn starch","변성 옥수수전분"],["spices","향신료"],["E150a","카라멜색소 E150a"],["E202","보존료 E202"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef brisket"],["P008","possible","garlic"]],
    unknown: "P001 P003",
    presence: {"beef brisket":"core"}
  }),
  makeFood({
    id: "WP7_AS_063",
    name: "Beef brisket noodles",
    scope: "광둥 우남면의 국물·비빔 제공과 이금기 양지 비빔면",
    country: "광둥 음식표의 주후우남 또는 우남면 행과 홍콩 전문 외식 조리법을 대조했다.",
    limits: "원문 중국어 생면의 달걀 여부는 불명확하다. 국물형의 육수 종도 미확정이며 비빔면 조리표로 모든 국물을 확정하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Canton", "Beef brisket noodles served dry or in soup", ["noodles","beef brisket"]),
      group("cn4Brisket", "Ingredient list and steps 1–5", [], [["potato","감자"],["shallot","샬롯"],["garlic","마늘"],["sugar","설탕"],["light soy sauce","연간장"],["corn starch","옥수수전분"],["oil","식용유"],["salt","소금"],["chu hou sauce","주후장"],["rock sugar","빙당"],["water","물"]]),
      group("cn4ChuHou", "Composition of linked 7 kg foodservice sauce", [], [["soybean","대두"],["wheat flour","밀가루"],["sesame paste","참깨장"],["fermented tofu","발효두부"],["alcohol","알코올"],["yeast extract","효모추출물"],["soybean oil","대두유"],["ginger","생강"],["dehydrated garlic","탈수마늘"],["modified corn starch","변성 옥수수전분"],["spices","향신료"],["E150a","카라멜색소 E150a"],["E202","보존료 E202"]]),
      group("cn4Canton", "Served in soup branch", [], [["broth","국물(동물종 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef brisket"],["P008","possible","garlic"],["P001 P003","unknown","broth"]],
    unknown: "",
    presence: {"beef brisket":"core"}
  }),
  makeFood({
    id: "WP7_AS_061",
    name: "Sweet and sour pork",
    scope: "광둥식 돼지고기 구라오러우와 지정 탕수소스 배합",
    country: "광둥 음식표와 중문 구라오러우의 돼지고기형을 확인했다.",
    limits: "닭·새우·두부로 만드는 별도 명명 요리는 이 돼지고기형에 합치지 않았다. 소스의 채식 표시는 완성 음식의 채식 적합성이 아니다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Canton", "Sweet and sour pork row", ["pork"]),
      group("cn4Sweet", "Pork preparation only", [], [["bell pepper","피망"],["onion","양파"],["tamarind","타마린드"],["tomato ketchup","토마토 케첩"],["hawthorn","산사"],["sugar","설탕"],["lemon juice","레몬즙"],["starch","전분"],["oil","식용유"]]),
      group("cn4SweetRecipe", "Ingredient table and marinade", [], [["pineapple","파인애플"],["egg","달걀"],["salt","소금"],["sweet and sour sauce","지정 탕수소스"]]),
      group("cn4SweetSauce", "Exact named sauce composition", [], [["water","물"],["dried glucose syrup","건조 포도당시럽"],["pineapple juice concentrate","파인애플 농축액"],["tomato paste","토마토 페이스트"],["modified corn starch","변성 옥수수전분"],["acetic acid","초산"],["E160c","색소 E160c"],["E160a","색소 E160a"],["E415","안정제 E415"],["wheat","밀 함유 표시"],["soybean","대두 함유 표시"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P008","possible","onion"]],
    unknown: "P002 P003",
    presence: {"pork":"core"}
  }),
  makeFood({
    id: "WP7_AS_062",
    name: "Beef chow fun",
    scope: "광둥 소고기 하분 볶음과 황부추·굴소스 배합",
    country: "개별 백과의 광둥 소고기형과 이금기 홍콩 조리표를 대조했다.",
    limits: "다른 고기로 교체하라는 조리 팁을 이 소고기 음식의 필수 재료로 전파하지 않았다. 굴은 지정 제품을 사용하는 배합에만 해당한다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Canton", "Beef chow fun row", ["beef","ho fun noodles"]),
      group("cn4Chow", "Introduction and preparation", [], [["bean sprouts","숙주"],["soy sauce","간장"],["oil","식용유"]]),
      group("cn4ChowRecipe", "Ingredient table and seasonings", [], [["yellow chives","황부추"],["premium oyster sauce","구장특급 굴소스"],["sesame oil","참기름"],["corn starch","옥수수전분"],["dark soy sauce","노간장"],["light soy sauce","연간장"],["sugar","설탕"]]),
      group("cn4Oyster", "Exact sauce composition linked from recipe", [], [["oyster","굴"],["water","물"],["salt","소금"],["modified corn starch","변성 옥수수전분"],["wheat flour","밀가루"],["E621","증미제 E621"],["E150a","카라멜색소 E150a"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P003","possible","oyster"],["P008","possible","yellow chives"]],
    unknown: "P001",
    presence: {"beef":"core"}
  }),
  makeFood({
    id: "WP7_AS_185",
    name: "Paomo",
    scope: "산시 시안의 양 또는 소 파오모",
    country: "개별 백과에서 시안·산시의 국물과 밀빵 음식을 확인했다.",
    limits: "양 또는 소는 명명된 고기탕의 필수 대안으로만 판정한다. 절임마늘과 고추기름 등의 선택 제공을 필수로 만들지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Paomo", "Introduction and preparation", ["wheat flatbread","lamb","beef"], [["cellophane noodles","당면"],["Sichuan pepper","화자오"],["star anise","팔각"],["tsaoko","초과"],["cinnamon","계피"],["water","물"],["lamb oil","양기름"],["cilantro","고수"],["chili oil","고추기름"],["garlic","마늘"],["vinegar","식초"],["sugar","설탕"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","required_any_of","lamb","beef"],["P002","possible","beef"],["P008","possible","garlic"]],
    unknown: "P001 P003",
    promote: ["lamb","beef"],
    requiredAlternatives: [{"groupId":"R41_EXPR_A_WP7_AS_C185_I002_OR","names":["lamb","beef"],"expected":{"operator":"OR","required":false,"exhaustive":false},"sourceKey":"cn4Paomo","reason":"원문은 파오모의 고기탕을 양 또는 소로 명시한다. 이 명명된 두 고기 대안에 한정한 판독이며 모든 빵국물 요리로 확대하지 않는다."}]
  }),
  makeFood({
    id: "WP7_AS_186",
    name: "Biangbiang noodles",
    scope: "산시 비앙비앙면과 DayDayCook의 달걀·견과 소스형",
    country: "영·중문에서 산시 수타면의 정체성을 대조했다.",
    limits: "현대 조리팀의 달걀·참깨·땅콩형은 특정 변형이다. 백과 사오쯔의 동물종과 일반 조미료 배합은 미상이라 고기 부재를 추정하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Biang", "Introduction", ["noodles"]),
      group("cn4BiangZh", "Preparation", [], [["flour","밀가루"],["saozi topping","사오쯔 고명(배합 미상)"],["hot chili oil","뜨거운 고추기름"]]),
      group("cn4BiangRecipe", "Ingredient tables", [], [["water","물"],["salt","소금"],["oil","식용유"],["scallion","파"],["garlic","마늘"],["bay leaf","월계수잎"],["star anise","팔각"],["chili powder","고춧가루"],["light soy sauce","연간장"],["Sichuan pepper","화자오"],["cumin","커민"],["coriander powder","고수가루"],["curry powder","카레가루"],["sesame paste","참깨장"],["peanut butter","땅콩버터"],["black vinegar","흑초"],["sesame oil","참기름"],["sugar","설탕"],["egg","달걀"],["cucumber","오이"],["beetroot","비트"],["roasted peanuts","볶은 땅콩"],["cilantro","고수"],["white sesame","흰깨"]])
    ],
    predicates: [["E001 E003","possible","egg"],["E002 E004 E005 P001 P002 P003","unknown","saozi topping"],["P008","possible","garlic"]],
    unknown: "",
    refs: ["cn4DDCAuth","cn4DDCAbout"]
  }),
  makeFood({
    id: "WP7_AS_187",
    name: "Knife-cut noodle soup",
    scope: "산시 다퉁 도삭면 국물형과 전문 면점 기술 자료의 돼지고기 사오쯔",
    country: "개별 백과의 산시 다퉁 면과 제조사의 다퉁 조리 기술 자료를 대조했다.",
    limits: "볶음 도삭면은 별도다. 뼈국물은 선택이며 동물종이 미상이다. 香果·红寇의 정확한 종과 닭가루 제품은 미확정이다. 조리 온도·저장법은 앱에 전파하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Knife", "Introduction and soup preparation", ["flour","water","oil","broth"]),
      group("cn4KnifeRecipe", "Sections I–IV: ingredients, not safety advice", [], [["pork","돼지고기"],["star anise","팔각"],["Sichuan pepper","화자오"],["fennel","회향"],["xiangguo","香果(종 미확정)"],["cassia","계피"],["bay leaf","월계수잎"],["hongkou","红寇(종 미확정)"],["angelica dahurica","백지"],["scallion","파"],["ginger","생강"],["garlic","마늘"],["soy sauce","간장"],["vinegar","식초"],["chicken powder","닭가루(제품 미상)"],["salad oil","샐러드유"],["salt","소금"],["MSG","글루탐산나트륨"],["chili powder","고춧가루"],["onion","양파"],["carrot","당근"],["sweet wheat sauce","춘장류 단밀장"],["dry yellow bean paste","건황장"],["sesame paste","참깨장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002 P003","unknown","broth"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP7_AS_188",
    name: "Wenchang chicken",
    scope: "하이난 원창의 백절 닭과 생강·마늘 소스",
    country: "개별 백과에서 중국 하이난 원창의 음식과 닭 품종을 확인했다.",
    limits: "코코넛·땅콩겨는 닭 사료 설명이어서 완성 음식 재료로 넣지 않았다. 파류는 찍어 먹는 소스형이며 다른 제공형까지 필수로 단정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("cn4Wenchang", "Introduction and preparation only", ["chicken"], [["water","물"],["ginger","생강"],["garlic","마늘"],["salt","소금"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","garlic"]],
    unknown: "P001 P002 P003",
    presence: {"chicken":"core"}
  })
];
