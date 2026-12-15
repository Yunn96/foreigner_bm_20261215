import {makeFood} from'./record.mjs';
const S=(url,loc,note,publisher)=>[url,'en',loc,note,publisher,'2026-11-21'];
export const sources={
 pkr23Wiki:S('https://en.wikipedia.org/wiki/Pakistani_cuisine','Rice dishes338·343','Chana pulao의 병아리콩 쌀밥과 Tahiri의 채소형을 대조했다. 문서의 LLM 작성 의심·인용 공백 경고를 보존한다. 국가 문서의 범용 양념은 음식별로 복사하지 않는다.','Wikipedia contributors'),
 pkr23Tehri:S('https://en.wikipedia.org/wiki/Tehri_(dish)','도입123·Etymology128·Origin132–134','Tehri/tahri의 쌀·채소·감자 명명형과 다른 육류형·역사 조리형을 구분했다. 옛 닭·기 배합이나 신드 단밥을 현재 채소 Tahiri ID에 붙이지 않는다. 추가 인용 필요 경고 보존.','Wikipedia contributors'),
 pkr23Faculty:S('https://www.divertimenti.co.uk/pages/meet-the-teachers','Meet the teachers: Sumayya Usmani855–860; Cookery School912–914','조리학교가 공개한 강사 명단에서 동일한 Sumayya Usmani의 파키스탄 요리 교육을 확인했다. 수상·인지도·개인 자기소개만으로 교육자 자격을 추정하지 않았다. 아래 두 조리형이 학교 교재라는 뜻은 아니다.','Divertimenti Cookery School'),
 pkr23Tahri:S('https://www.sumayyausmani.com/blog-old/aaloo-ki-tehri-turmeric-cumin-scented-rice-pullao-with-baby-potatoes','제목19·가족/파키스탄 조리형24–27·재료/고명28·조리29–30','동일 조리교육자의 직접 공개한 Aaloo ki Tehri. 이주한 UP 가족과 파키스탄 조리법이 결합한 감자 채소밥임을 밝힌다. 밥 배합·별도 고명·오이/민트 라이타를 분리한다. Apr3에 연도는 명시되지 않아 사이트 저작권 연도를 레시피 발행년으로 쓰지 않는다.','Sumayya Usmani 공식 사이트'),
 pkr23Pulao:S('https://www.foodrepublic.com/recipes/brown-rice-tonight-make-chickpea-and-cumin-pulao/','저자72·아톡 지역형76·허가 재수록77·재료103–117·기/밥 조리118–126','Sumayya Usmani 저자 표시와 Summers Under the Tamarind Tree의 허가 재수록 표시를 읽었다. 아톡 친구 가족의 병아리콩 pulao에 저자가 블랙카다몸·팔각을 더한 명명형이다. 무염버터 한 컵은 별도 기 제조 배합이고 쌀에 통째 추가하는 재료량이 아니다. 양파/향신료를 조리한 국물을 육수 축종으로 오해하지 않는다. 계량은 채택하지 않는다.','Sumayya Usmani; Food Republic의 허가 재수록'),
 pkr23ChanaSchool:S('https://www.snapdragonlife.com/news/blog/make-sumayya-usmanis-attock-chana-rijai/','저자/학교24·재료26–38·조리40–49','Kaleyard Cook School and Kitchen 소속 Sumayya Usmani의 명시된 Attock Chana Rijai 레시피와 동일 저자 허가 재수록의 chickpea pulao를 대조했다. 기관 소속 저자에게 직접 귀속된 공개 레시피로 한정하며 일반 매체 전체를 허용한 것은 아니다. 재료표의 물25ml와 조리250ml는 불일치로 보존하고 수량을 옮기지 않는다. 곁들임은 Greek yogurt 또는 raita.','Sumayya Usmani / Kaleyard Cook School and Kitchen; Snapdragon Life 공개 게재'),
 pkr23Raita:S('https://en.wikipedia.org/wiki/Raita','도입158–160·Dish170–171','명시된 라이타 곁들임의 요거트 정의만 연결한다. 문서의 여러 채소·양념 예시를 이 레시피의 추가 재료로 전용하지 않는다. 밥 자체에 요거트를 넣는다는 뜻이 아니다.','Wikipedia contributors')
};
const tahri=[
 ['vegetable oil Sumayya Tahiri form','식물성 기름(수마야 타히리형)'],
 ['cumin seeds Sumayya Tahiri form','커민씨(수마야 타히리형)'],
 ['red onion Sumayya Tahiri form','적양파(수마야 타히리형)'],
 ['fresh garlic puree Sumayya Tahiri form','생마늘 퓌레(수마야 타히리형)'],
 ['grated ginger Sumayya Tahiri form','간 생강(수마야 타히리형)'],
 ['tomato Sumayya Tahiri form','토마토(수마야 타히리형)'],
 ['ground turmeric Sumayya Tahiri form','강황가루(수마야 타히리형)'],
 ['baby potatoes Sumayya Tahiri form','어린 감자(수마야 타히리형)'],
 ['salt Sumayya Tahiri form','소금(수마야 타히리형)'],
 ['water Sumayya Tahiri form','물(수마야 타히리형)'],
 ['coriander Tahiri garnish','고수(타히리 고명)'],
 ['green chilli Tahiri garnish','풋고추(타히리 고명)'],
 ['dill Tahiri garnish','딜(타히리 고명)'],
 ['raita Tahiri accompaniment','라이타(타히리 곁들임)'],
 ['cucumber in Tahiri raita accompaniment','오이(타히리 라이타 곁들임)'],
 ['mint in Tahiri raita accompaniment','민트(타히리 라이타 곁들임)']
];
const chana=[
 ['ghee Sumayya Attock pulao form','기 버터(수마야 아톡 풀라오형)'],
 ['cumin seeds Sumayya Attock pulao form','커민씨(수마야 아톡 풀라오형)'],
 ['star anise Sumayya Attock pulao form','팔각(수마야 아톡 풀라오형)'],
 ['black peppercorns Sumayya Attock pulao form','통흑후추(수마야 아톡 풀라오형)'],
 ['black cardamom Sumayya Attock pulao form','블랙카다몸(수마야 아톡 풀라오형)'],
 ['red onions Sumayya Attock pulao form','적양파(수마야 아톡 풀라오형)'],
 ['crushed garlic Sumayya Attock pulao form','으깬 마늘(수마야 아톡 풀라오형)'],
 ['grated ginger Sumayya Attock pulao form','간 생강(수마야 아톡 풀라오형)'],
 ['salt Sumayya Attock pulao form','소금(수마야 아톡 풀라오형)'],
 ['green chilli Sumayya Attock pulao form','풋고추(수마야 아톡 풀라오형)'],
 ['water Sumayya Attock pulao form','물(수마야 아톡 풀라오형)'],
 ['Greek yogurt Attock pulao accompaniment','그릭요거트(아톡 풀라오 곁들임)'],
 ['unsalted butter for Sumayya ghee component','무염버터(수마야 기 제조의 구성재료)']
];
const V=xs=>xs.map(([r,k])=>[r,k,'variant_only']);
const shared='조리학교 강사 명단으로 확인한 동일 교육자의 공개 명명 레시피를 보완했다. 학교 교재·기관 인증 레시피라고 주장하지 않으며 일반 요리책/매체의 일괄 허용 확대가 아니다. 국가 문서의 기존 품질 경고는 지우지 않는다. 새 재료는 해당 명명 조리형의 가능 구성으로만 기록하며 모든 변형의 필수로 만들지 않는다. 기록 조리형 검수 완료는 모든 레시피·업소 전성분이나 성분 부재·식이 안전성의 확인이 아니다.';
export const foods=[
 makeFood({id:'WP7_AS_126',name:'Tahiri',readDate:'2026-11-21',scope:'파키스탄 채소 타히리와 Sumayya Usmani의 명명 Aaloo ki Tehri 배합·고명·라이타 곁들임',country:'기존 Pakistani cuisine의 채소형 및 Tehri의 감자 변형을 저자 가족의 UP→파키스탄 이주 조리형과 대조했다. 현 교육기관이 영국이라는 사실을 음식 기원으로 쓰지 않는다.',limits:shared+' 기존 rice는 이 레시피의 basmati이며 새 쌀 진술을 중복하지 않았다. 고추는 조리중 넣지 않고 별도 고명이다. 요거트는 원문에 명시된 오이/민트 라이타를 Wikipedia 정의로 분리한 곁들임이지 밥 속 재료가 아니다. 다른 라이타의 양파·머스터드·향신료는 전용하지 않았다. 역사적 고기형·신드 단밥과 분리하며 달걀·고기 부재는 확정하지 않는다.',refs:['pkr23Faculty','pkr23Tehri'],groups:[['pkr23Wiki','Rice dishes343',['rice','vegetables']],['pkr23Tahri','재료28·방법29–30·곁들임24',V(tahri)],['pkr23Raita','명명 라이타의 기본 요거트 정의158–170',V([['yogurt in named Tahiri raita accompaniment','요거트(명시 타히리 라이타 곁들임의 구성)']])]],predicates:[['E001 E004','possible','yogurt in named Tahiri raita accompaniment'],['P008','possible','fresh garlic puree Sumayya Tahiri form']],unknown:'E002 E003 E005 P001 P002 P003'}),
 makeFood({id:'WP5_ASX_036',name:'Chana pulao',readDate:'2026-11-21',scope:'파키스탄 차나 풀라오와 Sumayya Usmani의 아톡 병아리콩·커민 풀라오 명명형',country:'Wikipedia의 병아리콩 pulao를 저자가 공개한 Pakistani/Attock chickpea pulao로 대조하고 학교 소속 레시피 Attock Chana Rijai의 이름·재료·조리와 교차 확인했다. 모든 Punjab형을 이 조리형 하나로 닫지 않는다.',limits:shared+' 기존 rice/chickpeas는 각각 갈색 바스마티와 익힌 병아리콩으로 대조했으며 중복 재료를 생성하지 않았다. 팔각·블랙카다몸은 저자 추가 변형이다. Food Republic의 무염버터는 기 제조의 하위 구성이고 밥에 별도 한 컵을 넣는 의미가 아니다. stock은 본문에서 양파/향신료로 만든 조리액이며 동물성 육수를 추정하지 않았다. Snapdragon의 물25/250ml 차이와 Food Republic의 보충수/조리수 구분을 보존하고 계량은 채택하지 않는다. 요거트/라이타는 곁들임이며 동시에 필수 아님. 저자의 위장 관련 표현은 식이/의학 판정 근거로 사용하지 않는다.',refs:['pkr23Faculty'],groups:[['pkr23Wiki','Rice dishes338',['rice','chickpeas']],['pkr23Pulao','재료103–117·기 제조119–121·pulao123–126',V(chana)],['pkr23ChanaSchool','곁들임49',V([['raita Attock pulao alternative accompaniment','라이타(아톡 풀라오 대안 곁들임)']])]],predicates:[['E001 E004','possible','ghee Sumayya Attock pulao form'],['P008','possible','crushed garlic Sumayya Attock pulao form']],unknown:'E002 E003 E005 P001 P002 P003'})
];
