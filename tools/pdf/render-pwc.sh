#!/usr/bin/env bash
# Render all Bridge docs to PwC-themed PDFs (peach/orange). Run: bash tools/pdf/render-pwc.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
B="node tools/pdf/build-pwc.mjs"

$B docs/financial/cost-structure.md          --out docs/financial/Bridge-Cost-Structure-v3.1.pdf      --title "Bridge Pilot — Cost Structure"            --subtitle "Pilot Budget · Q3–Q4 2026"
$B docs/deck/00-deck-plan.md                 --out docs/deck/Bridge-Investor-Deck-Plan.pdf            --title "Bridge — Investor Pitch Deck Plan"        --subtitle "Prepared for Red Asia Group · 2026"
$B docs/operational/attendance-ops-playbook.md --out docs/operational/Bridge-Attendance-Ops-Playbook.pdf --title "Attendance & Cost Optimization Playbook" --subtitle "Bridge AI Roadshow · Q3 2026"
$B docs/analysis/01-swot.md                  --out docs/analysis/Bridge-SWOT.pdf                      --title "SWOT Analysis"                            --subtitle "Bridge Pilot · Q3 2026"
$B docs/analysis/02-pestel.md                --out docs/analysis/Bridge-PESTEL.pdf                    --title "PESTEL Analysis"                          --subtitle "Bridge Pilot · Q3 2026"
$B docs/analysis/03-porters-five-forces.md   --out docs/analysis/Bridge-Porters-Five-Forces.pdf       --title "Porter's Five Forces"                     --subtitle "Bridge Pilot · Q3 2026"
$B docs/analysis/04-business-model-canvas.md --out docs/analysis/Bridge-Business-Model-Canvas.pdf     --title "Business Model Canvas"                    --subtitle "Bridge · AI Mediator Platform"
$B docs/analysis/05-attendance-cost-dynamics.md --out docs/analysis/Bridge-Attendance-Cost-Dynamics.pdf --title "Attendance & Cost Dynamics"             --subtitle "Bridge Pilot · Q3 2026"

echo "✓ All Bridge PDFs rebuilt in PwC style."
