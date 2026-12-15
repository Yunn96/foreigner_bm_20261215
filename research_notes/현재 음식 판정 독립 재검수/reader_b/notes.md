# Reader B — 초기 대기 음식 독립 원문 판독

## 1. 무엇을 어느 범위까지 판독했는가

### Takeaway

중립 packet B의 20개 음식(주 17, 겹침 3)을 읽고 음식마다 9개 조건, 총 180개 참조 판정을 작성했다. 이는 AI의 독립 원문 판독이며 실제 사람 검증이나 전체 음식 모집단 검증이 아니다.

### Cited Findings

- 모든 음식·판정·재료 연결은 [reference.json](reference.json), 37개 출처 기록(본문 읽음 36, 접근 실패 1)은 [source_ledger.json](source_ledger.json)에 있다. 패킷 외 새 표본은 이번 출력에 포함하지 않았다.
- 원문은 공개 Wikipedia 음식 문단과 필요한 명명 재료 정의를 직접 `open/click/find`로 읽었다. 영어 Qadid는 cache miss였고, 음식 원문의 공개 링크가 가리키는 [프랑스어 Kaddid](https://fr.wikipedia.org/wiki/Kadid)는 읽었다. 실패를 읽음으로 바꾸지 않았다.
- 참조 대상의 정체성을 분리했다. [Khao jee pâté](https://en.wikipedia.org/wiki/Khao_jee_p%C3%A2t%C3%A9)의 바게트 샌드위치와 같은 이름 일부를 공유하는 달걀 코팅 찹쌀 음식은 원문에서도 별개다.

### Inferences

- 기존 앱 출력·적용 데이터·이전 감사·다른 판독자 출력·private 비교 파일을 보지 않았다. 조사 근거의 독립성만 의미하며 Wikipedia 자체의 독립적 사실 확인을 완료했다는 뜻은 아니다.
- `no_documented_conflict`는 부분 원문에서 명명된 충돌을 확인하지 못했다는 뜻이다. 성분 부재·안전·섭취 적합·TRUE로 변환하면 안 된다.

### Gaps

- 공공기관·전문 조리기관 보충은 이번 20개에서 사용하지 않았다. 각 Wikipedia가 인용한 원출처까지 재검증하지 않았다.
- 각 요청의 초 단위 시각을 자동 기록하지 못했다. ledger의 `accessedAt`은 판독 세션 종료시각이고 실제 읽은 시간대와 정밀도 한계를 명시했다. 도구의 crawl 표시는 원본 서버의 실시간 최신성을 보증하지 않는다.

## 2. 대안·정의·종 미상은 어떻게 구별했는가

### Takeaway

원문에 있는 필수 OR, 비완결 변형 목록, 일반적인 정의, 종을 밝히지 않은 고기를 서로 구별했다. 본문에 없는 재료나 부재를 음식 문화에 대한 지식으로 채우지 않았다.

### Cited Findings

- [Waterzooi](https://en.wikipedia.org/wiki/Waterzooi)는 닭/생선 대안과 모든 버전의 달걀·크림 바탕을 구분해 기술한다. 참조에는 두 단백질 가지를 별도 기록했다.
- [Lamington](https://en.wikipedia.org/wiki/Lamington)의 두 케이크 바탕은 [Butter cake](https://en.wikipedia.org/wiki/Butter_cake)와 [Sponge cake](https://en.wikipedia.org/wiki/Sponge_cake)의 명명 정의로 연결했다. 정의에 직접 등장하는 달걀과 버터·크림의 부분 가지를 구별했다.
- [Shawarma](https://en.wikipedia.org/wiki/Shawarma)의 lead에는 falafel 대안도 있다. [Romanian cuisine](https://en.wikipedia.org/wiki/Romanian_cuisine)은 현지 이름 연결만 제공하므로 루마니아의 한 가지 배합으로 고정하지 않았다.
- [Куліш](https://uk.wikipedia.org/wiki/%D0%9A%D1%83%D0%BB%D1%96%D1%88_(%D1%81%D1%82%D1%80%D0%B0%D0%B2%D0%B0))에 연결된 [Сало](https://uk.wikipedia.org/wiki/%D0%A1%D0%B0%D0%BB%D0%BE)는 돼지 지방을 가장 흔한 형태로 설명한다. 영어 식품 [Salo](https://en.wikipedia.org/wiki/Salo_(food))의 좁은 정의를 이 원어의 필수 돼지 성분으로 치환하지 않았다.
- [Culture of Tanzania](https://en.wikipedia.org/wiki/Culture_of_Tanzania)의 ndizi-nyama 구절과 [Saudi Arabian cuisine](https://en.wikipedia.org/wiki/Saudi_Arabian_cuisine)의 Bukhari rice 행은 일반 meat를 쓰지만 종을 정하지 않는다. 이웃 음식에 쓰인 beef/chicken을 가져오지 않았다.
- [Cuisine algérienne](https://fr.wikipedia.org/wiki/Cuisine_alg%C3%A9rienne)의 Dwida는 Jijel과 Annaba 조리형을 나누어 설명한다. 파스타류 전체에 대한 달걀 관습은 특정 Dwida의 필수 재료로 승격하지 않았다.

### Inferences

- 일반 meat는 E001–E004의 동물 살 근거가 될 수 있지만 E005·P001·P002·P003을 자동 확정하지 않았다. 직접 지칭된 기원의 판단 자체가 불가능한 경우에는 `unassessed`와 해당 재료 ID를 남겼다.
- 명명 정의의 보통/가능 성분은 `typical`, `optional`, `variant`로 보존했다. 케이크의 정의적 달걀처럼 필수 OR 양쪽을 직접 해결하는 경우는 그 이유를 따로 남겼다.

### Gaps

- Paprikás krumpli의 소시지 품종, Tihlo 속 스튜 종류, Pasta al pomodoro의 실제 면 종류, 일반 고기의 종은 모두 같은 종류의 공백이 아니다. `uncertainties`에 각각 남겼다.
- 지역적·개량 레시피를 전수 확보하지 않았다. 지역명 없는 음식에 특정 나라 문맥을 붙였다는 이유로 한 변형을 강제하지 않았다.

## 3. 후속 비교에서 어떤 한계를 보존해야 하는가

### Takeaway

참조는 읽은 출처가 무엇을 말하는지에 대한 구조화된 판독이다. 출처 품질과 완결성의 한계를 남겼으며 판독 간 차이를 곧바로 확정 결함으로 계산하면 안 된다.

### Cited Findings

- [Ohn no khao swè](https://en.wikipedia.org/wiki/Ohn_no_khao_sw%C3%A8)에는 AI 생성 의심 문서 경고가 있다. 추가 토핑·fish sauce의 단정 서술을 기록했으나 그 원출처까지 재검증하지 않았다. 핵심 닭·코코넛 국물은 별도의 [Burmese cuisine 항목](https://en.wikipedia.org/wiki/Burmese_cuisine)에도 있다.
- [Maeun-tang](https://en.wikipedia.org/wiki/Maeun-tang), [Hungarian sausages](https://en.wikipedia.org/wiki/Hungarian_sausages)에는 추가 인용 필요 경고가 있고 [Tihlo](https://en.wikipedia.org/wiki/Tihlo)의 footer에는 failed verification 분류가 보였다. 이 상태도 source 기록에 남겼다.
- [Kaddid](https://fr.wikipedia.org/wiki/Kadid)는 도구상 오래된 crawl 버전으로 표시되었다. 읽은 revision은 기록했지만 최신 원본과 동일하다고 단정하지 않았다.

### Inferences

- 모든 상태의 출처 URL, 절·읽은 범위, 의미 요약, 보이는 revision을 기록했다. 인용문은 복제하지 않고 짧은 의미 요약을 썼다.
- `definite_conflict`도 이 규약상 명명된 구성의 충돌이며 실제 업소·레시피의 전수 사실 확정이나 의료적 안전 판단이 아니다. Ohn no의 토핑 필수성, Lamington 정의 OR, 지역 범위 연결은 후속 이견 검토 시 명시적으로 다시 볼 수 있다.

### Gaps

- 원문 변경을 과거 감사 결과와 비교하지 않았다. 현재 페이지에 존재하는 내용이 이전 판독 당시에도 있었는지 여기서 결론 내릴 수 없다.
- 이번 파일은 최종 전달 후 동결한다. 추가 설명이나 새 표본은 별도 파일로 남기며 처음 참조를 덮어쓰지 않는다.
