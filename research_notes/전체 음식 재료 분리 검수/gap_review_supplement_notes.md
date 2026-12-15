# 5개 공백의 기관 근거 후속 확인

2026-11-05. 사용자가 공공기관·전문 요리기관의 재료 설명과 조리법을 추가 허용한 뒤 수행한 마지막 한정 후속이다. 기존 Wikipedia 58개 검수는 별도로 보존한다.

## 1. 적격 기관의 직접 재료 설명을 찾았는가

**Takeaway.** 5개 중 2개에서 부분 구성 4개를 보강했다. 완전한 레시피 0개이며 나머지 3개는 공백이다.

**Cited Findings.** [GoBatumi의 코불레티 안내](https://www.gobatumi.com/en/news/rogor-gavertot-qobuletshi-plajs-mighma-%E2%80%93-turistuli-gzamkvlevi)는 Iakhni를 송아지고기·호두·향신료로 설명한다. [부서 소개](https://www.gobatumi.com/en/about-the-department)와 [사이트 소개](https://www.gobatumi.com/en/about-gobatumi-com)를 직접 읽어 아자라 관광·휴양부라는 정부기관의 공식 사이트임을 확인했다. [GNTO의 겨울 음식 안내](https://www.visitgreece.gr/en/experiences/gastronomy/greek-wines/traditional-wintertime-dishes)는 메초보의 Kontosouvli에 꼬치구이 고기가 쓰인다고 설명한다. 해당 페이지와 홈페이지는 그리스 국립관광기구 공식 웹사이트임을 명시한다.

**Inferences.** 두 설명은 해당 지역의 명명된 조리형에만 연결했다. 축종 미상의 Kontosouvli를 돼지나 양이라고 채우지 않았다. Iakhni의 향신료도 구체 종으로 확정하지 않았다.

**Gaps.** 완전한 정량 레시피·모든 지역형·실제 식당 구성은 확보하지 못했다.

## 2. 남은 공백은 왜 비워 두었는가

**Takeaway.** 검색으로 유력 문서를 찾는 것과 본문을 읽는 것을 분리했다.

**Cited Findings.** Maasa는 University of Ghana 저장소의 조리 설명이 검색되었지만 API는 400 OK 오류, [직접 다운로드 주소](https://ugspace.ug.edu.gh/bitstreams/fa04d4c4-d03d-411f-ae99-36e83ebe4042/download)는 로그인 화면을 반환했다. 검색 스니펫의 재료를 새 사실로 채택하지 않았다. Costa Rican chop suey는 INA·문화부·문화정보시스템을, Khanz u-bnin은 관광기관·요리기관·아랍어 명칭을 탐색했으나 직접 판독 가능한 적격 조리법을 확보하지 못했다. 검색·실패 주소는 `gap_review_supplement_source_ledger.json`에 남겼다.

**Inferences.** 일반 중국 chop suey, 인접 문단의 arroz cantonés, 모로코 일반 식재료, 비적격 블로그·광고·포럼을 해당 음식의 재료로 전용하지 않았다.

**Gaps.** Maasa·Costa Rican chop suey·Khanz u-bnin은 여전히 명명된 조리형의 성분이 비어 있다. 기관 자료가 없다고 판정한 것은 아니며 이번 직접 열람 범위에서 확보하지 못했다.

## 3. 적용·보존 범위는 무엇인가

**Takeaway.** `gap_review_supplement.json`은 5개 음식 모두에 결과를 남기고 추가 가능한 4개 성분만 variant_only로 제공한다.

**Cited Findings.** `ingredient-recipe-source-policy.json`에 두 재료 페이지의 정확한 URL·발행기관·기관종류·용도·조리형·권위 확인 URL을 기록했다. Wikipedia 교정의 사전본은 `gap_review_before_peer_qc.json`, 3음식 9개 진술의 범위·번역 교정과 추가 2음식의 묶인 2행→4행 분리 전후는 `gap_review_peer_qc_receipt.json`으로 보존한다. 후자의 Spice bag와 Rabo de toro도 해당 원문을 직접 재판독했다. 최종 새 Wikipedia 층은 58음식·553진술·19대안그룹이며 수정 전 58음식·551진술 파일은 그대로 보존한다.

**Inferences.** 기관 소유 확인은 모든 식당의 안전성 인증이 아니다. 보강된 재료가 없는 나머지 재료의 부재를 뜻하지 않는다.

**Gaps.** 자동 식이 판정의 기존 결함·미검수 전체 범위·사용자 정확도 측정은 이번 결과로 해소되지 않는다.
