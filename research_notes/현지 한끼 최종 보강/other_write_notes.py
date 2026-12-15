import json
from pathlib import Path
p=Path('/Users/jeongyun_shin/foreigner_bm/research_notes/현지 한끼 최종 보강');r=json.loads((p/'other_review.json').read_text());a=json.loads((p/'other_additions.json').read_text());root=p.parents[1];b=json.loads((root/'mvp/food-roulette/public/data/catalog.json').read_text());f=json.loads((root/'mvp/food-roulette/public/data/meal-scope.json').read_text());names={x['id']:x['nameKo'] for x in b['foods']+f['foods']+a['foods']}
s='''# 아프리카·아메리카·오세아니아·중동 37개국 한 끼 최종 보강

## 한 끼와 전체의 차이가 음식 문화의 실제 차이인가?

### Takeaway
전체는 음식 정체성·국가 연결을 수록한 자료이고, 기본 한 끼는 그중 점심·저녁·주식·현지 식사 이용까지 확인한 부분집합이다. 따라서 수량 차이에는 간식·반찬·행사식이라는 실제 용도 차이와 Wikipedia 근거 확보 수준의 차이가 함께 들어 있다. 기본에 없는 음식이 현지에서 덜 인기 있다는 뜻은 아니다.

### Cited Findings
- 소시스 반다리는 이란의 식사·샌드위치점 이용 근거를 추가 확인해 기존 미확인에서 승격했다. — [Sosis Bandari](https://en.wikipedia.org/wiki/Sosis_Bandari)
- 킨체는 저녁에도 흔히 먹는다고 명시되어 아침 전용으로 좁히면 안 된다. — [Ethiopian cuisine](https://en.wikipedia.org/wiki/Ethiopian_cuisine)
- 화이트베이트 프리터는 인기가 있지만 재료가 계절·고가 별미라는 별도 근거가 있어 일상식 자동 포함은 보류한다. — [Fritter](https://en.wikipedia.org/wiki/Fritter), [Whitebait](https://en.wikipedia.org/wiki/Whitebait)

### Inferences
- 한 끼 수는 국가의 실제 음식 다양성이나 인기 순위가 아니라 현재 기본 추천 기준과 확보한 근거의 교집합이다.
- 개별 음식 문서의 한 문장이 모든 변형·도시·식당·계절을 대표하지 않는다. 국가 전체의 섭취율은 이번 조사로 계산할 수 없다.

### Gaps
- 37개국 기존 재고는 모두 스캔했지만 이번 회차 본문 부분 확인은 28개국 관련 자료에 한정했다. 나머지는 5차 자료 점검만 했고 조사 완료로 세지 않는다. [국가별 점검 범위](other_review.json)
- 문서에 없는 구성·재료 부재·교차접촉·인증은 채우지 않았다. [신규 부분 구성](other_additions.json)

## 이번에 어떤 기존 음식과 누락 메뉴를 기본 한 끼로 보강했는가?

### Takeaway
기존 22개 국가-음식 항목을 승격하고 새 음식 6개를 추가해 이 담당 범위에서 기본 후보가 28개 늘어난다. 신규는 오만 하리스·카불리, 자메이카 브라운 스튜 치킨, 브라질 밥·콩, 콜롬비아 산코초, 사우디 부카리 라이스다. [검증 수량](other_validation.json)

### Cited Findings
'''
for x in r['reviews']:
 if not x['include']:continue
 e=x['usageEvidence'][0];tag='기존 승격' if x['previousInclude'] is False else '신규'
 s+=f"- **{x['country']} · {names[x['foodId']]} ({tag})**: {e['paraphraseKo']} — [Wikipedia]({e['url']})\n"
s+='''
### Inferences
- 모인모인은 밥, 푸푸는 수프, 포케는 밥과 함께 먹는 식사 맥락을 채택했다. 기본 기록이 그 곁들임의 모든 재료까지 확인했다는 뜻은 아니다. [모인모인](https://en.wikipedia.org/wiki/Moin_moin), [푸푸](https://en.wikipedia.org/wiki/Fufu), [포케](https://en.wikipedia.org/wiki/Poke_(dish))
- 콜롬비아·파나마 산코초는 동일 계열로 묶되 국가별 구성과 식이 판정은 합치지 않는다. [Sancocho](https://en.wikipedia.org/wiki/Sancocho)
- 신규 재료 진술은 31개, 용어 후보는 23개다. 핵심 동물성 재료 충돌 21개만 기록하고 적합(TRUE)은 만들지 않았다. 일반 고기의 육상 종 미확정 E005 4개는 UNKNOWN 자료로 분리했다. [신규 부분 구성](other_additions.json), [검증](other_validation.json)

### Gaps
- 실제 업소의 메뉴와 섭취 빈도 통계는 확인하지 않았다. 지역 인기·흔한 제공·주식 표현은 문서의 범위로만 채택했다.
- 새 나라를 추가하지 않았으며 기존 83개국에서 깊이를 보강했다. 담당37국 모두 같은 수만큼 늘리는 작업은 하지 않았다.

## 어떤 공백과 보류를 남겼는가?

### Takeaway
모로코·피지·뉴질랜드처럼 이번에도 후보를 무리하게 늘리지 않은 나라가 있다. 과거 감사로 보류된 기록을 새 이름이나 ID로 되살리지 않았고, 부족한 자료는 국가별 대장에 명시했다.

### Cited Findings
- **모로코:** 쿠스쿠스는 주식·금요일 점심 맥락을 확인했지만 기존 `WP_D454`가 앱 감사 보류 목록이므로 별도 감사 없이 신규로 재등록하지 않았다. 하리라는 전채·간식과 라마단 맥락이 있어 유지한다. — [Couscous](https://en.wikipedia.org/wiki/Couscous), [Harira](https://en.wikipedia.org/wiki/Harira), [보존한 원자료](../위키백과%20음식%204차%20최종%20수집/food_catalog.json)
- **칠레:** 차카레로는 승격했지만 엠파나다 `WP_D137`의 보류를 새 칠레 ID로 우회하지 않았다. — [Chilean cuisine](https://en.wikipedia.org/wiki/Chilean_cuisine), [보존한 원자료](../위키백과%20음식%204차%20최종%20수집/food_catalog.json)
- **피지:** 팔루사미는 흔한 메뉴라는 진술과 로보·의례 이용이 함께 있다. 생선 수루와의 명칭·구성만으로 빈도를 확정하지 않아 기본 0개를 유지한다. — [Fijian cuisine](https://en.wikipedia.org/wiki/Fijian_cuisine)
- **오만:** 문화 문서에서 하리스·카불리를 흔한 음식으로 직접 확인해 기본 후보를 2개 확보했다. 기존 마슈아이·캅사는 그대로 보류한다. — [Culture of Oman](https://en.wikipedia.org/wiki/Culture_of_Oman), [Omani cuisine](https://en.wikipedia.org/wiki/Omani_cuisine)
- **뉴질랜드:** 화이트베이트의 계절성 때문에 보류를 명확히 했으며 보일업은 429, 돼지고기·푸하 문서는 cache miss로 본문을 얻지 못했다. — [Whitebait](https://en.wikipedia.org/wiki/Whitebait), [접근 결과 대장](other_review.json)
- **튀니지:** 쿠스쿠스는 주식·대표 음식 표현과 행사 중심 제공 설명이 함께 있다. 감사 보류와 별도로 이 이용 맥락 차이를 남겼다. — [Tunisian cuisine](https://en.wikipedia.org/wiki/Tunisian_cuisine), [Couscous](https://en.wikipedia.org/wiki/Couscous)

### Inferences
- 이번 범위는 기존 5차 검증·분류를 덮어쓰는 전수 감사가 아니라 추가로 확인된 진술만 적용하는 최종 보강층이다.
- 조사가 진척되면 기본 후보가 늘어날 수 있으나 미확인을 인기 없음으로 바꾸거나 전통·국민 음식이라는 표현을 빈도로 간주해서는 안 된다.

### Gaps
- 54개 출처 기록 중 필요한 본문 부분을 읽은 것은49개, 접근 실패5개다. 문서 전체·인용 문헌까지 읽은 수나 HTTP 요청 수가 아니다. 검색만 하거나 관련 없는 문단만 나온 URL은 확인 출처로 세지 않았다. [출처 대장](other_review.json)
- 15회의 묶음 웹 도구 호출로 한 차례 탐색을 종료했다. 특정 본문만 읽은 점검이며 세계 음식의 최종 완전 목록이 아니다.
- 미확인·미변경 이유는37국 모두 `countryAudit`에 기록했다. 추가 완료를 약속하거나 자동 다음 수집을 시작하지 않는다. [국가별 감사 범위](other_review.json)
'''
(p/'other_notes.md').write_text(s)
print('notes saved',len(s))
