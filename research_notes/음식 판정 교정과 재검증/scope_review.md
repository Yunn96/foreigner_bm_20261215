# 이전 보류 33쌍의 음식군·배합 범위 재검토

## 1. 무엇을 다시 판정했는가?

### Takeaway

2026-11-04, 기존 감사에서 보류한 **8음식·33개 식이조건 조합만** Wikipedia 원문으로 다시 읽었다. 이번 결과는 표시 이름과 판정 배합을 맞추는 **전향적 교정 제안**이며, 과거 보류 33쌍을 소급하여 확정 오류나 정답으로 바꾸지 않는다. 앱·원본·이전 감사 지표는 수정하지 않았다.

### Cited Findings

- 기존 자료에서 같은 음식 이름이 구체 배합과 넓은 음식군을 혼용했다. 돼지·새우를 쓰는 전통 고이꾸온과 다른 속·비건 변형은 원문에도 구분되어 있다. [Gỏi cuốn](https://en.wikipedia.org/wiki/G%E1%BB%8Fi_cu%E1%BB%91n)
- 알플러마그로넨은 국가 식문화 목록의 베이컨 배합과 전용 문서의 기본형·지역 첨가형을 구별해야 한다. [Swiss cuisine](https://en.wikipedia.org/wiki/Swiss_cuisine), [Älplermagronen](https://en.wikipedia.org/wiki/%C3%84lplermagronen)
- 세르비아의 무사카 이용 근거가 있다고 해서 공용 Moussaka 레코드를 세르비아 조리법으로 바꿀 수는 없다. 세르비아 목록의 조리형과 일반 문서의 여러 지역형은 범위가 다르다. [Serbian cuisine](https://en.wikipedia.org/wiki/Serbian_cuisine), [Moussaka](https://en.wikipedia.org/wiki/Moussaka)

### Inferences

제안은 **6개 기록에 기존 배합을 명시한 이름을 붙이고, 2개 기록은 여러 조리형을 포함하는 음식군으로 유지**하는 것이다. 새로운 음식 ID나 국가 연결을 만들지 않는다. 괄호 설명은 검수자가 붙이는 배합 설명이며, 현지에서 통용되는 별도의 정식 음식명이라고 주장하지 않는다.

33쌍의 전향적 결과는 `core` 20쌍, `possible` 11쌍, `unknown` 2쌍이다. `core`만 명시 배합의 확정 충돌이며, `possible`은 가능 충돌, `unknown`은 판단 불가다. 이번 패치는 후자의 13쌍을 탐색 보류로 제안한다. **31/33을 정확도나 과거 쟁점 해결률로 계산하면 안 된다.** 배합 범위를 더 명확하게 설정한 후의 운용값이기 때문이다. [구조화 제안](scope_patches.json), [33쌍 전후 기대값](scope_case_matrix.md)

### Gaps

일반 Bansh·Gołąbki 같은 음식군 전체의 필수 재료 여부는 계속 미확정이다. 특정 배합으로 이름을 한정해 운용할 수 있다는 뜻이지, 모든 실제 메뉴가 그 배합이라는 뜻이 아니다. 정확한 제품·업소의 원재료와 교차접촉은 조사하지 않았다.

## 2. 음식별로 어떤 범위를 적용해야 하는가?

### Takeaway

이미 고정 재료로 기록한 배합은 사용자에게 그 한정을 드러내고, 지역·선택 변형은 공통 필수 재료로 합치지 않는다. 아래는 **기존 보류 옵션만**의 결과다.

### Cited Findings

| 사례·기록 | 제안하는 표시 범위 | 이전 보류 옵션의 전향적 결과·근거 |
|---|---|---|
| BTI056 / WP_D1335 / WP_C1335 | Patachi (bacon and beef) | P001·P002 `core`. 목록은 베이컨과 쇠고기를 함께 적는다. 넓은 Patachi의 고기 대안까지 포괄하지 않는다. [목록](https://en.wikipedia.org/wiki/List_of_Peruvian_dishes), [일반형](https://es.wikipedia.org/wiki/Patachi), [bacon 정의](https://en.wikipedia.org/wiki/Bacon) |
| BTI020 / WP_D025 / WP_C025 | Gỏi cuốn (pork and prawn) | E001~E005·P001·P003 `core`. P008은 선택 소스의 마늘 때문에 `possible`. P002는 선택한 배합의 쇠고기 유무를 알 수 없어 `unknown`; 다른 쇠고기 속 변형을 합산하지 않는다. [원문](https://en.wikipedia.org/wiki/G%E1%BB%8Fi_cu%E1%BB%91n) |
| BTI062 / WP7_EU_154 / WP7_EU_154_C | Pörkölt (meat version) | E001~E004 `core`. 기존 기록은 고기 스튜이며 버섯 대체형 gombapörkölt는 별도 범위다. [국가 목록](https://en.wikipedia.org/wiki/Hungarian_cuisine), [전용 문서](https://en.wikipedia.org/wiki/P%C3%B6rk%C3%B6lt) |
| BTI077 / WP7_AS_127 / WP7_AS_C127 | Bansh (minced-meat filling) | E001~E004 `core`는 **명시한 고기 속에만** 적용한다. 본문의 usually를 일반 Bansh 전체의 필수성으로 바꾸지 않는다. [정보상자·Preparation](https://en.wikipedia.org/wiki/Bansh) |
| BTI082 / WP7_EU_264 / WP7_EU_264_C | Älplermagronen (with bacon) | E002·E003 `core`는 목록의 베이컨 배합에 적용한다. 기본형 전체를 고기 음식으로 지정하지 않는다. [국가 목록](https://en.wikipedia.org/wiki/Swiss_cuisine), [기본형·지역형](https://en.wikipedia.org/wiki/%C3%84lplermagronen) |
| BTI104 / WP_D360 / WP_C360 | Gołąbki (meat and onion filling) | P008 `core`는 본문이 직접 설명한 양파 포함 속에 적용한다. 정보상자의 generally used를 일반형 필수성으로 승격하지 않는다. [원문](https://en.wikipedia.org/wiki/Go%C5%82%C4%85bki) |
| BTI087 / WP_D087 / WP_C087 | Knafeh (multiple variants) | E001·E004 `possible`. 치즈·크림·견과 속을 포괄한다. TR 선택이나 künefe 별칭만으로 Hatay 치즈형을 고정하지 않는다. [변형·Preparation](https://en.wikipedia.org/wiki/Knafeh) |
| BTI096 / WP_D345 / WP_C345 | Moussaka (multiple variants) | E001~E005·P001·P002·P008 `possible`, P003 `unknown`. 고기·양파·마늘을 쓰는 지역형과 비건형을 구분한다. [일반·지역형](https://en.wikipedia.org/wiki/Moussaka), [세르비아 배합](https://en.wikipedia.org/wiki/Serbian_cuisine) |

### Inferences

- 새 재료 행은 **5개**다. 고이꾸온의 선택 소스 마늘 1개, 무사카의 지역형 돼지고기·쇠고기·양파·마늘 4개다. 모두 `optional` 또는 `variant_only`이며 기존 필수 배합에 강제로 넣지 않는다. [Gỏi cuốn](https://en.wikipedia.org/wiki/G%E1%BB%8Fi_cu%E1%BB%91n), [Moussaka](https://en.wikipedia.org/wiki/Moussaka)
- 이번 33쌍에는 새 `required_any_of` 판정이 없다. 고웡프키의 기존 돼지고기 또는 쇠고기 대안은 그대로 보존하며, 이번 대상인 P008은 별도 양파 행으로 판정한다. [Gołąbki](https://en.wikipedia.org/wiki/Go%C5%82%C4%85bki)
- 검색어는 음식군 이름을 유지하는 것이 최소 수정이다. Knafeh만 괄호 별칭을 뺀 `Knafeh`로 제안한다. 지도 결과가 특정 배합을 보장한다고 표시해서는 안 된다. 이 검색 동작의 품질을 실제 지도로 검증한 것은 아니다.

### Gaps

고이꾸온 P002와 무사카 P003은 근거가 부족하다. `unknown`을 부재나 적합으로 변경하지 않는다. 이번 원문 범위에서는 새 식사 이용 빈도·국가 연결을 조사하지 않았으며, 기존 음식군 이용 근거를 세부 배합의 빈도 근거로 확대하면 안 된다.

## 3. 적용과 검증에서 지켜야 할 경계는 무엇인가?

### Takeaway

확정 결함 수정과 전체 구조 검사를 마친 뒤 이 제안을 별도 층으로 적용한다. 적용할 때 이름·배합 안내와 판정은 함께 바뀌어야 하며, 원본 감사는 그대로 남긴다.

### Cited Findings

- 상세 음식·구성 ID, 원문 URL, 읽은 절, 재료 ID, 이유와 보류값은 [scope_patches.json](scope_patches.json)에 있다. 출처 목록은 [scope_sources.json](scope_sources.json), 이전 앱 출력과 제안 기대값 33행은 [scope_case_matrix.md](scope_case_matrix.md)에 있다.
- 조사 범위는 Wikipedia **13페이지·6회 도구 호출**의 한정 원문 재검토다. 각 페이지의 명시 절·행을 읽었으며 문서 전체나 Wikipedia가 인용한 외부 원전을 모두 확인한 것은 아니다. [출처 열람 기록](scope_sources.json)
- 입력은 이전 감사의 동결 원본이며 파일 해시를 제안 파일에 남겼다. 미래 재검증 표본은 읽지 않았고, 앱·원본·AGENTS·STATUS는 수정하지 않았다. [입력 해시와 범위](scope_patches.json)

### Inferences

앱 적용 후에는 33쌍별로 `core → fail`, `possible/unknown → unknown 및 탐색 보류`를 실제 후보 풀에서 확인해야 한다. 특히 **명시 배합의 FALSE를 넓은 음식군 전체의 FALSE로 표시하지 않는지**, 기존 FALSE를 지웠을 때 미확인 후보가 탐색에 되살아나지 않는지 확인해야 한다. 이 자료의 after는 제안 기대값이며 아직 실행 검증 결과가 아니다.

### Gaps

같은 이름 아래 다른 배합을 사용자가 선택하는 별도 기능은 이번 최소 수정 범위에 포함하지 않았다. 추가 변형이 필요하면 별도의 구성 ID·원문 근거·검색명을 갖추되, 동일 음식의 중복 추첨 확률을 늘리지 않도록 설계해야 한다. 보류 사례가 명확해졌다는 사실만으로 전체 앱 정확도나 실제 음식점 적합도를 주장할 수 없다.
