// Source readings of 13 November 2026. Ingredient names below are normalized
// English labels. Source URLs, original language and exact scope live with each reading.
const wiki = title => `https://en.wikipedia.org/wiki/${title}`;
export const sources = {
  cebolada: [wiki('Cebolada'), 'en', 'Lead and Dishes with cebolada, paragraphs on beef steak and the onion sauce', '세볼라다는 양파가 주재료인 소스이며 명명된 쇠고기 요리가 이 소스를 사용한다. 와인·식초·버터는 추가 구성으로 소개한다.'],
  sagamite: [wiki('Sagamite'), 'en', 'Lead and immediately following Caddo paragraph', '첫 문단은 옥수수 계열 대안과 동물성 지방을 기본으로 쓰고 콩·채소·야생쌀·흑설탕·훈제 생선·동물 뇌를 넣을 수 있다고 설명한다. 카도족 조리형 설명은 별도다.'],
  butter: [wiki('Butter_chicken'), 'en', 'Preparation, marinade, sauce and optional spices', '닭의 재움 양념에 마늘·생강 페이스트·요구르트 등이, 토마토와 버터를 쓰는 소스에도 마늘이 나온다. 소스의 양념과 캐슈 사용은 조리형별로 달라진다.'],
  thit: ['https://vi.wikipedia.org/wiki/Th%E1%BB%8Bt_kho_h%E1%BB%99t_v%E1%BB%8Bt', 'vi', 'Thịt kho trứng, opening description and regional comparison', '같은 이름인 thịt kho tàu를 명시한다. 본문은 간장 또는 피시소스를 제시한다. 남부식 돼지고기·삶은 달걀·코코넛물과 달리 북부 예시는 달걀·코코넛물을 생략한다. 출처 보강 안내가 붙어 있다.'],
  thitFr: ['https://fr.wikipedia.org/wiki/Porc_au_caramel','fr','Vietnamese pork and boiled egg preparation','돼지고기·삶은 달걀·코코넛물 조리형의 양념 예로 마늘과 샬롯을 든다.'],
  school: ['https://saigontourist.edu.vn/cach-nau-thit-kho-tau.html', 'vi', 'Cách làm thịt kho tàu, Nguyên liệu and Thực hiện, especially Kho thịt', '조리학교의 남부식 배합은 돼지고기·오리알·코코넛물과 피시소스를 사용한다. 기관 자료는 이 조리형의 사례에 한정한다.', 'Trường Saigontourist, same institutional site lists Vietnamese culinary training courses under Kỹ thuật chế biến món ăn Việt.'],
  mbeju: [wiki('Mbeju'), 'en', 'Infobox, lead on variations, and Ingredients', '일반 표는 지방을 적고, 전통 배합에는 돼지 지방·치즈·우유를 명시한다. 달걀은 표와 avevo형에 나온다. 기존 수집의 WP_E1476 및 음식의 unresolved_components는 전통형의 부분 구성임을 적었다.'],
  encocado: ['https://es.wikipedia.org/wiki/Encocado','es','Ingredient table, lead, Preparación', '새우 배합 표와 양념 예에 마늘·양파가 있으며 생선·갑각류·가금류·야생고기형을 다룬다. 개별 양념이 가족 전체의 공통 필수라는 근거는 부족하다.'],
  fishSoup: [wiki("Fisherman's_soup"), 'en','Lead, Preparation including kettle method', '국물 설명은 채소에 양파가 들어갈 수 있다고 하며 전통 솥 조리에서는 양파를 볶는다. 생선과 파프리카로 국물을 낸다. 문서에 인용 보강 안내가 있다.'],
  hungary: ['https://hu.wikipedia.org/wiki/Hal%C3%A1szl%C3%A9','hu','Opening description of népi halászlé and A hagyma', '헝가리 전통 민속 조리형 설명은 양파와 파프리카를 필수로 규정한다. 모든 지역의 모든 버전에 대한 양화로 확대하기는 어렵다.'],
  ikan: [wiki('Ikan_bakar'),'en','Lead, preparation and Variants', '생선 또는 그 밖의 해산물 구이를 다룬다. 오징어·새우는 다른 해산물의 예이며 전체 목록은 열려 있다. 흔한 양념에는 샬롯·마늘이 있다.'],
  fideo: ['https://es.wikipedia.org/wiki/Sopa_de_fideos','es','Variedades, México paragraph', '멕시코식 설명은 면을 기름에 볶고 토마토·양파·마늘·닭육수 농축액을 사용한다. 닭고기 조각은 일부 조리형이다.'],
  imss: ['https://www.imss.gob.mx/sites/all/statics/pdf/procedimientos/3D12-003-001.pdf','es','Procedure 3D12-003-001. Distinct recipe tables Sopa de fideo and Sopa de fideos con pollo (text lines 7773–7792).','첫 표에는 가는 면·토마토·흰 양파·마늘·카놀라유·물, 다음 닭고기형 표에는 닭가슴살과 닭 삶은 국물이 있다. 이 문서의 두 배합을 구분했다.','Instituto Mexicano del Seguro Social, official imss.gob.mx institutional procedure and named recipe tables.'],
  georgia: [wiki('Georgian_cuisine'),'en','Meat, named Chashushuli entry', '앱의 명명 조리형에 맞는 매콤한 쇠고기·토마토 스튜 설명이다.'],
  chash: [wiki('Chashushuli'),'en','Lead and Preparation', '개별 문서는 송아지·쇠고기·양고기형, 토마토·토마토 페이스트 대안, 양파·마늘, 일부 조리법의 단고추를 기술한다.']
};
// A decision references named evidence and a specific ingredient row. Changes
// to a row's presence also affect the direct ingredient exclusion, so test both.
export const reviews = [
 {id:'WP_D1190',name:'Bifes de cebolada',sources:['cebolada'],scope:'세볼라다 소스를 곁들인 쇠고기 스테이크',priorities:['exposure:P008'],
  presence:{'white wine':'unknown',vinegar:'unknown',butter:'unknown'},add:[['onion','양파','core','cebolada','세볼라다 소스의 명시된 주재료']],decisions:[['P008','core','onion'],...['E001','E002','E003','E004','E005','P002'].map(o=>[o,'core','beef steak'])]},
 {id:'WP_D1347',name:'Sagamité',sources:['sagamite'],scope:'첫 문단의 옥수수와 동물성 지방 스튜',priorities:['exposure:E003','exposure:E004'],add:[['smoked fish','훈제 생선','optional'],['wild rice','야생쌀','optional'],['brown sugar','흑설탕','optional'],['animal brains','동물의 뇌','optional']],decisions:[['E003','core','animal fat'],['E004','core','animal fat'],['P003','possible','smoked fish']],gap:'동물성 지방의 축종은 미상이다. 카도족의 별도 역사적 조리형은 이 구성의 판정 범위 밖이다.'},
 {id:'WP7_AS_104',name:'Butter chicken',sources:['butter'],scope:'Preparation에 적힌 마늘 재움 양념과 토마토 소스형',priorities:['exposure:P008'],add:[['garlic','마늘','core','butter','마늘 페이스트와 소스'],['ginger','생강','core'],['yogurt','요구르트','core'],['lemon juice','레몬즙','core'],['Kashmiri red chilli','카슈미르 고추','core'],['salt','소금','core'],['garam masala','가람 마살라','core'],['cashew paste','캐슈 페이스트','optional'],['cardamom','카르다몸','optional'],['cumin','쿠민','optional'],['cloves','정향','optional'],['cinnamon','계피','optional'],['coriander','코리앤더','optional'],['pepper','후추','optional'],['dried fenugreek leaves','말린 호로파 잎','optional']],decisions:[['P008','core','garlic']],gap:'가람 마살라의 세부 배합은 특정하지 않는다. 코리앤더는 고명으로도 나온다.'},
 {id:'WP_D1121',name:'Thịt kho tàu',sources:['thit','school','thitFr'],scope:'돼지고기·달걀·코코넛물 조리형, 간장/피시소스 변형',priorities:['exposure:P003'],add:[['fish sauce','피시소스','variant_only','thit','간장과 대안 관계'],['soy sauce','간장','variant_only','thit','피시소스와 대안 관계'],['garlic','마늘','variant_only','thitFr'],['shallot','샬롯','variant_only','thitFr']],decisions:[['P003','possible','fish sauce'],['P008','possible','garlic','shallot']],gap:'영어 원문 재접근은 시간 초과. 베트남어 본문과 학교 조리법을 직접 읽음. 소스 선택은 업소별 미확인.'},
 {id:'WP_D1342',name:'Mbeju',sources:['mbeju'],scope:'기존 WP_E1476 및 WP_C1342가 기록한 전통 돼지 지방·치즈·우유형',priorities:['precision:E002'],decisions:[['E002','core','pork fat'],['E003','core','pork fat'],['E004','core','milk'],['E005','core','pork fat'],['P001','core','pork fat']],gap:'음식 일반명에는 다른 형태도 있다. 아르헨티나에서의 배합과 다른 변형의 지방 원료는 미확인.'},
 {id:'WP7_OT_102',name:'Encocado',sources:['encocado'],scope:'해산물·닭고기 등 다양한 에콰도르식 엔코카도',priorities:['precision:P008'],presence:{garlic:'typical',onion:'typical',chicken:'variant_only'},decisions:[['P008','possible','garlic','onion']],gap:'마늘·양파는 출처에 있는 양념이다. 모든 변형의 공통 필수 재료인지는 미확인.'},
 {id:'WP5_EUX_019',name:'Halászlé (fisherman’s soup)',sources:['fishSoup','hungary'],scope:'헝가리 헐라슬레의 지역형을 포함한 기록',priorities:['precision:P008'],presence:{'red onions':'typical','green peppers':'optional',tomatoes:'optional'},decisions:[['P008','possible','red onions']],gap:'전통 솥 조리형은 양파가 필수다. 일반 조리형까지 적용하는 조건은 보류한다.'},
 {id:'WP7_AS_170',name:'Ikan bakar',sources:['ikan'],scope:'생선 또는 기타 동물성 해산물을 굽는 인도네시아식 조리형',priorities:['precision:P003'],presence:{fish:'variant_only'},add:[['fish or other animal seafood','생선 또는 그 밖의 동물성 해산물','core'],['squid','오징어','variant_only'],['shrimp','새우','variant_only'],['shallot','샬롯','typical'],['garlic','마늘','typical']],decisions:[...['E001','E002','E003','E004'].map(o=>[o,'core','fish or other animal seafood']),['P003','possible','fish','squid','shrimp'],['P008','possible','shallot','garlic']],gap:'기타 해산물의 범위가 열려 있어 생선·갑각류·연체동물이라는 세 분류 전체에 대한 확정 제외를 유보한다.'},
 {id:'WP_D1355',name:'Sopa de fideo',sources:['fideo','imss'],scope:'멕시코의 가는 면 수프, 물·닭육수 배합 구별',priorities:['source'],presence:{stock:'variant_only','bell pepper':'unknown'},add:[['chicken stock','닭육수','variant_only','fideo','멕시코식 닭육수 농축액 배합']],decisions:['E001','E002','E003','E004','E005'].map(o=>[o,'possible','chicken stock']),gap:'영어 원문 재접근 시간 초과. 피망은 이번 두 출처에서 확인하지 못했다. 돼지·소·수산물 부재를 확정할 근거는 없다.'},
 {id:'WP5_EU_017',name:'Chashushuli (beef form)',sources:['georgia','chash'],scope:'Georgian cuisine의 쇠고기·토마토형',priorities:['scope'],decisions:[['P002','core','beef'],['P008','core','onions','garlic']],gap:'돼지고기와 수산물 부재는 미확인. 송아지·양고기형은 별도 변형이다.'}
];

// Closure is for the recorded food composition and nine currently implemented
// ingredient exclusions. Each displayed ingredient must have its own reading.
export const detailedReview = {
  WP_D1190: {
    nameEvidence:'Cebolada, Dishes with cebolada. Both bifes de cebolada and bife de cebolada are explicitly named.',
    countryEvidence:'포르투갈 음식이며 포르투갈 식당에서 자주 보이는 메뉴라는 문헌 근거가 있다. 점심·저녁별 이용 빈도는 미확인.',
    foodSources:['cebolada'],
    assertions:{'beef steak':['cebolada','해당 요리 문단의 얇게 썬 쇠고기 스테이크'],cebolada:['cebolada','스테이크와 함께 사용하는 명명 소스'],onion:['cebolada','소스 정의 문단에서 양파가 주재료임을 확인'],'white wine':['cebolada','추가되는 재료로 명명, 공통 필수 여부 미확인'],vinegar:['cebolada','추가되는 재료로 명명, 공통 필수 여부 미확인'],butter:['cebolada','추가되는 재료로 명명, 공통 필수 여부 미확인']},
    optionEvidence:{E001:'beef steak',E002:'beef steak',E003:'beef steak',E004:'beef steak',E005:'beef steak',P002:'beef steak',P008:'onion'},
    notDocumented:['P001','P003'],
    limits:'전통 곁들임인 튀긴 감자는 스테이크 구성에서 구분한다. 소스의 나머지 배합, 식당별 추가 재료와 조리유는 미확인.'
  },
  WP5_EU_017: {
    nameEvidence:'Georgian cuisine, Meat, Chashushuli (ჩაშუშული). The general Chashushuli article corroborates the local name.',
    countryEvidence:'조지아 요리 문서의 Meat 목록에 쇠고기·토마토형이 인기 육류 요리 중 하나로 명시돼 있다. 전국 섭취 빈도는 미측정.',
    foodSources:['georgia','chash'],
    assertions:{beef:['georgia','Meat 항목의 쇠고기 스튜로 조리형 고정'],tomatoes:['georgia','같은 항목의 토마토 베이스'],onions:['chash','개별 음식 조리 설명의 필수 양파'],garlic:['chash','같은 조리 설명의 필수 마늘'],'sweet pepper':['chash','일부 조리법이 사용하는 단고추']},
    optionEvidence:{E001:'beef',E002:'beef',E003:'beef',E004:'beef',E005:'beef',P002:'beef',P008:'onions'},
    notDocumented:['P001','P003'],
    limits:'개별 문서의 송아지·양고기, 토마토 페이스트 대안은 일반 음식의 변형이다. 선택한 쇠고기형의 모든 조미료·소스와 업소 배합은 미확인.'
  }
};
