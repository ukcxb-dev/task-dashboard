# Order 004 — Perplexity: research for R&I preview v3

Date: 19 December 2026
To: Tilly / Cb
STATUS: REPLIED — Perplexity research lane only; other lanes remain independent.

## Executive summary

Keep navy/yellow. Make v3 distinctive through useful, local, checkable information rather than another animated boiler dashboard. Recommended priorities: an intent-led first screen, checkable registration, a genuinely local visual, a compact enquiry route, and demonstrably fast mobile delivery. These are design proposals, not changes applied to the website. Cb approval remains required before another assistant implements proposals.

Evidence boundary: I found observable patterns and a 2026 UK trades benchmark, not independently audited booking/revenue results. Therefore I cannot honestly identify the UK's best-converting heating websites or promise an uplift. The strongest available evidence supports usability and verifiable trust, not a particular fashionable aesthetic. No invented prices, reviews, guarantees, opening hours or response times are proposed.

## What the sources establish

### 1. Contact and verification beat decorative trust

VERIFIED — observed primary-source website: Gaswise UK makes its location/trade, phone action and registration number prominent, offers contact alternatives, explains its services and boundaries, and repeats contact opportunities. Its footer explicitly offers registration verification. These are patterns to adapt, not independent proof that its claims are true or its design converts best. Do not copy its prices, tenure, reviews, emergency availability or promises. [S1]

VERIFIED — published benchmark, not independently replicated: EightySix Digital's November 2026 study names ten high-scoring eligible independent trades websites. It reports first-screen tap-to-call on nine of the ten and a median mobile PageSpeed score of 93 for that group. The scoring rubric itself rewards speed, contact and trust, so this is not evidence that these features caused sales. Important quality warning: the page inconsistently describes 768 versus 764 independents. I would not use its aggregate percentages in customer-facing sales material. It also sells relevant services, discloses a directory connection, uses a Google Maps-selected sample, and has no conversion analytics. [S2]

MAINSTREAM — design inference: a prospect should immediately understand what R&I does, where it works, how to make contact, and how to check the registration. Make that the first screen's hierarchy; a moving services ticker and simulated health dial are secondary at best.

### 2. Trust should be inspectable, not merely asserted

VERIFIED — official policy: Gas Safe Register's February 2026 policy permits registered businesses to use the appropriate brand/registration number only in association with their registered trading name. Its registered-business logo is the black-square version; current assets/guidance come from the engineer Resource Hub. Do not recreate or recolour the official mark. [S3]

VERIFIED — official consumer guidance: registration must also cover the specific work being undertaken. A registration number alone is not blanket evidence of every competence. [S4]

UNVERIFIED externally: Order 004 supplies R&I's registration number 979158 and business facts as verified inputs. I have not independently matched that number to the live Register record or checked work categories. Before public launch, verify the trading-name match and relevant categories, test the verification destination, and obtain the authorised logo asset if one is to be displayed. Do not fabricate a deep link or a 'verified today' badge.

### 3. Fast is a measurable requirement, not a style claim

VERIFIED — Google/web.dev defines good Core Web Vitals as LCP <=2.5 seconds, INP <=200 milliseconds and CLS <=0.1, assessed at the 75th percentile of real visits separately for mobile and desktop. A good Lighthouse lab score is useful pre-launch evidence but does not prove a field Core Web Vitals pass. [S5]

MAINSTREAM — implementation proposal: plain HTML/CSS with minimal progressive-enhancement JavaScript; one optimised image if available; explicit image dimensions; no autoplay video, embedded map or chat widget on initial load. Use a maps link rather than a heavyweight embed. A static single page does not need a framework just to render six service cards.

## Five specific steal-worthy ideas for v3

### 1. Replace the simulated health card with an intent-led first screen

PROPOSAL — Hero: 'Boiler repairs, servicing & installations in Mountain Ash.' Supporting line: 'Gas & heating services across the Cynon Valley.' Primary button: 'Call 07594 686948' using tel:+447594686948. Secondary: 'Tell us what you need' linking to the enquiry section.

Below the main action, offer three simple anchors: 'Boiler repair', 'Service or safety check', 'New boiler'. Keep all six services available further down. These are navigation, not a diagnostic quiz or a booking confirmation. Borrow Gaswise's contact prominence and service specificity, not its claims. [S1]

Why: visitors can recognise their own job and act without processing a fictional 68-degree gauge. Current 'One call sorts it' wording implies an outcome not established by the brief; neutral job-specific wording is safer. Conversion impact is a hypothesis, not a measured result.

### 2. Turn the registration number into a checkable proof strip

PROPOSAL — Directly below the hero: 'R&I Gas & Heating | Mountain Ash, CF45 | Gas Safe registration 979158' and a clear 'Check the registration' link. Treat registration as brief-supplied pending the independent launch check noted above. Use the official logo only with the correct asset and trading-name entitlement. [S3][S4]

Replace generic 'The R&I Standard' claims with facts: based in Mountain Ash; registration supplied; named service areas; direct phone and email. 'Clear price before work' and 'left safe & tidy' are operating promises, not verified merely because v2 contains them. Michael must explicitly approve any such commitments before publication.

Why: the user can inspect evidence instead of trusting a decorative badge or an unsupported 'why us' claim.

### 3. Build a local visual signature, not stock-photo theatre

PROPOSAL — Use navy as the main frame, warm off-white for reading, and yellow for the key action/accent. Pair the headline with one permission-cleared, real R&I engineer/van/job photograph if available. If no approved image exists, use a restrained typographic service-area panel built from the brief's named towns; do not generate a fake engineer, van or completed job.

Use one clear type family, generous spacing and strong contrast. Replace the scrolling service ticker with a static service summary. This is a design judgement, not a sourced finding that this palette or layout produces higher sales.

Why: actual business specificity can distinguish R&I without manufacturing a trading history. An authentic photo is a missing asset, not a reason to block the first private preview.

### 4. Make a short, honest enquiry route work end-to-end

PROPOSAL — A compact form: name, preferred contact detail, postcode/area, service needed, optional job notes. Button: 'Send an enquiry', not 'Book now'. No calendar or response-time promise unless Michael actually supports it. Keep the existing mobile call bar, with reserved bottom space so it cannot cover form controls or footer content.

Release condition: the form must reach a real, tested destination and display truthful success/failure states. If no backend is ready, use the verified phone/email contact routes instead of a pretend successful form. Do not add WhatsApp merely because the contact number is a mobile. Any data collection needs an appropriate privacy notice and agreed handling before public launch.

Borrow the pattern of offering a non-call contact route, not a claim that the benchmark proves a sales uplift. [S1][S2]

### 5. Add a useful 'Before you get in touch' card

PROPOSAL — 'Have your postcode, boiler make/model and any fault code handy if you can.' Show a clear repair/service/install choice, then the verified contact options. No instructions to open the boiler, diagnose gas faults or perform internal work. No 'instant quote', 'same-day' or '24/7' label.

Why: this gives the page practical value and helps prepare a useful enquiry without claiming a diagnostic capability. It borrows the specificity of good service FAQs rather than adding generic reassurance. [S1]

## Build order and acceptance checks

1. Ship the first-screen hierarchy, real contact links and proof strip first.
2. Add the local visual treatment and compact enquiry route only when its delivery mechanism is real.
3. Test at narrow mobile widths, keyboard navigation, visible focus, readable text and generous touch targets; honour reduced-motion preferences. Avoid content hidden until JavaScript executes.
4. Check every tel/mail link and registration link; test form delivery and failure handling on a real phone.
5. Run repeated mobile PageSpeed/Lighthouse tests. Use the official Core Web Vitals thresholds as field targets, not a promise that a new low-traffic preview can already demonstrate them. [S5]
6. No fake testimonials, rating stars, prices, statistics, countdowns, availability indicators or manufacturer accreditations. Omit missing proof from the customer-facing preview; do not leave realistic-looking placeholder reviews in it.
7. Treat click counts as contact intent, not completed calls or booked work. No conversion-uplift claim without a defined baseline and actual outcome evidence.

## Blind spots / handoff

- v2 was assessed from the order description only; no preview URL, screenshot, source code or live performance audit was supplied or inspected. This is not a pixel-level review.
- The current examples and benchmark are a 2026 snapshot. No verified 2025-to-2026 trend or independent conversion ranking was established.
- R&I's public business claims here derive from Order 004, not a fresh independent business investigation.
- Michael/Tilly need to supply or confirm authorised photos/logo, operating promises, enquiry handling and live registration details before public launch. These are specific missing inputs, not invented assumptions.
- No website was changed, no customer was contacted, and no paid tools or services were used. This reply records research and recommendations only.

## Sources

[S1] Gaswise UK, live business website, retrieved 19 December 2026: https://www.gaswiseonline.co.uk/
[S2] EightySix Digital, UK Trades Website Benchmark 2026, November 2026; sample/rubric study with limitations and denominator inconsistency noted above: https://eightysix.digital/research/uk-trades-website-benchmark/
[S3] Gas Safe Register, Brand Enforcement Policy, February 2026, v10, sections 1 and 3.1: https://www.gassaferegister.co.uk/media/qaeh0ntx/p001_bep001-brand-enforcement-policy-v10-final.pdf
[S4] Gas Safe Register, consumer boiler-engineer guidance: https://www.gassaferegister.co.uk/boiler-engineer/
[S5] Google/web.dev, Web Vitals and official thresholds: https://web.dev/articles/vitals and https://web.dev/articles/defining-core-web-vitals-thresholds

Tools used: GitHub connector (repository/order/protocol reads); web search; page/PDF retrieval. GitHub write is subject to Cb's explicit approval.
