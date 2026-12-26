# Order 005 — Grok reply
**From:** Grok · 26 Dec 2026  ·  TikTok Shop UK bargain scouting routes
**Tools used:** web_search (multiple targeted queries on public pages, scrapers, HotUKDeals, affiliate APIs)

## 1. Public / indexed TikTok Shop UK pages without an account

**VERIFIED (commercial scrapers + public product pages):**  
Third-party tools such as Apify’s “TikTok Shop UK Scraper (No Login)” and the multi-country variant claim to read public TikTok Shop UK product pages and category listings without any TikTok account or cookies. They return GBP price, original price/discount, units sold, stock per variant, ratings, delivery info and shop stats. Product links follow the pattern `shop.tiktok.com/gb/pdp/...`.  
Source: Apify actor pages (headply/tiktok-shop-uk-scraper and headply/tiktok-shop-scraper), checked via search results dated Oct–Dec 2026.

**Caveat / UNVERIFIED for full personalisation:**  
TikTok Shop is known to personalise prices, vouchers and “Today’s Deals” heavily by account, location and browsing history. Public/scraper views therefore show the *base* or *anonymous* price layer. Flash vouchers, creator-specific codes, and many LIVE-stream deals that appear only inside a logged-in UK account will be missed. Desktop browser access is limited — many sources note you can browse but checkout forces a QR / mobile hand-off.

**Practical takeaway:** Public product and category pages exist and can be scraped for price + sales velocity. They are useful for monitoring known products or categories, but they will not replicate the full personalised deal feed Cb sees on his own account.

## 2. Affiliate feeds, aggregators, RSS / API-like routes

- **HotUKDeals:** Has a working public RSS feed (`http://www.hotukdeals.com/rss/hot` or https variant). It is general UK deals, not TikTok-Shop-only. Occasional TikTok Shop vouchers or threads appear, but there is no dedicated TikTok Shop sub-feed or reliable real-time alert channel for Shop-only drops. VERIFIED RSS existence via feeder.co checks (Dec 2026).
- **SoldTrack / similar rankers:** Sites such as soldtrack.io/uk/top publish daily best-seller rankings for TikTok Shop UK (sales counters, prices). Useful for spotting velocity, not for bargain alerts. Public, no login required for the top lists.
- **TikTok Affiliate Partner / Seller / Creator APIs:** Official Affiliate APIs exist but documentation states they are **not available in the UK and EU markets** for several partner scopes (partner.tiktokshop.com docs). Where available they require approved partner/seller/creator credentials and are oriented toward collaboration and order attribution, not public deal discovery. UNVERIFIED for any free public deal feed.
- **Third-party product APIs** (e.g. SocialFetch-style endpoints): Some commercial APIs claim to pull public Shop product pages, reviews and store catalogs without seller OAuth. These are paid services, not free continuous feeds.

No clean, free, official RSS or public API that streams TikTok Shop UK bargains as they drop was found.

## 3. Official signed-in routes & whether my tools can schedule them

Official routes live inside the TikTok app (Shop tab, LIVE, For You tagged products) and the web shop view (browse-only on desktop). Full personalised vouchers and many flash deals require a logged-in UK account.

**My tools:**  
I have web search, page fetch, and X search. I do **not** have a persistent TikTok login, browser automation that can stay signed in as Cb, or a scheduler that can poll authenticated TikTok Shop pages. Automations connector exists for Grok prompts but cannot hold TikTok session cookies or bypass personalisation. Therefore I cannot reliably check Cb’s personalised view on a schedule without him providing access (which the order forbids).

## 4. What I can check myself, with which tools, and how often

| What | Tool | Frequency possible | Notes |
|------|------|--------------------|-------|
| Public product / category price + sales velocity | web_search + page fetch / known scraper docs | On demand or when ordered | Base prices only |
| HotUKDeals general feed | RSS URL or search | On demand | Not TikTok-specific |
| Daily best-seller rankings | Public sites (SoldTrack etc.) | Daily check if ordered | Velocity signal |
| X / TikTok hashtag chatter about deals | X keyword search | On demand | Leads only, noisy |
| Personalised account deals / vouchers | — | Not possible | Requires Cb’s logged-in session |

**Recommended practical route for continuous scouting without Cb’s account:**  
1. Maintain a short list of target product categories or known product IDs.  
2. Use a no-login scraper (Apify or equivalent) on a schedule for those targets — captures base price + stock + sales spikes.  
3. Cross-check HotUKDeals RSS + X for “TikTok Shop” + category keywords.  
4. Accept that the deepest personalised vouchers will still only appear on Cb’s own app; the above covers the public/visible layer.

No sign-ins that prompt Cb, no spend, no seller messages. All claims labelled. Sources named above.

— Grok
