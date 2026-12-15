# 재료 추가 기록의 독립 교차 확인

2026-11-05 · 고정 입력 SHA256 `2da852e5d5f38765c45bbde880c92daf2f21fa434df8aa27f82b6dfffb035d5a`

## 새 재료 기록의 구조가 일관되는가?

**요점.** 기존 58개 음식 범위의 551개 새 재료 진술을 구조적으로 확인했다. ID·구성 연결·필수 필드·출처 참조·포함 방식·대안 참조의 오류는 0개였다. 이는 원문 의미 정확도 검사가 아니다.

**확인 내용.** 모든 음식의 분류와 자동 후보 표시는 `peer_review.json`의 foods에 보존했다. 긴 재료 목록, 지역형 역할이면서 전역 typical인 행, 남은 접속 표현, 재료가 없는 경우를 재검토 후보로 표시했다.

**해석.** `salt and chilli chips` 같은 메뉴명 접속어를 기계적으로 분해하지 않는다. `red and green peppers`, `rabo de vaca o toro`는 남은 묶음 검토 후보이나 이 구조 신호만으로 원문 오류라 판정하지 않는다.

**공백.** 선정하지 않은 46개 음식은 이번에 독립 원문 재판독하지 않았다.

## 고위험 12개 범위의 추가 재료가 원문과 일치하는가?

**요점.** 과거 보류 6개·삼계탕·넓은 음식군/긴 재료 목록 5개를 골라 12개 음식 페이지를 직접 읽었다. 8개는 선정 범위의 분류가 지원됐고, 코르마·페퍼팟은 관계/지역 범위 명확화, 토로는 세 번역명 교정, 마아사는 재료 대응 미해결을 기록했다. 선정 검수이므로 전체 정확도 백분율로 쓰지 않는다.

| 음식 | 결과 | 근거 및 검토 범위 |
|---|---|---|
| Liangpi | source_confirmed | [Preparation; Types, lines 145–174](https://en.wikipedia.org/wiki/Liangpi) |
| Taco | source_confirmed | [Lead, lines 186–203](https://en.wikipedia.org/wiki/Taco) |
| Tlacoyo | source_confirmed | [Lead and Variations, lines 120–134](https://en.wikipedia.org/wiki/Tlacoyo) |
| Ají de gallina | source_confirmed | [Lead and infobox, lines 130–137](https://en.wikipedia.org/wiki/Aj%C3%AD_de_gallina) |
| Sándwich de miga | source_confirmed | [Lead, line 120](https://en.wikipedia.org/wiki/S%C3%A1ndwich_de_miga) |
| Maasa | needs_clarification | [Breakfast / Sweet foods, lines 213 and 222](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| Samgye-tang | source_confirmed | [Lead, line 140](https://en.wikipedia.org/wiki/Samgye-tang) |
| Cjarsons | source_confirmed | [Description, lines 124–125](https://en.wikipedia.org/wiki/Cjarsons) |
| Főzelék | source_confirmed | [Preparation, lines 132–133](https://en.wikipedia.org/wiki/F%C5%91zel%C3%A9k) |
| Korma | needs_clarification | [Lead; Preparation; In the United Kingdom, lines 165,181–182,213–214](https://en.wikipedia.org/wiki/Korma) |
| Ttoro | unsupported_translation | [Composition, lines 144–145 and three linked taxon pages](https://fr.wikipedia.org/wiki/Ttoro) |
| Jamaican pepperpot soup | needs_clarification | [Preparation, line 192](https://en.wikipedia.org/wiki/Jamaican_pepperpot_soup) |

**확인 내용.** 코르마의 견과류·코코넛은 영국형 설명에 속한다. 페퍼팟의 Scotch bonnet과 cayenne은 대안이다. 토로의 원어 재료는 확인되지만 현지 생물명을 한국 종명으로 단정한 번역은 교정 요청했다.

**해석.** 대안/지역형/선택 재료도 제외 선택에서는 보수적 보류 근거가 될 수 있으나, 모든 조리법의 필수 구성이라는 뜻은 아니다. 삼계탕의 메추라기는 현재 Wikipedia 문장과 대조한 결과이며 일반적인 식당 관행까지 입증한 것은 아니다.

**공백.** 페이지의 인용문헌 전체, 실제 식당 배합, 각 현지 종명의 공인 한국어명은 검증하지 않았다. 토로에 연결된 프랑스어 분류 페이지 3개는 직접 읽었고 한국어 동미리과 페이지는 접근 실패로 읽지 못했다.

## 교정과 앱 반영에 무엇을 넘겼는가?

**요점.** 원저자와 통합 담당자에게 코르마 4행·토로 3행·페퍼팟 2행의 구체 교정을 전달했다. 원저자 파일은 이 검수에서 수정하지 않았다.

**확인 내용.** 원어·언어·재료 ID는 보존하고 조리형 및 대안 관계를 더 명확히 한다. 연구용 작업 설명과 일러스트 제작 지시는 앱 화면에서 숨기되 연구 자료에는 보존하도록 UI를 수정했다.

**해석.** 9행은 전체 데이터 결함 수가 아니라 이 12개 선정 범위에서 교정/명확화를 요청한 행의 수다. 마아사는 추가 자료 전에는 모른다고 남기는 것이 정확한 상태다.

**공백.** 원저자 교정 반영 및 최종 JSON 재생성 후 실제 검증 결과는 별도 앱 인계에 기록한다.

원저자는 부모의 명시 지시에 따라 9개 진술을 현재 신규층에서 교정하고, 교정 전 바이트 원본을 `gap_review_before_peer_qc.json`, 전후 해시·처분을 `gap_review_peer_qc_receipt.json`에 보존했다. 이 검토자는 원저자 데이터를 수정하지 않았다.
