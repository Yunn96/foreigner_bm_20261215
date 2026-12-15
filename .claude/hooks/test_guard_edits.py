"""guard_edits.py(PreToolUse hook) 단위 테스트.

실행: python3 -B -m unittest discover -s .claude/hooks -v
기대값은 guard_edits.py docstring과 AGENTS.md '폴더와 문서' 표를 따른다.
임시 폴더를 프로젝트 루트로 삼으므로 실제 research/ 파일과 바깥 CLAUDE_PROJECT_DIR에 영향받지 않는다.
"""
import contextlib
import importlib.util
import io
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unicodedata
import unittest
from unittest import mock

HOOK_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "guard_edits.py")
ORIGINAL = "research/00_chatgpt_bm_조사.md"
ORIGINAL_REASON = "ChatGPT 대화 원문"
CODEX_REASON = "Codex 담당 조사 원본"


def load_hook():
    spec = importlib.util.spec_from_file_location("guard_edits", HOOK_PATH)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


guard_edits = load_hook()


class HookTestCase(unittest.TestCase):
    """임시 폴더를 ROOT로 바꿔 main()을 프로세스 안에서 실행한다."""

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = os.path.realpath(tmp.name)
        self.root = os.path.join(self.base, "project")
        os.makedirs(os.path.join(self.root, "research"))

        root_patch = mock.patch.object(guard_edits, "ROOT", self.root)
        root_patch.start()
        self.addCleanup(root_patch.stop)
        env_patch = mock.patch.dict(os.environ)
        env_patch.start()
        self.addCleanup(env_patch.stop)
        os.environ.pop("CLAUDE_PROJECT_DIR", None)

    def at(self, rel):
        return os.path.join(self.root, rel)

    def run_hook(self, payload):
        """stdin에 payload를 넣고 stdout의 JSON을 돌려준다. 출력이 없으면 None."""
        out = io.StringIO()
        with mock.patch.object(sys, "stdin", io.StringIO(json.dumps(payload))), contextlib.redirect_stdout(out):
            guard_edits.main()
        text = out.getvalue().strip()
        return json.loads(text) if text else None

    def edit(self, path, **extra):
        return self.run_hook({"tool_input": {"file_path": path}, **extra})

    def assertDenied(self, result, reason):
        self.assertIsNotNone(result, "막혀야 하는데 출력이 없다")
        output = result["hookSpecificOutput"]
        self.assertEqual(output["hookEventName"], "PreToolUse")
        self.assertEqual(output["permissionDecision"], "deny")
        self.assertIn(reason, output["permissionDecisionReason"])


class DeniesProtectedFilesTest(HookTestCase):
    def test_original_transcript_is_denied_with_original_reason(self):
        self.assertDenied(self.edit(self.at(ORIGINAL)), ORIGINAL_REASON)

    def test_original_transcript_in_nfd_form_is_denied(self):
        nfd = unicodedata.normalize("NFD", ORIGINAL)
        self.assertNotEqual(nfd, ORIGINAL)
        self.assertDenied(self.edit(self.at(nfd)), ORIGINAL_REASON)

    def test_codex_research_records_are_denied(self):
        for rel in ("research/01_research_plan.md", "research/06_need_coding.json", "research/21_not_created_yet.md"):
            with self.subTest(rel=rel):
                self.assertDenied(self.edit(self.at(rel)), CODEX_REASON)

    def test_platforms_ledger_is_denied(self):
        self.assertDenied(self.edit(self.at("research/platforms.md")), CODEX_REASON)

    def test_case_difference_is_still_denied(self):
        self.assertDenied(self.edit(self.at("Research/01_Research_Plan.MD")), CODEX_REASON)

    def test_notebook_path_is_checked(self):
        result = self.run_hook({"tool_input": {"notebook_path": self.at("research/03_analysis.ipynb")}})
        self.assertDenied(result, CODEX_REASON)


class ArchivePathsTest(HookTestCase):
    """archive/로 옮긴 뒤에도 원문과 Codex 기록은 막고, 색인·이력 문서는 통과시킨다(정리 제안 3.2-3)."""

    def test_original_transcript_in_archive_is_denied(self):
        archived = "archive/" + ORIGINAL
        self.assertDenied(self.edit(self.at(archived)), ORIGINAL_REASON)
        self.assertDenied(self.edit(self.at(unicodedata.normalize("NFD", archived))), ORIGINAL_REASON)

    def test_codex_records_in_archive_are_denied(self):
        for rel in (
            "archive/research/01_research_plan.md",
            "archive/research/06_need_coding.json",
            "archive/research/platforms.md",
            "Archive/Research/13_Traveler_Needs_Research.md",
        ):
            with self.subTest(rel=rel):
                self.assertDenied(self.edit(self.at(rel)), CODEX_REASON)

    def test_archive_index_and_history_files_pass(self):
        for rel in (
            "archive/README.md",
            "archive/STATUS_history.md",
            "archive/research/findings_history.md",
            "archive/bm/evaluation_history.md",
            "archive/bm/04_target_comparison.md",
            "archive/research/01_research_plan.review.md",
            "archive/handoff/2026-10-04_session_qa.md",
        ):
            with self.subTest(rel=rel):
                self.assertIsNone(self.edit(self.at(rel)))

    def test_archive_folder_outside_project_passes(self):
        self.assertIsNone(self.edit(os.path.join(self.base, "archive", ORIGINAL)))


class WarnsOnSourcesLedgerTest(HookTestCase):
    def test_sources_md_gets_warning_without_decision(self):
        result = self.edit(self.at("research/sources.md"))
        self.assertIn("systemMessage", result)
        output = result["hookSpecificOutput"]
        self.assertEqual(output["hookEventName"], "PreToolUse")
        self.assertIn("검증 메모", output["additionalContext"])
        self.assertNotIn("permissionDecision", output)


class AllowsOtherFilesTest(HookTestCase):
    def test_claude_and_shared_files_pass(self):
        for rel in (
            "research/findings.md",
            "research/17_dietary_supply_audit_design.review.md",
            "research/00_chatgpt_bm_조사.review.md",
            "STATUS.md",
            "README.md",
            "bm/04_target_comparison.md",
            "specs/mvp.md",
            "research_notes/01_note.md",
            "handoff/2026-10-06_handoff.md",
            ".claude/hooks/guard_edits.py",
        ):
            with self.subTest(rel=rel):
                self.assertIsNone(self.edit(self.at(rel)))

    def test_path_outside_project_passes(self):
        self.assertIsNone(self.edit(os.path.join(self.base, "elsewhere", "research", "platforms.md")))

    def test_sibling_folder_with_same_name_prefix_passes(self):
        self.assertIsNone(self.edit(self.root + "_backup/research/platforms.md"))

    def test_missing_or_invalid_path_passes(self):
        for payload in (
            {},
            {"tool_input": None},
            {"tool_input": {}},
            {"tool_input": {"file_path": ""}},
            {"tool_input": {"file_path": 123}},
        ):
            with self.subTest(payload=payload):
                self.assertIsNone(self.run_hook(payload))


class ResolvesPathsTest(HookTestCase):
    def test_relative_path_is_resolved_against_payload_cwd(self):
        self.assertDenied(self.edit("research/01_research_plan.md", cwd=self.root), CODEX_REASON)

    def test_relative_path_from_cwd_outside_project_passes(self):
        outside = os.path.join(self.base, "elsewhere")
        self.assertIsNone(self.edit("research/01_research_plan.md", cwd=outside))

    def test_relative_path_without_cwd_is_resolved_against_root(self):
        self.assertDenied(self.edit("research/platforms.md"), CODEX_REASON)

    def test_dotdot_segments_are_normalized(self):
        self.assertDenied(self.edit(self.at("bm/../research/platforms.md")), CODEX_REASON)

    def test_tilde_is_expanded(self):
        os.environ["HOME"] = self.base
        self.assertDenied(self.edit("~/project/research/platforms.md"), CODEX_REASON)

    def test_symlink_outside_project_to_protected_file_is_denied(self):
        target = self.at("research/platforms.md")
        open(target, "w").close()
        link = os.path.join(self.base, "platforms_link.md")
        os.symlink(target, link)
        self.assertDenied(self.edit(link), CODEX_REASON)


class UsesClaudeProjectDirTest(HookTestCase):
    def test_paths_under_claude_project_dir_are_checked(self):
        worktree = os.path.join(self.base, "worktree")
        os.makedirs(os.path.join(worktree, "research"))
        os.environ["CLAUDE_PROJECT_DIR"] = worktree
        self.assertDenied(self.edit(os.path.join(worktree, "research", "platforms.md")), CODEX_REASON)

    def test_codex_file_of_worktree_inside_root_is_denied(self):
        # ROOT 기준으로는 worktrees/mvp/research/...라 규칙에 안 걸려도, CLAUDE_PROJECT_DIR 기준으로 걸리면 막는다.
        worktree = self.at("worktrees/mvp")
        os.makedirs(os.path.join(worktree, "research"))
        os.environ["CLAUDE_PROJECT_DIR"] = worktree
        self.assertDenied(self.edit(os.path.join(worktree, "research", "platforms.md")), CODEX_REASON)


class RunsAsScriptTest(unittest.TestCase):
    """hook 사본을 임시 프로젝트의 .claude/hooks/에 두고 별도 프로세스로 실행한다."""

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = os.path.join(os.path.realpath(tmp.name), "project")
        hooks = os.path.join(self.root, ".claude", "hooks")
        os.makedirs(hooks)
        os.makedirs(os.path.join(self.root, "research"))
        self.script = shutil.copy(HOOK_PATH, hooks)

    def run_script(self, stdin_text, **env):
        full_env = {k: v for k, v in os.environ.items() if k != "CLAUDE_PROJECT_DIR"}
        full_env.update(env)
        return subprocess.run(
            [sys.executable, "-B", self.script],
            input=stdin_text, capture_output=True, text=True, encoding="utf-8", env=full_env, timeout=10,
        )

    def payload(self, rel):
        return json.dumps({"tool_input": {"file_path": os.path.join(self.root, rel)}})

    def test_denied_edit_exits_zero_with_deny_json(self):
        result = self.run_script(self.payload("research/platforms.md"))
        self.assertEqual(result.returncode, 0)
        self.assertEqual(json.loads(result.stdout)["hookSpecificOutput"]["permissionDecision"], "deny")

    def test_allowed_edit_exits_zero_without_output(self):
        result = self.run_script(self.payload("research/findings.md"))
        self.assertEqual(result.returncode, 0)
        self.assertEqual(result.stdout, "")

    def test_malformed_input_fails_open(self):
        result = self.run_script("{not json")
        self.assertEqual(result.returncode, 0)
        self.assertEqual(result.stdout, "")
        self.assertIn("guard_edits hook error", result.stderr)

    def test_claude_project_dir_inside_or_above_root_still_denies_for_every_hash_seed(self):
        # 루트를 set으로 순회하던 때는 문자열 해시 순서(PYTHONHASHSEED)에 따라 판정이 바뀌었다.
        # 시드 32개를 모두 돌려 순서와 관계없이 막는지 본다.
        for label, project_dir in (
            ("하위 폴더", os.path.join(self.root, "research")),
            ("상위 폴더", os.path.dirname(self.root)),
        ):
            with self.subTest(CLAUDE_PROJECT_DIR=label):
                passed_seeds = [
                    seed for seed in range(32)
                    if self.run_script(
                        self.payload("research/platforms.md"),
                        PYTHONHASHSEED=str(seed),
                        CLAUDE_PROJECT_DIR=project_dir,
                    ).stdout == ""
                ]
                self.assertEqual(passed_seeds, [], "이 PYTHONHASHSEED 값들에서 research/platforms.md 편집이 통과됐다")


if __name__ == "__main__":
    unittest.main()
