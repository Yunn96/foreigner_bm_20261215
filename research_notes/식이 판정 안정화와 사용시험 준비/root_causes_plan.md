# 식이 판정 안정화: 모집단 공통 원인과 정확 재료명 보류 규칙 계획

## 현재 기록으로 확인되는 반복 실패는 무엇인가?

### Takeaway
동결된 2,609후보쌍·779음식의 대부분은 재료 진술이 존재해도 식이 옵션 평가가 연결되지 않아 탐색에 노출됐다. 47사례 원문 재판정 완료 후 72개 정의·명칭 출처를 읽고 77개 규칙으로 334종의 정확 raw+language를 가능한 충돌에 연결했다. 후보 전부가 확정 음식 결함이라는 뜻은 아니다.

### Cited Findings
- 동결 후보의 처분은 탐색 노출 2,528쌍·보류 75쌍·fail 6쌍이다. 구조 신호는 선택·흔한·변형 2,148쌍, 직접 core 523쌍, 복합 신호 725쌍, OR/선택 199쌍이며 중복된다. — [동결 후보](remaining_candidates_before.json), [기계 검증](rule_validation.json)
- 후보가 가리키는 재료 ID는 모두 동결 런타임 재료와 일치했다. 1,382고유 재료 진술, nameEn 339종, raw+language 357종이다. nameEn으로만 묶으면 스페인어·프랑스어·포르투갈어·한국어·우크라이나어 원문을 검증되지 않은 동의어로 합칠 수 있다. — [정확 명칭 목록](ingredient_guard_research.json)
- assessOption은 특정 음식 교정을 우선하고, 기존 평가와 possibleExclusions가 모두 없으면 missing_evidence를 반환한다. 이 UNKNOWN은 avoidInExploration이 없어 탐색 노출로 이어진다. optional/typical 재료가 존재한다는 사실만으로 지원 옵션에 자동 연결되지 않는다. — [engine.js](../../mvp/food-roulette/src/engine.js)
- assessCorrection에는 음식·구성·재료 snapshot, OR의 required/exhaustive, Wikipedia URL 검사가 이미 있고 기존 134음식 교정은 이 층에서 관리된다. — [corrections.js](../../mvp/food-roulette/src/corrections.js), [이전 교정 보존본](previous_dietary-corrections.json)
- 후보에는 coconut milk, coconut cream, soy milk, rice milk, bean curd 등 문자열 오탐 가능 항목이 섞여 있다. 60쌍의 lexicalFalsePositiveCandidate는 확정 비충돌 수가 아니라 기존 기계 표지다. — [동결 후보](remaining_candidates_before.json)

### Inferences
- 음식 50~100개를 다시 개별 패치하는 방식만으로는 나머지 동일 재료명 연결 공백이 반복된다. 지원 9옵션에 대해 출처로 검토한 정확 raw+language 규칙을 별도 층으로 연결하는 것이 공통 원인을 다룬다.
- 이 공통 층의 적절한 결과는 UNKNOWN+탐색보류다. 기존 음식 원문의 core 표시를 새 원문 판독으로 간주하거나 원료 정의만으로 음식의 필수 포함을 확정해서는 안 된다.
- OR 및 typical/optional/variant 진술은 정체가 확인된 갈래가 있어도 가능한 충돌까지만 연결한다. 현재 source-reviewed 음식 교정은 공통 보류 규칙보다 우선한다.

### Gaps
- 2단계는 47사례 의미 재판정 종료와 부모 승인 뒤 시작했다. 72개 출처의 명시한 절을 읽었으며 2,609음식-조건쌍의 음식 원문을 전수 재판정한 것은 아니다. 신규 음식별 재판정은 이 하위 작업에서 0건이다.
- 복합 재료의 보이지 않는 성분은 이름만으로 확정할 수 없다. 종 불명 meat, fish-containing sauce와 육상고기, 식물성 milk와 유제품, eggplant와 egg는 분리해야 한다.

## 공통 보류 층을 어떤 증거와 경계로 만들 것인가?

### Takeaway
규칙은 원문 재료 정의와 정확한 literal rawName의 대응을 각각 기록한다. 적용은 현재 음식·구성·재료 snapshot과 유효한 Wikipedia 재료 진술 출처가 모두 일치할 때만 하며 TRUE/FALSE를 만들지 않는다.

### Cited Findings
- 동결 규칙은 72개 읽은 출처·77규칙·334정확명을 가진다. [규칙과 읽은 절](source_read_rules.json), [36기계검사](rule_validation.json), [노출 추가 기록](source_exposure_amendment.json). 기본 정의와 경계는 [Milk](https://en.wikipedia.org/wiki/Milk), [Stock](https://en.wikipedia.org/wiki/Stock_(food)), [Fish sauce](https://en.wikipedia.org/wiki/Fish_sauce), [Oyster sauce](https://en.wikipedia.org/wiki/Oyster_sauce), [Coconut milk](https://en.wikipedia.org/wiki/Coconut_milk), [Tofu](https://en.wikipedia.org/wiki/Tofu)에 연결된다.
- 사용자 지시에서 음식 사실은 Wikipedia로 한정하고 문서에 없는 성분·부재·업소 적합성 추정을 금지한다. 원문 재료 진술의 기존 상태는 supported 또는 new_source_supported_not_independently_reaudited이며 후자는 새 독립 재검수를 뜻하지 않는다. — [AGENTS.md](../../AGENTS.md), [동결 런타임](../남은%20식이%20판정%20후속%20검수/runtime_after.json)
- 지원 범위는 E001/E002/E003/E004/E005/P001/P002/P003/P008이다. E005는 육상 몸 재료, P001/P002는 명시 돼지/소 몸 재료이며 우유는 P002 밖이다. P003은 어류·갑각류·연체동물이며 해조류를 제외하지 않는다. — [정책](../../mvp/food-roulette/src/policy.js)

### Inferences
- 부모와 합의한 규칙 파일 계약은 schemaVersion:1, date, sources:[{id,url,status:read,readDate,section,paraphrase}], rules:[{id,language,rawNames,optionIds,sourceIds,reasonKo,reasonEn,basis,bounds}]다. 하나의 rules 항목은 정확한 rawName 목록만 가진다. 항목마다 literal의 직접 표기·명시 구성·검토된 부분 문법 등 대응 근거를 basis에 적는다.
- 적용 후보는 2,244음식 전체의 기록된 재료를 대상으로 계산할 수 있으나, 적용 수와 음식 원문 새 열람 수는 별도 집계한다. source definition만 읽으면 actualNewFoodSourceExposureIds에 음식을 추가하지 않는다.
- 우선순위는 양파·마늘·달걀·닭고기·소고기·돼지고기·치즈·버터·어류·육수 등 다빈도 정확명이다. 낯선 별칭과 언어별 이름은 각 Wikipedia 문서의 명시 지원이 없으면 보류 규칙에서 제외한다.
- exact 명칭 규칙이 맞지 않는 재료는 UNKNOWN으로 남는다. 미일치를 부재·통과·안전성으로 바꾸지 않는다. 원래 기록 품질이나 출처 범위를 승격하지 않는다.

### Gaps
- 357종 중 334종은 정확 명칭 규칙을 만들고 5종은 식물성 milk/cream/curd의 오탐 근거를 확인했으며 18종은 명칭·복합 구성 대응을 미해결로 남겼다. 2,609쌍을 음식 원문으로 재판정했다는 주장은 금지한다.
- 규칙 입력 목록은 후보357명에서 출발했다. 전체 런타임의 모든 재료명을 검토한 사전은 아니다. 예를 들어 후보 밖 raw `fishcake`(붙여씀)는 정의가 fish cake 표기를 함께 지원하지만 동결 규칙에는 없어서 매칭되지 않는다. 전역 동의어 자동 확장은 하지 않는다.
- 명칭 정의가 흔히 특정 재료를 포함한다고만 말할 때에도 generic hold는 가능성만 뜻한다. 모든 실제 제품·식당·변형을 확정할 수 없다.

## 어떻게 전수 기계 처분과 새 검증을 연결할 것인가?

### Takeaway
2,609쌍은 전부 새 규칙 적용 여부·기존 교정 우선 여부·명칭 오탐·미해결의 결과를 남긴다. 이후 새 독립 표본은 원문 열람 노출과 전역 규칙 적용을 구분한 동결 기준에서 뽑는다.

### Cited Findings
- 준비 파일은 각 후보쌍의 실제 ingredient ID/raw/language 및 기계 패턴을 보존했고, 개별 ingredient snapshot을 정확 명칭 목록에 연결했다. — [정확 명칭·후보별 기록](ingredient_guard_research.json)
- 현재 검증 계획은 기존 134패치 보존, FALSE/TRUE 신규 생성 금지, 변형·OR의 필수 승격 금지, snapshot 변조 검사, negative lexical 대조, 후보 전수 처분을 포함한다. — [rule_validation.json](rule_validation.json)

### Inferences
- 적용 후 후보 전수 처분은 reviewed_food_override, exact_mapping_guard, previously_held_or_failed, lexical_nonmapping, unresolved_no_reviewed_mapping처럼 기계 결과를 사용하고 source_adjudicated와 구별한다. 한 후보의 일부 재료만 대응돼도 해당 옵션 hold는 가능하나 대응되지 않은 재료는 남긴다.
- 검증은 기존 134음식 교정과 국가·음식·식사 수량 불변, 9단일 조건 및 복수 조건 실제 후보풀, 규칙 변경 시 재료/구성 증거가 오래된 경우 보류 또는 무효 처리, 양성 오탐 대조를 포함해야 한다.
- 새 독립 표본 설계·원문 판독·완료 지표는 부모 담당이다. 본 하위 작업은 source exposure IDs와 규칙의 한계를 인계하며 전체 정확도나 95% 성능을 주장하지 않는다.

### Gaps
- 후보 동결 진술과 현재 음식별 교정 키를 비교한 기계 처분은 새 UNKNOWN보류 근거 2,363, 기존 보류/fail 73, 음식별 교정 우선 83, 명칭 오탐 비연결 64, 옵션별 정확 대응 미해결 26쌍이다. 실제 최종 앱 풀은 부모의 적용 후 측정이 기준이며 이 수치를 최종 추가 제외 수로 쓰지 않는다.
- 기존 런타임에서 정확 명칭이 맞는 범위는 1,482음식·2,709재료 진술이다. 이는 source 검수·확정 결함·정확도 또는 신선한 표본의 전체 노출 수가 아니다. 신규 음식별 원문 재판정은 0, 읽은 URL과 음식 sourceUrls가 직접 겹친 보수적 노출52개 및 ingredient.sourceUrls만 겹친 추가1개(WP7_AS_083)를 합친53개를 별도로 인계했다.
- 동결 규칙 SHA256은 d2fe87b4fe0a96a7901a513731246e06dd5a840309cf856184adddee47a79377이다. 추가 노출은 동결 파일을 바꾸지 않고 source_exposure_amendment.json에 기록했다. 새 독립 표본·실제풀·기존 코드 보존의 최종 검증은 부모 담당이다.
