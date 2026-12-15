# 유럽·서아시아 음식 정확성 재검토

2026-10-30 · Asia/Seoul · 1,083개 기준 데이터 중 `primary_collection_region == 유럽·서아시아`인 **394개 전부**를 대상으로 했다. 음식 추가나 원본 수정 없이 [europe_audit.json](europe_audit.json)에 원래 주장 옆의 검토 결과와 제안을 저장했다.

394개 중 **384개는 새로 연 Wikipedia 본문의 의미를 대조했고, 10개는 접근 실패로 재확인을 보류**했다. 기존 국가 연결 495개, 재료 주장 2,378개, 기존 FALSE 평가 959개에 각각 빠짐없이 검토 행을 만들었다. 이는 Wikipedia와 수집 데이터의 일치 검토이며, Wikipedia 밖의 독립적인 사실 검증이나 실제 식당 적합성 확인이 아니다.

## 실제 읽은 범위

원본이 연결한 서로 다른 주요 URL 333개와 보조 URL 2개를 모두 시도했다. 추가로 Bratkartoffeln 독일어 문서, Turkish cuisine, Hünkârbeğendi 터키어 문서 3개를 읽어 국가/이름 연결을 점검했다. 총 338개 URL 중 328개는 본문을 읽었고 10개는 접근 불가였다. 이 중 원본 연결 URL만 보면 본문 325개, 접근 불가 10개다.

각 문서의 정보상자·서두·해당 음식 항목·필요한 구성/변형/지역 절을 표적 대조했다. 모든 각주와 외부 인용 자료 또는 모든 문서의 전체 내용을 정독했다는 뜻은 아니다. 공유 국가 요리 문서는 한 문서를 열고 기록별 명명 항목을 따로 읽었다. 예를 들어 Greek cuisine의 Soups/Dishes, Polish cuisine의 Soups/Salads, Ukrainian cuisine의 문화유산·수프·샐러드·디저트, Georgian cuisine의 지역별 음식 항목을 대조했다. 검색 결과 스니펫, 카테고리 일치, 단순 키워드 존재만으로 `supported`를 부여하지 않았다.

`source_observations`의 `actual_read_scope`와 `evidence`의 `locator`에 실제 대조 범위를 남겼다. 표시된 oldid를 직접 본 경우만 `actual_observed_revision`을 기록했고, 그렇지 않은 경우는 null이다. 이번 본문과 예전 수집 시점의 revision을 비교하지 않았으므로 발견한 차이를 과거 추출 오류 또는 문서 변경으로 단정하지 않는다.

## 주장별 결과

| 대상 | supported | corrected | unclear | unsupported | unavailable | 합계 |
|---|---:|---:|---:|---:|---:|---:|
| 음식 정체성 | 383 | 1 | 0 | 0 | 10 | 394 |
| 원래 국가 연결 | 481 | 3 | 1 | 0 | 10 | 495 |
| 원래 재료 주장 | 2,318 | 4 | 1 | 2 | 53 | 2,378 |

`unsupported`는 **이번에 읽은 현재 Wikipedia 근거가 해당 주장에 충분하지 않다**는 뜻이다. 실제 음식에 그 재료를 쓰지 않는다는 반증이 아니다. `unavailable`도 원본 오류 판정이 아니라 재확인 보류다. `core`는 이름과 `composition_scope`로 한정한 기재 구성의 중심이며, 세상의 모든 레시피에서 반드시 쓰인다는 뜻이 아니다.

| 음식/ID | 관찰과 제안 |
|---|---|
| Spanakopita · WP_D072 | 넓은 Savory spinach pie 문서에 그리스 spanakopita, 보스니아 zeljanica, 터키 börek가 함께 있다. 이름/범위를 그리스형으로 명료화하고 TR·BA 연결은 `related_named_variant`로 수정한다. 같은 음식의 직접 국가 연결로 합산하지 않는다. [해당 문서](https://en.wikipedia.org/wiki/Spanakopita) |
| Galaktoboureko · WP_D355 | 터키의 Laz böreği/Paponi는 muhallebi·옥수수가루·후추 구성을 가진 명명 변형이다. TR은 `related_named_variant`로 수정하고 그리스 semolina custard형과 배합을 구분한다. [해당 문서](https://en.wikipedia.org/wiki/Galaktoboureko) |
| Clafoutis · WP_D059 | 정보상자는 double cream을 주요 재료로 제시하지만 본문 배합·곁들임 설명과 핵심성의 범위가 맞물리지 않는다. 이 주장은 `unclear`로 남기고 해당 원료에만 의존하는 E004 FALSE를 UNKNOWN으로 낮추도록 제안한다. 달걀에 기반한 별도 평가는 유지한다. [해당 문서](https://en.wikipedia.org/wiki/Clafoutis) |
| Avgolemono soup · WP_D075 | 수프 조리 본문은 보통 전란, 일부 노른자만 사용을 구별한다. 일반 수프 레코드의 `egg yolk`를 `egg`로 명료화하고 노른자만 쓰는 경우를 변형으로 남긴다. [해당 문서](https://en.wikipedia.org/wiki/Avgolemono) |
| Pierogi · WP_D077 | 반죽의 달걀은 sometimes에 해당하므로 `typical`을 `optional`로 수정 제안한다. 반죽의 미기재 하위 재료를 새로 추론하지 않는다. [해당 문서](https://en.wikipedia.org/wiki/Pierogi) |
| Caprese salad · WP_D755 | 본문은 이탈리아에서 식초를 생략하는 제공을 구별한다. balsamic vinegar를 국제적 변형 범위의 `variant_only`로 좁힌다. [해당 문서](https://en.wikipedia.org/wiki/Caprese_salad) |
| Tabbouleh · WP_D093 | 기록된 pomegranate seeds 변형은 이번에 읽은 구성·변형 본문에서 찾지 못했다. 해당 주장만 근거 부족으로 보류한다. [해당 문서](https://en.wikipedia.org/wiki/Tabbouleh) |
| Bacalao al pil pil · WP_D777 | 현재 서두·Preparation에서는 대구·마늘·올리브유와 조리를 확인했지만 chilli 선택 재료 문구는 찾지 못했다. 해당 주장만 근거 부족으로 보류한다. [해당 문서](https://en.wikipedia.org/wiki/Bacalao_al_pil_pil) |
| Stifado · WP_D875 | 본문이 열거한 meat 선택군에는 육상 동물뿐 아니라 달팽이·문어가 있다. 원료명을 육상 포유동물 고기로 정규화하지 않고 동물성 살의 대안군으로 명료화한다. [Greek cuisine, Dishes](https://en.wikipedia.org/wiki/Greek_cuisine#Dishes) |
| Hünkârbeğendi · WP_D394 | 영문·터키어 본문은 오스만 음식권을 명시한다. 현재 읽은 본문만으로 현대 TR의 동일 음식 연결을 확정하지 않아 `unclear`로 남긴다. Turkish cuisine의 관련 kebab 항목이나 문서 카테고리를 동일성 증거로 대신 쓰지 않았다. [영문](https://en.wikipedia.org/wiki/H%C3%BCnk%C3%A2rbe%C4%9Fendi), [터키어](https://tr.wikipedia.org/wiki/H%C3%BCnk%C3%A2rbe%C4%9Fendi) |

추가 범위 메모는 오류와 구별했다. Polenta의 cornmeal은 현대 옥수수 구성, Gazpacho의 토마토·오이는 현대 붉은 구성, Yabchanka의 흰자는 사과 무스 구성에 한정한다. 다른 변형의 존재만으로 이 기재 구성의 core를 부정하지 않는다. Pumpernickel은 전통 사워도 스타터에 관한 문서 내부 서술 차이를 남겼다. Tzatziki/cacık/mast o khiar는 문서의 별칭·지역형 연결을 유지하되 국가별 배합을 합치지 않는다. Cabbage soup의 국가별 이름, Yayla çorbası의 이란 국가 연결과 터키형 구성을 구분한다. [Polenta](https://en.wikipedia.org/wiki/Polenta), [Gazpacho](https://en.wikipedia.org/wiki/Gazpacho), [Yabchanka](https://en.wikipedia.org/wiki/Yabchanka), [Pumpernickel](https://en.wikipedia.org/wiki/Pumpernickel), [Tzatziki](https://en.wikipedia.org/wiki/Tzatziki)

## 기존 FALSE 평가

| 검토 결정 | 개수 | 의미 |
|---|---:|---|
| retain | 949 | 새로 확인한 명시 core와 기존 고정 참조 프로필의 제외 범위가 직접 대응 |
| downgrade_to_unknown | 1 | Clafoutis의 double cream 핵심성 불명확으로 WP_C059_E004 근거 부족 |
| not_reassessed | 9 | 원문 접근 실패로 근거 재확인 보류 |
| 합계 | 959 | 원본 FALSE 전부에 별도 결정 행 존재 |

원본 `reference_profile_id`와 accepted finding을 유지하며, 확인한 `matched_ingredient_assertion_ids`를 각 행에 적었다. 1·2·3차 참조 프로필의 제외 범위 차이도 보존했다. 예컨대 2차 A001의 명시 유제품 범위를 3차 A001의 milk/colostrum 범위로 똑같이 취급하지 않았다. optional·typical·variant_only 또는 미기재 복합 성분을 새로운 core 근거로 사용하지 않았다. 분류 staging은 평가의 근거로 사용하지 않았다. 이 결과는 119개 옵션 전체의 실제 지원이나 임상·인증·업소 적합성을 승인하지 않으며 TRUE는 만들지 않았다.

## 접근 불가

다음 10개 음식은 행을 유지하고 국가·재료·정체성 확인을 보류했다. 429 응답을 우회하려고 다른 UA·호스트·TLS 설정을 사용하지 않았다.

| 음식 | 원본 URL | 실패 |
|---|---|---|
| WP_D744 Pasta e fagioli | [문서](https://en.wikipedia.org/wiki/Pasta_e_fagioli) | 429 |
| WP_D745 Pasta e ceci | [문서](https://en.wikipedia.org/wiki/Pasta_e_ceci) | 429 |
| WP_D746 Acquacotta | [문서](https://en.wikipedia.org/wiki/Acquacotta) | 429 |
| WP_D747 Ciceri e tria | [문서](https://en.wikipedia.org/wiki/Ciceri_e_tria) | 429 |
| WP_D748 Frico | [문서](https://en.wikipedia.org/wiki/Frico) | 429 |
| WP_D749 Panelle | [문서](https://en.wikipedia.org/wiki/Panelle) | 429 |
| WP_D752 Cappon magro | [문서](https://en.wikipedia.org/wiki/Cappon_magro) | 429 |
| WP_D753 Castagnaccio | [문서](https://en.wikipedia.org/wiki/Castagnaccio) | 429 |
| WP_D754 Zeppole | [문서](https://en.wikipedia.org/wiki/Zeppole) | 429 |
| WP_D848 Kaszanka | [문서](https://en.wikipedia.org/wiki/Kaszanka) | 원문 도구 UnexpectedStatusCode |

## 재료 옵션 분류 준비

2,378개 원료 주장 모두에 원본 영문/한글명, 제안 정규명·기초 개념, 형태·부위, 역할, 넓은 탐색 그룹, 개념 해소 상태를 붙였다. 이는 **제안 상태의 편집·탐색 분류**이며 규칙 상속을 허용하지 않는다.

복수 대안은 하나의 원료로 강제 합치거나 분해하지 않았다. `flour`와 `wheat flour`, `cornflour`와 명시 전분, 일반 shellfish와 갑각류/연체동물, 이름만 있는 반죽·소스의 하위 성분을 구별한다. `pach-baqala beans`처럼 종을 함부로 고정할 수 없는 이름은 검토 필요로 남긴다. 담금용 milk, 곁들임의 fish/chicken, 고명과 주재료도 같은 역할로 자동 합치지 않는다. 예를 들어 Bacalhau à Gomes de Sá의 우유는 대구를 담그는 조리 매체로 기록하며 잔류량을 추정하지 않는다. 공통 정규화 설계는 다른 지역 staging과 함께 후속 편집 검토가 필요하다.

## 검증

[europe_validation.json](europe_validation.json)에 구조 검증 결과를 남겼다. 394개 정확한 분할, 495개 원래 국가 연결, 2,378개 원래 원료 ID, 959개 FALSE 평가 ID의 누락·중복이 없고 근거/관찰 참조도 연결된다. 접근 불가 수와 실제 본문 대조 수를 구별했으며 원본 food_catalog의 SHA-256이 변하지 않았음을 확인했다. 원본 데이터·기존 보고서·STATUS·앱 코드·서버는 수정하지 않았다.
