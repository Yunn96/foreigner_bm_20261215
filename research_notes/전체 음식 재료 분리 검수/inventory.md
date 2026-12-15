# 전체 음식 재료 분리: 인벤토리·출처·최종 합본

작성: ingredient_inventory. 기준일 2026-11-05. 대상은 현재 앱의 83개 목적지·2,244개 음식이다. 새 국가나 음식 이름을 수집한 작업이 아니다. 음식별 재료·출처의 구조화는 전체에 적용했지만, 2,244개 음식의 모든 문장과 모든 조리법을 새로 의미 검수했다는 뜻은 아니다.

## 핵심 결론

기존 9,770개 진술을 보존하고 직접 확인한 1,189개 재료 진술을 별도 층에 추가했다. 266개 음식에 신규 직접 진술이 있으며, 검토 처분을 기록한 음식 합집합은 282개다. 282에는 접근 실패, 이름만 확인, 유지, 범위 미해결도 포함되므로 완전한 재료 증명 음식 수로 쓰지 않는다. 전체 보존 진술은 10,959개이고, 표시상 대체한 원본 256개를 제외한 현재 표시 행은 10,703개다. 비공백 음식은 2,241개, 아직 명시 재료를 방어할 수 없는 음식은 3개다.

현재 합본은 [ingredient-details.json](/Users/jeongyun_shin/foreigner_bm/mvp/food-roulette/public/data/ingredient-details.json), 출처·입력·출력 해시는 [manifest](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/ingredient-details-manifest.json>), 국가별 범위는 [country-coverage.json](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/country-coverage.json>)에 있다. 모든 음식의 `recipeCompleteness`는 `not_established`다.

## 질문 1. 전체 음식의 원본 재료와 근거를 분리했는가

### 확인한 결과

동결한 [current-inventory-snapshot.json](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/current-inventory-snapshot.json>)은 실제 앱이 사용하는 다섯 층을 합친 현재 2,244개 ID·9,770개 진술·2,422개 등록 용어·83개 목적지를 담는다. 당시 2,187개 음식은 비공백, 57개는 공백이었다. 기존 `catalog.json`, `meal-scope-country.json`, `dining-scope-census.json`, `dietary-corrections.json`, `ingredient-guards.json`의 바이트 해시는 바뀌지 않았다. 원본 진술은 `originalAssertion`으로도 보존한다.

새 층은 foodId·compositionId·assertionId·termId를 분리하고, 원어 명칭·표시명·언어·역할·core/typical/optional/variant_only/unknown·직접 출처·검토 영수증·불확실성을 행마다 유지한다. 새 용어는 원어와 언어가 유일하게 정확히 맞을 때만 기존 용어를 사용한다. 번역명이 같다는 이유로 동의어로 합치지 않는다. 모호한 기존 용어 충돌은 새 범위 ID로 보존한다.

소스·육수·반죽 등 48개 정의는 45개 Wikipedia 출처로 별도 조사됐고, 연결된 행은 현재 총 1,017개다. 정의의 자식 성분은 그 음식을 구성한다고 확정하는 증거가 아니다. `definitionOnly`, `confirmInDish:false`, `inheritToDietaryEngine:false`를 유지한다. 정의 검토는 담당자의 [component_definitions.json](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/component_definitions.json>)에 있다.

### 해석과 한계

구조를 전수 적용한 것과 재료 의미를 전수 확정한 것은 다르다. 기계 감사는 누락 명칭, 용어 연결, URL, 역할·presence, 일반 범주, 복합 명칭, 텍스트 OR와 과거 대안 보류를 모든 보존 행에서 확인한다. 플래그는 오류 확정이나 미해결 조리법 수가 아니다. 합본 메타데이터는 과거 전체 보존 행·원본 행·현재 표시 행의 플래그를 별도로 집계한다. `systematic-audit.json`의 행에도 표시 활성 여부가 있다.

## 질문 2. 실제로 새로 읽은 범위는 어느 정도인가

### 확인한 결과

처음에는 기존 음식·재료 URL 1,468개를 대상으로 공개 Wikipedia API 접근 대장을 만들었다. 실제 결과는 본문 추출 성공 10개, 비어 있거나 확인되지 않은 추출 157개, HTTP 429를 받은 요청 묶음의 URL 80개, 제한 후 시도하지 않은 URL 1,221개다. 157개 전부가 접근 차단인 것은 아니다. 당시 전체 본문 추출 쿼리의 페이지 수 제약도 원인이 될 수 있다. 원응답을 저장하지 않은 처음 요청은 응답 해시만 남아 있다. 429 이후 대량 재시도하지 않았고, 스크립트는 이후 1문서·저속 요청 및 제한 발생 시 중단하도록 수정했지만 다시 실행하지 않았다.

성공한 10개 본문 중 해당 구성 절을 직접 대조해 44개 진술을 추가했다. 예를 들어 [체코 Španělský ptáček](https://cs.wikipedia.org/wiki/%C5%A0pan%C4%9Blsk%C3%BD_pt%C3%A1%C4%8Dek)의 현대 말이 속 설명과 [Avial](https://en.wikipedia.org/wiki/Avial)의 채소·지역형 설명을 원래 행과 대조했다. 이 범위는 [inventory_review.json](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/inventory_review.json>)에 명시했다.

공백 검토·기관 보강·10본문 검토·묶음 표현 A/B를 합쳐 새 음식 자료 판독 영수증은 317개, 정확 URL 합집합은 281개다. 재료 정의의 45개 URL을 포함한 새 판독 URL 합집합은 326개다. 반복 문단, 이름만 나온 자료, 불명확한 서술도 포함하므로 326개의 완전한 재료 증명 문서로 말하지 않는다. 과거 교정의 판독 영수증은 `prior_dietary_correction_review`, 이번 판독은 `new_component_review`로 구별한다. 공개 API 추출과 별도로 웹 도구가 제공한 특정 원문 문단을 읽은 것은 각각의 영수증에 남긴다.

자동으로 고른 8개 본문 문맥은 `machine_context_only`로 남겼다. 관련 절을 별도로 검토한 영수증 ID를 연결했고, 이를 8개 음식의 추가 미검수 과제로 합산하거나 자동 사실로 승격하지 않았다.

### 현재 남은 공백

Maasa, Costa Rican chop suey, Khanz u-bnin은 방어 가능한 직접 재료 진술이 아직 없다. 이름이 비슷한 음식의 재료, 검색 스니펫, 현지에서 흔한 식재료를 옮겨 채우지 않았다. 기관 보강으로 Iakhni와 Kontosouvli의 일부 구성을 추가했지만 각각 코불레티형과 메초보형에 한정하며 전체 레시피를 확보한 것은 아니다. [GoBatumi의 코불레티 설명](https://www.gobatumi.com/en/news/rogor-gavertot-qobuletshi-plajs-mighma-%E2%80%93-turistuli-gzamkvlevi), [그리스 관광기관의 겨울 음식 설명](https://www.visitgreece.gr/en/experiences/gastronomy/greek-wines/traditional-wintertime-dishes)을 정확 URL·발행기관·기관 권위·범위가 있는 승인 대장에 등록했다.

## 질문 3. 묶인 표현을 실제 의미에 맞게 나눴는가

### 확인한 결과

문자열 탐색이 표시한 251개 표현은 214개 음식·275개 원본 진술에 걸쳤다. A와 B가 음식 ID 기준으로 겹치지 않게 분할되어 모든 275개에 처분을 기록했다. 결과는 분리 255개, 유지 17개, 미해결 3개다. 유지 17개에는 기존 분리 재사용 1개가 포함된다. 문장들을 자동으로 `or`나 쉼표에서 자른 결과가 아니며 수동 판독표를 데이터로 인코딩했다.

이 담당자의 B 범위는 107개 음식·142개 진술이다. 134개 분리, 6개 유지, 1개 같은 조리형 분리 재사용, 1개 범위 미해결이며 302개 진술·106개 OR 그룹을 만들었다. 107개의 음식별 판독 영수증은 105개 정확 URL에 대응한다. 각 결정과 원문 위치는 [expression_review_b_cases.json](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/expression_review_b_cases.json>), 수동 입력은 [expression_b_decisions.tsv](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/expression_b_decisions.tsv>), 반환된 원문 문단은 `expression_b_web_01.txt`부터 `17.txt`까지 보존했다.

분리할 때 공통 수식어와 범위를 보존했다. [Yam khai dao](https://en.wikipedia.org/wiki/Yam_khai_dao)의 닭·오리 **알**, [Nam ngiao](https://en.wikipedia.org/wiki/Nam_ngiao)의 닭·돼지 **피 선지**, [Faloodeh](https://en.wikipedia.org/wiki/Faloodeh)의 감자·애로루트·옥수수·쌀 **전분**은 살코기·통감자·통곡물로 바꾸지 않았다. [Arroz rojo](https://en.wikipedia.org/wiki/Arroz_rojo)의 육수 대안에서 물과 닭고기 수프 조미료는 함께 쓰는 하나의 가지로 남겼다. [Pasembur](https://en.wikipedia.org/wiki/Pasembur)의 sweet and spicy는 소스 맛의 표현이므로 독립 재료로 나누지 않았다.

### 해석과 한계

OR는 기본적으로 하나 이상 또는 조합 가능성을 보존한다. 예시 목록은 배타적 선택지나 완전한 목록으로 만들지 않는다. B의 새 OR는 식당별 필수 선택 전체가 확정되지 않아 required를 미확정, exhaustive를 false로 두었다. 기존 교정에서 직접 확정한 필수 대안은 보존한다.

남은 묶음 쟁점은 Spanakopita의 시금치 외 잎채소 범위, 접근 실패한 Kutia의 꿀/설탕, Shish taouk의 요구르트·레몬즙·토마토 퓌레가 어떤 괄호 구조로 묶이는지다. [Shish taouk](https://en.wikipedia.org/wiki/Shish_taouk)의 세 재료 이름은 가능 구성으로 기록했지만 모두 필수라거나 특정 완전 OR 가지라고 확정하지 않았다. 이 3개는 다른 3개 무재료 음식과 별개의 쟁점이다.

## 앱 적용과 검증 범위

합본은 역사 데이터와 분리된 추가 층이다. 신규 직접 재료는 사용자가 해당 정확 재료를 제외할 때 보류할 수 있으며, 9개 기존 식이 옵션에도 기존에 검토된 정확 재료 규칙에 맞는 경우에만 UNKNOWN 보류를 추가한다. 새로운 TRUE/FALSE나 새 재료 정체성 규칙을 만들지 않으며, 이미 제외되던 음식을 되살리지 않는다. 일반 소스 정의의 자식은 식이 판정으로 전파하지 않는다. UI·런타임 구현 및 전체 앱 회귀 검사는 다른 담당자의 기록을 따른다.

이 담당자의 데이터 검증 10개는 모두 통과했다. 전 음식·국가 범위, 원본 다섯 파일과 9,770개 진술 보존, 정확 용어와 직접 판독 영수증, 275개 표현 처분, 공통 수식어와 OR 안의 AND, 복합 정의 비승계, 접근 제한과 완전성 표시, 국가별 집계를 확인했다. [inventory-validation.json](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/inventory-validation.json>)에 최종 합본 SHA를 함께 기록했다. 이 통과는 전체 식이 정확도, 실제 식당의 재료·교차접촉, 실제 사용자 이해도 검증을 뜻하지 않는다.

새 음식·국가 수집, 추가 조사 라운드, 외부 게시, 배포, 커밋, push는 하지 않았다. 이 작업의 재료 출처 보강과 구조 개선은 기존 38단계 식이 신뢰성 기준 실패를 자동으로 해소하지 않는다.
