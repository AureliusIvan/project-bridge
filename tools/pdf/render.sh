#!/usr/bin/env bash
# Render all Bridge docs to enterprise PDFs. Run from anywhere: bash tools/pdf/render.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
B="node tools/pdf/build.mjs"
A="Bridge Founding Team"

$B docs/financial/cost-structure.md --out docs/financial/Bridge-Cost-Structure-v3.1.pdf \
  --kicker "Financial Model · Pilot Budget" \
  --lede "Validated cost structure for the 3-city AI roadshow pilot (Jakarta · Yogyakarta · Bali) — 100 pax scale, free entry, sponsor-driven." \
  --client "Pak Damon — Red Asia Group" --author "$A" --version "v3.1" --status "Validated · 100 pax scale" \
  --stats "Mid Planning=≈200M;Pak Damon Ask=160–210M;Pilot Scale=100 × 3;Minimum Floor=≈70M"

$B docs/deck/00-deck-plan.md --out docs/deck/Bridge-Investor-Deck-Plan.pdf \
  --kicker "Investor Relations · Deck Blueprint" \
  --lede "Slide-by-slide narrative plan for the Bridge investor pitch to Red Asia Group." \
  --client "Pak Damon — Red Asia Group" --author "$A" --version "v1.0" --status "Working Draft"

$B docs/operational/attendance-ops-playbook.md --out docs/operational/Bridge-Attendance-Ops-Playbook.pdf \
  --kicker "Operations · Playbook" \
  --lede "Attendance maximization and cost-optimization playbook for the 3-city pilot roadshow." \
  --client "Internal · Bridge Operations" --author "$A" --version "v1.0" --status "Active"

$B docs/analysis/01-swot.md --out docs/analysis/Bridge-SWOT.pdf \
  --kicker "Strategy · SWOT" \
  --lede "Strengths, weaknesses, opportunities, and threats for the Bridge pilot." \
  --client "Internal · Bridge Strategy" --author "$A" --version "v1.0" --status "Q3 2026"

$B docs/analysis/02-pestel.md --out docs/analysis/Bridge-PESTEL.pdf \
  --kicker "Strategy · PESTEL" \
  --lede "Macro-environment scan — political, economic, social, technological, environmental, legal." \
  --client "Internal · Bridge Strategy" --author "$A" --version "v1.0" --status "Q3 2026"

$B docs/analysis/03-porters-five-forces.md --out docs/analysis/Bridge-Porters-Five-Forces.pdf \
  --kicker "Strategy · Five Forces" \
  --lede "Industry structure and competitive dynamics shaping Bridge's positioning." \
  --client "Internal · Bridge Strategy" --author "$A" --version "v1.0" --status "Q3 2026"

$B docs/analysis/04-business-model-canvas.md --out docs/analysis/Bridge-Business-Model-Canvas.pdf \
  --kicker "Strategy · Business Model Canvas" \
  --lede "Nine-block business model for Bridge as an AI-community infrastructure layer." \
  --client "Internal · Bridge Strategy" --author "$A" --version "v1.0" --status "Q3 2026"

$B docs/analysis/05-attendance-cost-dynamics.md --out docs/analysis/Bridge-Attendance-Cost-Dynamics.pdf \
  --kicker "Analysis · Attendance & Cost Dynamics" \
  --lede "How attendance scale drives cost structure and sponsor value across the pilot." \
  --client "Internal · Bridge Strategy" --author "$A" --version "v1.0" --status "Q3 2026"

echo "✓ All Bridge PDFs rendered."
