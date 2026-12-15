import{makeFood}from'./record.mjs';
const S=(url,language,locator,note,publisher)=>[url,language,locator,note,publisher,'2026-11-21'];
export const sources={
 riz21En:S('https://en.wikipedia.org/wiki/Lebanese_cuisine','en','Poultry356','Riz bi-djaj를 레바논의 닭고기와 쌀 요리로 명명한 포괄 설명.','Wikipedia contributors'),
 riz21Ar:S('https://ar.wikipedia.org/wiki/أرز_بالدجاج','ar','112·117 이름 설명; oldid74403566','رز عَ دجاج와 رز بالدجاج를 같은 명명 음식의 두 표현으로 직접 설명한다. 전자는 대학 명명표와, 후자는 영문 Riz bi-djaj의 언어별 전사와 대조했다. 이 언어 대조는 검수자의 해석이며 모든 배합의 동일성을 뜻하지 않는다. 고립 문서 경고와 일부 각주 실패를 보존하며 여기서는 이름/지역/범위 연결에만 사용한다.','Wikipedia contributors'),
 riz21Lu:S('https://ul.edu.lb/files/ann/20210422-LU-RePa-Report.pdf','en/ar','Annex1 인쇄58/PDF60 이름표; Annex3 인쇄61/PDF63 재료표','Riz a dajaj/رز عدجاج를 직접 병기한 레바논 국립대학 보고서.12개 구성의 해당 명명 배합만 사용한다. 인접 Riz bi lahma의 일반 육류나 Sayadia의 생선/버터를 복사하지 않는다.','Lebanese University / Maha Hoteit and Edwina Zoghbi; WHO supported report'),
 riz21LuAuthority:S('https://ul.edu.lb/en/mission-objectives','en','기관 소개 첫 문단','앞서 직접 확인한 레바논 공공 고등교육기관의 지위. 보고서 저자/방법과 함께 대조하며 WHO 지원을 음식/업소 안전 인증으로 쓰지 않는다.','Lebanese University'),
 riz21Dina:S('https://dinas-kitchen.com/2025/11/03/riz-a-djej-chicken-with-rice-and-meat/','en','27–43 명명형;62 레바논 표기;69–102 재료/조리;105 저자','조리교육자 Dina Bayoud Kohl의 직접 공개한 Riz a Djej. 튀긴 닭·쌀/다짐육·견과 고명·요거트 곁들임을 분리한다. 서문 속 다른 닭요리의 마늘 그레이비는 전용하지 않는다.','Dina Bayoud Kohl / Dina’s Kitchen'),
 riz21DinaIdentity:S('https://dinas-kitchen.com/about-dina/','en','29–31','레시피와 사이트의 저자가 Dina Bayoud Kohl임을 대조. 자기소개만으로 조리교사 경력을 확정하지 않고 시립교육기관 강좌와 교차 확인.','Dina Bayoud Kohl'),
 riz21Vhs:S('https://cdnc.heyzine.com/flip-book/pdf/f114812806bcd6c030f6a3cddd1d4b9a9d87450b.pdf','de','PDF5/인쇄3쪽 발행정보;PDF145/인쇄143쪽 강좌261-5135~261-5138','시립교육기관의 발행정보와 Dina Bayoud-Kohl의 실제 아랍요리 실습 강좌·30년 조리교육 소개를 텍스트와 이미지로 대조했다. 해당 Riz 레시피가 그 강좌/교재에 수록되거나 기관 인증을 받았다는 뜻은 아니다.','Volkshochschule der Stadt Schwandorf'),
 riz21VhsAuthority:S('https://www.schwandorf.de/Familie-Bildung/Bildungsangebot/Volkshochschule/index.php','de','246','공식 시청이 소개하는 지방자치단체 평생교육기관의 지위. 음식 원산지나 식이 안전 근거로 쓰지 않는다.','Stadt Schwandorf')
};
const lu=[
 ['chicken breast Riz a dajaj LU form','닭가슴살(국립대학 리즈아다자즈형)'],
 ['basmati rice Riz a dajaj LU form','바스마티쌀(국립대학 리즈아다자즈형)'],
 ['carrot Riz a dajaj LU form','당근(국립대학 리즈아다자즈형)'],
 ['onion Riz a dajaj LU form','양파(국립대학 리즈아다자즈형)'],
 ['tomato juice Riz a dajaj LU form','토마토즙(국립대학 리즈아다자즈형)'],
 ['black peppercorn Riz a dajaj LU form','통흑후추(국립대학 리즈아다자즈형)'],
 ['green cardamom Riz a dajaj LU form','그린카르다몸(국립대학 리즈아다자즈형)'],
 ['cinnamon Riz a dajaj LU form','계피(국립대학 리즈아다자즈형)'],
 ['cloves Riz a dajaj LU form','정향(국립대학 리즈아다자즈형)'],
 ['cumin Riz a dajaj LU form','쿠민(국립대학 리즈아다자즈형)'],
 ['vegetable oils Riz a dajaj LU form unspecified','식물유(국립대학 리즈아다자즈형·종류 미명시)'],
 ['salt Riz a dajaj LU form','소금(국립대학 리즈아다자즈형)']
];
const dina=[
 ['chicken breasts and legs Dina form','닭가슴살과 다리(디나 조리형)'],
 ['salt Dina form','소금(디나 조리형)'],
 ['lemon chicken preparation Dina form','레몬(디나 조리형·닭 손질)'],
 ['cinnamon Dina form','계피(디나 조리형)'],
 ['black pepper Dina form','후추(디나 조리형)'],
 ['allspice Dina form','올스파이스(디나 조리형)'],
 ['clarified butter alternative Dina form','정제버터 대안(디나 조리형)'],
 ['butter alternative Dina form','버터 대안(디나 조리형)'],
 ['water Dina form','물(디나 조리형)'],
 ['sunflower oil Dina form','해바라기유(디나 조리형)'],
 ['pine nuts Dina garnish','잣(디나 견과 고명)'],
 ['almonds Dina garnish','아몬드(디나 견과 고명)'],
 ['minced lamb alternative Dina rice','다진 양고기 대안(디나 쌀 배합)'],
 ['minced beef alternative Dina rice','다진 쇠고기 대안(디나 쌀 배합)'],
 ['parboiled rice Dina form','파보일드쌀(디나 조리형)'],
 ['chicken cooking stock Dina form','닭 조리에서 나온 육수(디나 조리형)'],
 ['plain yoghurt Dina accompaniment','플레인요거트(디나 곁들임)']
];
export const foods=[makeFood({
 id:'WP_D822',name:'Riz bi-djaj',readDate:'2026-11-21',
 scope:'레바논 닭고기밥의 포괄 명칭과 국립대학 Riz a dajaj·Dina Bayoud Kohl의 Riz a Djej 두 명명 배합',
 country:'영문 Wikipedia356의 레바논 닭고기밥 이름을 아랍어 رز بالدجاج와 언어 전사로 대조했다. 아랍어 Wikipedia117은 رز بالدجاج와 رز عَ دجاج를 같은 음식의 표현으로 명시하고, 국립대학 PDF60은 후자를 Riz a dajaj와 직접 병기한다. 교육자의 Riz a Djej는 같은 닭고기 단어의 전사 차이를 검수자가 대조한 레바논 명명 배합이다. 같은 철자라는 이유만으로 다른 국가의 모든 chicken-and-rice를 연결하지 않는다.',
 limits:'이전 보류는 로마자 이름이 정확히 일치하지 않는다는 문제와 세부 조리형 차이를 함께 남긴 것이었다. 이번에는 Wikipedia의 아랍어 이름 병기 및 대학의 아랍어/영문 직접 대응을 근거로 공통 음식명 범위만 연결하고, 양파·당근·토마토즙의 대학형과 다짐육·유제품·견과의 교육자형을 서로 다른 배합으로 분리했다. 두 배합이 동일 레시피이거나 추가29개 구성이 전부 함께 들어간다는 뜻이 아니다. 기존 닭/쌀의 핵심 진술과 닭고기 제외는 유지한다. 양고기/쇠고기 및 정제버터/버터는 디나형 내부의 선택 대안이고 일반형의 완결 필수 대안군이 아니다. 요거트는 곁들임, 레몬은 손질용이다. 대학 표는 부분 구성표이며 디나 원문의 조리교육자 관계는 확인했지만 해당 학교가 이 레시피를 발간/인증한 것은 아니다. 아랍어 Wikipedia의 재료표는 이번 표시 재료의 직접 근거로 채택하지 않아 미확인 각주를 확정 성분으로 전파하지 않았다. 그 명명형의 일부 배합은 별도 미검증 범위로 남는다. 일반 매체·민간 요리책에 대한 미응답 허용 요청을 승인으로 처리하지 않았다. 전체 레시피의 완결성, 모든 변형의 부재, 실제 업소 적합성과 안전은 미확인이다.',
 refs:['riz21Ar','riz21LuAuthority','riz21DinaIdentity','riz21Vhs','riz21VhsAuthority'],
 groups:[
  ['riz21En','Poultry356',['chicken','rice']],
  ['riz21Lu','Annex3 인쇄61/PDF63 Riz a dajaj 행',lu.map(([r,k])=>[r,k,'variant_only'])],
  ['riz21Dina','Ingredients69–93·Method98–102',dina.map(([r,k])=>[r,k,'variant_only'])]
 ],
 predicates:[['E001 E002 E003 E004 E005','core','chicken'],['P002','possible','minced beef alternative Dina rice'],['P008','possible','onion Riz a dajaj LU form']],
 unknown:'P001 P003'
})];
