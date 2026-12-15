# Packet A 독립 블라인드 판독 메모

## 정확한 명명 음식과 재료를 무엇까지 확인했는가

### Takeaway
2026-11-04 Asia/Seoul에 22개 배정(주 표본 20·독립 중복 2)을 원문으로 판독했다. 9조건씩 198개 참조판정을 작성했으며 앱 출력과 이전 판정은 열지 않았다.

### Cited Findings
- 생선이 흔한 red red에는 채식형도 있어 필수화하지 않았다. [Wikipedia](https://en.wikipedia.org/wiki/Red_red)
- pork chicharrón형의 살/껍질 대안과 pico de gallo 내부 마늘·양파를 분리했다. [Wikipedia](https://es.wikipedia.org/wiki/Chifrijo)
- Pyttipanna는 고기형 외에 채식형·cream형을 명시한다. [Wikipedia](https://en.wikipedia.org/wiki/Pyttipanna)
- Limun bel-Qerfa는 결합된 목록행과 redlink만 확인돼 정확 조리형을 미해결로 남겼다. [Wikipedia](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes)

### Inferences
core는 읽은 명명 구성에서만 적용한다. typical/optional/variant_only는 가능충돌이며 전형적인 재료를 전체 음식군의 필수로 바꾸지 않았다. 일반 음식군이 읽히는 것과 고정 레시피가 정해지는 것은 구별했다.

### Gaps
전체 성분·업소 배합·교차접촉·임상/종교 적합성은 평가하지 않았다. unknown은 부재나 안전 판정이 아니다. Limun 결합행의 범위 미해결은 9조건 모두 assessable:false로 기록했다.

## 음식 정체성과 국가 식사 이용을 어떻게 구분했는가

### Takeaway
countryAssociation과 mealUsage를 별도 작성했다. culinary_country_nonmeal 배정은 mealUsage:not_in_scope이며 음식의 인기·전통성만으로 실제 섭취빈도를 수치화하지 않았다.

### Cited Findings
- Enchilada는 Mexican 인기 plato fuerte라는 문장을 식사 이용 근거로 사용했다. [Wikipedia](https://es.wikipedia.org/wiki/Enchilada)
- Paella의 국가 내 common staple 문맥과 변형별 재료를 분리했다. [Wikipedia](https://en.wikipedia.org/wiki/Spanish_cuisine)
- Lechon manok의 roadside restaurants·rice pairing 문맥을 식사 이용에만 연결했다. [Wikipedia](https://en.wikipedia.org/wiki/Lechon_manok)

### Inferences
사용된 식재료 근거는 전부 직접 연 Wikipedia이다. usage_only로 지정한 문장은 성분판정 sourceIds에 연결하지 않았다. 새 원문 수집 라운드나 후속 수집을 시작하지 않았다.

### Gaps
한 국가 문맥의 확인은 다른 국가로 일반화하지 않는다. 익숙한 지역 식사로서의 근거이며 전국 일일 섭취빈도 증명은 아니다.

## 제출·검증·동결 상태는 무엇인가

### Takeaway
주 표본 180판정: {'unknown': 78, 'exclude': 47, 'possible': 55}. 중복 포함 198판정: {'unknown': 85, 'exclude': 52, 'possible': 61}. 고유 read URL 34개. JSON에는 모든 배정ID·assignmentRole을 보존했다.

### Cited Findings
- 배정과 판정 정의: [blind protocol](protocol_blind.md), [packet A](audit_a_blind.json), [schema](output_schema.json).
- 최종 참조 파일: [audit_a_reference.json](audit_a_reference.json).

### Inferences
앱 import 없이 제공 스키마의 실제 키워드 전체($id, $schema, additionalProperties, const, enum, items, notes, properties, required, title, type)를 검사하는 로컬 검증기를 실행했다. 22 ID 일치·20/2 역할·9조건·출처ID/성분ID 참조·unknown 사유·exclude의 core 근거를 검증했다. jsonschema 패키지가 설치되어 있지 않아 스키마에서 사용한 키워드 집합을 명시 검사하는 독립 검증을 사용했다.

SHA256(audit_a_reference.json): `46af81d75eefafe3d34b5f3cc353ed05bc7bc93f7bf52757b3b7b61dce8a953f`

### Gaps
이 독립 모델 판독은 사람/제3자 인증이 아니다. 피어 출력·baseline_private·runtime_after·sample_manifest·이전 보고서·앱 코드/데이터를 열지 않았다. 검증은 구조·참조 무결성을 확인하며 사실의 전수정확도 보장은 아니다. 앱 오판 수나 수정 효과는 비교단계에서 별도 판단해야 한다.
