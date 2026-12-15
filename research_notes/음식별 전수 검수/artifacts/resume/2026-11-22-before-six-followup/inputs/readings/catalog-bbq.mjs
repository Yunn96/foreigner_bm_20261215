import {makeFood,land,wiki,additions} from './record.mjs';
export const sources={
 bbq:wiki('Korean_barbecue','Types by animal, marinated and unmarinated meats, side dishes','소·돼지·오리 분류와 각 부위를 대조하고 고기와 같이 제공되는 반찬을 구분했다.'),
 belly:wiki('Samgyeopsal','Preparation, Consumption','보통은 생삼겹살, 별도 양념형에는 와인·마늘·장 등이 있다. 같은 불판 채소와 개별 쌈·찍는 장을 구분한다.'),
 bulgogi:wiki('Bulgogi','Preparation and serving, pork cut and spicy version','불고기 양념은 집이나 조리자마다 다르다. 돼지고기 변형에는 매운 장 양념이 흔하다.'),
 duckInstitute:['https://nias.go.kr/front/soboarddown.do?boardSeqNum=4249&cmCode=M090814150850297&fileSeqNum=3925','ko','농촌진흥청 국립축산과학원, 2025-05-01 보도자료 붙임의 오리고추장주물럭 재료·방법 1–5','오리고기와 간장·고추장·다진 마늘·대파·양파·생강 등 해당 배합의 재료를 확인했다.','대한민국 농촌진흥청 국립축산과학원 기관 원문, 첨부 조리법']
};
const variants=pairs=>additions('variant_only',pairs);
const plainCuts=[
 ['WP5_AS_020','Moksal-gui','목살구이','pork shoulder','P001','P002 P003 P008','Pork 표의 Moksal, 본문의 목살 구이. 돼지 어깨 부위.'],
 ['WP5_AS_021','Chadolbaegi-gui','차돌박이구이','beef brisket','P002','P001 P003 P008','Beef 표와 Unmarinated 부분. 얇게 썬 차돌박이.'],
 ['WP5_AS_022','Deungsim-gui','등심구이','loins','P002','P001 P003 P008','Beef 표의 Deungsim, Unmarinated의 loins. 이 기록의 축종은 소.'],
 ['WP5_AS_023','Galbisal-gui','갈빗살구이','boneless ribs','P002','P001 P003 P008','Beef 표의 Galbisal. Unmarinated는 뼈를 발라낸 갈빗살을 명시.']
];
export const foods=[
 ...plainCuts.map(([id,name,ko,raw,avoid,unknown,locator])=>makeFood({id,name,scope:ko+' 생고기를 굽는 조리형',country:'한국 고기구이의 식당·구이 부위별 표에서 해당 한국어 이름을 확인했다.',limits:'양념하지 않은 부위에 한정했다. 파절이·쌈장 등 찍거나 곁들이는 음식은 별도다. 업소별 추가 양념과 불판 접촉은 미확인.',groups:[['bbq',locator,[raw]]],predicates:[[land+' '+avoid,'core',raw]],unknown})),
 makeFood({id:'WP5_AS_001',name:'Samgyeopsal-gui',scope:'삼겹살구이의 일반 생삼겹살과 Preparation에 명명된 양념 삼겹살 변형.',country:'한국의 식당과 회식 이용, 구이의 보편성을 두 문서에서 확인했다.',limits:'얇게 썬 대패삼겹살도 같은 부위다. 같은 불판에서 따로 굽는 채소와 쌈·찍는 장을 필수 재료에 넣지 않았다. 마늘은 고기 양념 자체에서도 명명된다.',refs:['bbq'],groups:[
 ['belly','돼지 배 부위의 살을 두껍게 잘라 굽는다.',['pork belly']],
 ['belly','Preparation이 따로 열거하는 양념형의 향·장. 생삼겹살에서는 필수가 아니다.',variants([['ginseng','인삼'],['wine','와인'],['garlic','마늘'],['herbs','허브'],['curry seasoning','카레 양념'],['doenjang','된장'],['gochujang','고추장']])]],
 predicates:[[land+' P001','core','pork belly'],['P008','possible','garlic']],unknown:'P002 P003'}),
 makeFood({id:'WP5_AS_019',name:'Dwaeji bulgogi',scope:'돼지불고기의 돼지고기·매운 양념형. 돼지 목살·삼겹살 및 배합 대안.',country:'Korean barbecue의 Marinated meats 절이 돼지불고기를 인기 고기구이로 명명한다.',limits:'불고기 일반 양념에서 가능한 재료는 돼지형 필수로 확장하지 않았다. 갈비·오징어·닭 불고기는 별개다.',groups:[
 ['bbq','돼지형의 명명 육류 및 고추장과 고춧가루 대안.',['pork','gochujang','gochugaru',...variants([['pork shoulder','돼지 목살'],['pork belly','돼지 삼겹살']])]],
 ['bulgogi','Preparation의 일반 불고기 재움과 돼지 매운형. 조리자별로 달라질 수 있는 양념과 추가 재료.',variants([['garlic','마늘'],['scallion','파'],['soy sauce','간장'],['sugar','설탕'],['sesame oil','참기름'],['black pepper','후추'],['ginger','생강'],['onion','양파'],['chili pepper','고추'],['mushrooms','버섯'],['pear','배'],['pineapple','파인애플'],['kiwi','키위'],['honey','꿀'],['corn syrup','옥수수 시럽'],['glass noodles','당면']])]],
 predicates:[[land+' P001','core','pork'],['P008','possible','garlic']],unknown:'P002 P003'}),
 makeFood({id:'WP7_AS_014',name:'Ori jumulleok',scope:'오리주물럭의 참기름 양념형과 국립축산과학원의 오리고추장주물럭 변형.',country:'한국 고기구이 표의 Ori Jumulleok 및 국내 기관의 구체적인 오리 조리형을 대조했다.',limits:'기관 조리형은 다진 마늘·양파·대파를 사용한다. 영어 일반명에서 파류가 항상 필수인지와 다른 업소 배합은 미확인이다.',groups:[
 ['bbq','Jumulleok 설명의 오리고기형, 참기름·소금·후추 양념.',['duck','sesame oil',...additions('typical',[['salt','소금'],['black pepper','후추']])]],
 ['duckInstitute','붙임의 오리고추장주물럭 재료와 조리 순서. 같은 자료의 오리탕 재료는 분리했다.',variants([['scallion','대파'],['garlic','마늘'],['onion','양파'],['Cheongyang chili','청양고추'],['perilla leaf','깻잎'],['carrot','당근'],['cooking oil','식용유'],['ginger','생강'],['gochujang','고추장'],['gochugaru','고춧가루'],['sugar','설탕'],['soy sauce','간장'],['cooking wine','맛술'],['water','물']])]],
 predicates:[[land,'core','duck'],['P008','possible','garlic']],unknown:'P001 P002 P003'})
];
