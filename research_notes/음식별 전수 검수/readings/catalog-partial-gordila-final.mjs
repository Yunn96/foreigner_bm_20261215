import{makeFood}from'./record.mjs';
const book='https://drive.google.com/file/d/1SjRcaB6aGWBGtpFh4s5UW8_YJpaQWiX3/view';
const S=(url,lang,locator,note,publisher,date='2026-11-21')=>[url,lang,locator,note,publisher,date];
const pub='Tourism Product Development Agency, Department of Tourism and Resorts of Ajara';
export const sources={
 aj22WikiGordila:S('https://en.wikipedia.org/wiki/Georgian_cuisine','en','명명 Gordila 행245','앞서 직접 읽은 삶은 반죽의 명명 설명을 보존한다. 기관의 명명 조리형으로 부족한 가루와 곁들임을 보완한다.','Wikipedia contributors','2026-11-19'),
 aj22Brochures:S('https://visitajara.com/ka/brochures','ka/en','Culinary trip in Georgia·Culinary trip in Ajara 링크와 발행기관 푸터','공식 관광 포털이 공개한 두 조리책의 Google Drive 폴더를 직접 따라 원문을 확보했다. 외부 저자 개인 서가의 동명 책으로 대체하지 않았다.',pub),
 aj22Ethno:S(book,'en','PDF1–2 발행정보·PDF4 목차; PDF24 왼쪽/인쇄44 Malakhto; PDF122 오른쪽/인쇄241 Gordila','2026년 기관 발간 Culinary Trip to Ethnographic Georgia, ISBN978-9941-8-8603-4. 기관·연구자·번역자 표시와 두 음식의 도입·재료·조리·변형을 이미지로 직접 읽었다. Malakhto의 정제버터는 조리절에 명시되며 GNTA 치즈 설명의 명칭 충돌을 해결했다는 뜻은 아니다. Gordila의 가루 대안·발효·유제품 곁들임을 분리했다. 인접 Phalizhave와 Khavitsi의 재료는 옮기지 않는다. Gordila 표제 Khevi와 본문 Tusheti/Pankisi를 지역 배타성으로 확대하지 않으며 업소 안전 인증이 아니다.',pub)
};
const extras=[
 ['wheat flour Ajara agency Gordila form','밀가루(기관 고르딜라형)'],
 ['cornmeal lowland Gordila alternative','옥수수가루(고르딜라 저지대 대안)'],
 ['yeast usual Gordila form','효모(흔한 고르딜라 형태)'],
 ['water Ajara agency Gordila form','물(기관 고르딜라형)'],
 ['salt Ajara agency Gordila form','소금(기관 고르딜라형)'],
 ['clarified butter Gordila accompaniment','정제버터(고르딜라 곁들임)'],
 ['soured milk Gordila accompaniment','발효유(고르딜라 곁들임)'],
 ['matsoni Gordila accompaniment','마트소니(고르딜라 곁들임)'],
 ['dried curd balls kalti Gordila accompaniment','말린 커드볼 칼티(고르딜라 곁들임)'],
 ['cheese Gordila accompaniment','치즈(고르딜라 곁들임)']
];
export const foods=[makeFood({
 id:'WP_D795',name:'Gordila',readDate:'2026-11-21',
 scope:'고르딜라 삶은 반죽의 기관 명명 배합·가루 대안과 유제품 곁들임',
 country:'기존 Georgian cuisine 명명 행의 삶은 반죽과 기관 책의 Gordila 이름·동부 조지아 산지 설명을 대조했다. 본문은 Tusheti·Pankisi 및 다른 산악지역을 함께 언급하며 표제 Khevi만을 유일 원산지로 정하지 않는다.',
 limits:'반죽 본체와 곁들임을 분리했다. 본문은 밀가루·흔한 효모형과 저지대 옥수수가루 무효모형을 구별하므로 두 가루/효모를 전부 필수로 만들지 않는다. 재료표의 일반 flour는 본문 밀가루의 추가 중복 진술로 만들지 않았다. 지역 농업 설명의 귀리·보리·호밀은 이 요리의 원료로 전용하지 않는다. 정제버터·발효유·마트소니·칼티·치즈는 제공 방식이고 모두 동시 필수는 아니다. 인접 Khavitsi의 버터를 이 반죽 안에 넣지 않았다. 달걀이 기재되지 않았다는 사실로 달걀 부재나 모든 업소 배합을 확정하지 않는다. 현재 명명 조리형의 기록 검수를 마쳤으며 전체 레시피·성분 부재·업소 적합성과 안전은 미확인이다.',
 refs:['aj22Brochures'],
 groups:[['aj22WikiGordila','명명 Gordila 행245',['dough']],['aj22Ethno','인쇄241/PDF122 오른쪽 도입·재료·조리',extras.map(([raw,ko])=>[raw,ko,'variant_only'])]],
 predicates:[['E001 E004','possible','clarified butter Gordila accompaniment']],
 unknown:'E002 E003 E005 P001 P002 P003 P008'
})];
