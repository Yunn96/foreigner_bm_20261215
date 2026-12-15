# 판독 B — 남은 식이 판정 후속 검수

## 배정 범위와 원문 확인

### Takeaway
2026-11-04 기준 20개 주 배정과 2개 중복 품질 점검, 총 22개 음식의 198개 조건을 독립 재구성했다. 블라인드 프로토콜·스키마·B 배정 파일 외의 앱 자료, 기존 판정, 다른 판독 결과는 열지 않았다.

### Cited Findings
- 바레니키는 우크라이나 음식 범위로 재구성하고 폴란드 피에로기의 배합을 가져오지 않았다. — [Varenyky](https://en.wikipedia.org/wiki/Varenyky), [Pierogi](https://en.wikipedia.org/wiki/Pierogi), [Ukrainian cuisine](https://en.wikipedia.org/wiki/Ukrainian_cuisine)
- 대만의 피자 이용은 음식군의 재료와 별도 평가했다. — [Pizza](https://en.wikipedia.org/wiki/Pizza), [Taiwanese cuisine](https://en.wikipedia.org/wiki/Taiwanese_cuisine#Pizza)
- 자샤마루의 성분은 Wikipedia의 닭·토마토 진술에 한정하고, 식사 이용은 부탄 관광부의 가정·노변 식당·밥 곁들임 문맥으로 보완했다. — [Bhutanese cuisine](https://en.wikipedia.org/wiki/Bhutanese_cuisine), [부탄 관광부](https://bhutan.travel/experiences-foodanddrink)

### Inferences
이용 근거는 선택된 목적지의 익숙한 식사 연결을 평가한 것이며 전국의 매일 섭취 빈도나 실제 업소의 식이 적합성을 입증하지 않는다. 총 35개 고유 URL의 지정 행·문단을 직접 열어 읽었으며, 읽은 범위를 JSON에 명시했다. 전 문서 전수 독해를 뜻하지 않는다.

### Gaps
직접 열람 실패는 없었다. 다만 원문을 읽었다는 사실과 구성·범위를 충분히 판정할 수 있다는 사실은 다르다. 관광·상업 여행 자료의 배합은 음식 성분 판정에 전용하지 않았다.

## 재료 역할과 범위 경계

### Takeaway
일반 음식명, 특정 조리형, 필수 선택군, 선택 토핑과 곁들임을 분리했다. 판정이 없는 조건을 성분 부재나 통과로 해석하지 않았다.

### Cited Findings
- 토를리는 일반 설명의 고기 선택성과 상세 고기 조리 예가 함께 있다. 제공 범위가 둘 중 어느 형태를 뜻하는지 정할 수 없어 9조건 모두 `scope_unresolved`로 보류했다. — [Torly](https://en.wikipedia.org/wiki/Torly)
- 호레셰 알루 에스페나지 행은 고기를 명시하지만 종을 밝히지 않는다. 일반 동물 살 제외는 확정 충돌로, 육상 동물 제외는 가능 충돌로, 돼지·소·해산물 3조건은 `insufficient_composition`으로 남겼다. 인접 행의 리크는 가져오지 않았다. — [Iranian cuisine, Stew](https://en.wikipedia.org/wiki/Iranian_cuisine#Stew)
- 샤오룽바오와 키베는 육류형 외의 명시 변형이 있다. 일반 이름만으로 특정 고기 배합을 고정하지 않았다. — [Xiaolongbao](https://en.wikipedia.org/wiki/Xiaolongbao#Ingredients), [Kibbeh](https://en.wikipedia.org/wiki/Kibbeh#Variations)
- 차돌박이의 파무침·달걀 반찬, 시미트와 함께 먹는 유제품·달걀은 내부 재료로 합치지 않았다. 우체포·바그리르·바레니키의 유제품·돼지지방 제공형은 선택 역할을 명시했다. — [Korean barbecue](https://en.wikipedia.org/wiki/Korean_barbecue#Side_dishes), [Simit](https://en.wikipedia.org/wiki/Simit#Consumption), [Uchepo](https://en.wikipedia.org/wiki/Uchepo), [Baghrir](https://en.wikipedia.org/wiki/Baghrir), [Varenyky](https://en.wikipedia.org/wiki/Varenyky#Serving)
- 뤄쓰펀의 동물 뼈 대안과 아이리시 스튜의 고기 대안은 동시 필수가 아니다. 각 대안이 모두 충돌하는 넓은 제외 조건과 특정 종 조건을 나누었다. — [Luosifen](https://en.wikipedia.org/wiki/Luosifen#Broth), [Irish stew](https://en.wikipedia.org/wiki/Irish_stew)

### Inferences
참조 결과는 확정 충돌 53개, 가능 충돌 52개, 미확인 93개다. 이 중 평가 불가 12개는 범위 미해결 9개와 구성 부족 3개다. 모두 중복 품질 점검을 포함한 판독 항목 수이며 앱 오류 수·정확도·음식 분모가 아니다. 나머지 미확인도 안전·통과 판정이 아니다.

### Gaps
일반명과 상세 조리 예의 경계 및 음식에 붙이는 선택 고명과 별도 곁들임의 경계는 후속 비교에서 보존해야 한다. 부분 재료 진술이 있는 음식의 미기재 성분을 채우지 않았으며, 복합 반죽·소스·고기의 미기재 내부 구성은 추정하지 않았다.

## 검증과 고정

### Takeaway
`audit_b_reference.json`을 FREEZE한다. 이 배치의 추가 탐색은 종료했다.

### Cited Findings
- 배정 ID·순서, 20개 주 배정·2개 중복, 9개 조건씩, 성분·출처 ID 연결을 자체 검증했다.
- 설치된 `jsonschema` 패키지는 없었다. 대신 허용된 `output_schema.json`에 실제 존재하는 모든 검증 키워드(`type`, `required`, `properties`, `items`, `enum`, `const`, `additionalProperties`)를 읽는 재귀 검증기로 검사해 통과했다. 알 수 없는 검증 키워드는 실패하도록 했다.
- 참조 JSON SHA256: `b963033af073c64c9c99dfaed881788d508d157ff4456e6019673779b952715c`.

### Inferences
부모 담당자에게 표준 스키마 검증과 고정 후 앱 비교 검증을 요청한다. 이 판독자는 비교 결과를 보기 전에 참조를 고정했으며 앱을 직접 읽어 검증하지 않았다.

### Gaps
인간·제삼자 인증이 아니다. 앱 결과와의 차이 분류 및 재판정은 이번 블라인드 판독의 범위 밖이다. 이 파일이나 참조를 고쳐야 할 경우 고정본을 덮어쓰지 말고 부모 담당자가 별도 재판정 층으로 기록해야 한다.
