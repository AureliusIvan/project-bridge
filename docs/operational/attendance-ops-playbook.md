# Attendance & Cost Optimization Playbook
## Bridge AI Roadshow Q3 2026 — Operational Execution Guide
**Last updated:** 2026-05-29 (rescaled to 100-pax curated model per cost-structure.md v3.1)

---

## PLAYBOOK OVERVIEW

This document bridges analytical findings (05-attendance-cost-dynamics.md) into day-to-day operational decisions for Bridge pilot execution team. Use this for:

- Registration platform configuration
- Venue negotiation talking points
- Catering scope & RFQ prep
- Sponsor pitch materials (ROI projections)
- Marketing campaign messaging (attendance targets)
- On-site logistics planning

---

## 1. REGISTRATION PLATFORM: CONFIGURATION & SETUP

### Platform Selection Criteria

**Requirement:** Handle 450-540 RSVPs across 3 cities (150-180/event); support two-tier RSVP; integrate screening workflow

| Platform[^1] | Tier model | Form customization | Approval workflow | Cost | Recommendation |
|---|---|---|---|---|---|
| Luma (free) | Limited | Basic | No | Free | ✓ Sufficient at 150-180/event scale |
| Luma (paid) | Yes | Good | Basic | IDR 400K/mo | ✓✓ RECOMMENDED if webhook/automation needed |
| Splash | Yes | Excellent | Full | IDR 1-1.5M per month | ✓ Acceptable (best form control, but overkill at this scale) |
| Eventbrite | Yes | Good | Moderate | IDR 2-3M per month | ✓ Acceptable (larger platform) |
| Tix.id (local) | Yes | Basic | Manual | IDR 500K-1M | ✓ Acceptable (local payment integration) |

**Bridge recommendation:** At 150-180 RSVP/event, the free trifecta (Luma + Brevo + Google Form) covers it; upgrade to **Luma paid** (~IDR 400K/mo) only if you need approval-workflow automation for the Pro tier. Splash remains the premium fallback if form control becomes a bottleneck. (Aligns with cost-structure.md ops baseline — registration is a minor line, not a per-month scaling cost.)

<!-- bridge:sources -->
- Registration-platform pricing & feature tiers: Luma (lu.ma), Splash (splashthat.com), Eventbrite, Tix.id published pricing, 2026.
<!-- /bridge:sources -->

**Why Splash:**
1. Custom form fields = ask experience level, role, GitHub/LinkedIn (for Pro tier screening)
2. Tier system = assign attendees to "Pro (invite-only)" vs "General (open FCFS)"
3. Email automation = blast accept/waitlist notifications without manual CSV import
4. Responsive mobile forms = higher conversion (especially student segment)

### Registration Form Structure

**General Tier (Open FCFS):**
```
Required fields:
  - Full name
  - Email
  - Phone (for check-in SMS reminders)
  - Role (Student / Junior Dev / Mid-level / Senior)
  - Company (optional)
  - GitHub or LinkedIn (optional)
  - Interests (checkboxes: Cursor / Anthropic / AI tools / Building startups)

Post-registration:
  - Confirmation email with speaker lineup + agenda
  - 1 week before: Reminder email + venue directions + parking info
  - 2 days before: SMS reminder + check-in link (QR code)
```

**Pro Tier (Invite-only):**
```
Eligibility criteria (auto-screen):
  - Years of experience: 2+ years
  - OR portfolio signal: GitHub stars 50+, research publication, founder exit
  - Application form (mandatory for Pro, optional for General):
    - Current role
    - Years of experience
    - 1-2 sentence: Why attending Bridge? (signal quality intent)
    - Company size / hiring plan (sponsor value metric)

Approval workflow:
  - Manual review by local liaison (48-72 hr turnaround)
  - Approval rate target: 70-80% (want to fill ~50-60 Pro tier per event)
  - Reject if: insufficient experience + no portfolio signal
  - Waitlist if: Pro tier full, offer General tier instead

Post-approval:
  - Separate email: "Congrats, invited to Pro tier" (VIP benefits listed)
  - On-site: Dedicated check-in lane, name badge says "PRO" (visible to sponsors)
```

### Platform Timeline & Checklist

**June 1-15, 2026:**
- [ ] Select platform (Luma free/paid recommended at this scale; Splash as premium fallback)
- [ ] Set up 3 event instances (Jakarta / Yogyakarta / Bali)
- [ ] Configure form fields (custom questions per tier)
- [ ] Design confirmation email templates (branded with Bridge logo)
- [ ] Test registration workflow (full mock registration, 5-10 test signups)
- [ ] Lock tooling term (Luma paid ~IDR 400K/mo if needed, or free trifecta)

**June 15-30, 2026:**
- [ ] Soft-launch registration (40-50 RSVP target in 1 city; measure conversion; refine form if needed)
- [ ] Document approval SLA (48-72 hr Pro tier decisions)
- [ ] Assign local liaison approval responsibility (1 person per city)

**July 1-31, 2026:**
- [ ] Full registration open across 3 cities
- [ ] Pro tier screening ongoing (approve ~50-60 per event, ~150-180 total across 3)
- [ ] Weekly registration status reports (conversion funnel: RSVP → Pro approved → General approved → expected attendance)
- [ ] Monitor RSVP cap behavior (cap RSVP at 180/event; once hit, move to waitlist — protects the 100 attendance cap)

**Aug 1-15, 2026:**
- [ ] Close registration or move to waitlist-only (final 2 weeks = buffer for RSVP melt/cancellation)
- [ ] Final attendee list export by tier
- [ ] Generate check-in QR codes (per attendee, per event)

---

## 2. VENUE NEGOTIATION: TALKING POINTS & MOU TEMPLATE

### BINUS Jakarta — Negotiation Script

**Opening position:**
> "Bridge is piloting a 3-city AI roadshow with university partners to standardize engagement between global AI companies and Indonesian developer community. We're looking for BINUS as our Jakarta anchor venue — a curated, invite-only format capped at 100 attendees, so we only need a ~100-seat auditorium or lecture room, not a large hall. This is Round 1 of a 3-year initiative; successful pilot positions BINUS as preferred venue for Round 2+ scaling."

**Value proposition to dean/events manager:**
1. **Student recruitment:** ~40-50 students/junior devs per event; majority from BINUS (via mailing + campus channels)
2. **Alumni network building:** 3-5 BINUS alumni in attendee list → direct engagement with grads in tech career track
3. **Research visibility:** Access to 35% experienced audience (mid-senior devs) → potential research collaboration angle for Fasilkom
4. **No reputational risk:** Academic co-branded (tri-partite MOU: Bridge-BINUS-Sponsors); not pure commercial event
5. **Multi-year MOU opportunity:** Lock relationship for Round 2-3 (2027+)

**Financial ask:**
- Venue cost: **IDR 0-10M** (vs market 15-30M for a comparable ~100-cap commercial function room)
- Rationale: BINUS gets marketing value + student engagement; Bridge provides content + sponsor network
- In-kind contribution: AV setup (minimize rental), campus F&B partner coordination, cleaning/security (campus staff)

**Tier 2 offer (if dean hesitates on free):**
- Venue: IDR 5-10M (nominal fee for setup/AV)
- In-kind: Cursor seats (5-10) for BINUS faculty / Lintasarta GPU credits for CS lab

**MOU appendix (key clause):**
```
Bridge commits to:
  - Co-branded marketing (BINUS logo on all materials)
  - Student data sharing (registrant list + attendance, post-event)
  - Speaker visibility (keynote + panel speakers biased toward BINUS alumni if available)
  - Multi-year: Right of first refusal for Round 2 (same venue, same terms if successful)

BINUS commits to:
  - Venue access (~100-seat auditorium or lecture room, setup 6am-10pm on event day)
  - Campus resources (mailing list distribution, internal comms, cleaning, security)
  - Liaison assignment (1 BINUS staff as point-person for Bridge logistics)
  - Audience recruitment (target 40-50 BINUS students from CS + adjacent programs)
```

### UGM Yogyakarta — Negotiation Script

**Opening position (differ from BINUS):**
> "Bridge wants to partner with UGM to position Yogyakarta as regional research hub for AI (not just startup/commercial hub like Jakarta). This is a curated, ~100-attendee event, so a single faculty auditorium or seminar room (e.g. Fakultas Teknik / DTETI, or a Grha Sabha breakout room — not the main hall) is the right fit. Event will attract senior AI researchers, entrepreneurs, and students from across Jateng/DIY region."

**Value proposition:**
1. **Research visibility:** 25-30% mid-senior developers → recruitment for UGM graduate school AI programs
2. **Faculty recruitment:** Access to experienced dev talent (potential adjunct teaching or research collaboration)
3. **Faculty room utilization:** Seminar/auditorium space available for academic collab; builds case for future events
4. **Government relations:** Academic co-branding → potential Komdigi liaison through UGM connections

**Financial ask:**
- Venue cost: **IDR 0-15M** (UGM prestige premium; still well below commercial rate for a ~100-cap room)
- Rationale: University prestige + FX savings on talent recruitment; Break-even for UGM

**Unique angle for Yogyakarta:**
- Event narrative: "AI for social impact" (not just commercial)
- Speakers: Mix tech + social scientists (UGM prides self on interdisciplinary; play to this)
- Attendance target: 35-40% researchers/academics (vs other cities' 10%)

### STIKOM Bali + Co-working Hybrid

**Challenge:** A pure campus room is fine for the 100-pax cap, but doesn't naturally capture the Canggu/Ubud nomad scene. The hybrid model is now about *audience mix and networking vibe*, not overflow capacity.

**Solution: Hybrid model (optional)**
- Daytime (9am-1pm): STIKOM auditorium + academic track (keynotes, panels) — ~100 seated (well within STIKOM capacity)
- Lunch break (1-2pm): optional move to co-working venue
- Afternoon (2-6pm): Co-working + networking (Biliq, Outpost, Ubud Coworking) — same ~100 attendees, relaxed format

**Negotiation (STIKOM):**
- Daytime venue: IDR 0-10M (campus rate)
- Evening co-working (optional): IDR 5-10M (casual rental; sponsor pitch area)

**Unique positioning for Bali:**
- "Nomad developer pipeline" (Canggu/Ubud diaspora target ~30% of attendees)
- Sponsor value: Cursor/Anthropic access to remote-work dev culture
- Content angle: "Building AI startups from anywhere" (appeals to founder segment)

---

## 3. CATERING: RFQ SCOPE & NEGOTIATION

### Catering Scope (~100-pax, full-day event) — 75K nasi-kotak format

Per cost-structure.md v3.1, catering is capped at **IDR 75K/pax (nasi kotak premium + light snack box + kopi/teh self-service)**. No separate premium-tier catering line — everyone gets the same box; Pro-tier benefit is the dedicated lane and networking, not a different meal.

**Coffee/tea self-service (all day)**
- Kopi/teh station (self-service, refilled), water station
- Folded into the 75K box budget (~5-7K/pax allocation)

**Lunch — nasi kotak (12-1:30pm)**
- Rice + main protein (chicken + vegetarian option) in a single box format
- Premium nasi kotak vendor (see cost-structure.md vendor shortlists per city)
- ~38-50K/pax box cost

**Snack box (afternoon)**
- Light snack box (kue/roti/fruit)
- ~12-15K/pax

**Format ceiling:** combo lands at ~60-75K/pax (e.g. Alarasa Basic 38K + snack 15K + kopi 7K = 60K; Damar Bali Paket D 50K + Coffee Break 25K = 75K exact). 75K is the **hard ceiling**, not the target.

**Anti-waste rule (from cost-structure.md):** Order **~100 box per event** — that matches the 100-attendance cap, curated from 150-180 RSVP at 60-65% conversion (35-40% no-show). If RSVP lands at the 150 low end, drop to ~90 box.

**Total catering cost:**
- ~100 box × 75K × 3 events = **IDR 22.5M** (planning baseline)
- ~90 box × 75K × 3 events = **IDR 20.25M** (lean)
- Consistent with cost-structure.md catering line (20–22.5M)

### RFQ Prep (May 28 - June 15, 2026)

**Caterer selection criteria:**
1. Multi-city capacity (can serve Jakarta + Yogyakarta + Bali)
2. Dietary accommodation (vegetarian, halal, gluten-free awareness)
3. Setup speed (2-3 hour delivery + 1 hour setup for venue-based service)
4. Cost competitiveness (target ≤75K/pax all-in nasi-kotak + snack + kopi; this is the cost-structure.md ceiling)
5. Reference check (other tech events, corporate lunches)

**RFQ timeline:**
- [ ] Send RFQ to 3-5 caterers per city (May 28 - June 5)
- [ ] Collect quotes + menu options (June 5-10)
- [ ] Shortlist to 1-2 per city (June 10-15)
- [ ] Negotiate volume discount (if 3-city contract, target -10-15% per unit) (June 15-20)
- [ ] Lock contract + prepayment terms by June 30

**Negotiation talking points:**
- "3-city contract (~300 total pax across 3 events) = repeat business across cities"
- "Same caterer across 3 cities = repeat business + referral opportunity"
- "Possibility of Round 2 (Q1-Q2 2027, 3 cities again) if this runs well"
- "Single nasi-kotak format keeps your prep simple; we just need consistent quality + halal/vegetarian options"

> Note: at ~100 box/event the volume lever is weaker than at large scale — lead with the multi-city + Round 2 repeat-business angle, not raw volume.

**Risk mitigation:**
- Backup caterer confirmed (same price, same terms) by June 30
- 2-week confirmation before event (final headcount, dietary requests)
- On-site catering manager (1 person per city) to oversee logistics day-of

---

## 4. SPONSOR PITCH: ATTENDANCE DATA & ROI METRICS

### ROI Deck Talking Points (100-pax curated model)

> Pitch the **quality + intimacy** of a curated 100-pax room, not raw reach. At this scale the value is decision-maker density and screened Pro-tier access, not headcount.

**Slide: Event Scale & Audience Composition**
```
Total attendance: 100 per event × 3 cities = 300 developers (HARD CAP, curated)

Demographic mix (per event, ~100 pax):
  • 40% Students (~40 pax)         → Talent funnel (3-5yr ROI)
  • 25% Junior devs (~25 pax)      → Hire-ready + mentor pipeline
  • 25% Mid-level (~25 pax)        → Decision-maker, technical influencer
  • 10% Senior/founder (~10 pax)   → Strategic network (C-level hiring)

Pro tier attendee segmentation:
  • ~50-60 Pro tier (screened, 2+ years experience)     [~55% of ~100]
  • ~40-50 General tier (open, student/junior primary)   [~45% of ~100]

  → Sponsor gets decision-maker access (Pro tier 1:1s) + talent funnel (General tier hiring)
```

**Slide: Hiring Pipeline Benchmark**
```
Candidate conversion metric (Indonesia 2026):
  • 2-3 qualified candidates per 100 attendees (industry baseline)
  • Bridge target: 2-3 candidates per ~100-person event (Bridge estimate, 2-3% conversion)

Cost-per-qualified-candidate (Cursor/Anthropic perspective):
  • Traditional recruiting: IDR 30-50M per hire (3-6 month engagement)
  • Curated-event quality means higher signal-per-attendee vs an open mass event

Post-event transparency (3-month tracking):
  • Attendee-to-application conversion
  • Interview conversion rate
  • Offer rate
  • 6-month adoption rate (Cursor tool usage check-in)

  → Bridge commits to transparent metrics dashboard (sponsor differentiator)
```

**Slide: Sponsorship Package (100-pax model — pricing per cost-structure.md v3.1 §7)**

| Package | Price | Benefits |
|---|---|---|
| **Platinum / Anchor (Max 1 per city)** | IDR 80-150M | Keynote slot + sponsor booth (prime location) + reserved Pro tier seats + post-event hiring report + lead follow-up email blast |
| **Gold (Max 2 per city)** | IDR 40-80M | Panel slot or product demo + sponsor booth (standard) + reserved Pro tier seats + lead list |
| **Silver (Max 3 per city)** | IDR 20-40M | Sponsor booth only + reserved Pro tier seats + attendee list (post-event) |
| **Community (In-kind)** | IDR 0 | AWS/GCP credits, GPU access, tech services = valued at 10-20M notional |

**Anchor cost-per-reach metric (Bridge estimate):**
- An anchor sponsor reaches a fully curated, screened ~100-pax room — cost-per-reach is higher per head than a mass event, but signal quality is the trade-up.
- Lead the pitch with quality-per-attendee and Pro-tier 1:1 access, not cost-per-head.

> Reference: full sponsor pricing rationale + revenue scenarios (Bear 130M / Base 380M / Bull 600M across 3 cities) live in cost-structure.md v3.1 §7.

---

## 5. MARKETING CAMPAIGN: ATTENDANCE TARGET MESSAGING

### Pre-launch messaging (Soft-launch early June)

**Target: 40-50 RSVP in soft-launch (1 city, 2 weeks)**

Campaign headline:
> **"Bridge AI Roadshow: Where Indonesian Developers Meet Global AI"**
> Free entry. 3 cities (Jakarta / Yogyakarta / Bali). Learn Cursor, Anthropic AI, and more. A curated room of Indonesia's AI builders.

Channels (soft-launch RSVP, ~40-50 total — Bridge estimate):
1. **Build Club Slack** (internal announcement, 2,500 members) — recruitment target: 15-20 RSVP
2. **GDG Indonesia chapters** (mailing, Slack channels) — 10-15 RSVP
3. **Campus marketing** (BINUS, UGM, STIKOM) — 8-12 RSVP
4. **Cursor ambassador network** — 5-8 RSVP
5. **Reddit r/indonesia + r/learnprogramming** — 2-5 RSVP
6. **Twitter/LinkedIn (Bridge account)** — 2-5 RSVP

**Soft-launch goal:** 40-50 RSVP from 1 city in 2 weeks → validate 60-65% conversion assumption (→ ~100 attendance from 150-180 RSVP at full launch)

### Full-launch messaging (July 1+)

**Target: 150-180 RSVP per event, 450-540 across 3 cities (3-4 weeks)**

Messaging shift (post-validation):
> **"300 Builders. 3 Cities. 1 AI Future."**
> Jakarta (July 15) | Yogyakarta (July 29) | Bali (Aug 12)
> Hear from Cursor, Anthropic, local founders. Learn hands-on. Join a curated room of developers building AI in Indonesia — 100 seats per city, invite-curated.

Audience segmentation:

**Segment A: Experienced devs (Pro tier target)**
- Message: "VIP networking. Meet decision-makers. Exclusive Pro track."
- Channels: LinkedIn (targeted), Build Club (internal), GDG verified members (email)
- CTA: "Apply for Pro tier (screened, 2+ years experience)"

**Segment B: Students & juniors (General tier)**
- Message: "Free event. Learn from the best. Build your AI career."
- Channels: Campus mailing, Reddit, Instagram/TikTok (short clips of speakers), Twitter
- CTA: "Register now (first come, first served)"

**Segment C: Founders & remote workers (Bali-specific)**
- Message: "Nomad dev community event. Work-life-code balance. Network with founders."
- Channels: Canggu/Ubud co-working Slack groups, Nomad List, remote worker communities
- CTA: "Join the evening session (co-working, casual)."

---

## 6. ON-SITE LOGISTICS: CAPACITY & CROWD MANAGEMENT

### Venue Layout (~100-pax model)

**Auditorium (~100 seated):**
```
┌────────────────────────────────────────────────┐
│  STAGE (Speaker podium, AV screen)             │
├────────────────────────────────────────────────┤
│                                                │
│  Rows 1-8 (~70-80 seats, general section)      │
│  Front rows (~20 seats, Pro tier + sponsor VIP)│
│                                                │
│  (No standing room needed at 100-pax cap)      │
└────────────────────────────────────────────────┘

Booth area (sponsor tables, 3-4 tables per city):
  • Positioned at auditorium entrance/exit (max foot traffic)
  • 1 table per Gold sponsor
  • Shared table for Silver sponsors (2-3 per table)

Networking lounge (Pro tier reserved, 20-30 capacity):
  • Separate room or corner (if venue allows)
  • High-top tables (3-4 tables)
  • Sponsor 1:1 booking stations (calendar software, signup sheet)
```

**Co-working session (Bali only, ~100 pax, same attendees):**
```
Evening venue (4-6pm):
  • Casual seating (couches, low tables)
  • 1-2 sponsor booth area (more relaxed vibe)
  • Networking-focused (no formal presentations)
  • Refreshment station (snacks, coffee)
```

### Staffing & Crowd Management

**On-site team per city (4-6 people — leaner at 100-pax scale):**

1. **Check-in coordinator** (1-2 people)
   - Assign name badges (Pro/General tier distinction)
   - Scan QR code (attendance tracking)
   - Direct attendee to correct auditorium lane

2. **Booth liaison** (1 person)
   - Monitor sponsor booth areas
   - Facilitate 1:1 sponsor meetings (Pro tier)
   - Collect sponsor feedback (satisfaction NPS)

3. **Floor / food-line management** (1 person)
   - Monitor auditorium (~100 seated, well within room capacity)
   - Manage nasi-kotak distribution + kopi station queue (prevent bottleneck at lunch)
   - Guide attendees to co-working session (if Bali)

4. **AV/Tech support** (1-2 people)
   - Manage livestream (recording for post-event content)
   - Troubleshoot speaker tech (mic, slide transitions)
   - Backup internet connectivity

5. **Liaison manager** (1 person, Bridge team lead — founders unpaid for pilot)
   - Overall event coordination
   - Sponsor satisfaction check-ins
   - Real-time problem solving

**Cost implication:** IDR 4-8M per city (3-4 local/student staff at 500K-1M per person; Bridge founder lead is unpaid for the pilot). Consistent with cost-structure.md operational-hidden line; no founder salary booked.

### Security & Insurance

**Security needs (~100-person event):**
- 1-2 security guards (entrance/exit monitoring; campus security usually covers this in-kind)
- Insurance: liability + guest accident coverage (optional add-on; see cost-structure.md ops line)

**Risk mitigation:**
- Fire code / capacity check pre-event (ensure the ~100-cap room is rated for the headcount)
- Emergency exit signage + warden briefing
- First aid kit on-site (1 trained staff)
- Campus security coordination (BINUS/UGM security team on standby)

---

## 7. POST-EVENT METRICS & REPORTING (SPONSOR ROI TRACKING)

### Attendee Data Collection (On-site)

At check-in:
- Collect name, email, company, role (already in registration system)
- Add: **Hiring intent** (checkbox: "I'm hiring" | "I'm looking for job" | "Learning only")

Post-event email (within 24 hours):
- NPS question: "How likely to recommend Bridge to a colleague?" (0-10 scale)
- Sponsor feedback: "Which sponsor booth did you find most valuable?" (dropdown)
- Follow-up intent: "Interested in Cursor / Anthropic resources?" (checkbox)

### 3-Month Post-Event Report (Sponsor Deliverable)

Metrics dashboard (per sponsor):

| Metric | Target | Data source |
|---|---|---|
| **Reach** | | |
| Attendees reached | ~100 | Registration system |
| Booth visits | 50+ | Sponsor tracker form |
| 1:1 meetings held | 10-20 | Sponsor calendar |
| | | |
| **Engagement** | | |
| Follow-up email opens | 40%+ | Email platform tracking |
| Website visits (sponsor link) | 30+ | UTM tracking |
| Tool trial signups | 15+ | Sponsor conversion data |
| | | |
| **Quality** | | |
| Pro tier attendees met | 10+ | Registration tier flag |
| Attendee NPS (post-event) | 7.0+ | Survey data |
| Sponsor satisfaction NPS | 8.0+ | Sponsor feedback form |
| | | |
| **Hiring Pipeline** | | |
| Qualified applications received | 2-3 | Sponsor HR system |
| Interview conversions | 1-2 | Sponsor HR system |
| Offer conversions | 0-1 | Sponsor HR system |
| Hire completion (6-month check) | 70%+ retention | Sponsor HR system |

**Sponsor reporting format:**
- PDF report (1-pager per sponsor, key metrics highlighted)
- Data sheet (CSV with individual attendee engagement data if they consent)
- Quarterly follow-up check-in (3-month, 6-month, 12-month hiring outcomes)

### Bridge Internal Metrics (Investor reporting)

Track for Pak Damon + Round 2 planning:

- **Attendee quality:** % Pro tier attendance, % experienced dev, average NPS
- **Cost efficiency:** Cost per attendee, cost per qualified candidate
- **Sponsor satisfaction:** Sponsor NPS, sponsor repeat booking intention (Round 2)
- **Community impact:** LinkedIn mentions, Twitter reach, Build Club sentiment (qualitative)
- **Conversion velocity:** Registration → attendance, attendance → lead, lead → hire
- **Profitability:** Gross margin per event, total pilot margin, working capital recovery timeline

---

## 8. CONTINGENCY & RISK MITIGATION

### Risk: No-show rate exceeds 40% (conversion drops below 60%)

**Scenario:** 150-180 RSVP → fewer than ~90 attendees (instead of the ~100 cap)

**Mitigation:**
- 2-week soft-launch test (June) to validate conversion assumption early; if <60%, raise RSVP target toward the 180 high end + adjust catering pre-booking
- SMS reminder 2 days before (higher conversion vs email alone; +5-10% attendance lift expected)
- Flexible catering contract (allow final headcount adjustment 1 week pre-event; drop to ~90 box if RSVP lands low)

### Risk: RSVP demand exceeds the curated cap

**Scenario:** RSVP demand outpaces the 100-attendance cap (especially in Jakarta)

**Mitigation:**
- Cap RSVP at 180 per event (technical limit in registration platform) to protect the 100-attendance hard cap
- Create waitlist (offer alternate dates, future roadshow, or satellite event)
- Communicate clearly: "Curated, limited to 100 seats. RSVP closes when the curated list is full."

### Risk: Catering cost inflation (75K/pax ceiling not achievable)

**Scenario:** Best quote pushes above the 75K/pax all-in ceiling

**Mitigation:**
- RFQ 5-6 caterers per city (more competition = lower pricing); see cost-structure.md vendor shortlists (several land 38-50K/box)
- Shift to simpler nasi-kotak (rice + 1 protein, lighter snack) to stay under 75K
- Negotiate multi-city repeat-business discount (3 events, same caterer)
- Fallback: snack-only / half-day format pulls per-pax well below 75K (cost-structure.md hard floor ~6M for catering across 3 kota)

### Risk: Sponsor budget delayed (cash flow squeeze)

**Scenario:** Sponsor payment delayed post-event (net 60+ days) but Bridge needs pre-event catering payment

**Mitigation:**
- Pak Damon working-capital float (60-90M within the 160-210M ask covers opex pre-event; see cost-structure.md §8)
- Negotiate catering 50% deposit due 2 weeks pre-event; 50% due post-event (allow 30-day payment)
- Sponsor contract: require 30% upfront payment (T-30) + 70% post-event (T+30)

### Risk: University MOU approval timeline slips

**Scenario:** Dean delays response; MOU not signed until July (instead of June)

**Mitigation:**
- Outreach to 6 universities (2 per city) simultaneously (don't rely on 1 first choice)
- Target dean of CS/Engineering (faster decision) vs rektor (bureaucracy)
- Escalate to Pak Damon's Red Asia network (BINUS, UGM may have existing relationships)
- Fallback venue: co-working space or corporate partner venue (costlier but faster approval)

### Risk: AV/streaming equipment failure

**Scenario:** Livestream drops during keynote; speaker mic fails

**Mitigation:**
- 2-person AV tech crew per city (not 1; enables redundancy)
- Test all equipment 2 days pre-event (speaker mics, projectors, internet connection)
- Backup power (generator, UPS) if venue power grid unreliable
- Offline backup plan: record on-site camera + upload post-event (if livestream fails)

---

## 9. DECISION MATRIX: 100-PAX MODEL (Quick Reference)

The pivot to a **100-pax hard cap per event (300 total)** settles most of the old scale debates. Use this table when attendance-related cost/operational questions arise. The only live variation now is RSVP target *within* the curated cap (lean ~150 RSVP vs full ~180 RSVP).

| Decision point | Lean (~150 RSVP) | Standard (~180 RSVP → 100 attendance) ✓ |
|---|---|---|
| **Should we increase catering budget?** | No; ~90 box × 75K | No; ~100 box × 75K (ceiling, ~22.5M total) |
| **Should we hire external event agency?** | No; internal team + student staff | No; local liaisons + 3-4 staff per city |
| **Should we cap RSVP?** | Cap RSVP ~150 | Cap RSVP at 180; 100-attendance hard cap |
| **Should we upgrade registration platform?** | Luma free sufficient | Luma paid (~400K/mo) only if approval automation needed |
| **Should we create Pro tier?** | Yes; essential for curated quality | Yes; ~50-60 Pro tier per event |
| **Should we negotiate bigger venue?** | No; ~100-cap room | No; ~100-cap room (campus auditorium/lecture room) |
| **Should we increase speaker honoraria?** | No; mostly pro-bono via community | No; mostly pro-bono via community |
| **Should we add security guards?** | Campus security in-kind | 1-2 per city if campus doesn't cover |

**Decision rule:** Default to the **Standard ~180 RSVP target** (lands ~100 attendance at 60-65% conversion). Drop toward Lean ~150 RSVP only if:
- Soft-launch conversion runs above 65% (fewer RSVPs needed to fill 100)
- Catering or venue pre-booking needs a tighter headcount commitment

> The 100-pax cap is a curation decision, not a capacity ceiling — do NOT scale up just because a venue is bigger or a sponsor commits more. Larger scale is a Round 2 question, not a pilot lever.

---

## FINAL CHECKLIST: LAUNCH READINESS (June 1, 2026)

**REGISTRATION PLATFORM:**
- [ ] Platform selected (Luma free/paid recommended at 100-pax scale)
- [ ] 3 event instances created (Jakarta / Yogyakarta / Bali)
- [ ] Form fields configured (custom questions, tier logic)
- [ ] Email templates designed (confirmation, reminder, approval)
- [ ] Test registrations completed (5+ dummy signups, end-to-end flow tested)

**VENUES:**
- [ ] 6 universities contacted (2 per city)
- [ ] Venue decision-maker identified (dean name, email, phone)
- [ ] 3 venues confirmed (1 per city); MOUs drafted (not yet signed)
- [ ] Backup venues identified (if MOU falls through)

**CATERING:**
- [ ] RFQ sent to 5-6 caterers per city
- [ ] Quotes received + analyzed
- [ ] 1-2 caterers shortlisted per city
- [ ] Volume discount negotiation in progress

**MARKETING:**
- [ ] Campaign messaging finalized (brand voice, headline, CTA)
- [ ] Marketing channels identified (Build Club, GDG, campus, social)
- [ ] Soft-launch timeline set (June 5-15, target 40-50 RSVP in 1 city)

**SPONSOR OUTREACH:**
- [ ] Cursor pre-pitch scheduled (confirm anchor sponsorship)
- [ ] Sponsorship packages defined (Platinum/Gold/Silver tiers, benefits, pricing)
- [ ] Anthropic outreach initiated
- [ ] Tier 3 sponsor pipeline identified (AWS, GCP, Lintasarta, local AI startups)

**OPERATIONAL:**
- [ ] Local community liaison identified per city (point person for vendor coordination)
- [ ] On-site staffing plan drafted (check-in, booth, crowd management, AV)
- [ ] Insurance & security requirements clarified
- [ ] Risk mitigation plan documented (this playbook)

---

**Document owner:** Operations Lead (Bridge)  
**Last updated:** 2026-05-29 (rescaled to 100-pax curated model per cost-structure.md v3.1)  
**Next review:** 2026-06-15 (post-soft-launch, validate assumptions)
