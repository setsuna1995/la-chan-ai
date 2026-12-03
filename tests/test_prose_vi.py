import json
import re
from html.parser import HTMLParser
from pathlib import Path

from vietnamese_writing_skills.cli.lint import lint_text

ROOT = Path(__file__).resolve().parent.parent
BLOCKING_TYPES = {"error", "warning"}


class _VisibleTextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self._skip_depth = 0
        self.chunks: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag in {"script", "style", "svg"}:
            self._skip_depth += 1

    def handle_endtag(self, tag: str) -> None:
        if tag in {"script", "style", "svg"} and self._skip_depth > 0:
            self._skip_depth -= 1

    def handle_data(self, data: str) -> None:
        if self._skip_depth == 0:
            cleaned = re.sub(r"\s+", " ", data).strip()
            if cleaned:
                self.chunks.append(cleaned)


def _check_block(label: str, text: str) -> tuple[list[str], list[str]]:
    issues = lint_text(text)
    blockers: list[str] = []
    advisories: list[str] = []
    for issue in issues:
        occs = issue.get("occurrences") or []
        if (
            issue.get("pattern_id") == "VI-STY-T02"
            and occs
            and all(occ.get("matched_text") == "THPT" for occ in occs)
        ):
            continue
        msg = (
            f"[{label}] L{issue['line']}:{issue['column']} "
            f"{issue['finding_type'].upper()} {issue['pattern_id']}: {issue['message']}"
        )
        if issue["finding_type"] in BLOCKING_TYPES:
            blockers.append(msg)
        else:
            advisories.append(msg)
    return blockers, advisories


def test_qa_and_types_vietnamese_prose() -> None:
    qa_path = ROOT / "site" / "data" / "qa.json"
    types_path = ROOT / "site" / "data" / "types.json"
    assert qa_path.exists(), "Thiếu site/data/qa.json"
    assert types_path.exists(), "Thiếu site/data/types.json"

    qa = json.loads(qa_path.read_text(encoding="utf-8"))
    types = json.loads(types_path.read_text(encoding="utf-8"))

    all_blockers: list[str] = []
    all_advisories: list[str] = []
    combined_chunks: list[str] = []

    for item in types:
        text = "\n".join([item["disguise"], item["signs"], item["harm"]])
        combined_chunks.append(text)
        b, a = _check_block(f"type:{item['id']}", text)
        all_blockers.extend(b)
        all_advisories.extend(a)

    for item in qa:
        text = "\n".join([item["question"], item["signs"], item["action"]])
        combined_chunks.append(text)
        b, a = _check_block(f"qa:{item['id']}", text)
        all_blockers.extend(b)
        all_advisories.extend(a)

    traits = json.loads((ROOT / "site" / "data" / "traits.json").read_text(encoding="utf-8"))
    trait_text = "\n".join(
        [group["label"] for group in traits["groups"]]
        + [trait["label"] for group in traits["groups"] for trait in group["traits"]]
    )
    b, a = _check_block("traits", trait_text)
    all_blockers.extend(b)
    all_advisories.extend(a)

    # Kiểm tra tính nhất quán xưng hô (mình – bạn) trên toàn bộ nội dung
    global_b, global_a = _check_block(
        "global-data",
        "\n\n".join(combined_chunks),
    )
    # Chỉ giữ các lỗi/warning liên quan nhất quán ở cấp toàn cục (tránh nhân đôi lỗi từng mục)
    for msg in global_b:
        if "VI-STY-" in msg:
            all_blockers.append(msg)
    all_advisories.extend(global_a)

    if all_advisories:
        print("\n[vietnamese-humanizer advisory]\n" + "\n".join(all_advisories[:15]))

    assert not all_blockers, "Phát hiện lỗi văn phong/ngữ pháp:\n" + "\n".join(all_blockers)


def test_html_and_readme_vietnamese_prose() -> None:
    html_path = ROOT / "site" / "index.html"
    readme_path = ROOT / "README.md"
    all_blockers: list[str] = []

    if html_path.exists():
        parser = _VisibleTextExtractor()
        parser.feed(html_path.read_text(encoding="utf-8"))
        b, _ = _check_block("index.html", "\n".join(parser.chunks))
        all_blockers.extend(b)

    if readme_path.exists():
        b, _ = _check_block("README.md", readme_path.read_text(encoding="utf-8"))
        all_blockers.extend(b)

    assert not all_blockers, "Phát hiện lỗi văn phong UI/README:\n" + "\n".join(all_blockers)
