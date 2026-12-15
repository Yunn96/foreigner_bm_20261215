# 웹·PWA 알림과 위치 기능의 무자본 실행 가능성

조사일: 2026-10-13. 담당: Codex 조사 보조. 범위: 기능 2의 예약 알림·현위치·지나갈 때 자동 알림, 네이티브 배포 조건. 아래 공식 원문의 해당 항목을 직접 읽었다. 공개 문서 확인만 했으며 계정 생성·로그인·서버 접속·배포·실기기 알림 실험은 하지 않았다. 문서의 기능 지원과 이 프로젝트에서의 작동 확인은 별개다. 수요 근거가 아닌 기술·공급 조건 자료다.

## 1. 앱을 닫은 상태에서도 저장한 음식의 예약 알림을 보낼 수 있는가?

### Takeaway

조건부로 가능하다. 사용자가 알림을 허용하고 구독한 웹앱에 서버가 예약 시각에 푸시를 보내는 방식이며, iPhone에서는 홈 화면 추가가 필요하다. 다만 현재 서버·HTTPS·단말 조건과 추가 요금 0원은 확인되지 않았다.

### Cited Findings

- **웹앱을 열지 않은 상태의 수신:** Push API는 웹앱이 전면에 있지 않거나 현재 로드되지 않았어도 서버 메시지를 받을 수 있다. 서비스 워커와 구독 정보가 필요하고, 수신 시 브라우저가 워커를 깨운다. 확인 범위: Push concepts and usage. [MDN Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)
- **실제 구성:** 브라우저가 발급한 구독 주소·암호화 키를 앱 서버에 전달하고, 서버가 VAPID 키로 서명·암호화해 브라우저의 푸시 서비스에 보낸다. 단말에 네트워크가 연결되면 전달된다. 서버 발송을 직접 구현할 수 있으며 `web-push` 같은 라이브러리 사용이 문서화돼 있다. 워커는 항상 실행되지 않으므로 웹 페이지의 타이머를 장기 예약 발송기로 볼 수 없다. 확인 범위: Service workers, Push, Permissions and restrictions. [MDN Offline and background operation](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation)
- **iPhone/iPad:** iOS/iPadOS 16.4 이상에서 홈 화면에 추가한 웹앱이 지원 대상이다. 사용자의 직접 동작에 응답해 알림 권한을 요청해야 하며, 허용 후 잠금 화면 등에 표시된다. Apple Developer Program 가입은 필요 없다. Focus 설정의 영향을 받는다. 확인 범위: Web Push for Web Apps added to the Home Screen, Focus support. [WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- **Android Chrome:** 일반 웹사이트의 알림 허용·차단을 지원한다. iOS의 홈 화면 추가 조건을 Android 전체의 필수 조건으로 옮기면 안 된다. Chrome의 비공개 탐색에서는 알림을 받을 수 없고, 장기간 방문하지 않은 사이트의 권한이 제거될 수 있다. 확인 범위: How notifications work, Android site permissions, Review removed notifications. [Google Chrome Help](https://support.google.com/chrome/answer/3220216?co=GENIE.Platform%3DAndroid&hl=en)
- **HTTPS:** 서비스 워커 등록은 보안 컨텍스트에서 이뤄져야 한다. 공개 원격 서비스는 유효한 HTTPS 구성이 필요하며, 단순 HTTP 서버가 있다는 것만으로 충족되지 않는다. 확인 범위: Why is my service worker failing to register? [MDN Using Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers)
- **Firebase 비용 구분:** FCM은 무료 제품이고 Spark는 결제 정보 없이 시작할 수 있다. 하지만 Cloud Functions 접근은 Blaze에 속하며, Blaze는 결제 계정을 연결한다. FCM이 무료라는 이유로 예약 실행·서버·데이터 저장까지 모두 무료라고 판단하면 안 된다. 확인 범위: 요금제 비교, No-cost products, Blaze, Cloud Billing accounts. [Firebase pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans)

### Inferences

- 추가 현금 0원 후보는 **이미 운영하는 서버에 구독 저장·예약 실행·발송을 두고 표준 Web Push를 사용하는 구성**이다. Firebase 같은 관리 서비스는 필수가 아니다. 이때 자체 운영하는 부분은 앱 서버이며, 브라우저 업체의 푸시 전달 서비스까지 직접 운영한다는 뜻은 아니다. [근거: MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation)
- 기능 2의 부분 실험으로는 “저장한 음식 + 사용자가 정한 방문 동네·식사 시각 → 예약 알림 → 해당 음식/메뉴 열기”가 적합하다. 장소는 사용자가 미리 지정한 조건이며 **실제 그 장소에 도착했는지 감지한 알림은 아니다**. 원래 바람인 지나갈 때 알림을 구현했다고 표현하지 않는다.
- 42시간 전체 예산에 넣는다면 알림만으로 시간을 모두 쓰지 않도록, 계획용 상한 예시를 **작동 가능성 확인 3시간, 저장·예약·변경·해지 연결 3시간, iOS/Android 수신·열기·거절/취소 검증 4시간 = 10시간**으로 둘 수 있다. 이는 실측 견적이 아닌 제안이다. 첫 3시간 안에 실제 기기에서 수신을 확인하지 못하면 다른 기능 일정까지 잡아먹는 상태로 확대하지 않는다.

### Gaps

- 기존 서버·도메인/HTTPS·트래픽·AI 도구의 현재 계약, 한도와 추가 과금 여부를 확인하지 않았다. 보유 자원을 재사용할 수 있음과 총비용이 무료임은 다르다.
- Android/iPhone 테스트 기기의 보유·대여 가능 여부, 잠금/절전/재부팅/오프라인 이후의 전달률·지연, 알림을 눌렀을 때의 이동은 미시험이다. 정확한 분·초 도착이나 모든 단말에서의 동작을 보장할 근거가 없다.
- 홈 화면 추가와 권한 요청을 여행자가 실제 완료할지는 기술 문서로 검증되지 않는다. FCM을 택했을 때의 전체 구성·실기기 호환도 이번 조사에서 검증하지 않았다.

## 2. 현재 위치 주변 검색과 이동 중 자동 알림은 같은 난이도인가?

### Takeaway

다르다. 웹을 열고 사용자가 현재 위치를 허용한 뒤 주변 메뉴를 찾는 기능은 구현 후보지만, 앱을 닫고 걸어갈 때 지속적으로 감지하는 신뢰성 있는 알림을 웹/PWA만으로 약속할 수 없다. 이 원형을 유지한다면 별도의 네이티브 검증 범위가 필요하다.

### Cited Findings

- **전면 위치 조회:** Geolocation API는 HTTPS와 사용자 권한을 전제로 현재 위치 조회 및 위치 변화 관찰을 제공한다. 브라우저는 GPS 등 사용 가능한 기능으로 좌표를 얻는다. 식당 좌표와 거리 비교를 위한 입력은 얻을 수 있지만 식당·메뉴 데이터 자체를 제공하는 API는 아니다. 확인 범위: Concepts and usage, Security considerations. [MDN Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)
- **웹의 백그라운드 한계:** Chrome 문서는 위치 API가 전면 탭에서만 실행되고 페이지가 백그라운드로 가면 위치 접근이 멈춘다고 설명한다. 문서 자체의 신규 권한 UI 안내는 데스크톱 Chrome 116 도입 맥락이므로 그 UI 설명을 모든 모바일에 일반화하지 않는다. MDN도 서비스 워커는 브라우저가 중단할 수 있고 주기적 백그라운드 동기화는 사용 빈도에 따라 드물거나 전혀 발생하지 않을 수 있다고 설명한다. 확인 범위: Background tab, Tab strip indicator 및 워커 수명·권한 제한. [Chrome for Developers](https://developer.chrome.com/blog/one-time-permissions), [MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation)
- **네이티브도 실시간 보장은 아님:** Android의 네이티브 Geofencing은 정밀 위치 권한, Android 10 이상 대상에서는 백그라운드 위치 권한이 필요하다. Android 8 이상 백그라운드에서는 반응이 수 분 간격이며, 문서는 평균 약 2~3분, 오랫동안 정지한 경우 최대 약 6분 지연 가능성을 설명한다. 확인 범위: Set up for geofence monitoring, Handle geofence transitions, Troubleshoot the geofence entrance event. [Android Developers](https://developer.android.com/develop/sensors-and-location/location/geofencing)

### Inferences

- **구분해 평가할 세 단계:** ① 사용자가 연 화면에서 “내 주변 보기”, ② 미리 선택한 동네·시간의 예약 푸시, ③ 화면이 꺼진 상태에서 실제 이동을 감지해 근처를 지나가면 자동 푸시. ①과 ②가 가능해도 ③을 검증한 것이 아니다. [위치 제약 근거](https://developer.chrome.com/blog/one-time-permissions), [푸시 동작 근거](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation)
- 푸시가 앱을 깨울 수 있다는 사실만으로 백그라운드 GPS 감시가 생기지 않는다. 서버는 최신 위치를 받지 못하면 현재 주변을 판단할 수 없다. 알려진 마지막 위치를 이용한 알림은 오래된 위치에 기반할 수 있으므로 “지나갈 때”와 동등하지 않다. [웹 배경 동작 근거](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation)
- **이번 조건의 판단:** ③을 원래 원하는 핵심으로 본다면 “무자본·2주·총 42시간에 세 기능 모두 구현 가능”이라고 답하기 어렵다. ①·②로 실험할지는 원형과의 차이를 공개하고 사용자가 선택해야 한다. 이를 정적 자료·일반 리마인더로 몰래 바꾸지 않는다.

### Gaps

- iOS 네이티브 위치 감지의 구체적인 권한·지역 감시 한도와 단말별 실측은 미조사다. Android의 지연 수치를 iOS 수치로 쓰면 안 된다.
- 현재 웹 문서에서 양 OS의 화면 꺼짐 상태 지속 GPS/신뢰성 있는 지오펜스를 제공한다는 근거는 확보하지 못했다. 이번 판단은 안정적인 제품 약속의 근거 부족이며 모든 특수 환경의 기술적 불가능을 증명한 것은 아니다.
- 위치 정확도·식당 거리 기준·도보 이동 속도·배터리·누락률을 실기기에서 확인하지 않았다.

## 3. 네이티브 공개 배포가 추가 현금 0원·2주에 맞는가?

### Takeaway

새 유료 개발자 계정으로 일반 앱스토어 공개 배포를 시작하는 경로는 추가 현금 0원 조건에 맞지 않는다. 특히 신규 Google Play 개인 계정은 테스트에만 연속 14일이 필요하므로 제작부터 공개 배포·검증까지 2주라는 범위와 충돌한다.

### Cited Findings

- **Apple:** 개발자 프로그램은 연 US$99이며 TestFlight와 배포 기능이 포함된다. 무료 계정으로 Xcode에서 본인 기기 시험은 가능하지만 이는 여행자들에게 일반 배포하는 경로와 다르다. 확인 범위: Explore benefits, Free account, Join the Apple Developer Program. [Apple Developer Program](https://developer.apple.com/programs/)
- **Google Play 비용:** 개발자 등록은 일회 US$25다. 확인 범위: Step 3 — Pay registration fee. [Get started with Play Console](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en)
- **Google Play 일정:** 2023-11-13 이후 생성한 개인 계정은 최소 12명의 테스터가 연속 14일 참여한 비공개 테스트 이후 프로덕션 접근을 신청한다. 신청 검토는 통상 7일 이하이지만 더 걸릴 수 있다. 이는 공개 배포 조건이며, 내부 테스트 자체의 14일 의무라고 확대하면 안 된다. 확인 범위: Overview, Testing tracks, Next steps after applying. [App testing requirements](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)

### Inferences

- 기존 유료 계정이 이미 있고 이번 작업 때문에 추가 지출이 없다면 현금 판단은 달라질 수 있지만, 이를 확인하지 않고 무료 네이티브 배포를 전제하지 않는다.
- 2주 실험에서는 웹 링크 배포가 앱스토어 등록 비용과 심사 일정을 피하는 후보다. 대신 **iOS 홈 화면 추가·알림 권한 허용이라는 사용자 작업, 실제 폰 검증 시간을 일정에 포함해야 한다**. [iOS 조건](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- 네이티브 개발을 택하면 위치 권한·알림·단말 차이 검증이 더해진다. 전체 세 기능과 식이 정보 검증을 포함한 42시간 안에 완료 가능하다는 실측 근거가 없으므로, 확정 가능 항목으로 잡지 않는다.
- 별도 선택은 **보유한 Android 한 기기에서 기능 2의 원형만 기술 시험**하는 것이다. 이는 근처 진입 감지·화면 꺼짐·알림 지연을 알아보는 좁은 실험이며, 세 기능을 완성해 일반 여행자에게 제공하는 실험과 다르다. 스토어 등록비를 이 기기 시험의 필수 비용으로 계산하지 않는다. 직접 설치 환경·기기 보유 여부와 실제 작업 시간은 따로 확인해야 한다. [Android 지오펜스의 기능·제약](https://developer.android.com/develop/sensors-and-location/location/geofencing)

### Gaps

- 사용자의 기존 Apple/Google 개발자 계정·국가별 현지 청구액·면제 자격은 미확인이다. US$ 가격을 임의 원화 환산하지 않았다.
- Google Play 외 Android 직접 배포, 제한적인 개발 기기 설치, 기업 배포 등은 별도 경로다. 이번 결과는 “모든 네이티브 테스트가 유료”라는 뜻이 아니며, 그 경로의 현재 제약·사용자 설치 부담을 확인하지 않고 대안으로 확정하지 않는다.
- Apple 심사 소요 기간과 실제 42시간 제작 가능성은 미검증이다. 기술문서 확인으로 구현·사용성·전달률 시험을 완료했다고 기록하지 않는다.
