#!/usr/bin/env python3
"""PreToolUse hook (Edit/Write/MultiEdit/NotebookEdit): Claude가 고치면 안 되는 파일의 명확한 편집 요청을 막는다.

담당 규칙은 AGENTS.md의 '폴더와 문서' 표를 따른다. 규칙이 바뀌면 아래 목록도 고친다.
- 막음: research/00_chatgpt_bm_조사.md(원문), Codex 조사 기록(research/NN_*), research/platforms.md
  보관 경로 archive/research/ 아래로 옮겨도 같은 파일로 보고 막는다(handoff/2026-10-08_cleanup_proposal.md 3.2-3).
- 경고만: research/sources.md (Claude가 검증 메모를 덧붙일 수 있는 예외가 있어 편집 내용을 판별하지 않는다)
- 통과: *.review.md, findings.md, bm/, specs/, STATUS.md, archive/의 나머지(색인·이력 문서), 프로젝트 밖 경로 등 나머지

검사 대상은 이 도구들의 입력 경로뿐이다. Bash·스크립트·다른 도구로 하는 수정이나 파일 이동은 검사하지 않는다.
hook 자체에 오류가 나면 막지 않고 통과시킨다(fail-open).
"""
import json
import os
import re
import sys
import unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.realpath(__file__))))

ORIGINAL = "research/00_chatgpt_bm_조사.md"
ARCHIVE = "archive/"
ORIGINALS = {ORIGINAL, ARCHIVE + ORIGINAL}
CODEX_FILES = {"research/platforms.md", ARCHIVE + "research/platforms.md"}
CODEX_RECORD = re.compile(r"(?:archive/)?research/\d{2}_[^/]+")
WARN_FILES = {"research/sources.md"}

TAG = "[foreigner_bm hook]"
DENY_ORIGINAL = (
    f"{TAG} {{path}}는 ChatGPT 대화 원문이라 수정하지 않는다(AGENTS.md). "
    "바뀐 판단은 findings.md나 bm/ 문서에 적는다. Bash·스크립트로 우회하지 않는다."
)
DENY_CODEX = (
    f"{TAG} {{path}}는 AGENTS.md상 Codex 담당 조사 원본이라 Claude가 직접 고치거나 만들지 않는다. "
    "고칠 점은 <대상 이름>.review.md나 STATUS.md 인계 메모에 적는다. "
    "사용자가 이 파일의 직접 수정을 명시적으로 요청했다면, hook 때문에 막혔다고 알리고 끄는 방법(CLAUDE.md)을 안내해 사용자가 정하게 한다. "
    "Bash·스크립트로 우회하지 않는다."
)
WARN_SOURCES = (
    f"{TAG} research/sources.md는 Codex 담당 근거 대장이다. Claude는 원문을 교차 확인한 결과를 해당 행의 검증 메모에 덧붙이는 것만 할 수 있다. "
    "번호·요약·검증 상태 변경, 행 추가·삭제, 집계 수정은 하지 말고 STATUS.md 인계 메모로 넘긴다. "
    "이번 편집이 이 범위를 넘었다면 되돌리고 사용자에게 알린다."
)


def norm(path):
    """macOS의 NFD 파일명과 대소문자 차이를 없앤 비교용 문자열."""
    return unicodedata.normalize("NFC", path).casefold()


def project_relatives(raw, cwd):
    """루트(ROOT, CLAUDE_PROJECT_DIR)마다 구한 상대경로 목록. 프로젝트 밖이면 빈 목록.

    두 루트가 다르면(하위·상위 폴더, worktree) 둘 다 검사해야 루트 순서와 관계없이 판정이 같다.
    """
    path = os.path.expanduser(raw)
    if not os.path.isabs(path):
        path = os.path.join(cwd or ROOT, path)
    target = norm(os.path.realpath(path))
    rels = []
    for root in (ROOT, os.environ.get("CLAUDE_PROJECT_DIR") or ROOT):
        prefix = norm(os.path.realpath(root)).rstrip("/") + "/"
        if target.startswith(prefix):
            rels.append(target[len(prefix):])
    return rels


def is_codex_file(rel):
    return rel in CODEX_FILES or (CODEX_RECORD.fullmatch(rel) and not rel.endswith(".review.md"))


def emit(payload):
    print(json.dumps(payload, ensure_ascii=False))


def main():
    data = json.load(sys.stdin)
    tool_input = data.get("tool_input") or {}
    raw = tool_input.get("file_path") or tool_input.get("notebook_path")
    if not isinstance(raw, str) or not raw:
        return

    rels = project_relatives(raw, data.get("cwd"))

    if any(rel in {norm(p) for p in ORIGINALS} for rel in rels):
        reason = DENY_ORIGINAL.format(path=raw)
    elif any(is_codex_file(rel) for rel in rels):
        reason = DENY_CODEX.format(path=raw)
    elif any(rel in WARN_FILES for rel in rels):
        emit({
            "systemMessage": f"{TAG} sources.md 편집: Claude는 검증 메모 추가만 허용된다. 편집 범위를 확인하라는 경고를 Claude에게 전달했다.",
            "hookSpecificOutput": {"hookEventName": "PreToolUse", "additionalContext": WARN_SOURCES},
        })
        return
    else:
        return

    emit({
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": reason,
        }
    })


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:  # hook 오류로 모든 편집을 막지 않는다
        print(f"guard_edits hook error: {exc}", file=sys.stderr)
    sys.exit(0)
