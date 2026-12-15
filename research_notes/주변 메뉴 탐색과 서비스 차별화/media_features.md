# 사진·영상 인식과 저장 목록 가져오기 점검

2026-10-17 · Codex 조사 메모 · 공급 기능과 구현 범위만 점검. 실사용 성능 시험이나 새로운 수요 검증은 하지 않았다. 아래 웹 출처는 별도 표시가 없는 한 이 날짜에 원문을 직접 열었다. 게시·수정일이 없는 페이지의 열람일을 출시일로 바꾸지 않는다.

## 1. 우리 화면에 없는 것인가, 경쟁 서비스에도 없는 것인가?

### Takeaway

우리의 현재 화면에는 사진·영상 자동 인식이나 SNS 저장 목록 가져오기가 없다. 이전의 ‘현재 조건에 맞는 첫 형태’에도 포함되지 않았고, 이후 확장 아이디어였다. HappyCow·Chefi에 해당 기능이 전혀 없다고 확정할 근거는 확보하지 못했다.

### Cited Findings

- 기존 문서는 첫 형태를 음식명 선택으로 정리했고, 이름을 모르는 음식 자동 인식과 SNS 저장 목록 자동 수입은 그 버전으로 검증하지 못하는 경험이라고 명시한다. 따라서 이 둘을 이미 합의된 첫 구현 범위나 입증된 경쟁 공백으로 설명해서는 안 된다. — [기존 실행 가능성 보고서](</Users/jeongyun_shin/foreigner_bm/reports/세 기능의 무자본 실행 가능성.md>), [차별화 아이디어 기록](</Users/jeongyun_shin/foreigner_bm/research/12_accessibility_differentiation_ideas.md>)
- 현재 프로토타입의 화면 코드는 정해진 메뉴 3개와 비건/동행 선택, 언어 전환, 출처·가격, 직원용 질문과 복사, 같은 탭의 선택 복원을 처리한다. 메뉴 그림은 정적인 SVG이며 사진 입력·영상 입력·SNS 계정 연결·목록 수입 흐름이 없다. — [현재 app.js](</Users/jeongyun_shin/.codex/worktrees/meal-together-mobile/foreigner_bm/mvp/meal-together/app.js>)
- HappyCow의 공식 모바일 소개는 지도·식당 필터·리뷰·번역·장소 저장·주변 새 장소 알림 등을 설명한다. 이 페이지에서 음식 사진/영상 인식 또는 Instagram/TikTok 저장함 수입 제공은 확인하지 못했다. 공식 소개의 침묵은 기능 부재의 증명이 아니다. 게시·수정일 미표시. — [Mobile Edition Vegetarian Restaurant Guide — HappyCow](https://www.happycow.net/mobile)
- Chefi 공식 홈페이지는 주변 지도, 음식명/식당명 검색, 식이 필터, 개별 메뉴 식이 태그, 메뉴·사진 열람을 설명한다. 이는 사용자가 음식 사진을 넣어 인식시키는 기능과 구별해야 한다. 확인한 홈페이지·FAQ에는 사진/영상 자동 인식이나 SNS 저장함 수입을 확인할 설명이 없었다. FAQ는 질문 제목만 추출되어 답변 내용 확인이 제한됐다. 게시·수정일 미표시. — [Discover Restaurants Near You — Chefi](https://chefi.biz/), [Chefi FAQ](https://chefi.biz/faq/)
- Chefi 약관 §9A는 식당 QR 코드가 디지털 메뉴와 식이 필터로 연결된다고 명시한다. QR 스캔은 소비자의 음식 사진 인식과 다른 기능이다. — [Chefi Terms §9A](https://chefi.biz/terms-condition/)

### Inferences

- 사용자에게는 먼저 ‘우리 화면에는 없고, 이전 표에서 확장 항목으로 제안한 것’이라고 답해야 한다. 별도로 시장 전체에 유사 기능이 있는지는 아래의 다른 제품과 비교한다.
- 기능 유무 표의 HappyCow·Chefi 칸은 **공식 소개에서 확인 못 함**으로 써야 한다. ‘미제공’ 또는 ‘우리가 최초’로 바꾸지 않는다.

### Gaps

- HappyCow·Chefi 앱에 로그인해 모든 메뉴를 실기기로 시험하지 않았다. 지역·요금제·배포 버전에 따른 기능 차이는 미확인이다.
- 이 점검에서는 두 서비스의 소비자용 SNS 저장함 연동 API나 권한 화면을 확보하지 못했다. 기술적으로 불가능하다는 뜻은 아니다.
- Chefi 사업자 요금제 페이지의 검색 결과 본문에는 메뉴 업로드·자동 식이 태그가 노출됐지만, 직접 열었을 때는 ‘Loading pricing...’만 나왔다. 세부 본문은 **존재만 확인**이며 소비자 사진 인식이나 SNS 수입의 근거로 쓰지 않았다. — [Pricing & Plans for Restaurant Owners — Chefi](https://chefi.biz/plans/)

## 2. 이미 확인되는 유사 기능은 무엇이고, 서로 어떻게 다른가?

### Takeaway

사진에서 검색을 시작하는 기능, SNS 콘텐츠 한 건을 전달해 장소를 추출하는 기능, 지도에 저장한 목록을 가져오는 기능은 이미 공식 사례가 있다. 그러나 이 사례만으로 **Instagram/TikTok 계정의 저장함 전체를 자동 동기화한다**거나 **음식 영상의 실제 재료를 판독한다**고 말할 수는 없다.

### Cited Findings

| 사례 | 직접 확인한 공식 설명 | 입증하지 않는 것 |
|---|---|---|
| Google Lens | 카메라·이미지·스크린샷으로 검색하고 메뉴 글자를 번역한다. 현재 제품 소개, 게시·수정일 미표시. | 특정 한국 식당의 실제 소스·육수 또는 식이 적합성 확인. — [Lens](https://search.google/ways-to-search/lens/) |
| Google Lens의 음식 사례 | Google은 음식 사진에 ‘near me’를 추가해 주변 판매 식당을 찾는 사용법을 설명했다. 2023-06-14 게시. 별도 2022-11-17 출시 설명은 당시 미국·영어 범위를 명시했다. | 현재 한국에서 모든 음식·언어에 동일한 결과가 나온다는 보장. — [8 ways Google Lens can help make your life easier](https://blog.google/products-and-platforms/devices/google-lens/google-lens-features/), [Two new ways Google can help you plan your holiday meals](https://blog.google/products-and-platforms/products/search/searching-for-holiday-meals/) |
| Mapstr | Instagram Reel/Carousel 또는 TikTok 영상에서 공유 버튼으로 Mapstr에 보내면 콘텐츠의 장소를 찾아 지도에 추가한다고 안내한다. Google Maps 목록 공유와 Takeout 파일 수입도 별도로 설명한다. FAQ 게시·수정일 미표시. | SNS 계정의 저장함 전체 자동 수입, 영상 프레임·자막·본문 중 무엇을 처리하는지, 음식 재료 판독. — [Mapstr FAQ](https://en.mapstr.com/faq) |
| Mindtrip | 사업자용 Start Anywhere 안내는 YouTube·Instagram·TikTok·스크린샷·사진 등에서 여행 계획을 시작하는 흐름을 설명한다. 관리 도구에 콘텐츠를 넣어 추천을 추출하는 Magic Link를 만든 뒤 원래 콘텐츠에 붙이는 방식이다. 게시·수정일 미표시. | 소비자가 SNS 저장함 전체를 한 번에 동기화하는 기능 또는 영상 속 음식의 실제 레시피 판독. — [Mindtrip Best Practices — Start Anywhere](https://resources.mindtrip.ai/business/dmo-playbook/best-practices) |

표의 출처는 모두 원문을 직접 열었다. Google의 과거 출시 범위를 현재 한국 제공 범위로 확대하지 않는다. Mapstr FAQ의 관련 구간은 Instagram/TikTok 장소 가져오기, Google Maps 목록 가져오기, 다른 앱·파일의 주소 목록 가져오기이다.

### Inferences

- 요구사항을 네 단계로 나누어야 한다: **사진 한 장의 음식 후보 찾기 → SNS 링크 한 건에서 음식/장소 추출 → 내 서비스 안에 저장 → 외부 계정 저장함 전체 동기화**. 앞 단계의 존재는 뒤 단계 구현 가능성의 근거가 아니다.
- 사진·영상이라는 입력 형식 자체는 지속적인 차별점으로 보기 어렵다. 사용자에게 음식명을 고르게 할지, 사진을 넣게 할지는 진입 수고와 오류율을 비교할 문제다.
- 공식 Mapstr의 ‘콘텐츠 분석’을 컴퓨터 비전으로 영상의 모든 프레임을 이해하는 기능이라고 확장 해석하지 않는다. Mindtrip 사례도 여행 추천 추출과 음식의 원료 판독을 구분한다.

### Gaps

- 위 제품을 설치하거나 실제 한국 음식·한글/영어 SNS 콘텐츠로 성공률을 측정하지 않았다. 공급자의 기능 설명을 확인한 것이며 성능 검증이 아니다.
- Meta/TikTok의 저장함 전체 접근 권한·공식 API·수입 파일 규격은 이 좁은 조사에서 검토하지 않았다. **API가 없다**, **계정 전체 수입은 불가능하다**, **연동 비용은 0원이다**라고 결론 내리지 않는다.
- Mindtrip 현재 홈페이지도 직접 열었지만 추출된 본문에서 Start Anywhere 설명을 찾지 못해, 구체적 흐름이 명시된 공식 사업자 안내를 사용했다. 소비자 앱 전체의 현재 입력 지원을 대체하는 근거는 아니다. — [Mindtrip 홈페이지](https://mindtrip.ai/)

## 3. 이 프로젝트의 실행 범위와 차별화에 주는 의미는?

### Takeaway

사진·영상 인식을 추가하지 않아도 ‘먹고 싶은 한식 → 해당 지역의 실제 업소 메뉴 → 나와 동행의 서로 다른 선택 → 남은 확인 문장’의 가치를 시험할 수 있다. 인식 기능을 붙이더라도 음식의 이름 후보를 찾는 보조 단계로 한정하고, 실제 업소 메뉴 근거와 분리해야 한다.

### Cited Findings

- 프로젝트의 기존 조사에서도 일반 사진·레시피를 실제 업소의 숨은 재료나 조리 조건을 확정하는 근거로 쓰지 않도록 구분했다. — [차별화 아이디어 기록](</Users/jeongyun_shin/foreigner_bm/research/12_accessibility_differentiation_ideas.md>)
- Chefi는 개별 메뉴 식이 태그를 제공한다고 설명하지만, 자사 약관에서는 AI 기능의 정확성·완전성을 보장하지 않으며 식이 제한 등 중요한 결정에 AI 정보만 의존하지 말라고 명시한다. 기능 제공과 실제 적합성 보증은 서로 다른 주장이다. — [Chefi 소개](https://chefi.biz/), [Chefi Terms §9](https://chefi.biz/terms-condition/)
- 현재 비밥 화면도 소고기 포함, 업소의 비건 표시, 남은 소스·육수·반찬 질문을 분리한다. 메뉴 사진을 인식하지 않아도 두 사람의 실제 메뉴 후보를 연결하는 흐름은 이미 시험 가능하다. — [프로토타입 화면 코드](</Users/jeongyun_shin/.codex/worktrees/meal-together-mobile/foreigner_bm/mvp/meal-together/app.js>)

### Inferences

- 가장 작은 제안: 음식명/간단한 그림으로 선택하고 직접 정리한 메뉴에 연결한다. 사용자가 SNS에서 보았다는 맥락을 남기고 싶다면 선택적인 원문 링크 메모를 검토한다. 이것은 자동 가져오기가 아니다.
- 이미지 입력의 가치가 필요하면 다음 단계에서 **사진 한 장 → 음식명 후보 → 사용자가 확인 → 확보된 업소 메뉴 검색**으로 제한할 수 있다. 이는 설계 제안이며 42시간 안의 구현·비용이 검증된 약속이 아니다.
- 자동 영상 처리와 SNS 저장함 전체 연동은 현재의 메뉴 근거·주변 목록 실험과 별도 과제로 두는 것이 1인 작업 범위를 지키기 쉽다. 공개된 다른 제품의 존재가 우리에게 제휴·API·인프라를 제공하는 것은 아니다.
- 차별화 가설은 ‘사진을 읽는 AI’보다 **같은 식당의 실제 메뉴 두 개를, 근거와 남은 질문까지 묶어 주문 선택에 이르게 하는 일관된 흐름**에 둘 수 있다. 이 가설은 기존 지도/AI 검색과 비교해 실제로 선택 시간을 줄이고 결정 품질을 높이는지 검증해야 한다.

### Gaps

- 음식명 선택보다 사진 입력을 실제 여행자가 더 원하는지, 그 편의가 인식 오류와 비용을 상쇄하는지는 검증하지 않았다.
- GPS를 켠 동안 주변 목록을 만드는 기술·비용과 GPT/지도앱 전반의 비교는 별도 조사 담당 범위다. 이 메모는 그 판단을 대신하지 않는다.
