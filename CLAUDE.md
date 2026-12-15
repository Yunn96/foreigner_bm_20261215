@AGENTS.md

# Claude 전용 메모

- 역할은 **검토와 전략**이다(위 역할 분담 참고). 조사 설계와 자료조사는 Codex가 맡는다.
- 작업을 시작할 때 [STATUS.md](STATUS.md)의 일정과 인계 메모를 먼저 읽는다.
- **접근 제약 (2026-09-27 확인):**
  - Reddit은 curl, WebFetch, WebSearch가 모두 막혀 있다. Reddit 근거는 `확인 불가`로 두고 Codex나 사용자에게 넘긴다.
  - Tripadvisor는 403을 반환하고, Los Viajeros는 로그인 차단 페이지로 넘어간다. 검색 결과로 게시글 존재만 확인할 수 있다.
  - 인터넷 아카이브에 사본이 있으면 원문을 볼 수 있다: `https://archive.org/wayback/available?url=<URL>`
- **Discourse 포럼**(Routard 등)은 `<스레드 URL>.json`으로 전체 게시글과 작성일을 받을 수 있다.

## Claude Code hook (2026-10-05 설정)

`.claude/settings.json`의 hook은 규칙을 대신하지 않는다. 최신 상태를 놓치거나 명확히 남의 파일을 고치는 실수만 줄인다.

- **세션 시작·재개·clear·압축 후:** STATUS.md의 '현재 상태' 절, 열린 작업, 최근 인계 제목을 짧게 보여 준다. 요약이므로 판단 전에 STATUS.md 마지막 인계를 직접 읽는다.
- **Edit·Write·NotebookEdit:** Codex 조사 원본(`research/NN_*`, `platforms.md`) 편집을 막는다. `sources.md`는 검증 메모 예외 규칙을 경고로 붙인다. 2026-10-11 식이 외 원문·보관 파일은 삭제됐으며 hook에 남은 옛 경로 보호 패턴은 해당 파일의 존재나 복원 필요를 뜻하지 않는다. 이번 문서 정리에서는 hook 동작을 바꾸지 않았다. 담당 규칙 변경 시 `.claude/hooks/guard_edits.py`도 검토한다.
- **TDD guard (2026-10-07 플러그인으로 이전):** `tdd-kit@yunn96-local` 플러그인이 맡는다. 이 프로젝트에만 설치했다(`.claude/settings.json`의 `enabledPlugins`). 원본은 `~/claude-plugins/plugins/tdd-kit/`에 있다. Edit·Write로 테스트 파일 없는 JS/TS 구현 파일(`.js .jsx .ts .tsx .mjs .cjs .mts .cts`)을 쓰려 하면 막으니 테스트를 먼저 쓴다. 판정 규칙은 플러그인 README에 있다. 단위 테스트 스킬은 `tdd-kit:unit-test-writer`다. hook은 Claude Code에만 적용되며 Codex의 구현은 검사하지 않는다. 플러그인만 끄려면 `claude plugin disable tdd-kit@yunn96-local --scope project`.
- Bash·스크립트로 하는 수정은 hook이 검사하지 않는다. 막힌 파일을 그런 방법으로 우회해서 고치지 않는다.
- 사용자가 막힌 파일의 수정을 명시적으로 요청하면, 막혔다고 알리고 아래 끄는 방법을 안내해 사용자가 정하게 한다.
- **끄는 법:** 한 번만 끄려면 `claude --settings '{"disableAllHooks": true}'`로 시작한다. 이 프로젝트에서 계속 끄려면 `.claude/settings.json`에 `"disableAllHooks": true`를 넣거나 `hooks` 블록을 지운다. 목록은 `/hooks`에서 본다.
