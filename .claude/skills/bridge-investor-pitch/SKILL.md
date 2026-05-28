---
name: bridge-investor-pitch
description: Specialist context untuk Bridge investor pitch deck preparation untuk Pak Damon (Red Asia Group). Load skill ini ketika user mau refine deck, drill ke specific slide, validate angka, prep Q&A, atau iterate narrative. Berisi deck structure 18 slides, narrative arc, open questions yang harus di-resolve sebelum final deck, dan recommended pre-deck actions.
---

# Bridge — Investor Pitch Deck Specialist

## Context Pre-requisite

Load **`bridge-context`** skill terlebih dulu untuk master project context. Skill ini layered di atas itu, focused on deck preparation.

## Deck Meta

- **Audience:** Pak Damon — Managing Partner Red Asia Group (seasoned operator, Redcomm/Salt/Insignia network)
- **Format:** Investment Pitch Deck (VC-style: ask + use of funds + return scenario)
- **Length:** 16-18 slides, 15-min pitch + 15-min Q&A
- **Tone:** Tajam, confident, transparan. Lead dengan moral authority + commercial rigor. No fluff.
- **Full plan:** `/home/ivan/Works/community/bridge/docs/deck/00-deck-plan.md`

## Narrative Arc

Open **PROBLEM emosional + otentik** (komunitas Indonesia di-abuse) → **OPPORTUNITY makro** (AI inflection, no standardizer exists) → **SOLUTION specific** (Bridge sebagai infrastructure, bukan event organizer) → **PILOT konkret** (3-city Q3 2026) → **WHY US + WHY NOW** → **NUMBERS** (model, projection, ask) → **RISK honesty** → **THE ASK**.

## 18-Slide Structure (Quick Reference)

1. Title / Hook — "Standardizing how global AI companies invest in Indonesia"
2. Problem — emosional + otentik (komunitas di-abuse)
3. Market Opportunity — AI inflection 2026, 50K devs Indonesia, BKPM FDI threshold turun
4. Why Communities Get Abused — current state diagnosis
5. Solution: Bridge as Infrastructure — future state, NOT event organizer
6. Pilot — 3 kota Q3 2026, distinct narrative per kota
7. Why Now — 4 forces converging (regulation, capital, Cursor-vs-Windsurf, decentralization)
8. Why Us — Cursor Ambassador, authentic insider, Red Asia network
9. Business Model — multi-sided, sponsorship 60%/ticket 25%/recurring 15%, waterfall transparan
10. Financial Model — 2.22B revenue, 1.51B net, 80/20 split
11. Sponsor Pipeline — Cursor anchor + Tier 2/3 prospects
12. Community Consortium — lock 3-5 per kota, optional equity untuk top 5
13. Competitive Moat — Network + PQS + Brand + Relationship layer
14. Risks & Mitigation — honesty slide
15. Team & Org — current + hires post-investment
16. The Ask — investment amount, equity, use of funds, beyond-capital wants
17. Return Scenario & Vision — pilot metric, post-pilot scale, exit scenarios
18. Decision Required & Next Steps — date + 30-day plan

## CRITICAL Open Questions (updated 2026-05-28)

| Section | Question | Owner | Status |
|---|---|---|---|
| ~~Slide 8 — Co-founder bio~~ | Skip — Pak Damon kenal team | — | ✅ RESOLVED |
| Slide 11 | Cursor — informal confirm interest? | Founder via Ambassador channel | ⏳ OPEN |
| ~~Slide 16 — Ask amount~~ | IDR 200-350M (expense underwrite) | — | ✅ RESOLVED |
| ~~Slide 16 — Equity~~ | None untuk pilot, defer Round 2 | — | ✅ RESOLVED |
| Slide 16 | Red Asia willing lend entity umbrella? | Founder ask Pak Damon in pitch | ⏳ CRITICAL |
| Slide 17 | Return multiple agreed dengan Red Asia | Founder negotiate | ⏳ OPEN |
| Slide 10 | Venue pricing — validated RFQ vs estimate? | Venue RFQ 3 kota | ⏳ OPEN |
| Slide 9 | Profit 20% community — kalau ride Red Asia entity, gimana flow? | Red Asia in-house finance | ⏳ OPEN |

## Pre-Pitch Must-Do Checklist (updated — lean version)

Sebelum pitch ke Pak Damon, complete 5 ini supaya angka defensible di Q&A:

1. [ ] **Informal Cursor check** — email/DM via ambassador channel, confirm interest (non-binding OK). Convert anchor dari asumsi → fact. **Most critical.**
2. [ ] **3 venue RFQs** — Jakarta + Yogya + Bali. Real pricing untuk validate 400-500M opex.
3. [ ] **2-3 community soundings** — Build Club + GDG leads. Confirm 20% post-tax + 18-mo exclusivity OK.
4. [ ] **~~Tax counsel~~** → REPLACED: 30-min chat Red Asia in-house finance: "Bisa pilot ride on Red Asia entity?" Free, internal.
5. [ ] **2-scenario financial model** — base case (Cursor only) + bull case (Cursor + 1 Tier-2). Skip 3-scenario kompleks untuk ask kecil.

## Anticipated Q&A from Pak Damon (updated post-2026-05-28)

Pak Damon adalah seasoned operator. Expect drills on:

1. **"Apakah Cursor sudah commit?"** — Jangan over-promise. Best answer: "Warm relationship via Ambassador. LOI target by [date]. Sponsor pipeline include Anthropic/OpenAI sebagai alternative anchor."
2. **"Kenapa Bridge dan bukan kompetitor?"** — Reference Porter's: tidak ada direct competitor doing this exact model. Moat = community lock-in + PQS + first-mover.
3. **"What if Cursor doesn't show up?"** — Sponsor tier diversification + lokal corporate sponsors via Redcomm. Worst case: pilot scope adjust (1 kota proof-of-concept) bukan cancel.
4. **"Lo unpaid, gimana motivation sustained?"** — "Pilot adalah option fee untuk Round 2 + reputation build. Comp deferred bukan zero — kalau pilot success, Round 2 founder comp + equity. Aligned downside, asymmetric upside."
5. **"Bagaimana lo handle 3 kota dengan 2 orang?"** — Contractor Local Community Liaison per kota (paid stipend dari pilot budget) + Build Club/GDG volunteer pool. NO FT hire untuk pilot — that's Round 2 conversation.
6. **"Kenapa community accept 20%?"** — Net flow ke community = more than current ad-hoc (currently = 0%). Plus governance seat + multi-year stability. Akan validated via community sounding pre-pitch.
7. **"Kenapa lo ga setup entity sendiri?"** — "Untuk pilot, setup PT PMA = IDR 30-50M + 4-6 weeks delay + ga produktif. Ride Red Asia entity = move 2x faster, lower cost. Spin off post-pilot kalau success — itu Round 2 conversation."
8. **"Red Asia entity exposure ke risk Bridge?"** — Limited — kontrak project-based, scope terbatas Q3 2026 pilot. Bridge bear operational risk; Red Asia just provides legal vehicle.
9. **"Berapa return saya?"** — "Direct: 1.5-2× cost recovery dari Bridge's 80% net (3-6 month payback). Indirect: Right of First Refusal Round 2 lead — option value yang far exceeds direct return."
10. **"Exit scenario?"** — Defer ke Round 2 conversation. Pilot ini option fee, bukan investment minta multibagger exit. "Lo bayar IDR 350M untuk see Bridge work + lock first refusal Round 2."
11. **"Apa risiko regulatory?"** — Komdigi liaison, "AI governance enabler" framing. Pilot scale kecil di bawah scrutiny threshold serius. Jika regulasi hardens post-pilot — itu Round 2 risk, bukan pilot risk.
12. **"Apa value Red Asia beyond capital?"** — Entity umbrella (critical) + network activation (corporate sponsor Indonesia) + government/BKPM liaison + brand legitimacy. Make explicit — strategic partner, bukan generic angel.

## Design Notes

- Brand: Corporate tapi modern. Red Asia tone.
- Avoid AI cliché (neural brain, robot hand). Use real photos: Indonesian devs, community events, kota landscape.
- Tabel + angka prominent. Pak Damon zoom ke numbers.
- Appendix: 1-page cash flow projection 12-mo.
- Optional glossary slide jika ada non-tech audience.

## When User Mentions Refining Deck

Sequence rekomendasi:
1. Confirm which slide(s) target.
2. Surface open questions yang relevan ke slide tersebut (lihat tabel di atas).
3. Resolve angka/decision dulu, lalu draft content.
4. Cross-reference dengan SWOT/PESTEL/Porter's/BMC kalau perlu support data.
