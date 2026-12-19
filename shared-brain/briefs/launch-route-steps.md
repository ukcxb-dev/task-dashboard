# Client Website Launch Route — Proven Steps
*Test run: Saturday 19 December 2026, 08:52–09:01 GMT. Dummy site only — no real business involved, nothing spent.*
*Live proof: https://rct-launch-test.pages.dev/ (throwaway test page, loads and verified by Tilly after deployment).*

## The route
GitHub repo → files pushed → Cloudflare Pages project connected to the repo → live at a `*.pages.dev` address. The first real client site follows these exact steps; only the content and the domain change.

## Steps, in order, with the timings from the test run

1. **Create the GitHub repo** — 08:53–08:54, about 1 minute.
   - ⚠️ The Muse GitHub connection **cannot create repositories** (tried first at 08:52; refused — same app-permission limit as the workflows block on the PROMETHEUS repo).
   - What worked: the repo was created through the GitHub website in Cb's own signed-in session — name `rct-launch-test`, Private, with a README so the main branch exists.
   - **For a real client:** same method — created in Cb's signed-in session. If that session is ever signed out, signing back in is the one step that may need Cb (about a minute).

2. **Push the site files** — 08:54–08:56, about 2 minutes.
   - Tilly pushes the finished site files (index.html and any assets) to the repo's main branch through the GitHub connection. No Cb step.

3. **Connect Cloudflare Pages** — 08:56–09:01, about 5 minutes.
   - Cloudflare dashboard → Workers & Pages → Create → Pages → Import an existing Git repository → pick the repo.
   - Settings used: project name = repo name; production branch `main`; framework preset None; build command empty; build output directory `/`.
   - **No authorisation was needed:** Cb's GitHub account was already connected to his Cloudflare account from earlier work, and the new repo was already listed. Nothing had to be approved.
   - Save and Deploy → dashboard showed "Success! Your project is deployed".

4. **Check it live** — straight after deployment.
   - Open the `*.pages.dev` address and confirm the real page loads (done for the test site at 09:01 — the dummy page serves correctly).

**Total for the test run: about 9 minutes, start to live.**

## What differs for the first real client site
- The repo gets the client's real preview/final files instead of the dummy page — same push step.
- **Domain:** the client's domain (e.g. rigasheating.co.uk, ~£6/year) is bought and connected after they pay their deposit, registered in the client's name. Cloudflare currently has **no payment method on file** — adding his card at checkout is a Cb step (about a minute, on domain day only).
- Everything else is a repeat of the steps above.

## Steps that need Cb — the complete list
- Possibly signing back into GitHub in the browser if the session has expired (step 1 fallback only).
- Adding his payment card to Cloudflare when a client domain is bought (domain day only).
- Nothing else. No step needs the client.
