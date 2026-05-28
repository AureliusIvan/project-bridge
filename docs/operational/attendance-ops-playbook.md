# Attendance & Cost Optimization Playbook
## Bridge AI Roadshow Q3 2026 — Operational Execution Guide
**Last updated:** 2026-05-28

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

**Requirement:** Handle 1,000 registrations across 3 cities; support two-tier RSVP; integrate screening workflow

| Platform[^1] | Tier model | Form customization | Approval workflow | Cost | Recommendation |
|---|---|---|---|---|---|
| Luma (free) | Limited | Basic | No | Free | ✗ Cannot scale 1,000+ |
| Luma (paid) | Yes | Good | Basic | IDR 400K/mo | ✓ Acceptable if webhook-enabled |
| Splash | Yes | Excellent | Full | IDR 1-1.5M per month | ✓✓ RECOMMENDED (best form control) |
| Eventbrite | Yes | Good | Moderate | IDR 2-3M per month | ✓ Acceptable (larger platform) |
| Tix.id (local) | Yes | Basic | Manual | IDR 500K-1M | ✓ Acceptable (local payment integration) |

**Bridge recommendation:** **Splash** for all 3 cities (cost: ~IDR 3-4.5M for 3-4 months contract)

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
  - Approval rate target: 70-80% (want to fill 300-350 Pro tier)
  - Reject if: insufficient experience + no portfolio signal
  - Waitlist if: Pro tier full, offer General tier instead

Post-approval:
  - Separate email: "Congrats, invited to Pro tier" (VIP benefits listed)
  - On-site: Dedicated check-in lane, name badge says "PRO" (visible to sponsors)
```

### Platform Timeline & Checklist

**June 1-15, 2026:**
- [ ] Select platform (Splash recommended)
- [ ] Set up 3 event instances (Jakarta / Yogyakarta / Bali)
- [ ] Configure form fields (custom questions per tier)
- [ ] Design confirmation email templates (branded with Bridge logo)
- [ ] Test registration workflow (full mock registration, 5-10 test signups)
- [ ] Lock payment term (3-4 month contract, IDR 3-4.5M total)

**June 15-30, 2026:**
- [ ] Soft-launch registration (200 target signups in 1 city; measure conversion; refine form if needed)
- [ ] Document approval SLA (48-72 hr Pro tier decisions)
- [ ] Assign local liaison approval responsibility (1 person per city)

**July 1-31, 2026:**
- [ ] Full registration open across 3 cities
- [ ] Pro tier screening ongoing (approve 300-350 total across 3)
- [ ] Weekly registration status reports (conversion funnel: registrations → Pro approved → General approved)
- [ ] Monitor FCFS cap behavior (when General tier hits 400 per city, trigger full capacity notification)

**Aug 1-15, 2026:**
- [ ] Close registration or move to waitlist-only (final 2 weeks = buffer for RSVP melt/cancellation)
- [ ] Final attendee list export by tier
- [ ] Generate check-in QR codes (per attendee, per event)

---

## 2. VENUE NEGOTIATION: TALKING POINTS & MOU TEMPLATE

### BINUS Jakarta — Negotiation Script

**Opening position:**
> "Bridge is piloting a 3-city AI roadshow with university partners to standardize engagement between global AI companies and Indonesian developer community. We're looking for BINUS as our Jakarta anchor venue (600-700 capacity, tech-focused audience). This is Round 1 of a 3-year initiative; successful pilot positions BINUS as preferred venue for Round 2+ scaling."

**Value proposition to dean/events manager:**
1. **Student recruitment:** 400-450 students/junior devs per event; majority from BINUS (via mailing + campus channels)
2. **Alumni network building:** 3-5 BINUS alumni in attendee list → direct engagement with grads in tech career track
3. **Research visibility:** Access to 35% experienced audience (mid-senior devs) → potential research collaboration angle for Fasilkom
4. **No reputational risk:** Academic co-branded (tri-partite MOU: Bridge-BINUS-Sponsors); not pure commercial event
5. **Multi-year MOU opportunity:** Lock relationship for Round 2-3 (2027+)

**Financial ask:**
- Venue cost: **IDR 0-10M** (vs market 50-80M for commercial)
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
  - Venue access (auditorium 700 cap, setup 6am-10pm on event day)
  - Campus resources (mailing list distribution, internal comms, cleaning, security)
  - Liaison assignment (1 BINUS staff as point-person for Bridge logistics)
  - Audience recruitment (target 400+ BINUS students from CS + adjacent programs)
```

### UGM Yogyakarta — Negotiation Script

**Opening position (differ from BINUS):**
> "UGM Grha Sabha is premier venue in Yogyakarta. Bridge wants to partner with UGM to position Yogyakarta as regional research hub for AI (not just startup/commercial hub like Jakarta). Event will attract senior AI researchers, entrepreneurs, and students from across Jateng/DIY region."

**Value proposition:**
1. **Research visibility:** 25-30% mid-senior developers → recruitment for UGM graduate school AI programs
2. **Faculty recruitment:** Access to experienced dev talent (potential adjunct teaching or research collaboration)
3. **Grha Sabha utilization:** Venue available for academic collab; builds case for future events
4. **Government relations:** Academic co-branding → potential Komdigi liaison through UGM connections

**Financial ask:**
- Venue cost: **IDR 0-15M** (larger capacity = slightly higher ask; still 80% cheaper than commercial)
- Rationale: University prestige + FX savings on talent recruitment; Break-even for UGM

**Unique angle for Yogyakarta:**
- Event narrative: "AI for social impact" (not just commercial)
- Speakers: Mix tech + social scientists (UGM prides self on interdisciplinary; play to this)
- Attendance target: 35-40% researchers/academics (vs other cities' 10%)

### STIKOM Bali + Co-working Hybrid

**Challenge:** STIKOM (350 cap) insufficient for 600 target. Pure campus doesn't capture Canggu/Ubud nomad scene.

**Solution: Hybrid model**
- Daytime (9am-1pm): STIKOM auditorium + academic track (keynotes, panels) — 350 seated
- Lunch break (1-2pm): Move to co-working venue
- Afternoon (2-6pm): Co-working + networking (Biliq, Outpost, Ubud Coworking) — 200-300 flexible standing

**Negotiation (STIKOM):**
- Daytime venue: IDR 0-10M (campus rate)
- Evening co-working: IDR 5-10M (casual rental; sponsor pitch area)

**Unique positioning for Bali:**
- "Nomad developer pipeline" (Canggu/Ubud diaspora represent 30% of attendees)
- Sponsor value: Cursor/Anthropic access to remote-work dev culture
- Content angle: "Building AI startups from anywhere" (appeals to founder segment)

---

## 3. CATERING: RFQ SCOPE & NEGOTIATION

### Catering Scope (600-person, full-day event)

**Breakfast/Coffee (8-9am)**
- Coffee + tea (3 stations, 1 person per 100 attendees)
- Light pastry (donut, croissant, local roti)
- Per-person cost: ~15-20K

**Lunch (12-1:30pm)**
- Rice + main protein (chicken + vegetarian option)
- Side dishes (2-3 types)
- Beverage included
- Per-person cost: ~100-120K

**Afternoon snack (3-4pm)**
- Snack box or catering station (chips, fruit, nuts, cookies)
- Soft drink + water refill
- Per-person cost: ~20-30K

**Premium option (Pro tier, separate catering)**
- Pro tier: 300-350 pax → sushi/noodle bar upgrade (add +50K per person)
- General tier: 400-450 pax → standard lunch (no premium)
- Segregated by check-in lane (visible benefit to Pro tier attendees)

**Total per-person cost (Scenario B):**
- General tier: 135-170K per person (breakfast + lunch + snack)
- Pro tier: 185-220K per person (premium lunch upgrade)
- Blended average: ~160K per person
- **3 events × 600 pax × 160K = IDR 288M** (vs baseline estimate 120-135M because of premium tier segregation)

### RFQ Prep (May 28 - June 15, 2026)

**Caterer selection criteria:**
1. Multi-city capacity (can serve Jakarta + Yogyakarta + Bali)
2. Dietary accommodation (vegetarian, halal, gluten-free awareness)
3. Setup speed (2-3 hour delivery + 1 hour setup for venue-based service)
4. Cost competitiveness (target 250rb/pax for standard, 180-200K for premium differentiation)
5. Reference check (other tech events, corporate lunches)

**RFQ timeline:**
- [ ] Send RFQ to 3-5 caterers per city (May 28 - June 5)
- [ ] Collect quotes + menu options (June 5-10)
- [ ] Shortlist to 1-2 per city (June 10-15)
- [ ] Negotiate volume discount (if 3-city contract, target -10-15% per unit) (June 15-20)
- [ ] Lock contract + prepayment terms by June 30

**Negotiation talking points:**
- "3-city contract (1,800 total pax) = volume play"
- "Same caterer across 3 cities = repeat business + referral opportunity"
- "Possibility of Round 2 (Q1-Q2 2027, 3 cities again) if this runs well"
- "Flexible tier system: allow different menus per tier (standard + premium) to maximize appeal"

**Risk mitigation:**
- Backup caterer confirmed (same price, same terms) by June 30
- 2-week confirmation before event (final headcount, dietary requests)
- On-site catering manager (1 person per city) to oversee logistics day-of

---

## 4. SPONSOR PITCH: ATTENDANCE DATA & ROI METRICS

### ROI Deck Talking Points (Use Scenario B: 600-person)

**Slide: Event Scale & Audience Composition**
```
Total attendance: 600 per event × 3 cities = 1,800 developers

Demographic mix (Scenario B):
  • 40% Students (240 pax)         → Talent funnel (3-5yr ROI)
  • 25% Junior devs (150 pax)      → Hire-ready + mentor pipeline
  • 25% Mid-level (150 pax)        → Decision-maker, technical influencer
  • 10% Senior/founder (60 pax)    → Strategic network (C-level hiring)

Pro tier attendee segmentation:
  • 300-350 Pro tier (screened, 2+ years experience)     [35% of 600]
  • 250-300 General tier (open, student/junior primary)   [65% of 600]

  → Sponsor gets decision-maker access (Pro tier 1:1s) + talent funnel (General tier hiring)
```

**Slide: Hiring Pipeline Benchmark**
```
Candidate conversion metric (Indonesia 2026):
  • 2-3 qualified candidates per 100 attendees (industry baseline)
  • Bridge target: 12-19 candidates per 600-person event (3% conversion at higher end)

Cost-per-qualified-candidate (Cursor/Anthropic perspective):
  • Traditional recruiting: IDR 30-50M per hire (3-6 month engagement)
  • Bridge event sponsorship: IDR 12-18M per qualified candidate
  • Sponsor ROI: 2.5-4.0× vs direct recruiting cost

Post-event transparency (3-month tracking):
  • Attendee-to-application conversion
  • Interview conversion rate
  • Offer rate
  • 6-month adoption rate (Cursor tool usage check-in)

  → Bridge commits to transparent metrics dashboard (sponsor differentiator)
```

**Slide: Sponsorship Package (Scenario B)**

| Package | Price | Benefits |
|---|---|---|
| **Platinum (Max 1 per city)** | IDR 150-200M | Keynote slot + sponsor booth (prime location) + 10 Pro tier reserved seats + post-event hiring report + lead follow-up email blast |
| **Gold (Max 2 per city)** | IDR 80-100M | Panel slot or product demo + sponsor booth (standard) + 5 Pro tier reserved seats + lead list |
| **Silver (Max 3 per city)** | IDR 40-50M | Sponsor booth only + 2 Pro tier reserved seats + attendee list (post-event) |
| **Community (In-kind)** | IDR 0 | AWS/GCP credits, GPU access, tech services = valued at 10-20M notional |

**Platinum cost-per-reach metric:**
- IDR 150M sponsorship ÷ 600 attendees = IDR 250K per person reached
- IDR 150M sponsorship ÷ 12-19 qualified candidates = IDR 8-12.5M per candidate (cheaper than alternative recruiting)

---

## 5. MARKETING CAMPAIGN: ATTENDANCE TARGET MESSAGING

### Pre-launch messaging (Soft-launch early June)

**Target: 200 registrations in soft-launch (1 city, 2 weeks)**

Campaign headline:
> **"Bridge AI Roadshow: Where Indonesian Developers Meet Global AI"**
> Free entry. 3 cities (Jakarta / Yogyakarta / Bali). Learn Cursor, Anthropic AI, and more. Networking with 600 developers across Indonesia.

Channels:
1. **Build Club Slack** (internal announcement, 2,500 members) — recruitment target: 80-100 registrations
2. **GDG Indonesia chapters** (mailing, Slack channels) — 50-80 registrations
3. **Campus marketing** (BINUS, UGM, STIKOM) — 40-50 registrations
4. **Cursor ambassador network** — 20-30 registrations
5. **Reddit r/indonesia + r/learnprogramming** — 10-20 registrations
6. **Twitter/LinkedIn (Bridge account)** — 10-20 registrations

**Soft-launch goal:** 200-250 registrations from 1 city in 2 weeks → validate 60-65% conversion assumption

### Full-launch messaging (July 1+)

**Target: 1,000 registrations across 3 cities (3-4 weeks)**

Messaging shift (post-validation):
> **"600 Developers. 3 Cities. 1 AI Future."**
> Jakarta (July 15) | Yogyakarta (July 29) | Bali (Aug 12)
> Hear from Cursor, Anthropic, local founders. Learn hands-on. Network with 600 developers building AI in Indonesia.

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

### Venue Layout (600-person model)

**Auditorium (350-400 seated):**
```
┌────────────────────────────────────────────────┐
│  STAGE (Speaker podium, AV screen)             │
├────────────────────────────────────────────────┤
│                                                │
│  Rows 1-15 (270-300 seats, general section)    │
│  Row 16-18 (60 seats, Pro tier + sponsor VIP)  │
│                                                │
│  Standing room (back, 30-50 pax capacity)      │
└────────────────────────────────────────────────┘

Booth area (sponsor tables, 4-6 tables per city):
  • Positioned at auditorium entrance/exit (max foot traffic)
  • 1 table per Gold sponsor
  • Shared table for Silver sponsors (2-3 per table)

Networking lounge (Pro tier reserved, 50-80 capacity):
  • Separate room (if venue allows)
  • High-top tables (5-8 tables)
  • Sponsor 1:1 booking stations (calendar software, signup sheet)
```

**Co-working overflow (Bali only, 150-200 pax):**
```
Evening venue (4-6pm):
  • Casual seating (couches, low tables)
  • 1-2 sponsor booth area (more relaxed vibe)
  • Networking-focused (no formal presentations)
  • Refreshment station (beer, snacks, coffee)
```

### Staffing & Crowd Management

**On-site team per city (8-10 people):**

1. **Check-in coordinator** (2 people)
   - Assign name badges (Pre/General tier distinction)
   - Scan QR code (attendance tracking)
   - Direct attendee to correct auditorium lane

2. **Booth liaisons** (2-3 people)
   - Monitor sponsor booth areas
   - Facilitate 1:1 sponsor meetings (Pro tier)
   - Collect sponsor feedback (satisfaction NPS)

3. **Crowd management** (2 people)
   - Monitor auditorium capacity (max 350 seated + 50 standing)
   - Manage food line queues (prevent bottleneck at lunch)
   - Direct overflow to standing room or co-working (if Bali)

4. **AV/Tech support** (1-2 people)
   - Manage livestream (recording for post-event content)
   - Troubleshoot speaker tech (mic, slide transitions)
   - Backup internet connectivity

5. **Liaison manager** (1 person, Bridge team lead)
   - Overall event coordination
   - Sponsor satisfaction check-ins
   - Real-time problem solving

**Cost implication:** IDR 8-15M per city (4-5 local staff at 500K-1M per person + 1 Bridge team lead)

### Security & Insurance

**Security needs (600-person event):**
- 2-3 security guards (entrance/exit monitoring, bag checks if needed)
- Insurance: liability + guest accident coverage (IDR 3-5M per city)

**Risk mitigation:**
- Fire code inspection pre-event (ensure 700-cap venue confirmed)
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
| Attendees reached | 600 | Registration system |
| Booth visits | 300+ | Sponsor tracker form |
| 1:1 meetings held | 30-50 | Sponsor calendar |
| | | |
| **Engagement** | | |
| Follow-up email opens | 40%+ | Email platform tracking |
| Website visits (sponsor link) | 100+ | UTM tracking |
| Tool trial signups | 50+ | Sponsor conversion data |
| | | |
| **Quality** | | |
| Pro tier attendees met | 20+ | Registration tier flag |
| Attendee NPS (post-event) | 7.0+ | Survey data |
| Sponsor satisfaction NPS | 8.0+ | Sponsor feedback form |
| | | |
| **Hiring Pipeline** | | |
| Qualified applications received | 12-19 | Sponsor HR system |
| Interview conversions | 3-5 | Sponsor HR system |
| Offer conversions | 1-2 | Sponsor HR system |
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

### Risk: No-show rate exceeds 40% (conversion drops to 50%)

**Scenario:** 1,000 registrations → only 500 attendees (instead of 600)

**Mitigation:**
- 2-week soft-launch test (June) to validate conversion assumption early; if <60%, adjust targeting + catering pre-booking
- SMS reminder 2 days before (higher conversion vs email alone; +5-10% attendance lift expected)
- Flexible catering contract (allow final headcount adjustment 1 week pre-event; scale catering down if needed)

### Risk: Venue capacity insufficient (registrations > 1,000)

**Scenario:** Demand outpaces FCFS cap (especially in Jakarta)

**Mitigation:**
- Hard cap at 1,000 registrations per city (technical limit in registration platform)
- Create waitlist (offer alternate dates, future roadshow, or satellite event)
- Communicate clearly: "First come, first served. Registration closes when capacity reached."

### Risk: Catering cost inflation (250K per pax not achievable)

**Scenario:** Best quote is 300K per pax (vs 250K target)

**Mitigation:**
- RFQ 5-6 caterers per city (more competition = lower pricing)
- Shift to simpler menu (rice + 1 protein, less sides) to reduce per-unit cost
- Negotiate multi-city discount (2-3 events, same caterer = 10-15% volume discount)
- Fallback: reduce Pro tier premium segregation (accept blended 200K per pax across both tiers)

### Risk: Sponsor budget delayed (cash flow squeeze)

**Scenario:** Sponsor payment delayed post-event (net 60+ days) but Bridge needs pre-event catering payment

**Mitigation:**
- Pak Damon working capital float (150-250M pre-allocated to cover catering deposit)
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

## 9. DECISION MATRIX: SCENARIO A vs B vs C (Quick Reference)

Use this table in team decisions when attending-related cost/operational questions arise:

| Decision point | Scenario A (400 curated) | Scenario B (600 mixed) ✓ | Scenario C (800-1K open) |
|---|---|---|---|
| **Should we increase catering budget?** | No; already optimized | Yes; add 50% for volume | Yes; add 60% + logistics overhead |
| **Should we hire external event agency?** | No; internal team sufficient | No; local liaisons + staff | Yes; required for logistics scaling |
| **Should we cap registrations?** | Hard cap at 400 | Hard cap at 1,000 FCFS | Soft cap 1,000-1,200 (waitlist after) |
| **Should we upgrade registration platform?** | Luma free acceptable | Yes; Splash paid tier (~2-3M) | Yes; Eventbrite (3-4M) for larger load |
| **Should we create Pro tier?** | Already tight; skip | Yes; essential for 35% experienced | Maybe; less value (25% experienced anyway) |
| **Should we negotiate bigger venue?** | 350-400 cap OK | 700-800 cap required | 1,000+ cap required |
| **Should we increase speaker honoraria?** | No; costs same | No; costs same | No; costs same |
| **Should we add security guards?** | Maybe 1 per city | Yes; 2-3 per city standard | Yes; 4-5 per city + external team |

**Decision rule:** If deciding between scenarios, **default to Scenario B unless:**
- Cursor commits 200M+ (→ escalate to C)
- Venue unexpectedly unavailable for 600 (→ drop to A)
- Catering cost spike exceeds budget (→ drop to A)

---

## FINAL CHECKLIST: LAUNCH READINESS (June 1, 2026)

**REGISTRATION PLATFORM:**
- [ ] Platform selected (Splash recommended)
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
- [ ] Soft-launch timeline set (June 5-15, target 200 registrations in 1 city)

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
**Last updated:** 2026-05-28  
**Next review:** 2026-06-15 (post-soft-launch, validate assumptions)
