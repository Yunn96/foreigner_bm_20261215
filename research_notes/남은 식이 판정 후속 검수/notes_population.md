# 남은 2,917개 음식–조건 후보쌍의 전체 분류와 원문 교정 제안

## 후보 2,917개를 빠짐없이 분류했는가?

### Takeaway
858개 음식의 기존 미검토 후보 2,917쌍을 모두 현재 앱 출력과 실제 후보풀로 분류했다. 자동 분류는 원문 재검수가 아니며, 탐색에 보이는 2,836쌍도 전부 확정 오류라는 뜻은 아니다.

### Cited Findings
- 현재 탐색 노출 2,836쌍, 보류 75쌍, 이미 `fail`인 6쌍이다. 각 음식의 모든 식사 목적지에서 `all`·`everyday` 후보풀을 확인했다. 기존39음식에 속하는18쌍과 다른 담당의 새41음식에 속하는90쌍을 구분했다. — [전체쌍 분류](population_followup.json), [실행 방법](triage_population.mjs)
- 구조 표식은 선택·전형·변형 2,289쌍, OR229쌍, 기록상 직접 core700쌍이다. 같은 음식에 복합재료 미분류 표식이 있는 쌍은774개다. 이 분류들은 서로 겹친다. — [분류 결과](population_followup.json)
- 원래 표식676개는 조건ID가 없는 구조 검토 신호(복합재료498·대안178)였다. 이는542음식에 걸쳐 있으며 원래3,013/잔여2,917쌍 분모에 포함되지 않는다. 이번에는 해당 음식의 보조 문맥으로 연결했고 임의로 옵션을 할당하지 않았다. — [보조 구조 신호](population_followup.json)
- 식물성 milk/butter 문맥의 의심62쌍을 따로 표시했다. 그중 Acaçá의2쌍은 브라질 목록의 코코넛밀크와 코코넛밀크의 식물성 정의를 직접 대조해, 이 단어가 유제품 충돌 근거가 아님을 확인했다. 음식 전체의 유제품 부재를 확정하지 않았다. — [Brazilian dishes](https://en.wikipedia.org/wiki/List_of_Brazilian_dishes), [Coconut milk](https://en.wikipedia.org/wiki/Coconut_milk)

### Inferences
- 전체 탐색 노출 중 상당수는 선택 재료가 반영되지 않은 가능 충돌일 수 있다. 실제 필수 재료 누락과 같은 심각도로 합산하면 안 된다.
- 같은 음식에 소스 표식이 있다는 사실만으로 다른 재료의 조건 판정을 바꾸지 않았다. 자동 분류에 의해 `fail` 또는 적합 판정을 생성하지 않았다.

### Gaps
- 이번 직접 원문 확인은216제안쌍과2오탐해소쌍이다. `sourceReviewCompletedPairIds`218개와 `sourceReviewRemainingPairIds`2,699개를 완전한 교차목록으로 남겼다. 2,699쌍은 이번 담당 범위에서 아직 원문 검수하지 않았다. 다른 담당이 처리할90쌍도 포함되므로 최종 잔여 수는 부모가 교차합산해야 한다.
- 재료가 기록에도 원문 표식에도 없는 누락은 이 자동 탐색으로 발견할 수 없다.

## 이번에 어떤 원문 근거로 실제 교정을 제안하는가?

### Takeaway
공유 Wikipedia 음식 문서8개에서 명명 음식55개를 직접 읽었다. 54음식216결정(core157·필수대안15·가능44)을 제안했고, 나머지1음식은2개의 어휘 오탐만 해소했다. 기존39음식 및 새41음식과 교정 대상이 중복되지 않는다.

### Cited Findings
- 이탈리아의 Virtù·Mazzarelle·Cassoeula는 해당 행의 돼지고기·양 내장 등으로 연결했고, Cozze allo zafferano는 홍합과 양파를 사용했다. Rustico·Pizzoccheri의 명시 치즈, Olive all’ascolana의 달걀·치즈, Pisarei/Paniscia의 라드도 대조했다. Jota의 지역형 양파와 Casoncelli의 일반 버터 곁들임은 `possible`로 유지했다. — [Italian cuisine](https://en.wikipedia.org/wiki/Italian_cuisine), [Lard](https://en.wikipedia.org/wiki/Lard), [Cheese](https://en.wikipedia.org/wiki/Cheese)
- 레바논 Ejjeh의 달걀·파, Qawarma/Barout의 양고기, 두 디저트와 yogurt cheese salad의 유제품을 확인했다. Daoud bacha는 소·양 대안, 명명 Shawarma 샌드위치는 닭·양·소 대안을 모두 만족하는 육상동물 제외만 필수 충돌로 연결했다. 소고기만 제외하는 조건 및 선택 양파는 가능성으로 남겼다. — [Lebanese cuisine](https://en.wikipedia.org/wiki/Lebanese_cuisine), [Scallion](https://en.wikipedia.org/wiki/Scallion), [Clotted cream](https://en.wikipedia.org/wiki/Clotted_cream)
- 스페인6음식은 돼지·소 부위 또는 오징어의 해당 행을 확인했다. Pote asturiano와 Cachopo의 베이컨·햄은 정의를 함께 읽었으며 다른 소시지의 축종을 자동 추론하지 않았다. — [Spanish cuisine](https://en.wikipedia.org/wiki/Spanish_cuisine), [Bacon](https://en.wikipedia.org/wiki/Bacon), [Ham](https://en.wikipedia.org/wiki/Ham)
- 독일10음식의 해당 행을 확인했다. Geheirate의 달걀면은 필수, 보통 곁들이는 베이컨 소스는 가능성이다. Leipziger Allerlei의 새우는 선택 재료다. Mehlbeutel의 베이컨 곁들임을 덤플링 속 필수 재료로 바꾸지 않았다. Schäufele의 돼지/양 어깨구이 대안은 모두 육상동물 조건에 충돌하지만 돼지만 항상 필수는 아니다. — [List of German dishes](https://en.wikipedia.org/wiki/List_of_German_dishes)
- 브라질6개 교정 음식에서는 명시 소고기·생선·닭고기와 달걀을 연결했다. Bolacha sete-capas의 butter/margarine 대안에서는 butter 가능성만, Cabeça de galo의 onion은 선택 가능성만 썼다. Coxinha de farofa의 명시 닭고기는 사용했지만 일반 farofa 레시피의 버터·베이컨을 합산하지 않았다. — [List of Brazilian dishes](https://en.wikipedia.org/wiki/List_of_Brazilian_dishes), [Butter](https://en.wikipedia.org/wiki/Butter)
- 폴란드9음식에서는 Zupa koperkowa의 명시 닭육수·파, Śląskie niebo의 돼지고기, Kapusta na gęsto의 크림 등을 확인했다. Grochówka의 kielbasa/bacon 대안은 kielbasa 상세 미확인 상태이므로 bacon 가능성만 보류 처리했다. Botwinka와 Zupa szczawiowa의 달걀 곁들임, Zupa pomidorowa의 일반 크림 첨가도 필수로 승격하지 않았다. — [Polish cuisine](https://en.wikipedia.org/wiki/Polish_cuisine), [Cream](https://en.wikipedia.org/wiki/Cream)
- 프랑스3개 목록 음식과 Baeckeoffe에서는 명시 돼지·양·소·홍합·양파·마늘을 대조했다. Cacasse à cul nu의 often bacon/sausage는 가능성으로 남겼다. — [List of French dishes](https://en.wikipedia.org/wiki/List_of_French_dishes), [Baeckeoffe](https://en.wikipedia.org/wiki/Baeckeoffe)

### Inferences
-216개는 모두 이번 읽기에서 근거를 연결한 음식별 판정 제안이다. 이 중172개는 원문 명명 구성의 확정 충돌,44개는 가능 충돌을 탐색에서 보류하는 결정이다.216개를 모두 확정 필터 오류라고 쓰지 않는다.
- 새 공통 재료 용어, 새 음식, 새 국가 연결은 필요하지 않았다. 기존 재료ID를 썼고, OR 증명에는 해당 음식의 범위와 각 대안을 명시했다. 기존 원본 식이판정과 과거 감사를 수정하지 않았다.

### Gaps
- Wikipedia의 명명 구성과 실제 식당의 배합·교차접촉·인증은 다르며 이 검수는 업소 적합성 판정이 아니다.
- 중부·서부유럽 등 공유 목록에서 효율적으로 교정한 목적표본이며 전 세계 오류 분포나 전체 정확도를 추정할 수 없다. 새 추가 범위로 확장하지 않고 이 묶음에서 마감했다.

## 적용 전 증명과 새 독립 표본은 어떻게 보호했는가?

### Takeaway
현재 앱 코드를 이용해 제안만 메모리에서 적용한 결과216개 판단·490개 실제 후보풀 검사가 모두 통과했다. 부모가 최종 적용하기 전까지 연구자는 앱·과거 감사 파일을 바꾸지 않았다.

### Cited Findings
- 현재 탐색에 노출되던172쌍이 `fail`,44쌍이 `unknown`이면서 탐색 보류로 이동한다. 필수대안15결정은 세 음식의5개 육상동물 관련 옵션이다. 개별 축종이 항상 포함된다는 판정으로 확대하지 않았다. — [제안](proposals_population.json), [증명 및 실제풀 검증](population_proposal_validation.json)
- 직접 음식 구성 검토55개와 공유 페이지의 보수적 노출 제외157개를 구분했다. 페이지를 직접 열면 인접행이 함께 보이므로 새 표본에서는8개 페이지에 연결된157개를 모두 제외하도록 제안한다. 이157개를 모두 읽거나 검증한 것으로 세지 않는다. — [원문 읽기와 표본 제외 대장](source_read_population.json)
- 최종 JSON4개 해시를 별도 저장했다. — [입력 동결](population_freeze.json)

### Inferences
- 이 검증은 자료와 규칙의 연결·실행 정확성 검증이다. 추가로 뽑을 새 블라인드 표본의 정확도 측정을 대신하지 않는다.

### Gaps
- 현재 연구 담당 검증은 메모리 적용이므로 최종 통합 앱에서는 부모가 누적 교정본과 새 원문 판정들을 합쳐 다시 검증해야 한다.
- 같은 모델의 분리된 읽기이며 사람 또는 외부 독립기관 인증이 아니다.
