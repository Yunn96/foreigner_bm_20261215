// Re-opened sources on 2026-11-16. The 13 November readings remain in review.mjs.
export const moreSources = {
  fideoRevision: ['https://en.wikipedia.org/w/index.php?title=Sopa_de_fideo&oldid=1356865019','en','Oldid 1356865019, Description, Spain/Mexico paragraph','당시 판본의 추가 재료에 피망, 토마토소스, 닭고기, 고추, 기름, 소금과 후추가 나온다. 필리핀형은 별도로 설명한다.'],
  mbejuEs: ['https://es.wikipedia.org/wiki/Mbey%C3%BA','es','Distribution and lead, paragraph beginning El mbeyú','파라과이 기원과 아르헨티나 북동부의 섭취를 구분해 명시한다.'],
  argentina: ['https://www.argentina.gob.ar/jefatura/turismo/viaja-por-argentina/mbeyu','es','Viaja por Argentina, Mbeyú, Corrientes y Misiones, two preparation paragraphs','현지 예시는 카사바 전분·치즈와 선택 가능한 버터 또는 기름을 설명한다. 기존 전통 돼지 지방형과 구분한다.','Argentine national government, tourism portal'],
  nzButter: ['https://en.wikipedia.org/wiki/New_Zealand_cuisine','en','Adopted dishes appearing in home cooking and restaurants','뉴질랜드의 가정과 식당에서 먹는 요리에 버터치킨을 명명한다.'],
  chButter: ['https://d21buns5ku92am.cloudfront.net/69601/documents/59888-1765873840-Just%20Eat%20Report%20Englisch-komprimiert-ef8465.pdf','en','Just Eat Switzerland Report 2025, PDF pages 13–14, order rankings','버터치킨 및 한식 부문 비빔밥의 스위스 주문 실적에 한정한 이용 근거다. 현지 배합 또는 인구 섭취 빈도를 확인하지 않는다.','Just Eat Switzerland, own order report, country-use evidence only']
};
const more = new Map();
const closed = {};
// All named rows below are transcriptions or translations of the cited section.
// Groups share a locator and inclusion rationale, not an inferred dietary class.
function finish(id, countryEvidence, nameEvidence, limits, groups, optionEvidence, possibleEvidence, notDocumented, edits = {}) {
  const assertions = {};
  for (const [src, evidence, names] of groups) for (const name of names.split('|')) {
    if (Object.hasOwn(assertions,name)) throw Error('Duplicate reading '+id+'/'+name);
    assertions[name]=[src,evidence];
  }
  more.set(id,edits);
  closed[id]={readDate:'2026-11-16',countryEvidence,nameEvidence,limits,assertions,optionEvidence,possibleEvidence,notDocumented};
}
const conditions = (codes,ingredient)=>Object.fromEntries(codes.split(' ').map(code=>[code,ingredient]));
const animal = 'E001 E002 E003 E004';
const meat = animal+' E005';
const group = (source,presence,reason,pairs) => pairs.map(([raw,ko])=>[raw,ko,presence,source,reason]);

finish('WP_D1347','미국 아칸소의 카도족, 피오리아족과 미시시피강의 역사적 기록이 있다. 현재의 점심·저녁 빈도는 확인되지 않았다.','Sagamite 첫 문단에서 음식명과 옥수수·동물성 지방 스튜를 식별했다.','지방의 축종은 미상이다. 카도족의 옥수수가루·도토리가루 예시는 별도 조리형이다.',[
  ['sagamite','도입부에서 서로 대체하는 옥수수 재료를 열거한다.','hominy|cornmeal|Indian corn'],
  ['sagamite','도입부의 동물성 지방. 동물 종류는 특정하지 않는다.','animal fat'],
  ['sagamite','첫 문단에서 추가할 수 있는 재료로 각각 명명한다.','beans|vegetables|smoked fish|wild rice|brown sugar|animal brains']
],conditions(animal,'animal fat'),{P003:'smoked fish'},['E005','P001','P002','P008']);

finish('WP7_AS_104','인도 델리의 정착 메뉴. 뉴질랜드의 가정·식당과 스위스의 배달 주문 자료에서 음식 이름을 확인했다. 두 목적지의 배합은 미확인.','Butter chicken, murgh makhani. Preparation의 닭 재움 양념과 토마토·버터 소스를 대상으로 했다.','가람 마살라의 하위 배합과 업소별 소스는 미확인. 고수는 선택 양념과 마무리 고명으로도 쓰인다. 난은 곁들임이다.',[
  ['butter','도입부와 조리 절의 닭고기·버터·토마토 소스.','chicken|butter|tomato'],
  ['butter','Preparation의 명명된 재움 양념. 마늘·생강은 소스에도 들어간다.','lemon juice|yogurt|Kashmiri red chilli|salt|garam masala|ginger|garlic'],
  ['butter','Preparation의 선택 가능한 소스 양념·농도 조절 재료.','cashew paste|cardamom|cumin|cloves|cinnamon|coriander|pepper|dried fenugreek leaves']
],{...conditions(meat,'chicken'),P008:'garlic'},{},['P001','P002','P003'],{sources:['nzButter','chButter']});

const thitSpice=group('thit','typical','베트남어 돼지고기·달걀형의 조림 양념',[['black pepper','후추'],['chili pepper','고추'],['sugar','설탕'],['caramel coloring sauce','캐러멜색 조림 양념']]);
const thitAromatic=group('thitFr','variant_only','프랑스어 조리 설명의 돼지고기·완숙 달걀형 향신 재료',[['ginger','생강'],['lemongrass','레몬그라스'],['coriander','고수']]);
const thitSchool=group('school','variant_only','조리학교 배합의 양념 또는 조림액',[['salt','소금'],['monosodium glutamate','글루탐산나트륨'],['water','물']]);
finish('WP_D1121','베트남어 문서는 베트남의 대중 밥집에서 보는 요리라고 한다. 학교 조리법은 남부식 예시다.','Thịt kho trứng의 별칭 thịt kho tàu. 여기서는 달걀과 코코넛물에 돼지고기를 조리는 형을 대상으로 한다.','삶는 물의 식초·소금과 완성품을 구별했다. 오리알·닭알·메추리알은 가능한 달걀 종류다. 죽순 추가형과 달걀 없는 다른 조리법은 별도다.',[
  ['thit','남부형의 돼지고기, 삶은 알과 코코넛물.','pork|boiled eggs|coconut juice'],
  ['thit','원문의 hoặc가 연결한 소스 대안.','fish sauce|soy sauce'],
  ['thitFr','베트남의 돼지고기·완숙 달걀 배합 설명에 명명된 향신 채소.','garlic|shallot|ginger|lemongrass|coriander'],
  ['thit','조림 양념 목록에 명명한다.','black pepper|chili pepper|sugar|caramel coloring sauce'],
  ['school','Ướp thịt와 Kho thịt에 쓰인 학교 배합.','salt|monosodium glutamate|water']
],{...conditions(meat,'pork'),P001:'pork'},{P003:'fish sauce',P008:'shallot'},['P002'],{add:[...thitSpice,...thitAromatic,...thitSchool],gap:'학교의 양념은 해당 배합에서만 확인했다. 개별 식당의 소스는 미확인.'});

finish('WP_D1342','파라과이 기원 음식이며 스페인어 문서와 아르헨티나 정부에서 아르헨티나 북동부의 섭취를 확인했다.','Mbeju / mbeyú. WP_E1476에 대응하는 영어 Ingredients의 전통 돼지 지방형을 확인했다.','아르헨티나 정부가 소개하는 치즈·전분형은 버터나 기름을 선택할 수 있다. 현재 ID의 돼지 지방 판정은 명시된 전통형에 한정한다. 달걀 사용 avevo, 카사바 가루 대체 fariña형도 구분한다.',[
  ['mbeju','Ingredients의 전통형 재료와 도입부의 카사바 전분을 대조했다.','cassava starch|corn flour|pork fat|salt|fresh cheese|milk']
],{...conditions(meat,'pork fat'),P001:'pork fat'},{},['P002','P003','P008'],{sources:['mbejuEs','argentina'],gap:'아르헨티나에도 복수 배합이 있다. 넓은 음식명으로 동일한 돼지 지방 사용을 보장할 수 없다.'});

const encTable=group('encocado','variant_only','새우형 재료표에서 확인',[['grated coconut','간 코코넛'],['oil','기름'],['butter','버터'],['sweet pepper','단고추'],['parsley','파슬리'],['white onion stalk','흰 양파 줄기'],['pepper','후추'],['cumin','쿠민'],['salt','소금']]);
const encHerb=group('encocado','typical','에스메랄다스 양념 설명',[['chillangua','칠랑구아'],['chirarán','치라란']]);
const encProtein=group('encocado','variant_only','현지 배합에서 열거한 대체 단백질',[['shellfish (concha)','조개류'],['paca','파카 고기'],['venison','사슴고기'],['guacharaca','과차라카 고기'],['peccary (tatabra)','페커리 고기']]);
finish('WP7_OT_102','에콰도르 에스메랄다스 해안의 일상 음식으로 Consumo에서 확인했다.','Encocado의 일반 설명 및 새우·생선·육류별 조리형을 대조했다.','밥·플랜틴은 곁들임이다. 페커리는 돼지와 별개로 기록했다. cilantro chillangua의 표기만으로 일반 고수와 같은 재료로 합치지 않았다. 모든 고기·해산물이 한 냄비에 필수라는 근거는 없다.',[
  ['encocado','코코넛 베이스. Preparación은 코코넛에서 젖을 짜는 법을 설명한다.','coconut milk'],
  ['encocado','일반 설명의 지역 양념. 모든 배합 필수인지 미확인.','garlic|onion|chillangua|chirarán'],
  ['encocado','해산물형과 가금·야생육형에 열거된 단백질.','fish|shrimp|crab|chicken|shellfish (concha)|paca|venison|guacharaca|peccary (tatabra)'],
  ['encocado','새우형 재료표에 명시된 구성.','grated coconut|oil|butter|sweet pepper|parsley|white onion stalk|pepper|cumin|salt'],
  ['encocado','Preparación의 생선 재움과 코코넛유 추출.','lemon juice|water']
],{},{...conditions(animal,'shrimp'),E005:'chicken',P003:'fish',P008:'garlic'},['P001','P002'],{add:[...encTable,...encHerb,...encProtein,...group('encocado','variant_only','생선 조리 예의 재움·추출',[['lemon juice','레몬즙'],['water','물']])]});

const kettle=group('fishSoup','variant_only','전통 솥 또는 생선 육수 조리 설명',[['fish stock','생선 육수'],['fish roe','어란'],['oil','기름'],['water','물'],['black pepper','후추'],['white wine','백포도주'],['vinegar','식초'],['tomato juice','토마토즙']]);
finish('WP5_EUX_019','헝가리 다뉴브·티서강 일대 요리. 세게드·퍽시·버여 지역형을 확인했다.','Fisherman’s soup의 헝가리어명 Halászlé. 파프리카를 쓰는 민물생선 수프.','생선의 머리·뼈·껍질·지느러미는 육수의 부분이다. 지역별 생선종, 퍽시·버여의 면과 곁들임 빵, 제공 와인을 구별했다. 민속형 양파 기준은 모든 배합에 확대하지 않았다.',[
  ['fishSoup','도입부에서 생선·파프리카를 요리의 기본으로 정의한다.','fish|paprika'],
  ['fishSoup','Preparation에서 육수에 넣을 수 있는 채소를 적는다. 전통 솥형은 양파를 볶는다.','red onions|green peppers|tomatoes'],
  ['fishSoup','Preparation의 생선 육수·알과 전통 솥형의 조리유·물·선택 조미료.','fish stock|fish roe|oil|water|black pepper|white wine|vinegar|tomato juice']
],{...conditions(animal,'fish'),P003:'fish'},{P008:'red onions'},['E005','P001','P002'],{add:kettle});

const ikanSpice=group('ikan','typical','Marination and spices의 흔한 조합',[['chili pepper','고추'],['coriander','고수'],['tamarind juice','타마린드즙'],['candlenut','캔들넛'],['turmeric','강황'],['galangal','갈랑갈'],['salt','소금']]);
const ikanRegional=group('ikan','variant_only','지역 양념 또는 굽는 동안 바르는 기름의 대안',[['sweet soy sauce','단간장'],['coconut oil','코코넛유'],['margarine','마가린'],['shrimp paste','새우 페이스트']]);
finish('WP7_AS_170','인도네시아 여러 섬에서 볼 수 있는 생선·해산물 구이로 현지 지역형과 식당 이용을 확인했다.','Ikan bakar의 말레이·인도네시아어 이름과 숯불구이 조리형.','생선종은 구라미·잉어류 등 여러 예가 있으며 종별 재료를 모든 요리에 요구하지 않는다. 단간장이 없는 지역형도 있다. 바나나 잎은 조리 덮개, 밥·레몬·곁들임 삼발은 별도다.',[
  ['ikan','도입부의 생선 또는 기타 해산물. 오징어와 새우는 Variants의 예다.','fish|fish or other animal seafood|squid|shrimp'],
  ['ikan','Marination and spices에서 일반적으로 쓰는 양념.','shallot|garlic|chili pepper|coriander|tamarind juice|candlenut|turmeric|galangal|salt'],
  ['ikan','순한 단간장형·양념 바름·벨라찬 재움은 지역별 변형이다.','sweet soy sauce|coconut oil|margarine|shrimp paste']
],conditions(animal,'fish or other animal seafood'),{P003:'fish',P008:'shallot'},['E005','P001','P002'],{add:[...ikanSpice,...ikanRegional]});

finish('WP_D1355','영어의 스페인·멕시코 문단과 스페인어 México, IMSS 두 조리표에서 멕시코 연결을 확인했다.','Sopa de fideo. 멕시코식 가는 면 수프, 닭육수형과 물로 끓이는 기관 조리형을 구분했다.','피망과 토마토소스는 영어 판본에 추가 재료로 등장한다. 멕시코 단독 필수성은 미확인이다. 필리핀형, 국물 농축액과 면의 전체 하위 성분은 범위 밖이다.',[
  ['fideoRevision','원 판본 Description의 가는 면, 육수 및 추가 재료. 피망은 지역 공통 필수로 단정할 수 없다.','thin noodles|stock|bell pepper|tomato sauce|chili pepper|vegetable oil|black pepper'],
  ['fideo','México 조리 문단의 토마토·향신 채소·소금과 가능한 닭고기 조각, 닭육수 농축액.','onion|garlic|tomatoes|chicken|chicken stock|salt'],
  ['imss','두 개별 조리표. 기본형의 물과 카놀라유, 닭고기형의 당근.','water|canola oil|carrot']
],{},{...conditions(meat,'chicken stock'),P008:'onion'},['P001','P002','P003'],{sources:['fideoRevision'],presence:{'bell pepper':'optional','tomato sauce':'optional',chicken:'variant_only'},add:[...group('fideoRevision','optional','스페인·멕시코 문단에서 추가 재료로 명시',[['chili pepper','고추'],['vegetable oil','식물성 기름'],['black pepper','후추']]),...group('fideo','typical','México의 조림 양념',[['salt','소금']]),...group('imss','variant_only','IMSS의 해당 조리표',[['water','물'],['canola oil','카놀라유'],['carrot','당근']])],gap:'피망의 스페인·멕시코 추가 재료 근거를 당시 판본에서 회수했다. 멕시코 전역 필수성은 미확인.'});

export function continueReviews(priorReviews, priorDetails) {
  const reviews=priorReviews.map(previous=>{
    if (!more.has(previous.id)) return previous;
    const x=more.get(previous.id);
    return {...previous,sources:[...previous.sources,...(x.sources??[])],add:[...(previous.add??[]),...(x.add??[])],presence:{...previous.presence,...x.presence},gap:x.gap??previous.gap};
  });
  const details={...priorDetails};
  for (const r of reviews) if (closed[r.id]) details[r.id]={...closed[r.id],foodSources:r.sources};
  return {reviews,details};
}
