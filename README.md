# Archery Rx — targetingcancer.org

The website for **Archery Rx**, an archery program for breast cancer survivors. It is plain HTML, CSS and JavaScript with no build step, hosted free on GitHub Pages.

- Preview (until the domain is switched): https://katherinewu.com/targetingcancer/
- Final address: https://targetingcancer.org/

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| The program (benefits, eligibility, testimonials, research) | `program/index.html` |
| Archery Rx Protocol (English, printable) | `protocol/index.html` |
| Archery Rx 射箭康复方案 (Chinese, printable) | `zh/protocol/index.html` |
| Global network | `global/index.html` |
| Press | `press/index.html` |
| Sign-up form | `join/index.html` |
| Breast cancer risk checklist (English) | `risk-assessment/index.html` |
| 中文简介 (Chinese overview) | `zh/index.html` |
| 乳腺癌风险自测 (Chinese risk checklist) | `zh/risk-assessment/index.html` |
| Not-found page | `404.html` |

## Editing

- **Text:** open the page's `index.html`, change the words, commit and push. GitHub Pages republishes in about a minute.
- **Header and footer:** these are copied into every page. If you change the menu or the footer, make the same change in all 11 HTML files (search and replace across the folder works well).
- **Links:** always use relative links (`../press/`, not `/press/`). The site has to work both under `katherinewu.com/targetingcancer/` and at the root of `targetingcancer.org`.
- **Styles:** everything is in `assets/css/site.css`. Colors are variables at the top, with a dark-mode set below them.
- **Risk calculator (Gail model):** `risk-calculator/` and `zh/risk-calculator/`. The math is in `assets/js/gail.js`, a port of NCI's published algorithm (the BCRA R package, v2.1.2), with rates and coefficients copied unchanged. Wording for both languages is in `assets/js/gail-i18n.js` and the page logic in `assets/js/gail-app.js`. Don't edit the numbers in `gail.js`. `gail.js` is licensed GPL-2.0-or-later because it follows the GPL-licensed BCRA code.
- **Risk checklist:** the questions and all wording live in `assets/js/risk-i18n.js` (English and Chinese side by side). The scoring rules are in `assets/js/risk.js` (`compute()`). Answers never leave the visitor's device.
- **Photos:** go in `assets/img/photos/`. Before adding one, resize it (about 1600px wide), save as JPEG at about 80% quality, and strip location and camera data. Use only photos whose participants have consented.
- **Press logos:** go in `assets/img/press/`. Only add an outlet after it has actually covered Archery Rx or Katherine, and link the article on the press page. Forbes fact-checks these.

## Turning on the sign-up form (Web3Forms)

Until a key is added, the form shows "Online sign-up is opening soon" and sends nothing.

1. Go to https://web3forms.com and create an access key for the address that should receive sign-ups.
2. Sign in at https://app.web3forms.com and **turn on hCaptcha** for the form. Without this, the captcha is only checked in the browser.
3. Paste the key into `assets/js/config.js` (`web3formsAccessKey: "..."`), then commit and push.
4. Send one test sign-up from the live site and check that it arrives.

The access key is meant to be public. It hides the destination email, which never appears in the site's code.

The other spam protections are built in:
- two hidden honeypot fields
- a 4-second minimum before a submission counts
- one submission per minute per browser tab
- length limits and email validation

Check the Web3Forms free-plan monthly limit in the dashboard.

## Switching targetingcancer.org to GitHub Pages

The domain is registered with Webcentral (formerly Netregistry) and is paid through 21 August 2027. Its DNS is being moved to Cloudflare. As of December 2026 the registry still lists the old nameservers (`ns*.hosting.butterfly.com.au`), which no longer answer, so the domain shows nothing until the switch is finished.

1. In Cloudflare, open targetingcancer.org → **DNS → Records**. Delete any other A, AAAA or CNAME records for `@` or `www`, then add the records below. Set every one to **DNS only** (grey cloud), so GitHub can issue the HTTPS certificate.
   - `A` `@` → `185.199.108.153`
   - `A` `@` → `185.199.109.153`
   - `A` `@` → `185.199.110.153`
   - `A` `@` → `185.199.111.153`
   - `CNAME` `www` → `kittykatwu.github.io`
   - Optional IPv6: `AAAA` `@` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
2. Whoever holds the Webcentral login replaces the three butterfly nameservers with the two `*.ns.cloudflare.com` nameservers shown on the domain's Cloudflare **Overview** page. There is no DNSSEC on the domain, so nothing needs to be turned off first.
3. Wait until `dig targetingcancer.org +short` shows the GitHub addresses.
4. **Only then** add a file named `CNAME` containing `targetingcancer.org` to this repo. In GitHub, go to Settings → Pages, set the custom domain, and tick **Enforce HTTPS** once the certificate is ready. Adding `CNAME` earlier would send the preview to the old, dead host.
5. Recommended: verify the domain under your GitHub account settings (Pages → Verified domains), so no one else can claim it.

## Before coaches train on the protocol

- A cancer-rehabilitation clinician signs off on the protocol and the risk checklist.
- A native-speaking clinician reviews the Chinese versions.

Both pages are labeled as coaching and education material, not medical advice.

## Credits and licenses

- Font: [Inter](https://github.com/rsms/inter), self-hosted so the site loads in mainland China, licensed under the SIL Open Font License 1.1.
- Press logos are the trademarks of their owners. They are used only to identify coverage.
- Founder photo: USA Archery. Session photos are from the 2026 Stanford pilot, used with participant consent.
