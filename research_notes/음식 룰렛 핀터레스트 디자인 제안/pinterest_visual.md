# Pinterest 직접 시각 확인 범위

## Pinterest에서 실제로 어디까지 열어 보았는가?

### Takeaway
2026-11-04 비로그인 Pinterest 검색 1페이지와 개별 핀 2페이지를 브라우저에서 직접 열었다. 세 페이지 모두 중앙 로그인 모달이 나타나고 검색 페이지에서 Escape로도 닫히지 않아, 전체 디자인을 검수한 핀은 0개로 집계한다. 주변의 희미한 화면만으로 상세 시안이나 인기도를 단정하지 않는다.

### Cited Findings
- “food app ui design” 검색 페이지는 결과 그리드를 렌더링했지만 중앙에 “Pinterest에 오신 것을 환영합니다 / …로그인하세요” 모달이 나타났다. 모달에 닫기 버튼은 노출되지 않았고 정상 Escape 입력에도 변화가 없었다. — [직접 연 검색 페이지](https://kr.pinterest.com/search/pins/?q=food%20app%20ui%20design)
- CRAVEAT 개별 핀의 페이지 제목은 “CRAVEAT-Food Delivery Dashboard”, 표시 출처는 Behance, 설명은 “UI/UX, Interaction Design, Product Design, Figma”였다. 숫자31과 댓글1개가 표시되었으나 숫자31이 정확히 무엇을 뜻하는지 검증하지 않았고 인기도 자료로 사용하지 않는다. 이미지 주요 영역은 로그인 모달로 가렸다. — [CRAVEAT 핀](https://ph.pinterest.com/pin/craveatfood-delivery-dashboard-behance--684124999681190978/)
- Revolut 핀의 브라우저 제목은 “Revolut icon app | Banking app transaction details, Transaction history ui, User dashboard”, 본문 제목은 “모바일 앱”, 표시 출처는 Dribbble이었다. 이 페이지도 로그인 모달이 전면에 나타났다. — [Revolut 핀](https://kr.pinterest.com/pin/559220478736788524/)

### Inferences
- 현재 환경에서는 로그인하지 않은 직접 Pinterest 조사만으로 10개 디자인의 충분한 시각 검수를 완료할 수 없다.
- 검색·핀 페이지의 제목과 게시자/원출처 도메인은 제한적으로 확인됐지만, 이는 “요즘 인기”나 최신 발행일을 뜻하지 않는다.
- 인기도 순위, 최신 트렌드 통계, 원저작자 확인, 10개 핀의 완전한 시각 조사 대신 보충 원출처의 실제 화면을 관찰하고 Pinterest의 접근 한계를 밝히는 편이 정확하다.

### Gaps
- 검색 주제 확대 및 12~20개 핀 시각 확인은 로그인 모달 때문에 수행하지 못했다.
- 원문 이미지를 우회 다운로드하거나 로그인 모달을 DOM에서 제거하지 않았다. 가입·로그인·저장·좋아요·팔로우·계정 변경을 하지 않았다.
- 원래 사용자 탭은 건드리지 않았다. 연구용 독립 IAB browser3/tab1에서만 접근했다.
- 증거 스크린샷: `pinterest-login-limitation.png` (Revolut 개별 핀의 실제 로그인 모달, 캡처 시각11-04). 시안의 대리 이미지가 아닌 접근 한계 기록이다.

## 검색 엔진의 공개 Pinterest 자료는 보충이 되었는가?

### Takeaway
웹 검색 3주제에서 일부 핀의 존재는 확인했으나 검색 결과는 Pinterest 도움말·정책·가이드 문서에 크게 치우쳤다. 별도 이미지 검색3주제는 결과가 없었다.

### Cited Findings
- 직접 핀 링크가 검색된 사례는 CRAVEAT(위), “Minimalist Health Platform App Icon in Light Blue”, “Dashboard for a Fitness App ✦ BeRun in 2025”, “UX Case Study”였다. CRAVEAT 외 3개는 본 연구자 범위에서 개별 페이지를 직접 열거나 이미지를 확인하지 않았다. — [Health icon 존재만 확인](https://uk.pinterest.com/pin/minsundheds-platform-app-icon-light-blue--176062666676361940/), [BeRun 존재만 확인](https://ph.pinterest.com/pin/624874517082807169/), [UX Case Study 존재만 확인](https://in.pinterest.com/pin/ux-case-study--535083999494884535/)

### Inferences
- 검색 결과 제목의 “2025” 및 검색 엔진의 크롤링 시점은 디자인 최초 발행일이나 요즘의 인기도로 사용할 수 없다.
- 보충 디자인 사례를 제시할 때 “Pinterest 전수조사 결과” 또는 “Pinterest 인기10위”라고 쓰면 안 된다.

### Gaps
- 검색어: `site:pinterest.com/pin food recipe app ui design`, `site:pinterest.com/pin travel mobile app minimal design`, `site:pinterest.com/pin wellness app minimalist UI design`.
- 이미지 검색어: `site:pinterest.com recipe app ui design`, `site:pinterest.com travel app UI design`, `site:pinterest.com minimalist wellness app design`. 모두 결과 없음.
- 이미지검색 썸네일이나 완전한 핀 디자인 파일을 확보하지 못했다.

## BiteTrip 제안 작성에 적용할 기준은 무엇인가?

### Takeaway
Pinterest에서 충분히 읽지 못한 시안을 추천 근거로 가정하지 않는다. 최종 10개 방향은 접근 가능한 원출처의 실제 시각 자료와 명확히 구분된 자체 제안으로 구성해야 한다.

### Cited Findings
- 직접 접근한 두 개별 핀은 각각 Behance와 Dribbble 출처 도메인을 표시했다. 원저작자·발행일·원본 작품 URL은 로그인 모달 상태에서 확인하지 못했다. — [CRAVEAT](https://ph.pinterest.com/pin/craveatfood-delivery-dashboard-behance--684124999681190978/), [Revolut](https://kr.pinterest.com/pin/559220478736788524/)

### Inferences
- “신뢰감”은 색채 취향만 아니라 음식 이름 가독성, 충분한 여백, 조건 적용 상태, 미확인 정보의 구별로 설계해야 한다.
- BiteTrip에 실제 음식 사진 라이브러리가 없으므로 모든 음식을 고해상도 사진으로 채우는 제안은 별도 제작·라이선스 비용과 대체 화면이 필요하다.
- 현재 앱이 확인하지 못한 식이 조건에 녹색 체크·Safe·Verified 같은 보장을 붙이는 시각 표현은 부적절하다.
- 각 방향에 출처, 실제 관찰한 시각 특징, BiteTrip 적용안, 구현 부담을 분리해 제시할 것을 권한다.

### Gaps
- 이 조사자는 앱 UI 코드를 변경하지 않았다.
- Pinterest 자체의 최신 앱디자인 인기 통계는 확보하지 못했다.

