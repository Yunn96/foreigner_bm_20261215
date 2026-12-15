# 주변 식당 반경 검색용 좌표 — 2026-10-18

기존 메뉴 프로토타입의 위치 검색을 위해 비밥과 확장 식당 6곳의 주소에 연결된 공개 지도 핀을 확보했다. 신규 식당 추천이나 메뉴 성분 재검증은 아니다.

## 자료와 범위

- [좌표와 원문 필드](../research_notes/주변식당_좌표/venue_location_evidence.json): 7개 업소, 수동 지역 선택용 역 대표점 2개.
- [주소 대조·출처·접근 실패 기록](../research_notes/주변식당_좌표/coordinate_notes.md): 뽈레 공개 업소 페이지 6곳, Restaurant Guru의 연남그곳 페이지 1곳, Wikidata 역 항목 2곳.
- 구현은 기존 관리 작업 공간의 [meal-together](/Users/jeongyun_shin/.codex/worktrees/meal-together-mobile/foreigner_bm/mvp/meal-together/README.md)에 있다. 원자료를 `data/venue-locations.json`으로 보관하고 화면에서 변환한다.

지도 핀은 상호와 도로명·번지를 대조했다. 제공자가 정량 오차·좌표 수정일을 공개하지 않아 현장 실측·정확한 출입구 위치로 표시하지 않는다. 홍대입구역과 망원역 기준점도 특정 출구가 아닌 역 대표 위치다. 샐러마리는 현재 자료의 망원로55-3 핀을 사용했고 옛 주소를 혼합하지 않았다.

## 구현에 적용한 해석

식당 7곳의 공개 핀과 현재 기기의 위치 또는 사용자가 고른 역 대표점 사이의 직선거리를 브라우저에서 계산한다. 화면은 근사 거리로 표시하고 선택 반경의 실제 계산값으로 필터한다. 도보 경로·시간·전체 지역 식당 검색으로 표현하지 않는다. 좌표 없는 업소는 거리 결과에서 제외한다. 반경 안의 조건부·문의 전용 메뉴 상태도 유지한다.

위치는 `getCurrentPosition`으로 한 번만 요청하고, 반경 변경은 같은 위치를 기준으로 다시 계산한다. 기기 좌표·정확도·위치 시각을 웹 저장소나 앱 서버에 저장하지 않는다. 수동 기준점 ID와 반경, 메뉴 선택은 기존 탭 저장소에 보관할 수 있다. 위치 재조회 중 수동 지역을 고르면 늦게 들어온 기기 응답이 수동 선택을 덮지 못하게 한다.

브라우저 위치 API의 보안 연결·권한·시간 제한은 [MDN getCurrentPosition](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/getCurrentPosition), 권한 상태 조회는 [MDN Permissions.query](https://developer.mozilla.org/en-US/docs/Web/API/Permissions/query)의 공식 API 참고 문서를 확인했다. 최초 사용은 위치 버튼으로 허용 요청하며 이미 허용된 브라우저는 화면을 열 때 한 번 위치를 요청한다. 수동 지역을 저장한 경우에는 이를 유지한다. 실기기의 위치 성공 여부와 정확도는 별도 관찰 항목이다.

이는 공급 위치 근거이며 해외 이용자 수요 근거로 추가하지 않는다. 현재 메뉴·가격·영업·비건 적합성은 연구14·16의 미확인을 그대로 유지한다.
