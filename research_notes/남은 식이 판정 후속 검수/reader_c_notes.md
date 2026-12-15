# 블라인드 판독 C — 남은 식이 판정 후속 검수

## 판독 범위와 완결성

### Takeaway
2026-11-04에 지정된 22건(주배정 20·중복 판독 2)을 모두 직접 판독했다. 기존 앱 출력·과거 판정·다른 판독자의 결과를 열지 않았다. 추가 연구는 이 배치로 종료한다.

### Cited Findings
- 각 사례의 정확한 Wikipedia 문서·행·하위절, 읽은 범위, 날짜와 요약은 `audit_c_reference.json`의 `sources`에 기록했다. 한 끼 이용의 보충 자료는 [Visit Croatia의 브루데트 안내](https://www.visit-croatia.co.uk/croatian-cuisine/eating-croatia/)와 [Metro South Health의 미시르 왓 설명(인쇄 p90)](https://www.metrosouth.health.qld.gov.au/__data/assets/pdf_file/0024/470247/cookbook-chapter-5-main-meals.pdf)이다. 보충 자료의 배합은 식이 성분 판정에 전용하지 않았다.

### Inferences
- 198개 옵션 판정은 exclude 80·possible 34·unknown 84다. 주배정만은 180개 중 exclude 69·possible 30·unknown 81이다. 이는 참조 판독의 분포이며 앱 오류 수나 정확도가 아니다.
- 제공된 출력 schema의 type·required·const·enum·items·properties·additionalProperties를 재귀 검증했다. 사례 ID/역할, 9개 옵션, 재료·출처 참조, 미판독 사유 일관성도 통과했다. 외부 `jsonschema` 패키지가 없어 해당 schema에 쓰인 검증 키워드를 직접 검사했다.

### Gaps
- 이번 22개 밖의 음식·실제 식당 배합·전체 원료 적합성은 조사하지 않았다.

## 판독의 핵심 범위 구분

### Takeaway
일반명, 이름 붙은 조리 변형, 필수 대안군, 전형 토핑과 별도 곁들임을 분리했다. 국가 선택으로 특정 지역 레시피를 선택하지 않았다.

### Cited Findings
- [굴 국수](https://en.wikipedia.org/wiki/Oyster_vermicelli)의 돼지 대장은 굴을 대체하는 별도 창자 국수다. 굴 국수의 돼지 성분으로 합산하지 않았다.
- [뤄쓰펀](https://en.wikipedia.org/wiki/Luosifen)의 달팽이 국물은 확정 성분이다. 돼지·소·닭뼈와 선택 토핑은 구별했다.
- [탄투니](https://en.wikipedia.org/wiki/Tantuni), [아이리시 스튜](https://en.wikipedia.org/wiki/Irish_stew), [토키투라](https://en.wikipedia.org/wiki/Tochitur%C4%83)의 고기 대안은 고기 충돌을 지지하지만 개별 돼지·소의 보편 필수성을 지지하지 않는다.
- [부런콜 스탐폿](https://en.wikipedia.org/wiki/Dutch_cuisine)의 케일·감자 매쉬와 고기 곁들임, [사랑고요](https://en.wikipedia.org/wiki/Zarangollo)와 함께 먹는 생선 주요리를 분리했다.
- [프티르 메샬테트](https://en.wikipedia.org/wiki/Feteer_meshaltet)는 기를 넣은 층 반죽이며 속을 채운 일반 feteer와 구별된다. [미시르 왓](https://en.wikipedia.org/wiki/Wat_(food))에는 일반 왓·도로 왓의 고기·버터·달걀을 상속하지 않았다.
- [호주 햄버거](https://en.wikipedia.org/wiki/Australian_cuisine)의 소고기 패티는 기본이고 베이컨·치즈·양파·달걀은 추가 옵션이다. [키트리 포미드브리스 살라타](https://en.wikipedia.org/wiki/Georgian_cuisine)의 이웃 행에 있는 달걀을 옮기지 않았다.

### Inferences
- 음식군에 확인된 변형은 possible로 남길 수 있으나 정확한 이름 밖의 다른 음식이나 역사형은 현재 구성의 근거로 세지 않았다.

### Gaps
- 일부 지방·향신료·허브·소스의 내부 배합은 문서에 없다. 이름만으로 동물 원료나 파속 식물을 추정하지 않았다.

## 미확인과 후속 비교 주의점

### Takeaway
출처 접근 실패는 없었다. 읽었지만 조리 구성이 부족한 2음식·11옵션은 `assessable:false / insufficient_composition`으로 남겼다. 나머지 unknown도 원료 부재·안전·통과를 뜻하지 않는다.

### Cited Findings
- BTF036 [Bombay duck fry](https://en.wikipedia.org/wiki/Maharashtrian_cuisine)는 정확한 인기 음식 목록과 [어류 정체성](https://en.wikipedia.org/wiki/Bombay_duck)을 확인했다. 튀김옷·기름·양념 배합은 없어 E005·P001·P002·P008은 구성 불충분이다.
- BTF052 [피자게티](https://en.wikipedia.org/wiki/Pizza-ghetti)는 피자·토마토 소스 스파게티 세트이며 모차렐라는 별도 피자 토핑형에서 명시된다. 기본 세트의 복합 배합이 없어 E002·E003·E005·P001·P002·P003·P008은 구성 불충분이다.
- BTF023 [샤미 케밥](https://en.wikipedia.org/wiki/Shami_kebab)의 머리표는 고기 또는 생선을, 본문은 육류 조리법을 중심으로 기술한다. 달걀도 도입의 결착제와 조리절의 선택 표현이 다르다. [파키스탄 음식 문서](https://en.wikipedia.org/wiki/Pakistani_cuisine)는 친숙성을 지지하지만 상세 문서는 간식·전채라 한 끼 이용은 미확인으로 남겼다.
- BTF008 [파크파키나](https://en.wikipedia.org/wiki/Fakhfakhina)의 일반 소개와 에슈타 층 조리 예, BTF027 [치파](https://en.wikipedia.org/wiki/Chipa)와 BTF028 [아란치니](https://en.wikipedia.org/wiki/Arancini)의 여러 변형을 하나의 배합으로 합치지 않았다.
- BTF058 [브라질 음식 표](https://en.wikipedia.org/wiki/Brazilian_cuisine)는 포괄 치즈·토마토 소스 배합이고, [상세 음식 문서](https://en.wikipedia.org/wiki/Bife_%C3%A0_parmegiana)는 햄도 명시한다. 햄은 다른 기재 조리형의 가능 성분으로 두고, [정확한 bife의 소고기 명칭](https://en.wikipedia.org/wiki/Parmigiana)은 별도로 확인했다.

### Inferences
- 비교 담당자는 위의 범위·문장 차이를 불일치 원인과 구분해야 한다. 참조를 먼저 고정했으므로 앱 결과를 본 뒤 이 파일을 맞춰 고치지 않는다.

### Gaps
- 독립된 블라인드 모델 판독이며 인간 또는 제3자 인증이 아니다. 추가 원문 재조사 없이 부모 담당자의 비교 검증을 요청한다.

FREEZE: 2026-11-04

`audit_c_reference.json` SHA256: `4a0f273adcdd2d0309259c43f50e772990c501e3118e2c1f7be1e25461c401ca`
