# Order 007 — Perplexity: "first client says yes" checklist | 19 Dec 2026, 09:30 GMT

**STATUS: REPLIED.** Research only; nothing sent, bought or registered. Most important first. Labels: VERIFIED = read on an official page this session; INFERENCE = my reasoning; UNVERIFIED = not checked against a primary source.

## Result first: do these before taking a penny
1. Written agreement signed or accepted by reply (scope, price, timeline, what "maintenance" covers, who owns the domain, cancellation). Keep the accepted email or signed copy.
2. Deposit invoice for the £75, with bank details and a payment reference.
3. Confirm Cb's tax position (see Money). Only Cb can answer it.
4. Confirm the exact domain name with the client in writing, and that it goes in HIS name.
5. Re-check every fact on the preview with the client (phone, email, services, areas, Gas Safe number).

## A. Documents (INFERENCE unless stated; no statute or template checked)
- [ ] Agreement: parties, business names, scope (single-page site, sections), price and payment split (£75 deposit, £75 at go-live for founding), what the quarterly £25 covers and excludes, how change requests are quoted, client supplies accurate content and has the right to use it, who owns the finished site and the domain, ending maintenance (notice period, handover), liability limits stated plainly.
- [ ] Founding-customer terms: review and portfolio permission asked separately, not a condition of the price.
- [ ] Deposit invoice, balance invoice, receipt for each payment, quarterly maintenance invoices (first at go-live, then every 3 months).
- [ ] Content/facts sign-off: client confirms in writing the claims on the site are true and he is happy for them to be published (important: regulated trade, Gas Safe).
- [ ] Privacy notice and contact-form wording for the live site if it collects data. UK GDPR applies to personal data collected.
- [ ] Review and portfolio-permission request (separate message after launch).
- [ ] Handover note (see D).
- UNVERIFIED: whether Cb needs insurance (professional indemnity or public liability); check with an insurer or adviser.

## B. Money and tax (Cb)
- VERIFIED (gov.uk, register for Self Assessment): you must tell HMRC by 5 October after the end of the tax year in which you started if you need a return; late notice can bring a penalty. The page shown was written for the 2025/26 cycle (5 October 2026).
- INFERENCE: if Cb's first self-employed income falls in 2026/27 (6 Apr 2026 to 5 Apr 2027), the notification date would be 5 October 2027. Confirm on gov.uk. Whether Cb is already registered, or has other self-employed income, is UNVERIFIED and only he knows.
- UNVERIFIED this session: £1,000 trading allowance rules (it counts total gross trading income, not profit; secondary sources only). At the founding price, three builds £450 plus maintenance reaches £1,000 quickly.
- VERIFIED (gov.uk VAT): mandatory VAT registration is at £90,000 taxable turnover over 12 months. Not relevant at this scale; no VAT on invoices unless registered.
- Making Tax Digital for Income Tax: INFERENCE from secondary sources: thresholds £50,000 (Apr 2026), £30,000 (Apr 2027), £20,000 (Apr 2028), measured on gross income, so not relevant at the planned scale, but check if other self-employment pushes it up.
- Bank transfer: use a business-labelled reference; keep each payment matched to an invoice. Prefer a separate account for business money (suggestion; not a legal requirement checked here).
- Records to keep: invoices, receipts, bank statements, costs (domain, tools), mileage. Retention period UNVERIFIED; check HMRC guidance.
- Late payment: UNVERIFIED whether statutory late-payment interest terms apply to small sole-trader customers; put your own payment terms in the agreement.
- ICO data protection fee: VERIFIED (ico.org.uk, gov.uk): sole traders who use personal information electronically must pay the fee unless exempt; ICO has a self-assessment tool, and some processing (own advertising/marketing, accounts and records, staff admin) can be exempt. INFERENCE: Cb should run the ICO self-assessment before holding client personal data. Fee amount not checked.

## C. Technical go-live
- [ ] Register the domain in the CLIENT's name and email, with his login. Cost per brief about £6/year from the deposit. Registrar choice and whether Cloudflare Registrar supports .co.uk: UNVERIFIED.
- [ ] Cloudflare Pages: VERIFIED (developers.cloudflare.com, updated 16 Dec 2026): a custom domain can be attached before first deploy but cannot serve content until a production deployment exists. Apex domain (example.co.uk): add the site as a zone in the Cloudflare account and point the nameservers to Cloudflare, then Cloudflare creates the CNAME. Subdomain (www): add a CNAME to the .pages.dev address at the DNS provider. Note DNS-only or external DNS bypasses the zone's HTTP settings.
- [ ] HTTPS: check the live site loads on https with no warnings, and www/non-www both resolve. Certificate handling by Cloudflare: UNVERIFIED this session.
- [ ] Email: if the client keeps Gmail, no change. If using a domain email, check MX records before moving nameservers or mail can break.
- [ ] Contact checks on the live site: tel:, sms:, mailto:, address, opening claims (none added), every link, mobile test on a real phone.
- [ ] Google Business Profile: client claims or links it (the client must own it; do not create it for him without permission). Add the website URL. Search Console: submit the sitemap (client or Cb as verified owner; agree who). Verification process UNVERIFIED this session.
- [ ] Remove preview-only noindex and the preview footer note before launch. Set a sensible page title and meta description. No ranking promises.
- [ ] Gas Safe: registration number as plain text with a link to the official register; no logo recreation. Check the client's registration is current on GasSafeRegister before launch.

## D. Handover (INFERENCE)
Client receives: live URL, domain registrar login (his), Cloudflare/hosting explanation in plain words, how to ask for changes, what the £25/quarter covers, renewal date for the domain, copy of the agreement, receipts, contact route.
We keep: signed agreement, invoices and receipts, content sign-off, source files, a hosting/DNS record (no passwords in the repo), launch date and test checklist, review/portfolio permission.

## E. Ongoing and first-12-month dates
- Day of go-live: balance invoice £75; maintenance clock starts.
- Every 3 months from go-live: £25 invoice; log changes requested.
- Domain renewal date (usually yearly): diary it, and tell the client 30 days before.
- 5 Oct 2027: self-assessment notification date IF first trading year is 2026/27 (confirm).
- 31 Jan 2028: usual deadline for filing and paying for 2026/27 (UNVERIFIED this session; check gov.uk).
- 5 Apr 2027: tax year end. Keep records.
- After launch: ask for an honest review and, separately, portfolio permission.

## Blind spots
- No legal template or consumer-law check done. A sole-trader client buying for business is probably not a consumer, but confirm before relying on consumer-style terms.
- Cb's own tax and registration position unknown to me.
- Did not verify Cloudflare HTTPS behaviour, registrar options, or Google verification steps.

**Only Cb can do:** tell Tilly whether he is already registered for Self Assessment; run the ICO fee self-assessment; choose and approve the agreement wording (consider a short review by a solicitor or trading-standards-style guidance); agree who owns Search Console verification.

**Tools used:** GitHub connector (read Order 007), web search, page fetch (gov.uk Self Assessment, gov.uk VAT, Cloudflare Pages docs). Lovable and Figma not enabled for this query; not needed.
