import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  thMango: ["https://en.wikipedia.org/wiki/Mango_sticky_rice","en","Infobox, preparation, Malaysia and Thailand variants","태국·말레이시아 본문과 동북인도 정보상자 연결을 읽었다. 다른 찹쌀 디저트의 포장 설명은 이 음식에 전용하지 않는다.","Wikipedia contributors","2026-11-18"],
  thMassaman: ["https://en.wikipedia.org/wiki/Massaman_curry","en","Description and cooking paragraphs","채식 대체·돼지 포함 육류 변형과 페이스트 재료를 대조했다. coconut cream은 유제품 크림으로 바꾸지 않는다.","Wikipedia contributors","2026-11-18"],
  thBanhduc: ["https://en.wikipedia.org/wiki/B%C3%A1nh_%C4%91%C3%BAc","en","Northern, southern and Thai Trat identity","북부 짠 고명·남부 단맛의 차이를 읽었다. 인라인 인용 부족 경고와 지역 한정을 보존한다.","Wikipedia contributors","2026-11-18"],
  thBanhducTh: ["https://th.wikipedia.org/wiki/บั๊ญดุ๊ก","th","Trat identity, northern and southern sections","뜨랏 클롱야이의 이름과 남부형 석회수·판단·시럽을 확인했다. 두 언어판은 독립적인 기관 검증으로 세지 않는다.","Wikipedia contributors","2026-11-18"],
  thUlam: ["https://en.wikipedia.org/wiki/Nasi_ulam","en","Definition, Malaysian and Indonesian variants","태국·말레이시아·인도네시아 음식군 연결과 지역 고명·허브를 확인했다. 건강 우열 주장은 채택하지 않는다.","Wikipedia contributors","2026-11-18"],
  thUlamRedirect: ["https://en.wikipedia.org/wiki/Khao_yam","en","Redirect and displayed identity","기존 Khao_yam 링크가 Nasi ulam으로 연결됨을 확인했다. 태국 이름의 모든 음식과 모든 지역 구성이 동일하다는 증거가 아니다.","Wikipedia contributors","2026-11-18"],
  thDadar: ["https://en.wikipedia.org/wiki/Dadar_gulung","en","Identity and ingredients/cooking","인도네시아·말레이시아·스리랑카 별칭과 태국 정보상자 연결, 달걀 반죽·코코넛 소·마가린을 읽었다.","Wikipedia contributors","2026-11-18"],
  thKerabu: ["https://en.wikipedia.org/wiki/Nasi_kerabu","en","Preparation and varieties; Malaysia and Pattani identity","파타니와 말레이시아 지역형 및 선택 반찬·허브를 확인했다. almost always 동물성 반찬을 필수로 확정하지 않았다.","Wikipedia contributors","2026-11-18"],
  thDagang: ["https://en.wikipedia.org/wiki/Nasi_dagang","en","Components and Malaysia/Thailand/Indonesia variants","밥·카레·피클·달걀·지역별 곁들임을 구별했다. 조리 절의 인용 보강 경고를 보존한다.","Wikipedia contributors","2026-11-18"],
  thCurryPuff: ["https://en.wikipedia.org/wiki/Curry_puff","en","Pastry, common ingredients, India/Malaysia/Thailand variants","세 국가의 채소·달걀·생선·닭고기 소와 반죽을 확인했다. 미국 크림치즈 및 별도 싱가포르 디저트 변형을 이 범위에 합치지 않는다.","Wikipedia contributors","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D030",
    name: "Mango sticky rice",
    scope: "태국·말레이시아 망고 찹쌀밥 디저트와 정보상자의 동북인도 연결",
    country: "태국·말레이시아는 명명 지역 본문, 인도는 동북인도 정보상자에만 연결돼 근거 강도가 다르다.",
    limits: "동북인도의 개별 배합·실제 소비 빈도는 이번 원문에 없다. 재료에 동물성이 적혀 있지 않음을 부재·비건 인증으로 바꾸지 않는다. 코코넛을 덜 쓰는 지역 및 고명 선택을 구분했다.",
    readDate: "2026-11-18",
    groups: [
      group("thMango", "Preparation, white/black rice and Thai optional toppings", ["glutinous rice","mango","coconut milk","salt","palm sugar"], [["mung beans","녹두"],["black glutinous rice","흑찹쌀"],["sesame seeds","참깨"]])
    ],
    predicates: [],
    unknown: "E001 E002 E003 E004 E005 P001 P002 P003 P008"
  }),
  makeFood({
    id: "WP_D225",
    name: "Massaman curry",
    scope: "태국 마사만 카레의 고기·두부·양념 변형",
    country: "태국 음식 정의를 확인했다. 기존 스위스 식사 목적지 연결은 태국 기원과 구별해 보존하며 새 이용 빈도로 확정하지 않는다.",
    limits: "두부·채식형이 있어 고기·생선소스·새우페이스트를 모든 형태의 필수로 만들지 않는다. 무슬림 기원만으로 돼지고기 부재를 단정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thMassaman", "Description and paste / cooking components", ["potato","onion","coconut milk","curry paste","peanuts","chicken","tofu","fish sauce","shrimp paste"], [["duck","오리고기"],["beef","소고기"],["venison","사슴고기"],["mutton","양고기"],["goat","염소고기"],["pork","돼지고기"],["cashews","캐슈너트"],["bay leaves","월계수잎"],["cardamom","카다멈"],["cinnamon","계피"],["star anise","팔각"],["palm sugar","야자당"],["chili","고추"],["tamarind","타마린드"],["cloves","정향"],["cumin","커민"],["nutmeg","육두구"],["mace","메이스"],["coriander seeds","고수씨"],["lemongrass","레몬그라스"],["galangal","갈랑갈"],["white pepper","흰후추"],["shallots","샬롯"],["garlic","마늘"],["coconut cream","코코넛크림"],["salt","소금"],["oranges","오렌지"],["orange juice","오렌지즙"],["pineapple juice","파인애플즙"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P001","possible","pork"],["P002","possible","beef"],["P003","possible","shrimp paste"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D676",
    name: "Bánh đúc",
    scope: "베트남 반득의 북부 짠 고명형·남부 단맛형과 태국 뜨랏 연결",
    country: "영문·태국어 모두 베트남 음식과 태국 뜨랏 클롱야이 연결을 명시한다.",
    limits: "돼지·새우는 북부형 선택 고명이며 남부 단맛형의 필수 재료가 아니다. 종류 미상 곁들임 고기는 소고기로 확정하지 않는다. 태국 지역 이름이 같다는 이유로 베트남 모든 토핑을 태국 배합에 단정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thBanhduc", "Northern garnishes, southern dessert and taro variant", ["rice flour","corn flour","ground pork","ground shrimp","peanut","fish sauce","coconut milk"], [["fried onions","튀긴 양파"],["sesame seeds","참깨"],["salt","소금"],["lime juice","라임즙"],["soy sauce","간장"],["steamed meat","곁들임 고기(종 미상)"],["mushrooms","버섯"],["pandan","판단잎"],["taro","토란"]]),
      group("thBanhducTh", "Southern preparation only", [], [["limewater","석회수"],["syrup","시럽"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","ground pork"],["P002","unknown","steamed meat"],["P003","possible","ground shrimp"],["P008","possible","fried onions"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D686",
    name: "Nasi ulam",
    scope: "나시 울람 음식군의 태국·인도네시아·말레이시아 지역 구성",
    country: "기존 Khao_yam 링크가 Nasi ulam으로 리다이렉트되며 본문은 세 나라 음식군 연결을 명시한다.",
    limits: "베타위의 소고기·달걀 고명과 페라나칸의 건어·새우를 구별했다. 태국 카오얌의 독립 배합 완결성이나 모든 국가의 실제 이용 빈도를 새로 확정한 것은 아니다. 곁들임 완자·크래커의 세부 배합은 미확인이다.",
    readDate: "2026-11-18",
    groups: [
      group("thUlam", "Definition, Malaysian and Indonesian ingredient paragraphs", ["rice","herbs","vegetables","lemon basil","Vietnamese mint","torch ginger"], [["centella leaves","병풀잎"],["sambal","삼발"],["grated coconut","간 코코넛"],["peanuts","땅콩"],["cosmos caudatus leaves","울람라자 잎"],["cashew leaves","캐슈나무잎"],["water celery","워터셀러리"],["wild betel leaves","와일드베텔잎"],["galangal","갈랑갈"],["lemongrass","레몬그라스"],["ginger","생강"],["red onion","적양파"],["black pepper","흑후추"],["fried fish","생선튀김"],["kerisik","볶은 코코넛 페이스트"],["mint","민트"],["kaffir lime leaves","카피르라임잎"],["turmeric leaves","강황잎"],["sand ginger leaves","샌드진저잎"],["shallot","샬롯"],["salted fish","소금절임 생선"],["dried shrimp","말린 새우"],["chili","고추"],["cucumber","오이"],["serundeng","코코넛 세룬뎅"],["beef jerky","소고기 육포"],["omelette","달걀 오믈렛"],["potato fritter","감자 프리터"],["tofu","두부"],["tempeh","템페"],["krupuk","크루푹(배합 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef jerky"],["P003","possible","dried shrimp"],["P008","possible","shallot"]],
    unknown: "P001",
    refs: ["thUlamRedirect"]
  }),
  makeFood({
    id: "WP_D706",
    name: "Dadar gulung",
    scope: "다다르 굴룽의 달걀 반죽과 코코넛 소",
    country: "인도네시아·말레이시아·스리랑카 별칭은 본문, 태국 연결은 정보상자에 있다. 태국 고유 배합은 별도로 확인되지 않았다.",
    limits: "달걀은 읽은 반죽의 필수 구성이다. 마가린은 기름·유제품 원료를 특정하지 않아 유래 미확정으로 남겼다. 소스·브랜드의 부재를 인증하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thDadar", "Batter, filling and frying", ["rice flour","egg","coconut milk","grated coconut","palm sugar","pandan"], [["salt","소금"],["suji leaves","수지잎"],["cinnamon","계피"],["water","물"],["margarine","마가린(원료 미상)"]])
    ],
    predicates: [["E001 E003","core","egg"],["E002 E004 E005 P001 P002","unknown","margarine"]],
    unknown: "P003 P008",
    presence: {"egg":"core"}
  }),
  makeFood({
    id: "WP_D709",
    name: "Nasi kerabu",
    scope: "말레이시아·태국 파타니 나시 크라부의 밥·샐러드·선택 반찬",
    country: "말레이시아 동부와 태국 파타니 이름·지역 연결을 확인했다.",
    limits: "생선·닭·달걀은 반찬 변형이며 동시에 필수인 조합이 아니다. 일반 meat와 크래커 배합을 특정 고기로 단정하지 않는다. 백미·강황밥도 있어 청색 꽃을 모든 형태의 필수로 정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("thKerabu", "Preparation, side dishes and salad choices", ["rice","herbs","butterfly pea flowers","dried fish","fried chicken"], [["turmeric","강황"],["lemongrass","레몬그라스"],["kaffir lime leaves","카피르라임잎"],["pandan","판단잎"],["syzygium multiflora","시지기움 잎"],["ginger","생강"],["palm sugar","야자당"],["coconut milk","코코넛밀크"],["cucumber","오이"],["lettuce","상추"],["cowpea","동부콩"],["green beans","그린빈"],["water spinach","공심채"],["bok choy","청경채"],["onion","양파"],["green onion","파"],["cabbage","양배추"],["paprika","파프리카"],["chili","고추"],["knotweed","여뀌"],["bamboo shoots","죽순"],["mung bean sprouts","숙주"],["seafood","해산물"],["meat","고기(종 미상)"],["stuffed pepper","솔록라다 고추소"],["grated coconut","간 코코넛"],["salted duck egg","소금절임 오리알"],["salted chicken egg","소금절임 달걀"],["keropok","크로푹(배합 미상)"],["sambal","삼발"],["budu","부두(배합 미상)"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","fried chicken"],["P001 P002","unknown","meat"],["P003","possible","dried fish"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D710",
    name: "Nasi dagang",
    scope: "나시 다강의 말레이시아·태국 남부·인도네시아 지역형",
    country: "말레이시아 두 지역, 태국 파타니·얄라·나라티왓, 인도네시아 나투나·아남바스 설명을 대조했다.",
    limits: "생선 카레·닭·새우는 대안이고 달걀·피클도 별도 구성이다. 인도네시아 훈제생선과 태국 허브달걀을 모든 접시의 필수로 합치지 않는다. 인용 부족 경고를 기록했다.",
    readDate: "2026-11-18",
    groups: [
      group("thDagang", "Rice, curry, sides and regional variants", ["rice","coconut milk","shallot","fenugreek","lemongrass","fish","chicken","prawn"], [["galangal","갈랑갈"],["chili paste","고추 페이스트"],["turmeric","강황"],["grated coconut","간 코코넛"],["hard boiled egg","삶은 달걀"],["rice vinegar","쌀식초"],["sugar","설탕"],["cucumber","오이"],["chili","고추"],["carrot","당근"],["chili sambal","고추 삼발"],["telur pindang","허브에 삶은 달걀"],["smoked fish","훈제생선"],["bilimbi","빌림비"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P003","possible","prawn"],["P008","possible","shallot"]],
    unknown: "P001 P002"
  }),
  makeFood({
    id: "WP_D718",
    name: "Curry puff",
    scope: "카레퍼프의 인도·말레이시아·태국 소와 반죽 변형",
    country: "세 나라별 문단과 현지 이름을 확인했다. 별도 국가 퍼프 예시는 이 조리 범위에 섞지 않았다.",
    limits: "채소·달걀·정어리·고기 소는 대안이다. 일반 마가린의 원료와 일부 카레소 세부 배합은 미확정이다. 미국식 크림치즈를 세 국가 기본 재료로 전파하지 않았다.",
    readDate: "2026-11-18",
    groups: [
      group("thCurryPuff", "Pastry, selected countries and common filling list", ["pastry shell","curry filling","chicken","potato","egg","sardine"], [["wheat flour","밀가루"],["water","물"],["salt","소금"],["oil","기름(종 미상)"],["margarine","마가린(원료 미상)"],["curry powder","카레가루"],["garam masala","가람마살라"],["onion","양파"],["carrot","당근"],["radish","무"],["tofu","두부"],["sweet chili sauce","스위트칠리소스"],["durian","두리안"],["beef","소고기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","chicken"],["P001","unknown","margarine"],["P002","possible","beef"],["P003","possible","sardine"],["P008","possible","onion"]],
    unknown: ""
  })
];
