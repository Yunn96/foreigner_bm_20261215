# BiteTrip 웜 페이퍼 음식 이미지 제작

2026-11-05 사용자 요청: 현재 수록된 모든 음식에 개별 이미지를 제작한다. 전체 대상은 83개국 문맥의 고유 음식 2,244개다. 모든 세계 음식 또는 모든 지역별 조리법을 포괄한다는 뜻은 아니다.

## 현재 제작물

**2026-11-10 완료: 83개국 문맥의 고유 음식 2,244/2,244개(100%) 개별 생성·시각 확인·로컬 앱 연결. 대기 0, 실패 0.** 사용자가 선택한 현재 이미지 도구(built-in imagegen)로 제작했다. 원본 PNG와 수정 전 이미지·수정 요청은 보존했다.

정확한 최신 생성·시각 확인·미완료 수량은 `manifest.json`의 `counts`와 개별 행에 있다. `prompts.json`의 행 수는 생성 이미지 수가 아니다. `status: pending`인 음식은 아직 그림이 없으며 기존 그림을 복제하거나 대체 이미지로 완료 처리하지 않는다.

실제 파일은 `../../../mvp/food-roulette/public/illustrations/warm-paper-v1/FOOD_ID.png`에 저장한다. 갤러리는 같은 폴더의 `index.html`이며 앱 서버에서 `/public/illustrations/warm-paper-v1/index.html`로 열 수 있다. 음식명·ID 검색과 생성/미완료 필터를 제공한다. 앱의 결과 원형과 음식 상세는 시각 확인을 통과한 그림만 사용한다.

## 제작과 확인 기준

사용자 선택은 B 웜 페이퍼다. 기존 비교 보드는 스타일 참고용이며, 음식 하나마다 built-in imagegen을 한 번씩 호출해 별도 PNG를 만든다. 사용자는 별도 과금 API로 전환하지 않고 현재 이미지 도구를 계속 쓰도록 선택했다. API 실행이나 자동 후속 예약은 없다.

부드러운 고아슈·미세 종이 질감·차분한 자연색·아이보리 식기를 사용하되 음식의 조리 형태와 실루엣을 살린다. 식기 없는 빵·과자·구이까지 같은 그릇으로 만들지 않는다. 배경은 투명하며 앱 원형 안에 완전한 음식이 들어가도록 여백을 둔다. 글자·로고·얼굴을 추가하지 않는다.

`visualReview: passed`는 음식 형태, 전체 프레이밍, 웜 페이퍼 분위기를 실제 이미지로 확인했다는 뜻이다. 재료 목록의 완전성·출처 원문 전수 검토·알레르기 안전성 또는 실제 식당 조리법을 보증하지 않는다. 선택 재료와 지역별 대안은 한 그림에 전부 넣지 않고 대표 조리형 하나를 고른다. 그림을 보고 원본 음식이나 식이 판정 데이터를 수정하지 않는다. 재료 공백 음식도 목록에는 포함되며 그 공백을 검증 완료로 바꾸지 않는다.

## 재개와 검증

프로젝트의 `mvp/food-roulette`에서 실행한다.

```sh
node scripts/food-art.mjs status
node scripts/food-art.mjs next 8
node scripts/food-art.mjs register FOOD_ID OBSERVED_GENERATED_PNG_PATH
node scripts/food-art.mjs register FOOD_ID OBSERVED_GENERATED_PNG_PATH pending GENERATION_RECEIPT_JSON
node scripts/food-art.mjs revise FOOD_ID OBSERVED_GENERATED_PNG_PATH EDIT_RECEIPT_JSON
node scripts/food-art.mjs review FOOD_ID
npm test
```

`next`는 아직 생성하지 않은 음식의 지시를 반환할 뿐 이미지 생성 API를 호출하지 않는다. `register`는 실제 imagegen 결과 경로를 받아 복사하며 기존 이미지를 덮어쓰지 않는다. 생성 원본 경로·PNG 해시·해상도·확인 범위를 제작대장에 기록한다. 원래 여섯 음식 데이터의 해시는 제작 시작 시 `inputHashes`에 동결했다. 첫 비빔밥은 일괄 지시 준비보다 먼저 생성했으므로 정확한 호출 지시를 `first-image-receipt.json`에도 보존한다.

출처를 더 확인해 생성 전에 조리 형태를 구체화할 때는 동결된 `prompts.json`을 바꾸지 않고 `FOOD_ID-generation-receipt.json`에 실제 전체 지시·출처·원래 지시 해시를 저장한다. 해당 영수증을 `register`의 마지막 인수로 넘기면 음식 ID·원래 지시 해시·투명 배경을 대조하고 실제 호출 지시 해시를 따로 기록한다. 재시도할 때 이 영수증이 있으면 그 지시를 사용한다. 생성 후 형태를 수정할 때는 `revise`로 기존 PNG를 `revisions/`에 보존하고 시각 확인을 다시 수행한다. 원본 재료·식이 판정 데이터와 이미지용 조리 형태 설명은 분리한다.

초기 앱 연결 때 111개 자동 검사 통과와 별도 5193 화면의 비빔밥 상세 원형 표시·갤러리 검색·생성 이미지 필터를 확인했다. 이는 당시 기록이며 최종 완료 검증과 구분한다.

최종 `validation.json`은 현재 실제 앱에서 합성하는 6개 입력으로 83개국·2,244개 음식 목록을 재구성한 뒤, 모든 음식과 개별 PNG·확인 완료 상태·앱 연결을 대조했다. 빠진 ID·알 수 없는 ID·동일 파일 해시 중복은 0개이며 모든 PNG 해시와 해상도가 제작대장과 일치한다. 보강 생성 요청 기록 1,072개와 보존된 수정 전 PNG의 해시를 검증했다. 동결 기본 프롬프트·스타일 참고·원본 음식/식이 입력 6파일은 그대로다. 최종 이미지 연결 자동검사 2개도 통과했다.

`alpha-validation.json`은 PNG를 수정하지 않고 투명도를 읽은 결과다. 2,244개 모두 알파 범위 0–255이며 네 모서리는 모두 0 또는 1/255다. 274개는 일부 모서리가 1/255(불투명도 약 0.392%)여서 엄격한 완전 0 검사에서는 예외로 남겼다. 모서리 검사는 모든 배경 픽셀의 완전 투명성을 보증하는 검사가 아니다.

최종 5193 갤러리에서 생성 2,244/전체 2,244·시각 확인 2,244, 마지막 음식 `WP9_OT_020`의 검색 결과와 이미지 항목, 미완료 필터의 빈 결과를 확인했다. 숨김 브라우저의 화면 크기 제약으로 새 최종 화면 캡처는 확보하지 못했으며, 이 확인은 접근성 화면 상태 기반이다. 이미지 자체는 생성 결과에서 개별 시각 확인했다.

프로젝트 루트에서 완료 검증을 다시 실행할 수 있다. 아래 명령은 PNG나 음식 데이터를 변경하지 않고 검증 보고서만 갱신한다.

```sh
node outputs/food-illustrations/warm-paper-v1/validate-completion.mjs
node outputs/food-illustrations/warm-paper-v1/validate-alpha.mjs
```
