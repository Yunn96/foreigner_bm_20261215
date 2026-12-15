# Korean Diet Card (MVP)

식이 조건을 고르면 식당 직원에게 보여 줄 한국어 요청 카드를 만드는 정적 페이지다. 명세와 범위는 [specs/diet-card.md](../../specs/diet-card.md)에 있다.

## 실행

설치할 것이 없다. Node 18 이상과 Python 3만 있으면 된다.

```sh
npm test     # node --test, 단위 테스트
npm start    # http://localhost:5173 (ES 모듈이라 file://로는 열리지 않는다)
```

선택 상태는 주소에 남는다. 예: `?r=meat,egg&d=bibimbap&g=1`

## 구조

- `index.html`, `styles.css`: 페이지와 스타일. `staff-mode` 클래스가 카드만 크게 보여 준다.
- `src/*.js`: 모듈마다 같은 이름의 `*.test.js`가 있다. 역할은 명세 4절에 있다.

## 고칠 때

- 카드 문구는 `src/options.js`(조건·메뉴·직원 답)와 `src/card.js`(인사·요청 문장)에 있다. 문구를 바꾸면 `card.test.js`의 리터럴 기대값도 함께 바꾼다.
- Claude Code에서는 TDD hook이 테스트 파일 없는 `.js` 쓰기를 막는다. 새 모듈은 `이름.test.js`부터 만든다.
