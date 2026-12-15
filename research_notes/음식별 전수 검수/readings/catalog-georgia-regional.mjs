import {makeFood} from './record.mjs';
const S=(t,loc,note)=>['https://en.wikipedia.org/wiki/'+encodeURIComponent(t),'en',loc,note,'Wikipedia contributors','2026-11-19'];
const O=(t,loc,note)=>['https://georgia.travel/'+t,'en',loc,note,'Georgian National Tourism Administration','2026-11-19'];
const G=(key,loc,old='',added='')=>[key,loc,[...old.split('|').filter(Boolean),...added.split('|').filter(Boolean).map(s=>{const [raw,ko,presence='variant_only']=s.split('=');if(!ko)throw Error(s);return [raw,ko,presence];})]];
const A='E001 E002 E003 E004',L=A+' E005';
const R=r=>makeFood({...r,readDate:'2026-11-19',unknown:['E001','E002','E003','E004','E005','P001','P002','P003','P008'].filter(c=>!r.predicates.some(p=>p[0].split(' ').includes(c))).join(' ')});
export const sources={
 ge2MalakhtoRu:['https://ru.wikipedia.org/wiki/Малахто','ru','이름8·정보상자12–18·조리23–24; oldid142371412','조지아어 이름을 병기한 말라흐토의 풋강낭콩 꼬투리·호두·마늘·고수·바질·미숙포도즙과 물 조리 및 므차디 곁들임. 국가관광청 치즈 설명을 해소했다고 주장하지 않음.','Wikipedia contributors','2026-11-21'],
 ge2Country:S('Georgian_cuisine','지역193·198·203·237·245·Appetizers273·286·Khachapuri323','각 명명 음식 행을 직접 대조. 일반 국가/지역 조리 관행을 개별 음식 필수로 전용하지 않음.'),
 ge2Church:S('Churchkhela','도입155·Preparation161–163','견과·과즙·가루의 지역 대안. 여섯 재료를 전부 동시 필수로 처리하지 않음.'),
 ge2Gozinaki:S('Gozinaki','정보상자126·도입129','견과와 꿀의 명명 과자. 흔한 호두와 견과 범주 구별.'),
 ge2Pelamushi:S('Pelamushi','도입117·Preparation122·Use128','포도즙·가루 또는 옥수수가루와 선택 설탕/견과/고지나키 제공.'),
 ge2Kuchmachi:S('Kuchmachi','정보상자114·도입118','닭간·심장·모래주머니형과 호두·석류 토핑.'),
 ge2Omelette:S('Omelette','정보상자206·도입211','오믈렛의 달걀 정의만 연결한다. 다른 나라의 일반 속 재료를 조지아 음식에 전용하지 않음.'),
 ge2Ghee:S('Ghee','도입189·Description194','정제버터의 유제품 정의. ghee라는 이름으로 모든 알레르기 성분 부재를 보장하지 않음.'),
 ge2Satsivi:S('Satsivi','도입138·Description143–146','가금류·호두소스와 명명 가지/콜리플라워 변형. 소스와 요리 전체 구별.'),
 ge2Kupati:S('Kupati','도입122','돼지고기·창자·후추·양파의 소시지형.'),
 ge2Tabaka:S('Chicken_tabaka','도입121–124·사진127','눌러 굽는 닭과 선택 마늘/바제/사치비/트케말리·헤이즐넛소스.'),
 ge2Bazhe:S('Bazhe','정보상자111·Ingredients117–125','호두소스의 물/육수·마늘·산미·향신료 대안. 육수 유래는 미명시.'),
 ge2Achma:S('Achma','도입123·History127–129','치즈와 데친 반죽 층·버터. 터키 açma와 다른 명명 음식.'),
 ge2BoranoO:O('adjarian-foods-borano','232·246–256','치즈·정제버터형과 현대 달걀/가루, 곁들임. 계량/조리 지시를 복제하지 않음.'),
 ge2SinoriO:O('sinori','236–275','무발효 얇은 빵·커드·버터·마늘형 및 발효유/버터밀크와 단맛 변형.'),
 ge2BrinjulaO:O('gurian-pie','Brinjula266–271','brinjula절만 사용: 쌀가루/제빵가루·마트소니·달걀·치즈 반죽. 앞의 Gurian pie 재료는 합치지 않음.'),
 ge2KhavitsiO:O('khavitsi','Ajarian248–249','현재 명명 Adjarian 옥수수형의 kaimaghi·물·소금. 다른 지역 치즈/꿀형과 구별.'),
 ge2AjaraO:O('ajarian-dishes','251–260','Achma·Chirbuli·Sinori의 명명 구성. Malakhto254는 콩요리 설명과 불일치해 확정 교정에 쓰지 않음.'),
 ge2GoBatumi:['https://gobatumi.com/en/Expedia/wine-and-gastronomy','en','Chirbuli103·Malakhto109','지역 공식 안내의 명명 달걀·토마토·호두형과 어린콩·견과·향신료·미숙포도즙형. 건강/장수 홍보 문장은 근거로 쓰지 않음.','Department of Tourism and Resorts of Ajara Autonomous Republic','2026-11-19'],
 ge2BatumiAuthority:['https://gobatumi.com/en/about-gobatumi-com','en','74–81','웹사이트 소유·관리 주체가 Ajara 관광휴양부임을 확인.','Department of Tourism and Resorts of Ajara Autonomous Republic','2026-11-19'],
 ge2BatumiGovernment:['https://gobatumi.com/en/about-the-department','en','77–89','정부기관 지위와 산하기관 관계를 확인.','Department of Tourism and Resorts of Ajara Autonomous Republic','2026-11-19'],
 ge2GebzhaliaO:O('gebzhalia-and-samegrelo','244–284','치즈/민트롤의 나두기·마늘·고수·우유/물·요거트/크림 대안.'),
 ge2SatsiviO:O('satsivi','232–260','지역별 가금류·호두형의 양파·향신료·달걀·육수·기름과 선택 산미.'),
 ge2GhomiO:O('ghomi','232·244–249','옥수수죽 본체의 물/가루와 곁들여 먹는 고기·생선·유제품. ghomi milk는 옥수수 씻은 물이지 유제품이 아님.'),
 ge2JurjaniO:O('jurjani','235–275','kuchmachi라고도 부르는 명명 소내장형. lard/소지방 문장의 지방 유래는 돼지로 단정하지 않음.'),
 ge2CuisineO:O('georgian-cuisine','Borano246·Chicken in isrimi252','보라노 감자형 및 이메레티 닭의 계절 포도/블랙베리소스를 명명 범위로만 보완.'),
 ge2GozinakiO:O('georgian-gozinaki','235–247·257·268','견과·씨앗·말린과일·초콜릿 현대형과 설탕. 꿀 꽃 유래는 별도 과일 재료로 넣지 않음.'),
 ge2ChakhrakinaO:O('ossetian-khachapuri','Shakharijani274–316','비트잎 치즈빵의 반죽·쪽파·허브. 앞 절의 감자빵과 구별, whey cheese/액상 whey 표현 차이를 보존.')
};
const BZ=()=>G('ge2Bazhe','Ingredients117–125: 선택 바제 정의','','walnuts in bazhe=바제의 호두|garlic in bazhe=바제의 마늘|wine vinegar in bazhe=바제의 와인식초|water in bazhe=바제의 물|broth in bazhe=바제의 육수(유래 미확정)|coriander in bazhe=바제의 고수|fenugreek in bazhe=바제의 페누그릭|marigold in bazhe=바제의 마리골드|salt in bazhe=바제의 소금|pepper in bazhe=바제의 후추|pomegranate juice in bazhe=바제의 석류즙|molasses in bazhe=바제의 몰라세스');
export const foods=[
 R({id:'WP_D409',name:'Churchkhela',scope:'추르치헬라의 견과·과즙·지역별 가루 대안',country:'조지아 명명 과자의 동부/서부 및 뽕나무열매즙 형태를 대조했다.',limits:'호두/헤이즐넛·포도/다른과즙·밀/옥수수는 선택 대안이다. 전부 동시 필수로 표시하지 않고 기존 비완결 대안 관계를 보존한다. 완결 레시피·상용 첨가물은 미확인.',promote:['walnut','hazelnut','grape concentrate','fruit juice','wheat flour','corn flour'],presence:{walnut:'variant_only',hazelnut:'variant_only','grape concentrate':'variant_only','fruit juice':'variant_only','wheat flour':'variant_only','corn flour':'variant_only'},groups:[G('ge2Church','도입155·Preparation161–163','walnut|hazelnut|grape concentrate|fruit juice|wheat flour|corn flour','mulberry juice=뽕나무열매즙')],predicates:[]}),
 R({id:'WP_D410',name:'Gozinaki',scope:'고지나키 꿀과 견과·씨앗·말린과일/초콜릿 형태',country:'조지아 명명 꿀과자의 기본형과 기관의 명명 변형을 대조했다.',limits:'견과 대신 씨앗이나 과일 형태가 있어 nuts를 가능한 구성으로 낮췄다. 초콜릿의 유제품 및 첨가물 배합은 미확인이다. 역사적 꽃꿀 원산 식물을 실제 부가 재료로 넣지 않는다.',refs:['ge1Authority'],presence:{nuts:'variant_only'},groups:[G('ge2Gozinaki','도입129','nuts|honey|walnut'),G('ge2GozinakiO','235–247·257·268','','sugar=설탕|hazelnuts=헤이즐넛|pistachios=피스타치오|pumpkin seeds=호박씨|sunflower seeds=해바라기씨|almonds=아몬드|peanuts=땅콩|dried apples=말린사과|dried pears=말린배|chocolate coating=초콜릿 코팅')],predicates:[['E001','core','honey'],['E004','unknown','chocolate coating']]}),
 R({id:'WP_D411',name:'Pelamushi',scope:'펠라무시 포도즙·가루의 포괄 대안과 견과/고지나키 제공',country:'조지아 명명 포도즙 후식의 조리·제공절을 대조했다.',limits:'flour and/or corn flour는 포괄 대안이며 밀가루로 단정하지 않는다. 꿀은 고지나키 곁들임의 구성으로 본체 필수가 아니다. 전 배합·상용 첨가물은 미확인.',promote:['flour','corn flour'],presence:{flour:'variant_only','corn flour':'variant_only'},groups:[G('ge2Pelamushi','도입117·Preparation122','grape juice|sugar|nuts|flour|corn flour','gozinaki serving=고지나키 곁들임'),G('ge2Gozinaki','도입129: 곁들임 정의','','honey in gozinaki=고지나키의 꿀|nuts in gozinaki=고지나키의 견과')],predicates:[['E001','possible','honey in gozinaki']]}),
 R({id:'WP_D412',name:'Kuchmachi',scope:'쿠치마치 닭내장형과 소내장 Jurjani 지역형',country:'조지아 개별 닭내장형·국가표의 소간 대안·기관의 Jurjani형을 대조했다.',limits:'닭내장 세 가지를 모든 지역형 필수로 확대하지 않는다. 기관의 lard 표현은 같은 문장의 소지방과 유래가 모호하여 돼지 확정 근거로 쓰지 않는다. 호두/석류는 기재 닭형의 구성이고 지방과 조미료 전 배합은 미확인.',refs:['ge1Authority'],presence:{'chicken liver':'variant_only','chicken heart':'variant_only','chicken gizzard':'variant_only',walnut:'variant_only','pomegranate seed':'variant_only'},groups:[G('ge2Kuchmachi','도입118','chicken liver|chicken heart|chicken gizzard|walnut|pomegranate seed'),G('ge2Country','Guria198·Imereti203','','beef liver variant=소간 지역형'),G('ge2JurjaniO','235–275: 명명 Jurjani형','','beef rumen=소 위|beef intestines=소 창자|beef heart=소 심장|white onion=흰양파|coriander=고수|fenugreek=페누그릭|smoked pepper=훈연고추|fennel=회향|salt=소금|beef fat=소지방|cooking fat=조리 지방(유래 미확정)|savory=세이보리|garlic=마늘|vinegar=식초|ghomi serving=고미 제공')],predicates:[[L,'possible','chicken liver'],['P002','possible','beef liver variant'],['P001 P003','unknown','cooking fat'],['P008','possible','white onion']]}),
 R({id:'WP_D783',name:'Borano',scope:'보라노 치즈·정제버터형과 달걀/가루/감자 변형',country:'Adjara 명명 치즈요리와 관광청의 개별 조리형을 대조했다.',limits:'이전 치즈 필수 판정을 보존한다. 달걀·가루·감자는 명명 변형의 가능 재료이며 치즈 제품과 곁들임의 전 배합은 미확인.',refs:['ge1Authority'],groups:[G('ge2Country','Adjara193','cheese|ghee'),G('ge2Ghee','도입189·Description194: 정제버터 정의','','butter in ghee=기 정제버터의 버터'),G('ge2BoranoO','246–256','','Ajarian braided cheese=아자리아 땋은치즈|salted butter=가염버터|water=물|cornmeal variant=옥수수가루형|flour variant=가루형|eggs variant=달걀형|mchadi serving=므차디 제공|tomato serving=토마토 곁들임|cucumber serving=오이 곁들임'),G('ge2CuisineO','Borano246','','potato variant=감자 조리형')],predicates:[['E001 E004','core','cheese'],['E003','possible','eggs variant']]}),
 R({id:'WP_D784',name:'Chirbuli',scope:'치르불리의 달걀·토마토·호두형과 버터/마늘 조리형',country:'Adjara 국가표와 지역 관광휴양부·국가관광청의 명명 달걀요리를 대조했다.',limits:'기존 달걀 판정은 보존한다. 조리유·허브/향신료는 해당 조리형의 가능 구성으로 기록하며 다른 나라 오믈렛의 속을 전용하지 않는다.',refs:['ge1Authority','ge2BatumiAuthority','ge2BatumiGovernment'],groups:[G('ge2Country','Adjara193','omelette|walnut|tomato'),G('ge2Omelette','도입211: 기재 오믈렛의 달걀 정의','egg'),G('ge2GoBatumi','Chirbuli103','','garlic=마늘|greens=푸른허브류|spices=향신료'),G('ge2AjaraO','Chirbuli257','','butter=버터|clarified butter=정제버터|salt=소금|water=물|sour plum juice=신자두즙')],predicates:[['E001 E003','core','egg'],['E004','possible','butter'],['P008','possible','garlic']]}),
 R({id:'WP_D786',name:'Khavitsi (Adjarian corn form)',scope:'기록된 Adjarian 옥수수·정제버터 하비치와 kaimaghi형 보완',country:'현재 ID의 Adjarian 옥수수형을 국가표와 기관의 Ajarian절에 한정하여 대조했다.',limits:'기존 기록 옥수수·ghee형의 유제품 판정을 보존한다. kaimaghi형의 추가 구성과 다른 지역 치즈/꿀형을 구별하며 모든 하비치에 ghee를 요구하지 않는다.',refs:['ge1Authority'],groups:[G('ge2Country','Adjara193','corn|ghee'),G('ge2Ghee','도입189·Description194','','butter in ghee=기 정제버터의 버터'),G('ge2KhavitsiO','Ajarian248–249','','kaimaghi variant=카이마기 형태|milk in kaimaghi=카이마기의 젖|corn flour=옥수수가루|water=물|salt=소금|mchadi serving=므차디 제공')],predicates:[['E001 E004','core','ghee']]}),
 R({id:'WP_D787',name:'Sinori',scope:'시노리 나두기·얇은 무발효 빵형과 발효유/단맛 대안',country:'Adjara 명명 시노리와 국가표의 나두기 정의·기관 개별 조리를 대조했다.',limits:'나두기는 유제품 정의로 연결하되 모든 형태에 같은 커드를 강제하지 않는다. 육수형의 축종·지방·실제 빵 배합은 미확인이고 단맛형은 호두/설탕 선택 구성이다.',refs:['ge1Authority'],presence:{nadughi:'variant_only'},groups:[G('ge2Country','Adjara193·Appetizers286','nadughi|unleavened dough'),G('ge2SinoriO','236–275','','butter=버터|cheese curds=치즈커드|garlic=마늘|salt=소금|water=물|matsoni variant=마트소니형|buttermilk variant=버터밀크형|salted butter variant=가염버터형|sugar sweet variant=단맛형 설탕|walnuts sweet variant=단맛형 호두|grated cheese topping=간치즈 토핑'),G('ge2AjaraO','Sinori260','','broth variant=육수형(유래 미확정)|sour cream variant=사워크림형|fat variant=지방형(유래 미확정)')],predicates:[['E001 E004','possible','butter'],['E002 E003 E005 P001 P002 P003','unknown','broth variant'],['P008','possible','garlic']]}),
 R({id:'WP_D788',name:'Brinjula',scope:'브린줄라 치즈·달걀 반죽과 쌀/제빵가루 대안',country:'Guria 명명 음식과 기관 brinjula절만 대조했다.',limits:'기존 치즈·달걀 판정은 보존한다. 같은 페이지 앞의 Gurian pie 속과 배합은 전용하지 않는다. 쌀/제빵가루 대안과 마트소니 배합을 구별하며 실제 가공 성분은 미확인.',refs:['ge1Authority'],groups:[G('ge2Country','Guria198','cheese|omelette|dough'),G('ge2Omelette','도입211: 오믈렛 정의','egg'),G('ge2BrinjulaO','Brinjula266–271','','ground rice=쌀가루|bread flour=제빵용 가루|matsoni=마트소니|baking soda=베이킹소다|water=물|salt=소금|oil=기름')],predicates:[['E001 E004','core','cheese'],['E003','core','egg']]}),
 R({id:'WP_D789',name:'Satsivi',scope:'사치비 가금육·호두소스형과 명명 가지/콜리플라워 대안',country:'서부 조지아 명명 음식과 개별 문서의 채소 대안·지역 소스형을 대조했다.',limits:'소스 이름과 가금류 요리 전체가 겹치므로 가금류를 모든 사치비의 필수로 하지 않는다. 물/육수의 원료, 복합 향신료 및 모든 업소 소스 배합은 미확인.',refs:['ge1Authority'],presence:{poultry:'variant_only'},groups:[G('ge2Country','Guria198·Imereti203','poultry|walnut sauce|chicken|turkey'),G('ge2Satsivi','도입138·Description143–146','','walnuts=호두|water=물|garlic=마늘|salt=소금|pepper=후추|fenugreek=페누그릭|coriander=고수|cinnamon=계피|Imeretian saffron=이메레티 사프란(마리골드)|vinegar=식초|cayenne pepper=카옌고추|eggplant variant=가지형|cauliflower variant=콜리플라워형'),G('ge2SatsiviO','232–260','','onion=양파|flour=가루|bay leaf=월계수잎|eggs variant=달걀형|cloves=정향|poultry broth=가금육수|poultry fat=가금지방|ajika variant=아지카형|walnut oil=호두기름|red pepper=붉은고추|saffron=사프란|corn flour=옥수수가루')],predicates:[[L,'possible','chicken'],['P008','possible','garlic']]}),
 R({id:'WP_D790',name:'Kupati',scope:'쿠파티의 기록된 돼지고기·창자 소시지형',country:'조지아 Guria/Imereti/Samegrelo 소시지 설명과 개별 문서를 대조했다.',limits:'기록된 돼지고기형에 한정한다. 다른 소시지 배합을 모두 동일시하지 않고 케이싱·지방·향신료의 상품별 전 배합은 미확인이다.',groups:[G('ge2Country','Guria198·Samegrelo237','pork','pork organs=돼지내장|pork belly=돼지삼겹'),G('ge2Kupati','도입122','','intestines=창자|chitterlings=돼지창자|pepper=후추|onion=양파=core')],predicates:[[L+' P001','core','pork'],['P008','core','onion']]}),
 R({id:'WP_D791',name:'Tsitsila isrim-maqvalshi',scope:'이메레티 닭구이의 미숙포도·블랙베리 소스 및 계절형',country:'Imereti 명명 닭과 과일소스를 국가표·기관 명명 설명으로 대조했다.',limits:'포도가 없을 때 블랙베리 소스만 쓰는 형태가 있어 포도는 가능으로 낮췄다. 소스의 다른 양념·조리 지방·업소 전 배합은 미확인이다.',refs:['ge1Authority'],presence:{grape:'variant_only'},groups:[G('ge2Country','Imereti203','chicken|blackberry|grape'),G('ge2CuisineO','Chicken in isrimi252','','semi-ripe grape juice=미숙포도즙')],predicates:[[L,'core','chicken']]}),
 R({id:'WP_D792',name:'Gebzhalia',scope:'게브잘리아 치즈·민트롤의 마늘·발효유 소스 대안',country:'Samegrelo 명명 치즈롤과 기관의 개별 조리·변형절을 대조했다.',limits:'기존 치즈 필수 판정을 유지한다. 나두기/우유/요거트/크림 및 마늘·고추는 명명 조리형의 가능 구성이고 치즈·렌넷의 전 가공 배합은 미확인.',refs:['ge1Authority'],groups:[G('ge2Country','Samegrelo237','cheese|mint'),G('ge2GebzhaliaO','244–284','','chkinti cheese=치킨티치즈|sulguni=술구니|nadughi optional=선택 나두기|coriander=고수|garlic=마늘|salt=소금|green pepper optional=선택 풋고추|water=물|milk variant=우유형|yogurt variant=요거트형|cottage cheese variant=커드치즈형|sour cream variant=사워크림형|ghomi serving=고미 제공')],predicates:[['E001 E004','core','cheese'],['P008','possible','garlic']]}),
 R({id:'WP_D793',name:'Ghomi',scope:'고미 옥수수죽 본체와 명시된 식사 곁들임',country:'Samegrelo 국가표와 기관의 옥수수죽 조리/제공절을 대조했다.',limits:'옥수수를 씻은 물을 ghomi milk라고 부른 문장을 우유로 번역하지 않는다. 생선·고기·유제품은 곁들임이지 본체 필수가 아니며 곁들임의 축종과 전 배합은 미확인.',refs:['ge1Authority'],groups:[G('ge2Country','Samegrelo237','cornmeal'),G('ge2GhomiO','232·244–249','','corn flour=옥수수가루|water=물|fish serving=생선 곁들임|meat serving=육류 곁들임|dairy serving=유제품 곁들임|beans serving=콩요리 곁들임')],predicates:[[A+' P003','possible','fish serving'],['E005 P001 P002','unknown','meat serving']]}),
 R({id:'WP_D794',name:'Tabaka',scope:'타바카 눌러 굽는 닭과 선택 마늘·소스형',country:'조지아 Samegrelo 국가표와 개별 Chicken tabaka 설명을 대조했다.',limits:'아지카는 국가표의 한 조리형이며 다른 소스 대안도 있어 가능으로 낮췄다. 소스의 육수·조리유 원료와 전 배합은 미확인이다.',presence:{ajika:'variant_only'},groups:[G('ge2Country','Samegrelo237','chicken|ajika'),G('ge2Tabaka','도입124·사진127','','garlic=마늘|bazhe sauce=바제소스|satsivi sauce=사치비소스|tkemali sauce=트케말리소스|hazelnut sauce=헤이즐넛소스'),BZ(),G('ge1Ajika','도입149: 선택 아지카 정의','','garlic in ajika=아지카의 마늘|capsicum in ajika=아지카의 고추|herbs in ajika=아지카의 허브|salt in ajika=아지카의 소금|walnuts in ajika=아지카의 호두|coriander in ajika=아지카의 고수|blue fenugreek in ajika=아지카의 블루페누그릭'),G('ge1Tkemali','도입140: 선택 트케말리 정의','','plums in tkemali=트케말리의 자두|garlic in tkemali=트케말리의 마늘|pennyroyal in tkemali=트케말리의 페니로열|coriander in tkemali=트케말리의 고수|dill in tkemali=트케말리의 딜|chili in tkemali=트케말리의 고추|salt in tkemali=트케말리의 소금'),G('ge2Satsivi','Description143: 선택 사치비소스 정의','','walnuts in satsivi=사치비소스의 호두|water in satsivi=사치비소스의 물|garlic in satsivi=사치비소스의 마늘|herbs in satsivi=사치비소스의 허브|vinegar in satsivi=사치비소스의 식초|cayenne in satsivi=사치비소스의 고추|salt in satsivi=사치비소스의 소금')],predicates:[[L,'core','chicken'],['P008','possible','garlic'],['P001 P002 P003','unknown','broth in bazhe']]}),
 R({id:'WP_D796',name:'Chakhrakina',scope:'차흐라키나 비트잎·치즈빵의 반죽과 허브형',country:'Kartli/Racha 명명 빵과 기관의 Shakharijani절을 대조했다.',limits:'기존 치즈 필수 판정을 보존한다. 기관의 whey cheese와 액상 whey 표현 차이는 유청계 재료로 범위를 남기며 특정 상품으로 확정하지 않는다. 감자 khabidzgina의 속을 합치지 않는다.',refs:['ge1Authority'],groups:[G('ge2Country','Khachapuri323','cheese|beet leaves'),G('ge2ChakhrakinaO','274–316','','wheat flour=밀가루|whey ingredient=유청계 반죽재료(형태 미확정)|salt=소금|butter=버터|oil=기름|yeast=효모|sugar=설탕|green onions=쪽파류|coriander=고수|dill=딜|water=물|milk alternative=우유 대안')],predicates:[['E001 E004','core','cheese'],['P008','possible','green onions']]}),
 R({id:'WP_D797',name:'Achma',scope:'아치마의 층진 반죽·치즈와 선택 버터형',country:'조지아 국가표와 Adjara 개별 아치마의 조리절을 대조했다.',limits:'기존 치즈 필수 판정을 유지한다. 터키 açma와 동일시하지 않으며 반죽의 달걀 사용 여부·치즈 렌넷 및 모든 업소 배합은 미확인이다.',groups:[G('ge2Country','Appetizers273','cheese|bread'),G('ge2Achma','History127–129','','dough layers=겹친 반죽|sulguni filling=술구니 속|imeruli filling=이메룰리 속|butter optional=선택 버터')],predicates:[['E001 E004','core','cheese']]})
];
export const pending=[
  {
    "id": "WP_D785",
    "name": "Malakhto",
    "scope": "말라흐토 콩요리의 러시아어 Wikipedia 및 아자리아 관광기관 명명 조리형 보완·GNTA 명칭 충돌 유지",
    "sources": [
      "ge2Country",
      "ge2AjaraO",
      "ge2GoBatumi",
      "ge1Authority",
      "ge2BatumiAuthority",
      "ge2BatumiGovernment",
      "ge2MalakhtoRu",
      "aj22Brochures",
      "aj22Ethno",
      "n22MalakhtoCorroboration",
      "six22KetiSarpi"
    ],
    "add": [
      [
        "green beans Russian named form",
        "풋강낭콩 꼬투리(러시아어 명명형)",
        "variant_only",
        "ge2MalakhtoRu",
        "정보상자12·도입18"
      ],
      [
        "garlic Russian named form",
        "마늘(러시아어 명명형)",
        "variant_only",
        "ge2MalakhtoRu",
        "조리23"
      ],
      [
        "coriander Russian named form",
        "고수(러시아어 명명형)",
        "variant_only",
        "ge2MalakhtoRu",
        "조리23"
      ],
      [
        "basil Russian named form",
        "바질(러시아어 명명형)",
        "variant_only",
        "ge2MalakhtoRu",
        "조리23"
      ],
      [
        "water preparation Russian named form",
        "물(세척·삶기)",
        "variant_only",
        "ge2MalakhtoRu",
        "조리23"
      ],
      [
        "mchadi serving Russian named form",
        "므차디 곁들임(러시아어 명명형)",
        "variant_only",
        "ge2MalakhtoRu",
        "제공24"
      ],
      [
        "green beans Ajara agency Malakhto form",
        "풋강낭콩 꼬투리(기관 말라흐토형)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "walnuts Ajara agency Malakhto form",
        "호두(기관 말라흐토형)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "garlic Ajara agency Malakhto form",
        "마늘(기관 말라흐토형)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "pepper Ajara agency Malakhto unspecified",
        "페퍼(기관 말라흐토형·고추/후추 구분 미명시)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "ground coriander Ajara agency Malakhto form",
        "고수 가루(기관 말라흐토형)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "leeks Ajara agency Malakhto form",
        "리크(기관 말라흐토형)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "tomatoes Ajara agency Malakhto form",
        "토마토(기관 말라흐토형)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "unripe grape juice Ajara agency Malakhto form",
        "미숙포도즙(기관 말라흐토형)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "salt Ajara agency Malakhto form",
        "소금(기관 말라흐토형)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "clarified butter Ajara agency Malakhto method",
        "정제버터(기관 말라흐토 조리절)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "water Ajara agency Malakhto preparation",
        "물(기관 말라흐토 삶기·불리기)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "dried green beans Malakhto winter alternative",
        "말린 풋깍지콩(말라흐토 겨울형 대안)",
        "variant_only",
        "aj22Ethno",
        "인쇄44/PDF24 왼쪽 Malakhto 재료·조리·겨울형"
      ],
      [
        "onion Sarpi Malakhto field preparation",
        "양파(사르피 말라흐토 현장 조리형)",
        "variant_only",
        "six22KetiSarpi",
        "2022-07-25 라즈편16: 명명된 Malakhto lobio 조리 문단"
      ]
    ],
    "decisions": [
      [
        "P008",
        "possible",
        "garlic Russian named form"
      ],
      [
        "E001",
        "possible",
        "clarified butter Ajara agency Malakhto method"
      ],
      [
        "E004",
        "possible",
        "clarified butter Ajara agency Malakhto method"
      ]
    ],
    "priorities": [
      "source_identity_conflict"
    ],
    "gap": "Wikipedia Adjara193 및 Ajara 관광휴양부109는 콩·견과·미숙포도즙이다. 새 러시아어 개별 문서는 조지아어 მალახტო를 직접 병기하고 콩꼬투리·마늘·고수·바질·물 및 므차디 제공형을 설명해 6개 가능 진술과 파류 가능성 보류를 보강했다. 기존 호두·포도즙은 중복 생성하지 않았다. 러시아어의 녹색 콩은 녹두(Vigna radiata)로 번역하지 않으며 기존 kidney bean을 일괄 대체하지 않는다. 국가관광청 ajarian-dishes254는 버터·치즈로 설명하여 바로 다음 Borano행과 유사하다. 오기인지 별도 조리형인지 확인 전에는 유제품을 사실로 추가하지 않는다. 새 국립대학 논문의 튀르키예 디아스포라 배합은 별도 후속 자료로 보존했고 이 지역형에 합치지 않았다. 기관 명칭 충돌·원료 형태 범위가 남아 부분 검수를 유지한다. 므차디의 전성분이나 달걀/유제품 부재는 확정하지 않는다. 2026년 아자리아 관광상품개발기관이 발간한 Culinary Trip to Ethnographic Georgia 인쇄44쪽을 직접 이미지로 읽었다. 이 책은 동일 Malakhto 이름의 콩·호두·마늘·리크·토마토·미숙포도즙 배합과 조리절의 정제버터를 명시하여 12개 가능 진술을 보강했다. 따라서 이전의 유제품 추가 보류는 충돌한 GNTA 설명에 대한 판단으로 보존하고, 독립된 기관 조리책의 정제버터 가능성은 새 근거로 연결한다. 치즈를 추가하거나 GNTA 오류가 확정됐다고 하지 않는다. 러시아어형6진술과 이전 파류 보류를 보존한다. 두 조리형의 모든 재료가 동시에 필수는 아니며 풋깍지콩을 녹두로 번역하지 않는다. 기관 명칭 충돌 미해결로 부분 상태를 유지한다. 2026-11-22 Keti Kvichidze의2022년 Sarpi 현장 조리 글에서 Malakhto lobio를 직접 명명한 양파1진술을 추가했다. 기존 풋콩·호두는 중복 추가하지 않았고 P008 파류 보류는 유지한다. GNTA 원어 페이지도 같은 치즈 설명이므로 단순 영문 번역 오류로 종결하지 않는다."
  }
];
