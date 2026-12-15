# Reader C 독립 원문 판독 메모

작성일: 2026-11-03. 대상: packet C의 40개 primary와 4개 overlap_quality_check, 합계 44개 음식·396개 옵션. 결과는 같은 폴더의 `audit_c_reference.json`이다. 기존 앱 재료·판정 출력, 다른 reader 결과, 이전 조사 파일을 열지 않은 상태에서 참고 판정을 완성했다. 전달된 이름·국가·URL은 탐색 단서로 사용했고 실제로 읽은 음식 설명과 대조했다.

## 1. 원문으로 어디까지 확인했는가

### Takeaway
44개 배정 항목을 모두 작성했으며 접근 문제를 이유로 누락한 항목은 없다. 음식 정체성과 선택 국가 연결은 대체 원문을 포함해 모두 뒷받침했다. 이는 음식의 전국적 이용 빈도나 문서의 완전성을 뜻하지 않는다.

### Cited Findings
JSON에는 URL, 열람일, 구간, 읽은 범위와 의역을 포함한 출처 기록 88개가 있다. 동일 URL의 다른 사례 재사용을 포함한 수이며 고유 URL은 78개다. 상태는 read 86개, mismatch 2개다. 실제 본문을 열어 읽은 문장만 판단에 사용했다. 직접 인용 대신 의역을 기록했다.

- BTI083: [Minestrone의 페루 단락](https://es.wikipedia.org/wiki/Minestrone)에서 페루식 menestrón과 재료를 확인했다. 제공된 [Arequipa 문서](https://es.wikipedia.org/wiki/Departamento_de_Arequipa)에서는 해당 음식 구절을 찾지 못해 mismatch로 남겼다.
- BTI117: [Colombian cuisine](https://en.wikipedia.org/wiki/Colombian_cuisine)의 현재 읽은 본문에서 지정 음식을 찾지 못했다. 검색 노출 문구를 읽은 근거로 대신하지 않고 [Run down의 콜롬비아 단락](https://en.wikipedia.org/wiki/Run_down)과 [Rondón의 산안드레스·프로비덴시아 설명](https://es.wikipedia.org/wiki/Rond%C3%B3n_(plato))을 직접 읽어 복구했다.

### Inferences
mismatch는 해당 탐색 URL에서 요구한 주장을 찾지 못했다는 뜻이다. 음식의 부재나 다른 원문의 무효를 뜻하지 않는다. 모든 옵션의 assessable은 true로 기록했다. 실제 음식 구간을 확보했으므로 출처에 드러난 충돌과 드러나지 않은 부분을 구별할 수 있다는 의미이며, 재료 전체를 알아냈다는 의미가 아니다.

### Gaps
Wikipedia의 일부 설명은 짧거나 자체 출처 보강 안내가 있다. 국물·반죽·양념·소시지·가공품의 내부 구성이 명시되지 않으면 빈칸을 추정으로 채우지 않았다. 국가 요리 문서의 존재만으로 그 문서에서 찾지 못한 음식을 확인 처리하지 않았다.

## 2. 필수·선택·변형과 OR를 어떻게 구별했는가

### Takeaway
core, typical, optional, variant_only, uncertain을 구별하고, 필수 선택군은 별도 OR로 기록했다. exclude는 명시된 필수 충돌 또는 모든 대안이 충돌하는 필수 OR에 한정했다. possible은 전형적·선택적·변형·일부 OR 또는 불명확한 기원에 대한 조건부 충돌이다. unknown은 읽은 범위에서 충돌을 확정하지 못했다는 뜻이며 부재·허용·안전 판정이 아니다.

### Cited Findings
- BTI098의 [Pakistani Chinese cuisine](https://en.wikipedia.org/wiki/Pakistani_Chinese_cuisine)은 sweet and sour의 닭고기 또는 새우를 제시한다. 이 필수 OR는 동물성 신체 재료를 제한하는 집합에는 충돌하지만 육지 동물과 해산물 각각의 필수 존재를 뜻하지 않는다.
- BTI046의 [Casado](https://en.wikipedia.org/wiki/Casado)는 단백질 구성 자체를 optional로 기술한다. 닭·소·돼지·생선을 모두 포함하는 필수 OR로 바꾸지 않았다.
- BTI062의 [Pörkölt](https://en.wikipedia.org/wiki/P%C3%B6rk%C3%B6lt)에는 고기 대신 버섯을 쓰는 형태가 있다. 고기를 보편적 필수로 기록하지 않고 전형적·변형 성분으로 처리했다.
- BTI095의 [Wanko soba](https://en.wikipedia.org/wiki/Wanko_soba)에서는 제공 방식과 면 요리 정체성을 확인했지만 특정 육수·고명을 확인하지 못했다. 일반 소바의 재료를 자동으로 옮기지 않아 9개 옵션 모두 unknown으로 남겼다.

### Inferences
복합 재료의 기원 확인에 필요한 경우 lard, ham, bacon, ghee, fish sauce, fishcake, Chinese sausage, Jinhua ham, dashi, veal, polony/bologna의 Wikipedia 설명을 별도로 읽었다. 일반적인 meat 또는 stock이라는 단어만으로 돼지·소·생선 종을 확정하지 않았다. 코코넛 밀크·식물성 tucupi를 동물성으로 처리하지 않았다. 과거 조리법, 다른 국가의 변형, 별도 이름의 음식은 해당 범위 밖이면 전달하지 않았다.

### Gaps
44개 전체의 참고 판정은 exclude 150개, possible 116개, unknown 130개다. QA 중복 4개가 포함된 기술 통계이며 앱 정확도나 모집단 오류율이 아니다. unknown 130개에는 정보가 적은 문서와 조리법별 불확실성이 섞여 있다. 완전한 성분 목록·알레르기 부재·업소 제공물·교차 접촉은 확인하지 않았다.

## 3. 현지 식사 이용과 남은 제한은 무엇인가

### Takeaway
식사 이용을 요청한 사례는 재료 근거와 별도로 평가했다. supported 26개, unresolved 2개이며 16개는 해당 주장이 배정되지 않아 not_in_scope다. 전통·대표라는 표현만으로 전국적인 일상 섭취 빈도를 확정하지 않았다.

### Cited Findings
- BTI023: [Meat pie](https://en.wikipedia.org/wiki/Meat_pie_(Australia_and_New_Zealand))와 [New Zealand cuisine](https://en.wikipedia.org/wiki/New_Zealand_cuisine)은 뉴질랜드의 친숙한 판매·간식 문맥을 뒷받침한다. 그러나 이번에 읽은 범위만으로 배정된 한 끼 이용 주장을 확정하기 어려워 unresolved로 남겼다.
- BTI083: [페루식 menestrón](https://es.wikipedia.org/wiki/Minestrone)은 정체성·재료·페루 연결을 뒷받침하지만 지정 목적지의 익숙한 식사 이용 근거는 충분하지 않았다. 이웃 에콰도르 단락의 점심 이용을 페루에 옮기지 않았다.
- BTI117: [스페인어 Rondón 설명](https://es.wikipedia.org/wiki/Rond%C3%B3n_(plato))은 산안드레스·프로비덴시아의 아침 식사 문맥을 별도로 제공한다. 콜롬비아 전역의 동일 빈도를 주장하지 않았다.

### Inferences
관광·문화·지역 보도 자료는 허용된 식사 이용 판단에만 사용했다. 재료나 식이 충돌은 Wikipedia에서 확인한 문장으로 제한했다. 식사 이용 supported는 기록된 지역·제공 문맥 안에서의 근거이며 사용 빈도의 정량 추정이 아니다.

### Gaps
지역적·축제적 이용과 일상적인 이용을 원문 범위대로 남겼다. 과거 지역 보도의 경우 관찰 시점 한계도 JSON에 적었다. 표본 밖 음식, 현재 앱 출력, 다른 판독자와의 일치도는 이 메모에서 평가하지 않았다. 이 참고 자료는 원문 기반 검수이며 의료적 적합성이나 실제 식당 음식의 안전 인증이 아니다.

검증: 스키마에서 사용한 type/enum/const/required/properties/items/additionalProperties 조건, 배정 ID·역할 44개, 9개 옵션 396개, 고유 출처·재료 ID와 모든 내부 참조, exclude의 core 근거를 확인했다. jsonschema 패키지가 없어 해당 스키마의 실제 사용 조건을 직접 재귀 검사했다. 결과 JSON 동결 SHA256: `717a0593b94466b4d42f08fdb9fc4a9bff9558ed05282a5b9db775a1f3364ec1`.

