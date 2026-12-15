# 묶인 재료 표현 검수 A

2026-11-05. 214개 고유 음식 ID를 사전순 정렬한 첫 107개를 담당했다. 마지막 ID는 `WP_D111`, 다음 담당의 첫 ID는 `WP_D1112`이다. `expression_review_a_partition.json`의 실제 133개 진술을 빠짐없이 사례별로 처리했다.

## 1. 무엇을 직접 검토했는가

**Takeaway.** 133사례 중 132사례의 관련 원문을 직접 읽었다. 131사례에서 표현 해석을 지지하는 원문을 확인했고, 121사례를 분리, 10사례를 유지, 2사례를 미해결로 기록했다. 음식 107개 전체의 레시피를 전수 확정한 수치가 아니다.

**Cited Findings.** 모든 사례의 원래 진술 ID·원래 표현·존재 상태·원본 URL·실제 판독 URL·문단·요약·처분은 `expression_review_a_cases.json`에 있다. 고유 103개 URL을 직접 판독했다. Kutia의 URL은 두 번 timeout으로 미판독이며 새 원문 지지를 주장하지 않았다. Spanakopita의 현재 문서는 시금치와 다른 특정 재료는 지지하지만 기존의 일반적 잎채소 대안 범위를 충분히 지지하지 못했다.

**Inferences.** 검색어 일치는 읽은 사실이 아니다. 원문에서 `or`, `and`, `/`, 쉼표의 용도를 각각 판독했다.

**Gaps.** 실제 원문 URL은 기존 한 진술에 연결된 모든 URL과 같지 않다. 예컨대 추가 원문을 읽은 Jingisukan과 하나의 음식 문단만 읽은 광범위 국가요리 페이지를 구분한다. 전체 111개 입력 URL을 모두 읽었다고 주장하지 않는다.

## 2. 어떤 분리 규칙을 적용했는가

**Takeaway.** 286개 개별 진술과 90개 대안그룹을 만들었다. 이 중 22개는 본문에 근거한 명시된 조리형의 필수 대안이다. 모든 그룹은 비완전목록이며 선택 재료·지역형·혼합 가능성을 보존한다.

**Cited Findings.** [파키스탄 중화요리](https://en.wikipedia.org/wiki/Pakistani_Chinese_cuisine)의 and/or, [자우어브라텐](https://en.wikipedia.org/wiki/Sauerbraten)의 와인·식초 혼합, [토로로](https://en.wikipedia.org/wiki/Tororo_(food))의 두 마 종류 혼합은 동시 사용도 허용한다. [탕수육](https://en.wikipedia.org/wiki/Tangsuyuk)의 sweet and sour sauce, [굴랍자문](https://en.wikipedia.org/wiki/Gulab_jamun)의 khoa/khoya, [치프리호](https://es.wikipedia.org/wiki/Chifrijo)의 현지 chimichurri/pico de gallo는 이름 또는 가공품 설명으로 유지했다. [푸틴](https://en.wikipedia.org/wiki/Poutine)의 소·닭 육수는 sauce brune 변형 범위를 명시했다.

**Inferences.** OR 그룹은 배타적 선택을 보장하지 않는다. 동시 사용이 직접 명시된 경우만 `allowsCoOccurrence: true`로 기록했고 그 밖에는 null이다. 예시 목록은 모든 성분의 동시 필수 목록이나 닫힌 대안목록이 아니다.

**Gaps.** 일반 고기·향신료·채소·소스·육수의 내부 재료가 원문에 없으면 미상으로 남겼다. 흰가루를 특정 곡종으로 단정하지 않았으며 영양·알레르기 규칙을 추정하지 않았다.

## 3. 원본과 앱 판정은 어떻게 보존하는가

**Takeaway.** 새 파일은 표시·근거 층이다. `replacesAssertionIds`는 표시 진술의 대체만 가리키며 역사 원문과 기존 식이 판정을 삭제하거나 다시 쓰지 않는다.

**Cited Findings.** 133개 사례의 ID 집합과 입력 분할의 일치, 107개 음식 범위, 새 ID 중복 부재, 대안그룹의 참조 존재, 대체 ID 범위를 검사했다. 동일 원문 명칭과 존재 상태의 개별 진술이 이미 있으면 중복 추가하지 않았다. 원본 재료 스냅샷은 불변이다.

**Inferences.** 이번 분리는 정확한 성분 제외 UI에 활용할 수 있는 근거를 제공하지만, 전체 음식 정확도·식당 적합성·알레르기 안전성을 측정하지 않는다.

**Gaps.** 모든 음식·모든 레시피의 재료 완전성은 여전히 미확정이다. 검토한 표현 밖의 기존 필수·선택 상태를 이번 133개 사례 결과만으로 일괄 보증하지 않는다.
