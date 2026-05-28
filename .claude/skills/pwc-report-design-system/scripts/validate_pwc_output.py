#!/usr/bin/env python3
"""Validate PwC design-system outputs (HTML or PDF text extract).

Usage:
  python validate_pwc_output.py <file.html|file.pdf>
Exit 0 if all checks pass, 1 otherwise. Prints JSON-ish report to stdout.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

PWC_ORANGE_HEX = re.compile(r"#D04A02|#d04a02|#EB8C00|#eb8c00|D04A02", re.I)
PWC_PEACH = re.compile(r"#FDF5EF|#fdf5ef|#FFF5EE|#fff5ee|#F5D4C8", re.I)
REQUIRED_MARKERS = [
    ("pwc-orange", PWC_ORANGE_HEX),
    ("pwc-peach-or-gradient", re.compile(r"peach|F5D4C8|FDF5EF|cover-pwc|band-peach|layout-sidebar", re.I)),
    ("serif-heading", re.compile(r"font-family:\s*[^;]*(?:Georgia|Charter|serif)|class=\"pwc-page-title\"|class=\"sec-title\"|cover-pwc h1", re.I)),
    ("sans-body", re.compile(r"font-family:\s*[^;]*(?:Helvetica|Arial|Noto Sans|sans-serif)|content-pwc|font-sans", re.I)),
]

OPTIONAL_BONUS = [
    ("section-opener", re.compile(r"section-opener|sec-num|opener-photo", re.I)),
    ("toc-pattern", re.compile(r"toc-pwc|toc-num|Table of contents", re.I)),
    ("orange-rule", re.compile(r"pwc-rule-orange|rule-orange", re.I)),
    ("stat-callout", re.compile(r"stat-pwc|class=\"value\"", re.I)),
    ("sidebar-layout", re.compile(r"layout-sidebar|band-peach", re.I)),
]


def read_content(path: Path) -> str:
    if path.suffix.lower() == ".html":
        return path.read_text(encoding="utf-8", errors="replace")
    if path.suffix.lower() == ".pdf":
        try:
            import subprocess
            r = subprocess.run(
                ["pdftotext", str(path), "-"],
                capture_output=True,
                text=True,
                timeout=30,
            )
            return r.stdout or ""
        except FileNotFoundError:
            return path.read_bytes().decode("latin-1", errors="replace")
    return path.read_text(encoding="utf-8", errors="replace")


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: validate_pwc_output.py <file.pdf|file.html>", file=sys.stderr)
        return 2
    path = Path(sys.argv[1])
    if not path.exists():
        print(f"FAIL: missing {path}")
        return 1
    # Prefer companion audit HTML for PDF outputs (CSS not in pdftotext)
    if path.suffix.lower() == ".pdf":
        audit = path.with_name(path.stem + ".__audit.html")
        if audit.exists():
            path = audit
    text = read_content(path)
    results = []
    failed = 0
    for name, pat in REQUIRED_MARKERS:
        ok = bool(pat.search(text))
        results.append((name, ok, "required"))
        if not ok:
            failed += 1
    for name, pat in OPTIONAL_BONUS:
        ok = bool(pat.search(text))
        results.append((name, ok, "bonus"))
    for name, ok, kind in results:
        print(f"{'PASS' if ok else 'FAIL'} [{kind}] {name}")
    print(f"\nrequired_pass={sum(1 for n,o,k in results if k=='required' and o)}/{len(REQUIRED_MARKERS)}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
