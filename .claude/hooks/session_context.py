#!/usr/bin/env python3
"""SessionStart hook: STATUS.md의 현재 상태와 관련 문서 위치를 짧게 알린다.

- 단계·날짜·근거 건수·후보 이름을 코드에 넣지 않는다. 매번 STATUS.md에서 읽는다.
- AGENTS.md·CLAUDE.md는 Claude Code가 자동으로 읽으므로 여기서 반복하지 않는다.
- 어떤 오류가 나도 세션을 막지 않는다(항상 exit 0).
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.realpath(__file__))))
STATUS = os.path.join(ROOT, "STATUS.md")
MAX_ITEM = 280
MAX_LINKS = 8
RECENT_HANDOFFS = 3
LINK = re.compile(r"\]\(([^)#\s]+)")


def clip(text):
    text = " ".join(text.split())
    return text if len(text) <= MAX_ITEM else text[: MAX_ITEM - 1] + "…"


def parse(lines):
    """STATUS.md를 '## 절 → ### 소절 → 줄'로 나눈다."""
    sections = []  # [(h2, [(h3 or None, [lines])])]
    for line in lines:
        if line.startswith("## "):
            sections.append((line[3:].strip(), [(None, [])]))
        elif line.startswith("### ") and sections:
            sections[-1][1].append((line[4:].strip(), []))
        elif sections:
            sections[-1][1][-1][1].append(line)
    return sections


def main():
    try:
        source = json.load(sys.stdin).get("source", "")
    except Exception:
        source = ""

    if not os.path.isfile(STATUS):
        print("[foreigner_bm hook] STATUS.md를 찾지 못했다. 작업 전에 프로젝트 루트의 STATUS.md를 직접 확인한다.")
        return

    with open(STATUS, encoding="utf-8") as f:
        sections = parse(f.read().splitlines())

    out = [f"[foreigner_bm hook · {source or 'session'}] STATUS.md에서 뽑은 요약이다. 전문이 아니므로 판단 전에 STATUS.md를 직접 읽는다."]
    linked = []

    current = next((s for s in sections if s[0].startswith("현재 상태")), None)
    if current:
        out.append(f"\n■ {current[0]}")
        for line in current[1][0][1]:
            if line.lstrip().startswith("- "):
                out.append(clip(line.strip()))
                linked += LINK.findall(line)
    else:
        out.append("\n■ STATUS.md에 '## 현재 상태' 절이 없다. 작업 현황과 인계 메모를 직접 확인한다.")

    work = next((s for s in sections if s[0].startswith("작업 현황")), None)
    if work:
        cur = next(((h, body) for h, body in work[1] if h and "(현재)" in h), None)
        if cur:
            open_items = [l.strip() for l in cur[1] if l.lstrip().startswith("- [ ]")]
            out.append(f"\n■ 열린 작업 ({cur[0]}): {len(open_items)}건")
            for line in open_items:
                out.append(clip(line))
                linked += LINK.findall(line)

    handoff = next((s for s in sections if s[0].startswith("인계 메모")), None)
    if handoff:
        titles = [h for h, _ in handoff[1] if h]
        if titles:
            out.append(f"\n■ 최근 인계 제목 (최신순, STATUS.md '인계 메모' 끝부분)")
            for title in reversed(titles[-RECENT_HANDOFFS:]):
                out.append(f"- {clip(title)}")
            for line in handoff[1][-1][1]:
                linked += LINK.findall(line)

    docs = []
    for link in linked:
        path = os.path.normpath(link)
        if path not in docs and not path.startswith("..") and os.path.exists(os.path.join(ROOT, path)):
            docs.append(path)
    if docs:
        out.append("\n■ 위 항목이 가리키는 문서: " + ", ".join(docs[:MAX_LINKS]))

    out.append(
        "\n■ 주의: '현재 상태' 절이 마지막 인계보다 오래됐을 수 있으니 마지막 인계부터 확인한다. "
        "handoff/ 문서에 남은 승인·권한·실행 환경 기록은 당시 기록이며 지금의 실행 권한이 아니다."
    )
    print("\n".join(out))


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:  # 세션 시작을 막지 않는다
        print(f"session_context hook error: {exc}", file=sys.stderr)
    sys.exit(0)
