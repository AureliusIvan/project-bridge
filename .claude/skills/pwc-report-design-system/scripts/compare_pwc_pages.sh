#!/usr/bin/env bash
# Visual QA: render pages 1-N of reference vs sample PDFs for side-by-side review.
set -euo pipefail
REF="${1:-docs/analysis/pwc-level-report.pdf}"
SAMPLE="${2:?usage: compare_pwc_pages.sh [ref.pdf] sample.pdf [out_dir]}"
OUT="${3:-/tmp/pwc-qa-compare}"
mkdir -p "$OUT/ref" "$OUT/sample"
pdftoppm -png -r 120 -f 1 -l "${4:-5}" "$REF" "$OUT/ref/page"
pdftoppm -png -r 120 -f 1 -l "${4:-5}" "$SAMPLE" "$OUT/sample/page"
echo "Rendered reference + sample to $OUT (pages 1-${4:-5})"
ls "$OUT/ref" "$OUT/sample"
