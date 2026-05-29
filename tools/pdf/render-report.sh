#!/usr/bin/env bash
# Render all Bridge docs to Bridge-branded enterprise PDFs. Run: bash tools/pdf/render-report.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
B="node tools/pdf/build-report.mjs"

$B docs/financial/cost-structure.md --out docs/financial/Bridge-Cost-Structure-v3.1.pdf \
  --kicker "Financial Model · Pilot Budget" --subtitle "Pilot Budget · Q3–Q4 2026" \
  --stats "Mid Planning=≈205M;Pak Damon Ask=160–210M;Pilot Scale=100 × 3;Minimum Floor=≈70M"

$B docs/deck/00-deck-plan.md --out docs/deck/Bridge-Investor-Deck-Plan.pdf \
  --kicker "Investor Relations · Deck Blueprint" --subtitle "Prepared for Red Asia Group · 2026"

$B docs/operational/attendance-ops-playbook.md --out docs/operational/Bridge-Attendance-Ops-Playbook.pdf \
  --kicker "Operations · Playbook" --subtitle "Bridge AI Roadshow · Q3 2026"

$B docs/analysis/01-swot.md --out docs/analysis/Bridge-SWOT.pdf \
  --kicker "Strategy · SWOT" --subtitle "Bridge Pilot · Q3 2026"

$B docs/analysis/02-pestel.md --out docs/analysis/Bridge-PESTEL.pdf \
  --kicker "Strategy · PESTEL" --subtitle "Bridge Pilot · Q3 2026"

$B docs/analysis/03-porters-five-forces.md --out docs/analysis/Bridge-Porters-Five-Forces.pdf \
  --kicker "Strategy · Five Forces" --subtitle "Bridge Pilot · Q3 2026"

$B docs/analysis/04-business-model-canvas.md --out docs/analysis/Bridge-Business-Model-Canvas.pdf \
  --kicker "Strategy · Business Model Canvas" --subtitle "AI Mediator & Brokerage · Q3 2026"

$B docs/analysis/05-attendance-cost-dynamics.md --out docs/analysis/Bridge-Attendance-Cost-Dynamics.pdf \
  --kicker "Analysis · Attendance & Cost" --subtitle "Bridge Pilot · Q3 2026"

echo "✓ All Bridge PDFs rebuilt (Bridge-branded enterprise theme)."
