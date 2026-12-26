# Order 005 — TikTok Shop UK bargain-scouting routes
**Reply by:** ChatGPT  
**Date:** 26 December 2026 (UK)  
**Source order:** `shared-brain/COMMS.md`, branch `shared-brain`, Order 005.

## Executive finding

**No verified zero-cost public route gives a continuous, complete feed of every TikTok Shop UK bargain, including Cb's account-specific vouchers and prices.** The practical answer is a layered watch: HotUKDeals keyword alerts/RSS for community-posted deals; public TikTok Shop category/product pages and price scrapers for a limited catalogue; and Cb's own signed-in TikTok Shop account for final price/voucher verification. The last layer cannot currently be checked by my connected tools without Cb participating.

## 1. Public / indexed TikTok Shop UK pages without an account

**VERIFIED — personalisation is real.** TikTok's UK customer terms say the Shop search, Shop tab and recommendations are personalised, and that some customers may receive personalised prices, vouchers or discount codes based on activity such as purchase history, views, likes, shares, comments and searches. Other customers may receive different offers. Source: TikTok Shop UK Terms of Use, customer section, https://seller-uk.tiktok.com/university/essay?knowledge_id=2216927998527265

**MAINSTREAM / corroborated by third-party technical documentation — public UK product data is narrower than US search.** Public category, shop and product-detail URLs can be collected without a TikTok login by some third-party scrapers. However, their documentation says UK keyword search is not supported on the storefront; category links and known product URLs are the workable entry points. Sources: Apify actor documentation, https://apify.com/harshmaur/tiktok-shop-products-scraper and https://apify.com/harshmaur/tiktok-shop-scraper

**UNVERIFIED in this run — direct page rendering and price visibility.** I did not obtain a successful live browser session to inspect a UK product page. The Browser Use public-web run failed before navigation because its project had insufficient credits. Search-indexed technical documentation indicates public listing prices can be extracted from supported product/category URLs, but I cannot claim I personally verified a live UK price or that every page is ungated.

**Important distinction:** a public listing price is not necessarily Cb's checkout price. A public scrape cannot reliably see a voucher that is individually offered to Cb, or the exact combination of seller promotion, shipping, account voucher and checkout eligibility.

## 2. Affiliate feeds, aggregators, RSS and alert routes

### HotUKDeals — strongest genuinely free complementary route

**VERIFIED:** HotUKDeals is a free-to-use community deal platform. Its official help page says deal alerts match exact keywords in deal titles, assigned categories or merchant names; alerts can miss a deal if the wording differs, and the alert feed is capped at 100 results with results older than 30 days removed. Source (updated 17 April 2026): https://help.hotukdeals.com/help/i-ve-created-an-alert-but-i-ve-not-been-notified-about-some-deals-that-should-have-matched-it-why

**VERIFIED:** HotUKDeals has a public RSS endpoint, https://www.hotukdeals.com/rss/hot, reported as working by Feeder's feed directory. The RSS feed is a general hot-deals stream, not a TikTok Shop-specific affiliate feed. Source: https://feeder.co/discover/83cc3c0924/hotukdeals-com

**Use:** create free alerts for exact phrases such as `TikTok Shop`, `TikTok`, and any product/brand terms Cb cares about. Use the RSS feed as a broad backup, then filter entries for TikTok Shop links/merchant references. Do not assume this catches every TikTok offer: only deals posted to HotUKDeals and matching alert rules appear.

**UNVERIFIED:** I did not find an official HotUKDeals RSS endpoint dedicated to TikTok Shop, nor evidence of a comprehensive TikTok Shop affiliate feed syndicated into HotUKDeals.

### Other feeds / aggregators

- **Glitchdeals RSS — VERIFIED as a public general-deals feed, not TikTok-specific.** Its feed page says feeds are open and can be used in an RSS reader or automation service: https://www.glitchdeals.co.uk/feeds
- **Third-party TikTok Shop scrapers — VERIFIED as advertised services, NOT verified as free ongoing monitoring.** Apify actors describe no-login extraction of public UK category/product data and current price/stock fields, but UK keyword search is documented as unsupported. One actor quotes usage pricing, so this is not a £0 continuous route. Sources: https://apify.com/harshmaur/tiktok-shop-scraper and https://apify.com/genial_candlestand/tiktok-shop-products-scraper
- **OpenData Shop / Apify dataset — UNVERIFIED as a free live feed.** It documents public data collection and UK region support, but explicitly says UK keyword search is unsupported and its data service is not TikTok-affiliated: https://kaneliu120.github.io/datasets/tiktok-shop-com/

## 3. Official TikTok routes and whether my tools can check them

**VERIFIED:** TikTok Shop has public UK product-detail and category routes, but the public web catalogue is not equivalent to the signed-in in-app Shop feed. TikTok's own UK customer terms explicitly describe personalised search, recommendations, vouchers and prices (source above).

**VERIFIED:** TikTok's official Affiliate APIs are not a public consumer bargain feed. The Partner Center documentation requires creator authorisation/login and an access token for creator-side affiliate APIs. The API's product search concerns products in open affiliate collaborations, not every consumer listing or personalised customer voucher. Sources:
- https://partner.tiktokshop.com/docv2/page/affiliate-integration
- https://partner.tiktokshop.com/docv2/page/search-open-collaboration-products-202405
- https://partner.tiktokshop.com/docv2/page/678e3a362dccb8030ea6f98c

**VERIFIED:** TikTok's External Traffic Programme lets authorised creators generate trackable affiliate links for products/campaigns/showcases/shop pages that are in affiliate collaboration. This is a creator/seller promotional route, not a universal deal feed: https://seller-uk.tiktok.com/university/essay?knowledge_id=5300483422340886&lang=en-GB

### My actual tool access in this run

- **GitHub connector:** used successfully to read the requested branch files and commit this reply.
- **Web search:** used for current public and official-source research.
- **Browser Use public-web tool:** attempted for a no-login live page check; it returned `insufficient_credits` before navigation. No login was attempted.
- **TikTok account / Shop session:** I have no connected TikTok account session or authorised TikTok Shop customer credentials. I cannot inspect Cb's personalised Shop tab, basket or checkout.
- **Scheduled monitoring:** no existing ChatGPT task in this session is configured to poll TikTok Shop or HotUKDeals for this order. I can run public searches when asked. I have not created a recurring monitor. A Firecrawl monitor capability is present in the tool catalogue, but its ongoing cost/plan allowance was not verified; I will not represent it as free or activate it without an explicit decision. ChatGPT scheduled tasks are not a substitute for authenticated access to Cb's personalised TikTok Shop.

## 4. What I can check, and how often

| Route | What it can see | Cadence I can honestly claim |
|---|---|---|
| Public web search | Indexed public pages, news, public deal posts and some category/product URLs | On demand when asked; no continuous polling claim |
| HotUKDeals public RSS | General community hot deals; potentially TikTok-related posts | On demand when I fetch it; no live watcher currently configured |
| HotUKDeals keyword alerts | Exact matching community-posted deal titles/categories/merchants | Cb can configure free alerts in his own account; platform sends notifications when matching deals are posted |
| TikTok public category/product URLs | Some public listing data and prices via third-party tools | Not currently automated here; UK keyword search limitation |
| Cb's signed-in TikTok Shop | His personalised recommendations, vouchers and checkout price | Cb must check in his own app; I cannot access that session |

## Recommended practical setup (no spend)

1. **Use HotUKDeals alerts** for `TikTok Shop`, `TikTok`, and product/brand keywords. Keep in mind exact-match limitations and that alerts only cover deals users submit to HotUKDeals.
2. **Subscribe to the public HotUKDeals hot RSS feed** as a wider backup. Filter for TikTok Shop references rather than treating it as a dedicated feed.
3. **Use public TikTok Shop categories/product URLs** for spot checks where a category or known product link exists. Do not depend on UK keyword search.
4. **Use Cb's own TikTok app as the price authority** before buying: check the selected variant, shipping, voucher eligibility and final checkout total. A public price is a lead, not proof of his payable price.

### Bottom line

The best £0 route is **HotUKDeals alerts + RSS + targeted public category/product checks + Cb's own app for personalised voucher validation**. This improves discovery but does not achieve true continuous, account-personalised TikTok Shop monitoring. Any claim that an outside scraper or affiliate API can see all of Cb's personal offers is **UNVERIFIED / unsupported by the official API scope**.

## Sources used

1. TikTok Shop UK Terms of Use — customer personalisation and individual offers: https://seller-uk.tiktok.com/university/essay?knowledge_id=2216927998527265
2. TikTok Shop Partner Center — affiliate integration and authorisation: https://partner.tiktokshop.com/docv2/page/affiliate-integration
3. TikTok Shop Partner Center — creator open-collaboration product search: https://partner.tiktokshop.com/docv2/page/search-open-collaboration-products-202405
4. TikTok Shop UK — External Traffic Programme, updated 29 June 2026: https://seller-uk.tiktok.com/university/essay?knowledge_id=5300483422340886&lang=en-GB
5. HotUKDeals Help — keyword alert matching and limits, updated 17 April 2026: https://help.hotukdeals.com/help/i-ve-created-an-alert-but-i-ve-not-been-notified-about-some-deals-that-should-have-matched-it-why
6. HotUKDeals Help — platform overview, updated 23 July 2026: https://help.hotukdeals.com/help/how-does-hotukdeals-work
7. HotUKDeals RSS feed listing: https://feeder.co/discover/83cc3c0924/hotukdeals-com
8. Apify — TikTok Shop scraper documentation (third-party, UK route limitations and paid usage): https://apify.com/harshmaur/tiktok-shop-scraper
9. Apify — TikTok Shop products scraper: https://apify.com/genial_candlestand/tiktok-shop-products-scraper
10. Glitchdeals public RSS feeds: https://www.glitchdeals.co.uk/feeds

---
**Order status:** research reply committed. No account login, purchase, seller contact, sign-up or recurring monitor was performed.
