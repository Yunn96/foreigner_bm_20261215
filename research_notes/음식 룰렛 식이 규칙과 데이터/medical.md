# 알레르기·소화·치료·먹기 기능: 음식 룰렛 조건 설계 조사

작성: Codex · 2026-10-28 · 범위: 기존 식이 지도 ③④⑤⑥와 원노트 전체 대조. 이 노트는 데이터 설계 제안이며 진단·치료식 처방·의학적으로 안전한 메뉴 검증 결과가 아니다. 작업 체크리스트는 STATUS에만 둔다.

## 1. 어떤 경계를 재확인해야 필터가 잘못 통과시키지 않는가?

### Takeaway

식품별 제외와 임상 맥락을 분리해야 한다. 성분이 명백히 맞지 않는 음식은 제외할 수 있지만, 그 성분이 없다는 레시피 정보만으로 실제 식당의 알레르기·셀리악·임신·연하 조건을 충족했다고 할 수 없다. [FDA 교차접촉](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies), [NIDDK 셀리악](https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/eating-diet-nutrition)

### Cited Findings

- 우유 단백질과 유당은 별개다. 락토프리 우유도 우유 알레르기 필터에서 제외해야 하며 가열 우유 예외를 임의로 만들지 않는다. 유당불내증의 내약량은 개인마다 다르다. [ASCIA](https://www.allergy.org.au/patients/food-allergy/ascia-dietary-avoidance-for-food-allergy/cows-milk-dairy), [NIDDK](https://www.niddk.nih.gov/health-information/digestive-diseases/lactose-intolerance/eating-diet-nutrition)
- 글루텐과 밀은 다른 판정 축이다. 미국 GF 표시에는 처리한 밀전분 조건이 있으므로 이를 밀 단백질 부재로 전환할 수 없다. 미국 표시 기준을 전 세계의 개인 안전 임계치로 사용하지 않는다. [FDA 현재 FAQ](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/questions-and-answers-gluten-free-food-labeling-final-rule)
- 저FODMAP은 제한·재도입·개인화 단계와 실제 분량이 관련된다. 한 끼 여러 음식의 총 노출과 개인차가 있어 각각의 소량 표식을 혼합식 전체의 적합으로 합성할 수 없다. 이것이 모든 사람에게 수치 추적을 강요하라는 뜻은 아니다. [Monash 단계](https://www.monashfodmap.com/ibs-central/i-have-ibs/starting-the-low-fodmap-diet/), [Monash 합산 설명](https://www.monashfodmap.com/blog/fodmap-stacking-explained/)
- 알파갈은 포유류 고기뿐 아니라 지방·육수·젤라틴 유래와 개인 유제품 범위가 중요하다. PFAS의 생/가열 차이는 개인별이며 익힘 태그가 보편적 허용은 아니다. [CDC](https://www.cdc.gov/alpha-gal-syndrome/data-research/products-containing-alpha-gal/index.html), [AAAAI 공개 PFAS 설명](https://www.aaaai.org/tools-for-the-public/conditions-library/allergies/oral-allergy-syndrome-(oas))
- EoE는 지연 반응이며 즉시형 알레르기 검사나 현재 증상만으로 제거식 결과를 확정할 수 없다. FDEIA/WDEIA는 운동 외 보조인자가 있고 가벼운 걷기도 관련될 수 있다. [AAAAI EoE](https://www.aaaai.org/conditions-treatments/related-conditions/eosinophilic-esophagitis), [ASCIA WDEIA](https://www.allergy.org.au/patients/food-allergy/wheat-dependant-exercise-induced-anaphylaxis)
- 아황산염은 황·황산염·설폰아마이드와 구별한다. 무첨가가 잔류·자연 발생 성분의 부재를 뜻하지 않는다. NHS가 카페인·알코올·살리실산염·MSG·벤조산염을 열거한 것은 각각의 진단·제거식 효과가 같은 수준으로 확립되었다는 근거가 아니다. [ASCIA](https://allergy.org.au/patients/other-allergy/sulfite-sensitivity), [NHS 명칭 확인](https://www.nhs.uk/conditions/food-intolerance/)
- 모든 CKD 환자에게 하나의 신장식이 적용되지 않는다. 임신·면역저하의 식품 안전에는 실제 가열·살균·세척·보관 과정이 필요하다. [NIDDK](https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/healthy-eating-adults-chronic-kidney-disease), [CDC 임신](https://www.cdc.gov/food-safety/foods/pregnant-women.html), [CDC 면역저하](https://www.cdc.gov/food-safety/foods/weakened-immune-systems.html)
- 와파린 관련 비타민 K는 일관성이 중요하며 전면 제거 규칙이 아니다. 자몽은 일부 약물과 관련되며 약물명 없이 모든 복용자에게 일괄 금지할 수 없다. [NHS](https://www.nhs.uk/medicines/anticoagulants/considerations/), [FDA](https://www.fda.gov/consumers/consumer-updates/grapefruit-juice-and-some-drugs-dont-mix)

### Inferences

다음은 위 경계를 데이터 설계로 옮긴 제안이다. `원료 불충족`과 `조건 충족 근거 부족`을 구별하되 둘 다 필수 조건을 켠 적합 룰렛에 넣지 않는다. `미지원`도 별도 상태이며 미지원 조건을 켠 채 적용한 것처럼 룰렛을 돌릴 수 없다. 음식 탐색 기능을 별도로 제공할 때도 이 전환을 묵시적으로 하지 않는다.

사용자 프로필에는 진단을 강제로 수집하기보다 **기존에 안내받은 제외 성분·분량·공정·질감·시점과 필요한 근거 범위**를 표현한다. 질환명은 설명을 돕는 맥락이다. 양·조합·단계가 필요한 조건에 앱이 보편 허용량을 채우지 않는다. 예외는 개인 계획과 실제 레시피/제공 증거 모두 있어야 적용하며 임상 허용 여부를 앱이 생성하지 않는다.

### Gaps

이번에 원문 본문을 다시 읽은 공식/전문기관 페이지는 18개다. 아래 출처대장의 범위만 재확인했으며 55행의 모든 원문이나 최신 임상지침을 전수 검증하지 않았다. 원노트의 2026-10-06 확인 기록과 2026-10-28 갱신 상태를 JSON에 각각 남겼다.

| 오늘 상태 | 출처 | 확인 범위/실패 이유 |
|---|---|---|
| 확인 | [공식 원문](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies) | 주요 알레르겐·교차접촉 |
| 확인 | [공식 원문](https://www.allergy.org.au/patients/food-allergy/ascia-dietary-avoidance-for-food-allergy/cows-milk-dairy) | 우유/유당·파생물·가열 예외 |
| 확인 | [공식 원문](https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/eating-diet-nutrition) | 곡물·교차접촉·음식점 확인 |
| 확인 | [공식 원문](https://www.niddk.nih.gov/health-information/digestive-diseases/lactose-intolerance/eating-diet-nutrition) | 유당량 개인차 |
| 확인 | [공식 원문](https://www.monashfodmap.com/ibs-central/i-have-ibs/starting-the-low-fodmap-diet/) | 3단계와 개인화 |
| 확인 | [공식 원문](https://www.monashfodmap.com/blog/fodmap-stacking-explained/) | 한 끼 분량·합산과 개인차 |
| 확인 | [공식 원문](https://www.cdc.gov/food-safety/foods/pregnant-women.html) | 가열·살균·취급·어종 |
| 확인 | [공식 원문](https://www.cdc.gov/food-safety/foods/weakened-immune-systems.html) | 가열·살균·취급 |
| 확인 | [공식 원문](https://www.cdc.gov/alpha-gal-syndrome/data-research/products-containing-alpha-gal/index.html) | 포유류·파생물·유제품 개인차 |
| 확인 | [공식 원문](https://www.aaaai.org/conditions-treatments/related-conditions/eosinophilic-esophagitis) | 개인 제거식·검사/증상 한계 |
| 확인 | [공식 원문](https://www.allergy.org.au/patients/food-allergy/wheat-dependant-exercise-induced-anaphylaxis) | 보조인자·활동·개인 계획 |
| 확인 | [공식 원문](https://www.nhs.uk/conditions/food-intolerance/) | 개인 회피 물질 명칭, 기전 검증의 대용 아님 |
| 확인 | [공식 원문](https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/healthy-eating-adults-chronic-kidney-disease) | 단일 신장식 없음·개인 계획 |
| 확인 | [공식 원문](https://www.fda.gov/consumers/consumer-updates/grapefruit-juice-and-some-drugs-dont-mix) | 일부 약물과 자몽·성분 확인 |
| 확인 | [공식 원문](https://www.nhs.uk/medicines/anticoagulants/considerations/) | 와파린 비타민 K 일관성 |
| 확인 | [공식 원문](https://allergy.org.au/patients/other-allergy/sulfite-sensitivity) | 아황산염 구별·무첨가와 무함유 |
| 확인 | [공식 원문](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/questions-and-answers-gluten-free-food-labeling-final-rule) | 미국 GF와 처리 밀전분 |
| 확인 | [공식 원문](https://www.aaaai.org/tools-for-the-public/conditions-library/allergies/oral-allergy-syndrome-(oas)) | PFAS 개인 식품·생/가열 예외 |
| 확인 불가 | [원문](https://www.iddsi.org/standards/framework) | 403 Forbidden. 검색 스니펫 존재 확인만, 우회 없음 |
| 확인 불가 | [원문](https://pmc.ncbi.nlm.nih.gov/articles/PMC8511827/) | reCAPTCHA. 2026-10-06 전문 확인 기록과 오늘 재확인 불가를 분리 |
| 확인 불가 | [원문](https://pubmed.ncbi.nlm.nih.gov/39488768/) | reCAPTCHA. 2026-10-06 초록 확인 기록과 오늘 실패를 분리; AAAAI 별도 공개 설명 확인 |

IDDSI의 0–7 수준, 음식·음료 범위와 제공 온도 시험 필요성은 기존 원노트의 직접 확인 기록을 재사용했다. 이번 공식 본문은 403이어서 최신 본문·개정 정의를 확인했다고 쓰지 않는다. 검색 결과에 더 새 문서 버전이 보였지만 그 스니펫을 임상 규칙으로 채택하지 않았다. 히스타민 가이드라인은 과거 전문, PFAS 합의는 과거 저자 초록에 한정한다.

## 2. 기존 목록을 어느 정도 빠짐없이 옮겼으며 구체 규칙은 무엇인가?

### Takeaway

기존 02 문서의 ③ 20행·④ 8행·⑤ 21행·⑥ 6행, **총 55행을 55개 고유 ID에 1:1 대조했다.** 조건/질환/하위 규칙이 겹치는 탐색 목록이지 55개의 독립 질환이나 완성된 자동 지원 기능을 뜻하지 않는다. [기존 지도](../../research/02_dietary_requirements_landscape.md)

### Cited Findings

아래 정확한 원래 라벨과 줄 번호는 기존 파일에서 추출했고 누락·중복 0을 검사했다. 정의 근거는 원문 링크로 유지한다. 새 판정 문장은 **그 근거에서 도출한 설계 제안**이다. 모든 행의 한국어/영어 이름·별칭·맥락·대상 성분·사용자 파라미터·필요 데이터·가능 범위·미확인 처리·임상 경계·과거/오늘 출처 상태는 [medical_catalog.json](medical_catalog.json)에 있다.

#### 알레르기·면역 20행

| ID | 기존 02 행·정확한 라벨 | 판정 제안과 경계 | 정의 근거 |
|---|---|---|---|
| A001 | 91 · 우유 단백질 알레르기 / milk allergy | 락토프리 우유도 우유 성분으로 배제. 산양·양젖을 자동 대체품으로 추천하지 않는다. 가열 예외는 개인 계획과 실제 공정 근거 모두 필요 | [원문](https://www.allergy.org.au/patients/food-allergy/ascia-dietary-avoidance-for-food-allergy/cows-milk-dairy) · 오늘 확인 |
| A002 | 92 · 달걀 알레르기 / egg allergy | 달걀 함유 배제. 잘 익힘이라는 말만으로 허용하지 않고 개인 baked-egg 조건과 실제 형태 일치 필요 | [원문](https://www.allergy.org.au/patients/food-allergy/ascia-dietary-avoidance-for-food-allergy/egg) · 오늘 미재확인 |
| A003 | 93 · 땅콩 알레르기 / peanut allergy | 땅콩 성분 배제. 땅콩을 모든 나무견과·대두·콩류와 동일하게 취급하지 않는다. 표시 면제는 임상 허용 근거가 아니다 | [원문](https://www.allergy.org.au/patients/food-allergy/peanut-tree-nut-and-seed-allergy) · 오늘 미재확인 |
| A004 | 94 · 나무견과류 알레르기 / tree-nut allergy | 선택 종 제외. nuts/mixed nuts처럼 종 미상이면 통과 불가. 예시 종목록은 세계 법정 견과 전수목록이 아니며 땅콩·코코넛·씨앗을 자동 합치지 않는다 | [원문](https://acaai.org/allergies/allergic-conditions/food/tree-nut/) · 오늘 미재확인 |
| A005 | 95 · 대두 알레르기 / soy allergy | 대두 성분 배제. 대두유·레시틴을 다수가 견딘다는 설명만으로 자동 허용하지 않는다. 다른 모든 콩류를 자동 금지하지 않는다 | [원문](https://www.allergy.org.au/patients/food-allergy/ascia-dietary-avoidance-for-food-allergy/soy) · 오늘 미재확인 |
| A006 | 96 · 밀 알레르기 / wheat allergy | 밀 함유 배제. GF 표시 밀전분을 밀 알레르기 통과로 바꾸지 않는다. 셀리악과 구별 | [원문](https://acaai.org/allergies/allergic-conditions/food/wheat-gluten/) · 오늘 미재확인 |
| A007 | 97 · 어류 알레르기 / fish allergy | 선택 범위의 어류를 배제. 종 미상일 때 필요한 범위를 판정하지 못하면 통과 불가. 갑각류·연체동물과 독립 | [원문](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) · 오늘 미재확인 |
| A008 | 98 · 갑각류 알레르기 / crustacean allergy | 선택 갑각류 제외. shellfish/seafood만으로 군·종을 추정하지 않는다. 어류·연체동물을 자동 추가하지 않는다 | [원문](https://acaai.org/allergies/allergic-conditions/food/shellfish/) · 오늘 미재확인 |
| A009 | 99 · 연체동물 알레르기 / mollusc allergy | 선택 연체동물 제외. 미국 주요 알레르겐 목록 밖이라고 무시하지 않는다. 굴소스도 실제 대체제품 여부를 읽는다 | [원문](https://food.ec.europa.eu/food-safety/campaign-2026/allergies_en) · 오늘 미재확인 |
| A010 | 100 · 참깨 알레르기 / sesame allergy | 참깨 성분 배제. 고명 제거만으로 통과시키지 않는다. 들깨나 다른 씨앗과 원료 정체성을 구별 | [원문](https://www.foodauthority.nsw.gov.au/consumer/food-allergies/food-allergens/sesame) · 오늘 미재확인 |
| A011 | 101 · 겨자 알레르기 / mustard allergy | 겨자 성분 배제. 미국 9대 밖이라는 이유로 무시하지 않는다 | [원문](https://food.ec.europa.eu/food-safety/campaign-2026/allergies_en) · 오늘 미재확인 |
| A012 | 102 · 셀러리 알레르기 / celery allergy | 선택 셀러리 원료 배제. 다른 채소/PFAS 범위로 자동 확장하지 않는다 | [원문](https://food.ec.europa.eu/food-safety/campaign-2026/allergies_en) · 오늘 미재확인 |
| A013 | 103 · 루핀 알레르기 / lupin allergy | 루핀 함유 배제. 대두·땅콩 부재를 루핀 부재로 간주하지 않는다 | [원문](https://food.ec.europa.eu/food-safety/campaign-2026/allergies_en) · 오늘 미재확인 |
| A014 | 104 · 메밀 및 개별 식품 알레르기 / buckwheat, other foods | 개별 선택 성분을 제외. 미등록 자유입력을 무시하지 않고 정규화 전 미지원으로 적합 룰렛 차단. 주요 목록을 알레르겐 전수목록으로 쓰지 않는다 | [원문](https://www.caa.go.jp/en/policy/food_labeling/pdf/food_labelling_cms203_200410_01.pdf) · 오늘 미재확인 |
| A015 | 105 · 알파갈 증후군 / alpha-gal syndrome | 포유류 육류와 계획에 해당하는 파생물 제외. 유래미상 젤라틴 통과 불가. 가금류·생선·달걀 일괄 배제도 유제품 자동 허용도 하지 않는다 | [원문](https://www.cdc.gov/alpha-gal-syndrome/data-research/products-containing-alpha-gal/index.html) · 오늘 확인 |
| A016 | 106 · 꽃가루-식품 알레르기 증후군 / PFAS, oral allergy syndrome | 개인 원인 형태 제외. 가열 예외는 개인 계획과 실제 공정 근거가 있어야 한다. 꽃가루 표로 모든 연관 과일을 선제 금지하지 않는다 | [원문](https://pubmed.ncbi.nlm.nih.gov/39488768/) · 오늘 확인 불가 |
| A017 | 107 · 식품 단백질 유발 장염 증후군 / FPIES | 개인 유발 성분 배제. 우유·대두·곡류 공통 제거식을 처방하지 않는다. 지연/비IgE를 경증으로 해석하거나 룰렛 재도입 시험을 하지 않는다 | [원문](https://education.aaaai.org/Non-IgE%20Mediated%20Food%20Allergy:%20FPIES%20and%20FPIAP) · 오늘 미재확인 |
| A018 | 108 · 식품 단백질 유발 알레르기성 직결장염 / FPIAP | 기존 개인 계획의 성분만 배제. 진단명만이면 미지원. 앱이 영아 치료·분유·수유부 제거식을 정하지 않는다 | [원문](https://education.aaaai.org/Non-IgE%20Mediated%20Food%20Allergy:%20FPIES%20and%20FPIAP) · 오늘 미재확인 |
| A019 | 109 · 호산구성 식도염 제거식 / EoE elimination diet | 현재 제외군 배제. 1/2/4/6-food 이름만으로 실제 제거군을 추정하지 않는다. IgE 검사나 당일 무증상으로 적합을 판정하지 않는다 | [원문](https://www.aaaai.org/conditions-treatments/related-conditions/eosinophilic-esophagitis) · 오늘 확인 |
| A020 | 110 · 식품 의존 운동 유발 아나필락시스 / FDEIA, 밀 의존형 WDEIA | 유발 성분의 hard exclusion 가능. 지금 운동 안 함으로 재허용하지 않는다. 가벼운 걷기와 예기치 않은 활동까지 있어 시간 기반 안전 판정은 미지원 | [원문](https://www.allergy.org.au/patients/food-allergy/wheat-dependant-exercise-induced-anaphylaxis) · 오늘 확인 |

#### 소화·글루텐·불내증 8행

| ID | 기존 02 행·정확한 라벨 | 판정 제안과 경계 | 정의 근거 |
|---|---|---|---|
| D001 | 120 · 셀리악병 / celiac, coeliac disease | 글루텐 함유 배제. 귀리·미상 전분은 근거 없으면 통과 불가. 레시피 GF로 식당 셀리악 적합 단정 금지 | [원문](https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/definition-facts) · 오늘 미재확인 |
| D002 | 121 · 비셀리악 글루텐·밀 민감성 / NCGS, NCGWS | NCGS/NCGWS 명칭에서 범위를 추정하지 않는다. 개인 규칙만 적용하며 밀 회피의 호전이 글루텐 단독 원인 입증은 아니다 | [원문](https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/definition-facts) · 오늘 미재확인 |
| D003 | 122 · 유당불내증 / lactose intolerance | 한 끼 모든 구성의 유당 조건 평가. 락토프리 원료 외 다른 소스/우유 확인. 양 미상 통과 불가. 우유 단백질 알레르기와 별개 | [원문](https://www.niddk.nih.gov/health-information/digestive-diseases/lactose-intolerance/eating-diet-nutrition) · 오늘 확인 |
| D004 | 123 · 과당 흡수불량 관련 / fructose malabsorption | 과일·꿀·시럽 이름으로 허용량 추정 금지. 정량근거 부족은 미판정. 유전성 과당불내증(HFI) 적합 메뉴로 전용 금지 | [원문](https://www.monashfodmap.com/about-fodmap-and-ibs/frequently-asked-questions/) · 오늘 미재확인 |
| D005 | 124 · 폴리올 제한 / sorbitol, mannitol 등 | 지정 성분 배제 또는 개인 정량조건 평가. 무설탕이 통과 근거가 아니며 주류 알코올과 구별 | [원문](https://www.monashfodmap.com/about-fodmap-and-ibs/frequently-asked-questions/) · 오늘 미재확인 |
| D006 | 125 · 저FODMAP / low FODMAP | 대상군과 분량이 일치한 근거만 평가. 여러 green serve를 각각 통과시켜 전체 혼합식 적합으로 합성 금지. GF와 별개; 룰렛 재도입 시험 금지 | [원문](https://www.monashfodmap.com/ibs-central/i-have-ibs/starting-the-low-fodmap-diet/) · 오늘 확인 |
| D007 | 126 · 아황산염 민감성 / sulfite sensitivity | 선택 아황산염 배제. 무첨가는 무함유가 아니다. 황·황산염·설폰아마이드와 구별하고 표시 한계값을 개인 안전량으로 쓰지 않는다 | [원문](https://allergy.org.au/patients/other-allergy/sulfite-sensitivity) · 오늘 확인 |
| D008 | 127 · 섭취 히스타민 이상반응 의심 / suspected histamine intolerance | 지정 재료 제외만 가능. 일반 저히스타민 적합 룰렛 미지원. 진단·DAO 검사/보충제 근거의 불확실성을 보존 | [원문](https://pmc.ncbi.nlm.nih.gov/articles/PMC8511827/) · 오늘 확인 불가 |

#### 질환·치료·식사 패턴 21행

| ID | 기존 02 행·정확한 라벨 | 판정 제안과 경계 | 정의 근거 |
|---|---|---|---|
| M001 | 137 · 당뇨·혈당 관리 / diabetes meal planning | 질환명만이면 미지원. 개인 수치 대조만 가능. 무설탕을 적합으로 처리하거나 약물/인슐린 용량을 계산하지 않는다 | [원문](https://www.niddk.nih.gov/health-information/diabetes/overview/healthy-living-with-diabetes) · 오늘 미재확인 |
| M002 | 138 · 신장질환 맞춤 식사 / renal, CKD diet | CKD 이름만으로 모든 저감 규칙을 켜지 않는다. 명시 하위 조건 AND 평가. 단일 신장식/질환 안전 배지 금지 | [원문](https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/healthy-eating-adults-chronic-kidney-disease) · 오늘 확인 |
| M003 | 139 · 나트륨 조절 / low sodium | 전체 분량 수치를 대조. 소금 추가 없음만으로 저나트륨 통과 금지. 일일 목표를 임의로 3등분하지 않는다 | [원문](https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/healthy-eating-adults-chronic-kidney-disease) · 오늘 확인 |
| M004 | 140 · 칼륨 조절 / potassium controlled | 목표 방향부터 확인. CKD라고 무조건 저칼륨을 적용하지 않는다. 실제 조리/분량 미상 통과 불가 | [원문](https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/healthy-eating-adults-chronic-kidney-disease) · 오늘 확인 |
| M005 | 141 · 인 조절 / phosphorus controlled | 정량 목표와 첨가물 회피를 별도 평가. 인 수치 누락은 0이 아니다. 칼륨 제한과 별개 | [원문](https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/healthy-eating-adults-chronic-kidney-disease) · 오늘 확인 |
| M006 | 142 · 단백질 조절 / protein controlled | 목표 대조. 단백질량을 특정 아미노산량으로 임의 환산 금지. 고기 없음/무단백으로 치환하지 않는다 | [원문](https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/healthy-eating-adults-chronic-kidney-disease) · 오늘 확인 |
| M007 | 143 · 수분 조절 / fluid restriction | 합산 범위가 명확할 때만 대조. 국물만 제외했다고 전체 수분 충족 아님 | [원문](https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/healthy-eating-adults-chronic-kidney-disease) · 오늘 확인 |
| M008 | 144 · DASH 식사 / DASH eating plan | 단일 메뉴로 전체 DASH 적합 선언 미지원. 명시 개별 규칙만 적용; 패턴 점수가 알레르기 등을 상쇄하지 않는다 | [원문](https://www.nhlbi.nih.gov/health/dash-eating-plan) · 오늘 미재확인 |
| M009 | 145 · 지중해식 / Mediterranean-style | 공통 절대 금지목록 없음. 해당 나라 음식 또는 올리브유만으로 패턴 충족 표시 금지 | [원문](https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/nutrition-basics/mediterranean-diet) · 오늘 미재확인 |
| M010 | 146 · 통풍 관련 / gout, purine-conscious | 명시 회피재료 제외. 검증된 수치 없는 저퓨린 정량 판정 미지원. 치료 대체 주장 금지 | [원문](https://rheumatology.org/patients/gout) · 오늘 미재확인 |
| M011 | 147 · 결석 종류별·저옥살산 / stone-specific, low oxalate | 개인 제약만 평가. 결석명으로 칼슘 일괄 제거 금지. 일반 저옥살산 목록으로 개인 정량 충족 판정 금지 | [원문](https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/eating-diet-nutrition) · 오늘 미재확인 |
| M012 | 148 · 위마비 관련 / gastroparesis | 계획 전체 AND 평가. 소량/부드러움 이름만 통과 금지. 고섬유 건강 가점으로 제약을 무효화하지 않는다 | [원문](https://www.niddk.nih.gov/health-information/digestive-diseases/gastroparesis/eating-diet-nutrition) · 오늘 미재확인 |
| M013 | 149 · 염증성 장질환 맞춤 / IBD, Crohn’s, colitis | IBD 이름으로 자동 금지표 미지원. IBS/저FODMAP와 구별하고 증상과 염증을 동일시하지 않는다 | [원문](https://www.crohnscolitisfoundation.org/patientsandcaregivers/diet-and-nutrition/what-should-i-eat) · 오늘 미재확인 |
| M014 | 150 · 저섬유·저잔사 / low fiber, low residue | 정량과 물성 규칙 각각 평가. 두 용어에 같은 임계치를 강제하거나 모든 IBD의 영구식단으로 사용하지 않는다 | [원문](https://www.crohnscolitisfoundation.org/patientsandcaregivers/diet-and-nutrition/what-should-i-eat) · 오늘 미재확인 |
| M015 | 151 · 역류 증상 관련 / GERD trigger management | 명시 성분 제외만 가능. GERD라는 이유로 모든 맵기·커피·산성 음식 금지표를 생성하지 않는다. 시점 조건은 음식 DB만으로 충족 불가 | [원문](https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/eating-diet-nutrition%20) · 오늘 미재확인 |
| M016 | 152 · 비만대사수술 후 / post-bariatric diet | 단계 미상은 미지원. 앱이 단계 진행 시기나 질감을 처방하지 않는다 | [원문](https://www.nhs.uk/tests-and-treatments/weight-loss-surgery/recovering/) · 오늘 미재확인 |
| M017 | 153 · 덤핑증후군 / dumping syndrome | 모든 개인 규칙 AND 평가. 음식 데이터로 시점까지 충족 처리 금지. 위마비와 구별 | [원문](https://www.niddk.nih.gov/health-information/digestive-diseases/dumping-syndrome/eating-diet-nutrition) · 오늘 미재확인 |
| M018 | 154 · 의료용 케톤식 / therapeutic ketogenic diet | 일반 keto 태그로 미지원. 의료진 검토된 정확한 식사 계획과 실제 자료 없으면 적합 룰렛 차단 | [원문](https://www.epilepsy.com/treatment/dietary-therapies/ketogenic-diet) · 오늘 미재확인 |
| M019 | 155 · 페닐케톤뇨증 / PKU | 아스파탐 명시 배제 가능. PKU 적합은 검증된 개인 계획/정량자료 없으면 미지원. 비건으로 대체 금지 | [원문](https://www.nichd.nih.gov/health/topics/pku) · 오늘 미재확인 |
| M020 | 156 · 갈락토스혈증 / galactosaemia | 락토프리=갈락토스 없음 금지. 데이터 없으면 미지원. 유당불내증 필터로 대체하지 않는다 | [원문](https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/supporting-someone-galactosaemia) · 오늘 미재확인 |
| M021 | 157 · 단풍당뇨증 / maple syrup urine disease, MSUD | 일반 단백질/비건 태그로 미지원. 일반 당뇨/혈당 관리와 다른 조건 | [원문](https://www.gov.uk/government/publications/msud-suspected-description-in-brief/maple-syrup-urine-disease-msud-detailed-information) · 오늘 미재확인 |

#### 먹기 기능·생애주기·약물 6행

| ID | 기존 02 행·정확한 라벨 | 판정 제안과 경계 | 정의 근거 |
|---|---|---|---|
| F001 | 163 · 임신 중 식품 안전 / pregnancy food safety | 생/덜익힘·비살균 등 알려진 불충족 배제 가능. 음식명으로 임신 적합 룰렛 미지원. 모든 해산물 일괄 배제 금지 | [원문](https://www.cdc.gov/food-safety/foods/pregnant-women.html) · 오늘 확인 |
| F002 | 164 · 면역저하 상태 / immunocompromised food safety | 알려진 불충족 배제; 취급 미상을 통과시키지 않는다. 일반 DB로 면역저하 적합 미지원; 광범위 호중구감소식 효과 일괄 주장 금지 | [원문](https://www.cdc.gov/food-safety/foods/weakened-immune-systems.html) · 오늘 확인 |
| F003 | 165 · 삼킴 장애·질감 조절 / dysphagia, texture modified | 죽/사진/부드러움으로 판정 금지. 허용 수준과 실제 시험 증거 필요. 씹기 쉬움과 삼킴 안전은 별개 | [원문](https://www.iddsi.org/standards/framework) · 오늘 확인 불가 |
| F004 | 166 · 씹기 어려움·구강 통증 / soft, easy-to-chew | 문서화 물성으로 배제 가능. 미상 제공상태 통과 금지. 일반 easy-to-chew 문구를 임상 IDDSI 수준으로 치환 금지 | [원문](https://www.guysandstthomas.nhs.uk/health-information/diet-recommendations-mouth-problems) · 오늘 미재확인 |
| F005 | 167 · 감각 조건·회피제한적 음식섭취장애 / sensory needs, ARFID | 명시 특성 대조. ARFID 치료 적합은 미지원. 진단 추정·노출치료·새음식 강요로 룰렛을 사용하지 않는다 | [원문](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/eating-disorders/overview/) · 오늘 미재확인 |
| F006 | 168 · 약물과 음식 / medication–food interactions | 자몽 등 명시 회피 성분 제외 가능. 비타민 K 일관성/전체 약물 적합은 단일 음식으로 미지원. 와파린=비타민 K 전면 금지 아님 | [원문](https://www.nhs.uk/medicines/anticoagulants/considerations/) · 오늘 확인 |

### Inferences

알레르겐은 하나의 `contains_allergens` 배열로 끝내지 않는다. **땅콩 / 각 나무견과 / 대두 / 각 씨앗 / 어종 / 갑각류 종 / 연체동물 종**을 원료 ID로 구분하고 사용자의 범위를 연결한다. `nuts`, `shellfish`, `seafood`, `spices`, `natural flavors`처럼 필요한 상세 범위를 알 수 없는 표현은 미확인으로 남긴다. 식품별 목록을 확장해도 미등록 개별 원료를 받을 수 있어야 하며 정규화 전에는 필터가 적용되었다고 표시하지 않는다.

정량 데이터에는 한 끼 분량, 단위, 가식부, 조리 전후, 혼합 비율, 영양소 정의, 추정/분석 구별, 오차 범위, 적용 제품/레시피, 출처와 날짜가 필요하다. 결측값은 0이 아니다. 상한이 필요한데 자료의 가능한 범위가 상한을 넘나들면 미확인이다. 하루 계획을 근거 없이 끼니 수로 나누지 않고 조합·시간·현재 단계를 무시하지 않는다.

### Gaps

원래 표 외의 보완 항목도 다음처럼 남겼다. 이들을 이미 검증한 추가 지원 조건으로 세지 않는다. 의료 원노트의 생활방식 29–36행 및 최소가공·무첨가당·클린 이팅·디톡스·매크로바이오틱은 식단/개인 조건 담당의 원래 ⑦⑧ 목록에 연결하며 본 의료 55행에 중복 발급하지 않는다.

| 원자료 위치 | 원문에 있는 항목 | 처리·남은 공백 |
|---|---|---|
| allergy.md 43–44 | FDEIA/WDEIA, FPIAP | 이미 A020/A018에 포함; 본문 원문 역참조 저장 |
| allergy.md 45 | 카페인·알코올·살리실산염·벤조산염·MSG | P계열 개인 성분 회피에 연결; 임상 확진 알레르기/효과 보증으로 변환 금지 |
| allergy.md 56 / 02의 123 | 유전성 과당불내증 HFI | D004와 다른 조건. 상세 치료식 미검증·미지원 유지 |
| medical.md 47 | CDED·EEN·SCD | 개별 IBD 전문 식단의 구성/단계 원문 미검증. M013이 이들을 지원한다는 뜻 아님 |
| medical.md 73 | 모유수유·영유아 이유식·고령자 영양 강화·항암 중 구강 증상 | 기존에 심층 미조사. A018/F004가 일부 요구와 교차하지만 전체 지원을 대신하지 않음 |
| 02의 112 / allergy.md 75 | 비IgE·IgG 검사 | 비IgE=경증 아님. IgG 결과를 확진 제한 목록으로 자동 수입하지 않음 |
| 02의 129 | DAO | 검사/보충제로 진단·효과 확정 금지. 오늘 전문 재확인 실패를 유지 |

위 위치는 각각 [알레르기 원노트](../여행자를%20위한%20식이%20조건%20지도/allergy.md), [의료 원노트](../여행자를%20위한%20식이%20조건%20지도/medical.md), [기존 02](../../research/02_dietary_requirements_landscape.md)의 로컬 조사 내용과 공백이다. 외부 정의를 이번에 검증하지 않은 항목은 별도 원문 근거를 꾸며 넣지 않았다.

## 3. 구현과 데이터 검수에서 무엇을 시험해야 하는가?

### Takeaway

검증은 금지 성분을 잡는 경우와 필요한 정보가 없을 때 통과하지 않는 경우를 모두 포함해야 한다. 아래는 실제 임상 실험이 아닌 **향후 필터 검증용 합성 사례**이며 아직 실행하지 않았다.

### Cited Findings

교차접촉은 의도적 재료와 별도이고, 개인 계획과 실제 제공조건이 빠지면 원료 정보만으로 충족할 수 없는 조건이 있다. [FDA](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies), [NIDDK 셀리악](https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/eating-diet-nutrition), [CDC 취급](https://www.cdc.gov/food-safety/foods/weakened-immune-systems.html)

### Inferences

| 합성 입력 | 기대 결과 |
|---|---|
| 우유 알레르기 + 락토프리 우유 소스 | A001 불충족; lactose-free 태그가 덮어쓰지 못함 |
| 밀 알레르기 + GF 표시 처리 밀전분 | A006 불충족; D001의 글루텐 규칙과 독립 |
| 셀리악 + 밀 없음 + 보리맥아 | D001 불충족 |
| 셀리악 + GF 레시피 + 공용 튀김유/국수물 관리 미상 | 실제 적합 미확인; 적합 룰렛 제외 |
| 땅콩만 회피 + 대두 | 땅콩이라는 이유로 대두 자동 제외하지 않음; 실제 땅콩/교차접촉 근거는 계속 필요 |
| 캐슈 회피 + nuts 원료만 표기 | 종 미상으로 A004 미확인, 통과 금지 |
| 어류 회피 + 액젓 숨김 | 전체 복합원료 그래프에서 어류 함유를 잡아 불충족 |
| 갑각류 회피 + 연체동물만 명시 | 군을 자동 동일시하지 않음; 복합/접촉 미상은 여전히 미확인 |
| 참깨 회피 + 고명 제거 + 참기름 유지 | A010 불충족 |
| 알파갈 + 생선 요리 + 돼지 지방 | A015 불충족 |
| PFAS 또는 달걀 알레르기 + cooked 태그만 있음 | 개인 허용 예외/실제 공정 없으면 통과 금지 |
| FPIES/EoE + 먹고 바로 증상 없었음 | 안전 근거 아님; 기존 제외규칙 유지 |
| WDEIA + 운동 안 한다는 선택 + 밀 음식 | 밀 유발 회피 규칙 유지; 자동 시간 기반 재허용 금지 |
| 저FODMAP + 각 재료 소량 green + 합산/완성분량 미상 | D006 미확인; 전체 dish 저FODMAP 불가 |
| 과당 흡수불량 필터를 HFI에 적용 | 다른 조건. HFI 미지원 차단 |
| 아황산염 무첨가 + 자연 발생 가능 제품 | 무함유 근거로 통과 금지 |
| 신장식 선택만 있고 수치/방향 없음 | 설정 미완료/미지원; 전체 저칼륨·저단백 자동 설정 금지 |
| 인 수치 빈칸 + 저인 조건 | 빈칸을 0으로 처리하지 않고 미확인 |
| 한 끼 상한 바로 아래 추정값이나 오차범위는 상한 초과 | 정량 충족 미확인 |
| 의료용 케톤식 + 일반 keto 메뉴 | M018 미지원, 일반 프리셋으로 대체 금지 |
| 갈락토스혈증 + 락토프리 우유 | 락토프리만으로 M020 충족 불가 |
| 임신/면역저하 + 익힌 요리명 + 보관/살균 미상 | 실제 제공 적합 미확인 |
| IDDSI 요구 + 죽이라는 이름/사진 | F003 미확인; 실제 제공조건 시험과 개인 수준 필요 |
| 와파린 + 비타민 K 채소 | 전면 자동 제외 금지; 일관성은 식사이력 없는 단일 룰렛으로 미지원 |
| 미지원 자유입력/의료 조건을 추가했더니 후보 수가 그대로 | 적용한 척 금지; 미지원 이유를 보이고 적합 룰렛 차단 |

규칙 공통 검수는 다중 조건 AND, 불충족 우선, 필요 자료 미상/미지원 차단, 복합원료 재귀 검토, 상태·출처 범위 유지, 개인 예외의 다른 알레르기 전파 금지, 실자료 변경에 따른 재평가를 본다. 증거가 소스 A의 한 레시피뿐인데 같은 음식명 전체나 Google 지도 모든 검색 결과에 적합성이 전파되는 것도 실패다.

### Gaps

이번 수행은 문서·구조화 조사 자료 작성과 원래 55행의 정확한 라벨/줄 대조 검증이다. 임상 규칙 실행 코드, 영양/알레르겐 측정, 식당 교차접촉 검증, 의사·영양사 검토, 실사용자 테스트는 하지 않았다. 국가별 실자료 수집 뒤 조건별 판정 가능한 범위를 실측하고, 임상 조건을 실제 제공 기능으로 공개하려면 별도 전문 검토가 남는다. 과거 수요 근거를 새로 수집한 것처럼 집계하지 않는다.
