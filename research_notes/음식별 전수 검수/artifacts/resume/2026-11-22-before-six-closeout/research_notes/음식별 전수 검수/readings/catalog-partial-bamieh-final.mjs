import {makeFood} from'./record.mjs';
export const sources={
 pbLocal:['https://en.wikipedia.org/wiki/Lebanese_cuisine','en','Stews256–257','Bamieh bi-zeit의 오크라·토마토소스·곁들임. 바로 다음 lamb stew는 별도 명명형.','Wikipedia contributors','2026-11-21'],
 pbNames:['https://en.wikipedia.org/wiki/Okra_stew','en','The Levant174','Bamyeh bil-zeyt와 بامية بالزيت를 직접 병기하며 레바논·시리아·팔레스타인의 토마토 오크라 스튜로 설명. 일반 도입의 양고기·향신료는 이 기름형에 복사하지 않음.','Wikipedia contributors','2026-11-21'],
 pbArabic:['https://ar.wikipedia.org/wiki/بامية','ar','بامية بالزيت276–280; 각주14 326','기름형 제목 아래의 오크라·토마토·양파·토마토페이스트·마늘·고수·올리브유·레몬즙·소금 진술. 아래의 고기형285와 영양/의학 문장은 사용하지 않음. 각주 Shahiya 원문 열람은 실패해 독립 원문 교차확인으로 세지 않음.','Wikipedia contributors','2026-11-21'],
 pbCim:['https://coursesrestaurant.com/wp-content/uploads/4-Cuisine-of-Eastern-Mediterranean-Module-4.pdf','en','1쪽 Bamieh Bi Zeit','같은 날 앞서 직접 읽은 교육기관의 명명 양파형 근거를 보존. 전체 조리표는 아님.','Culinary Institute of Michigan / Baker College / Courses teaching restaurant','2026-11-21'],
 pbCimAuthority:['https://coursesrestaurant.com/muskegon/restaurant/','en','9·27–35','같은 날 앞서 확인한 Baker College 산하 조리학교 교육 식당과 교육 과정.','Culinary Institute of Michigan / Baker College','2026-11-21']
};
const added=[
 ['tomatoes in Arabic oil-form','토마토(아랍어 기름형)'],
 ['onions in Arabic oil-form','양파(아랍어 기름형)'],
 ['tomato paste in Arabic oil-form','토마토페이스트(아랍어 기름형)'],
 ['garlic in Arabic oil-form','마늘(아랍어 기름형)'],
 ['coriander in Arabic oil-form','고수(아랍어 기름형)'],
 ['olive oil in Arabic oil-form','올리브유(아랍어 기름형)'],
 ['lemon juice in Arabic oil-form','레몬즙(아랍어 기름형)'],
 ['salt in Arabic oil-form','소금(아랍어 기름형)']
];
export const foods=[makeFood({
 id:'WP_D1244',name:'Bamieh bi-zeit',readDate:'2026-11-21',
 scope:'레바논 바미에 비자이트와 아랍어 Wikipedia의 명명 기름형·CIM 교육 조리형',
 country:'영문 Lebanese cuisine256의 음식과 Okra stew174에 직접 병기한 아랍어 بامية بالزيت를 대조해 동일 기름형 이름을 확인했다. 아랍어 문단의 배합은 해당 명명형의 가능 구성이며 레바논 전국 공통 필수로 일반화하지 않는다.',
 limits:'기존 오크라·토마토소스·곁들임 다섯 진술과 이전 드레싱/교육형 양파 세 진술을 보존한다. 새 아랍어 기름형의 여덟 재료를 분리하고, 토마토소스라는 복합 표현을 모든 업소에서 이 배합만 쓴다는 뜻으로 닫지 않는다. 스튜의 레몬즙/올리브유와 샐러드 드레싱을 구분한다. 이전 CIM 양파 가능성 보류를 유지하며 새 마늘·양파를 전체 음식의 필수로 승격하지 않는다. 바로 아래 باميه مع اللحم의 육류/계피/카다몸과 일반 오크라 스튜의 재료는 제외한다. 아랍어 Wikipedia 각주14의 Shahiya 링크는 직접 열람 실패이므로 독립 확인 자료로 세지 않는다. 공개 Wikipedia 문장의 기록 범위 검수이며 완전 레시피·상용 페이스트/빵/샐러드의 전성분·모든 업소 적합성은 미확인이다. 재료가 열거되지 않았다는 이유로 다른 여덟 조건의 적합 판정을 만들지 않는다.',
 refs:['pbNames','pbCimAuthority'],
 groups:[
  ['pbLocal','Stews256',['okra','tomato sauce','rice','salad','bread',['lemon juice (salad dressing)','레몬즙(곁들임 드레싱)','variant_only'],['olive oil (salad dressing)','올리브유(곁들임 드레싱)','variant_only']]],
  ['pbCim','1쪽 Bamieh Bi Zeit',[['onion (CIM named preparation)','양파(CIM 명명 조리형)','variant_only']]],
  ['pbArabic','بامية بالزيت280',added.map(([raw,ko])=>[raw,ko,'variant_only'])]
 ],
 predicates:[['P008','possible','onion (CIM named preparation)']],
 unknown:'E001 E002 E003 E004 E005 P001 P002 P003'
})];
