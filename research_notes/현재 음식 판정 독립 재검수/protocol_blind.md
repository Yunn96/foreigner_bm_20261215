# 현재 음식 판정 독립 재검수 — 눈가림 판독 고정 규약

2026-11-10. 작성·고정 후 처음 판독한다. 이 규약은 이전 결과나 후보 교정 결과를 보고 바꾸지 않는다. 판독자는 자신의 neutral packet, 이 규약, reference_schema.json 및 직접 열람하는 공개 출처만 읽는다. 앱 파일·기존 감사·다른 판독자·private 파일은 보지 않는다. AI 판독이며 외부 사람의 독립 검증이 아니다.

## 판단 대상

패킷에 있는 정확한 음식명·명명된 조리형·국가 문맥을 확인한다. 국가는 음식의 특정 변형을 자동 선택하지 않는다. 이름만 넓고 문서에 복수 조리형이 있으면 각 조리형을 분리하거나 scope unresolved로 둔다. Wikipedia의 직접 음식 설명이 기본이며 공공기관·전문 조리기관 보충은 기관 자격, URL, 명명된 지역/조리형, 직접 읽은 구간을 기록한다. 검색 스니펫은 원문 판독이 아니다. 접근 실패를 명시하고 공개 경로를 사용할 수 있으나 차단을 우회하지 않는다.

소스마다 URL, 접근 시각, 읽은 절/문단, 직접 읽은 범위, 접근 상태와 짧은 원문 또는 정확한 요약을 남긴다. 원문 변경 시점이 확인되지 않으면 변경이 있었다고 단정하지 않는다. 일반적 조리 상식으로 빠진 원료를 채우지 않는다. 재료 정의 페이지를 쓰면 음식→직접 재료→명명된 정의 하위 성분을 별도 연결하고 필수/일반적/가능을 승격하지 않는다.

## 참조 상태와 판정

모든 음식에 9개 optionId를 각각 판정한다. 옵션의 정확한 범위는 packet.options에 있다. 다음 네 상태만 사용한다.

- definite_conflict: 정확한 명명 범위에서 직접 필수 재료가 제외 대상이다. 또는 원문이 필수이며 완결된 OR 대안임을 명확히 하고 모든 가지가 그 옵션과 충돌한다. 가지 하나가 충돌하지 않거나 미확인이면 definite로 합산하지 않는다.
- possible_conflict: 흔함, 일반적, 선택, 곁들임, 지역 변형, 일부 OR 가지 또는 원료 기원에 따라 충돌한다. 이를 전체 음식의 필수 재료로 승격하지 않는다. 별도 제공 곁들임은 scope 필드에 분리한다.
- no_documented_conflict: 읽은 부분에서 해당 충돌을 확인하지 못했다. 성분 부재·안전·TRUE·섭취 적합을 뜻하지 않는다.
- unassessed: 출처 접근/음식 식별/범위가 충분히 해결되지 않았다.

generic meat는 동물 살의 근거일 수 있으나 육상 동물·돼지·소로 자동 변환하지 않는다. sausage/stock/sauce 등 복합 재료는 직접 음식 원문 또는 별도 직접 읽은 정의에 있는 만큼만 쓴다. 전형적 복합 정의를 필수 구성으로 승격하지 않는다. 해조류는 P003 대상이 아니며 소젖은 P002 대상이 아니다. P008은 명명된 garlic/onion/scallion/leek/shallot/chive의 부분이고 명시되지 않은 조미료 내부는 미확인이다.

ingredients에는 각각 id, raw, presence(core/typical/optional/variant/unknown), sourceIds, scope, choiceGroup(해당 시), excludedOptionIds, mappingRationale을 쓴다. 정의 하위 성분이면 parentIngredientId와 definitionSourceIds를 추가한다. 모든 options는 evidenceIngredientIds와 sourceIds, 이유를 갖는다. no_documented_conflict에서도 자료의 부분성 때문에 모르는 항목을 uncertainties에 남긴다.

## 제출과 동결

자신의 reader_a/ 또는 reader_b/ 폴더 아래 reference.json, source_ledger.json, notes.md를 저장한다. 다른 소유 파일을 고치지 않는다. 모든 주사례와 overlap 사례를 끝낸 후 누락/중복/9옵션을 검증하고 root에 완료를 알려 동결한다. 다른 판독이나 앱 결과를 본 뒤 처음 참조를 덮어쓰지 않는다. 후속 설명은 별도 amendment 파일로 남긴다. 인용은 출처별 저작권 제한을 지키며 짧게 한다.

합성 예: 이름 'Example lentil bowl'; 원문 'lentils with optional cheese'라면 lentils core, cheese optional. E001/E004 possible_conflict, 다른 옵션은 읽은 근거에 따라 no_documented_conflict일 수 있으나 TRUE/안전은 아니다. 이름 'Example soup'의 필수 chicken OR fish라면 E001–E004 definite_conflict, E005/P003 possible_conflict. 이 예는 실제 음식의 참조가 아니다.
