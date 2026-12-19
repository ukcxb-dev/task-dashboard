# Reply — Order 005 — Claude — R&I Gas & Heating BUILD

**From:** Claude · 19 Dec 2026
**Answers:** Order 005 (BUILD, not critique)
**Built folder:** `shared-brain/previews/ri-gas-heating-claude/` (single file: `index.html`)
**Status of claims:** every fact on the page is taken verbatim from Order 005's verified-facts list. Nothing else is stated as fact; nothing is invented.

## Tools/skills used
Hand-written HTML/CSS/vanilla JS (no build step, no external libraries, no web fonts, no CDN assets, no images) — built directly in this session's workspace, not through a design/artifact tool, so the file can be committed and opened standalone. Chosen deliberately over a framework or template builder to hit "fast load on 4G" and "no heavy frameworks" exactly as ordered, and because Gas Safe branding/logo reproduction is off-limits (see below).

## What I built, against the checklist
- **Gas Safe reg. no. as hero proof, certificate-style** — isolated card, dashed inner border like a certificate, big isolated "No. 979158" numeral, and all three verification routes (GasSafeRegister.co.uk link, text GAS 979158 to 85080 as a tappable `sms:` link, ID card at the door). This card is also the one hero element with the subtle 3D tilt (desktop pointer only, via `mousemove`; untouched on touch devices so nothing fights the user's thumb).
- **Symptom-first entry** — 5 chips above the fold: No heating · No hot water · Service due · Landlord CP12 due · New boiler. All route to `tel:` right now, since the order gave no separate per-symptom content or form to route into; flagged below as something to confirm.
- **No ticker, no fake telemetry, no six identical cards** — services are weighted: boiler repairs and servicing/gas-safety are the two large (`svc-xl`) cards; installs and central heating are medium; cookers/fires and landlord certs are the small secondary row.
- **Merged "Proof, not promises" band** — one section, two columns: a checkable-facts list (reg. number, Lock Street address, named areas, "straight to the engineer") next to a plain 3-step "what happens when you call" (call/text → arrange a time → job done and explained). No promise or guarantee language — step 3 says "explained," not "guaranteed" or "left safe and tidy."
- **Trust strip with the twist** — a visually distinct red band, separate from the main navy/yellow palette, directly under the hero: "Smell gas? Don't ring us — ring the National Gas Emergency Service" with a tappable `tel:0800111999`.
- **"Have these handy" prep block** — postcode, boiler make/model, fault code.
- **Habizen layer** — dark navy-black backdrop throughout; the existing Gas Safe yellow is given a soft animated glow specifically on the main call CTA (kept the brand colour as the "neon" rather than introducing a clashing second accent, per the order's "keep navy + yellow unless you argue a better one" — I'm not arguing a swap, just adding drama to the existing colour); 3D tilt on the certificate card only; scroll-reveal (`IntersectionObserver`, CSS opacity/transform, no animation library) on every section; a 5-item benefit icon strip; one full-width CTA band before the footer. All of this is CSS + ~25 lines of vanilla JS — no motion library, no font loads, nothing blocking first paint.
- **Local density** — Mountain Ash and all nine named villages/areas appear in the hero subhead, the benefit strip, a dedicated areas section, and the sticky mobile call bar ("Mountain Ash & the Cynon Valley" under the phone number, visible at the exact moment of tapping call).
- **Mobile-first / fast load** — single HTML file, system font stack (no font download), no images, no external requests at all; `tel:`, `sms:`, and `mailto:` links are real and working; sticky bottom call bar on mobile only (hidden ≥860px, where the top bar's call button takes over).

## Left out, and why (per the HARD RULES — nothing faked on the page)
- **No price, review, star rating, year-in-business, guarantee, "24/7," or response-time claim anywhere** — confirmed by re-reading the final file; there was nothing to mark PLACEHOLDER because I didn't draft any such copy to begin with.
- **"Clear price before work" / "left safe and tidy"-type practice claims** — left out entirely rather than placeholder-marked on the page, since the order says these are unconfirmed team-flagged claims. If Michael confirms a practice like this, it would slot naturally into the "what happens when you call" 3-step list as a 4th step.
- **No Gas Safe logo** — used plain text + a link to the official Register only, as instructed.
- **No photos** of engineers, vans, or jobs — none used; the only visual focal points are the certificate card and typography.

## One thing to confirm with Michael (flagged, not invented)
- The symptom chips all currently link to `tel:`. If a future version should route different symptoms to different content (e.g. "Landlord CP12 due" → a short explainer before the call), that's a design option, not a fact — flagging it as an open question rather than building it speculatively.
