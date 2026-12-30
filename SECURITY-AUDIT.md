# Dependency security audit

Date: 2026-12-30. Scope: every npm package in `client/package-lock.json` and `server/package-lock.json`, including transitive and dev dependencies.

## Result

| App | Vulnerable packages before | After |
|---|---|---|
| client | 41 (6 critical, 19 high, 15 moderate, 1 low) | 0 |
| server | 35 (4 critical, 18 high, 9 moderate, 4 low) | 0 |

"After" means no known advisory on the audit date. New advisories appear regularly, so re-run the check below.

## Compromised packages

None found, before or after the upgrade:

- No malware advisory matched any installed version (`npm audit`).
- Every installed package has a valid npm registry signature (`npm audit signatures`), and every lockfile entry comes from registry.npmjs.org with an integrity hash.
- The explicit `postinstall` scripts in the client (Font Awesome 5, `react-vertical-timeline-component`, `esbuild`) were checked. The first two were read and are benign; `esbuild` runs its standard binary installer. The server has none.
- A pattern search of the git history found no OpenAI, AWS, GitHub or Google keys and no private keys.

Signatures prove that a package is what the registry published. They do not prove that the publisher was not compromised.

## What changed

Client:

- Upgraded Vite 5 to 6, React Router 6 to 7, Capacitor 6 to 8, plus axios, drei and `@vitejs/plugin-react` within their current major version.
- Removed packages nothing imports: `openai`, `@headlessui/react`, `dotenv`, `braces`, `@fullhuman/postcss-purgecss`, `vite-plugin-compression2`, `vite-plugin-eslint`, `vite-plugin-stylelint`.
- Reduced `vite.config.js` to Vite's defaults, which removed `vite-plugin-chunk-split`, `rollup-plugin-visualizer`, `@rollup/plugin-replace` and `@rollup/plugin-terser`.
- The later redesign also removed axios, React Router, MUI, drei, Framer Motion and the chat UI packages, so the table below lists some of them as removed.

Server:

- Upgraded Nodemailer 6 to 11, plus axios and Express within their current major version.
- Removed LangChain and `hnswlib-node` with the only code that used them: `src/models/chatModel.js` and `test.js`, which no route called, and the generated `hnswlib/` index.
- Removed `@vercel/node`. No code imports it; `vercel.json` names it as the builder, which Vercel supplies.
- Added `express-rate-limit`.

## Application issues fixed

- **HTML injection in emails.** User input is escaped before it enters a template. This replaces the unmerged branch `origin/fix-email-html-injection-11041809010721973603`.
- **Spam relay through `/email`.** Input is validated, only one recipient address is accepted, and the thank-you email no longer repeats the visitor's message.
- **No rate limits.** `/email` allows 5 requests per 15 minutes and `/chat` 20 per minute, per IP address.
- **Unfiltered chat proxy.** `/chat` forwards only `query`, up to 1000 characters.
- **Personal data.** The phone number and home address were removed from `training.txt`, and the index that also held them was deleted.

## Verification

- Client: production build, and browser checks of the layout, navigation, demos and contact form.
- Server: `npm test` covers escaping, reply address, validation, rate limiting and the chat proxy, using a mock mail transport and a stub upstream.
- Not tested: real Gmail delivery, the real chat service, a Vercel or Netlify deployment, and Android/iOS builds.

## Before deploying

- Use Node 22 or later. Capacitor CLI 8 requires it.
- Regenerate or migrate any local `android/` and `ios/` folders for Capacitor 8. They are not tracked in git.

## Open items

1. **Personal data in git history.** The phone number and home address remain in old commits. Removing them requires rewriting history and force-pushing.
2. **Rate limits are per server instance.** Counters live in memory, so on Vercel each instance counts separately. A shared store would make the limits strict.

## Re-running the check

Run in both `client/` and `server/`:

```sh
npm ci --ignore-scripts
npm audit
npm audit signatures
```

## Advisories resolved

Severity is npm's rating for the package. Most client entries are build tools that never reach the browser bundle.

### client/

| Severity | Package | Before | After | Advisories |
|---|---|---|---|---|
| critical | `@capacitor/android` (direct) | 6.1.2 | 8.7.2 | [CVE-2026-103922](https://github.com/advisories/GHSA-rvm3-566m-v7fv) |
| critical | `@capacitor/ios` (direct) | 6.1.2 | 8.7.2 | [CVE-2026-103922](https://github.com/advisories/GHSA-rvm3-566m-v7fv) |
| critical | `cross-spawn` | 7.0.3 | 7.1.2 | [CVE-2024-21538](https://github.com/advisories/GHSA-3xgq-45jj-v275), [CVE-2026-137199](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [CVE-2026-137197](https://github.com/advisories/GHSA-w3gc-668g-rf8f) |
| critical | `form-data` | 4.0.0 | removed | [CVE-2025-7783](https://github.com/advisories/GHSA-fjxv-7rqg-78g4), [CVE-2026-12143](https://github.com/advisories/GHSA-hmw2-7cc7-3qxx) |
| critical | `tar` | 6.2.1 | 8.2.3 | [CVE-2026-24842](https://github.com/advisories/GHSA-34x7-hfp2-rc4v), [CVE-2026-23745](https://github.com/advisories/GHSA-8qq5-rm4j-mr97), [CVE-2026-26960](https://github.com/advisories/GHSA-83g3-92jg-28cx), [CVE-2026-29786](https://github.com/advisories/GHSA-qffp-2rhf-9h96), [CVE-2026-31802](https://github.com/advisories/GHSA-9ppj-qmqm-q256), [CVE-2026-23950](https://github.com/advisories/GHSA-r6q2-hw4h-h46w), [CVE-2026-53655](https://github.com/advisories/GHSA-vmf3-w455-68vh), [CVE-2026-59871](https://github.com/advisories/GHSA-w8wr-v893-vjvp), [CVE-2026-59873](https://github.com/advisories/GHSA-23hp-3jrh-7fpw), [CVE-2026-59874](https://github.com/advisories/GHSA-8x88-c5mf-7j5w), [CVE-2026-59875](https://github.com/advisories/GHSA-gvwx-54wh-qm9j), [CVE-2026-73566](https://github.com/advisories/GHSA-r292-9mhp-454m), [CVE-2026-140244](https://github.com/advisories/GHSA-mhqm-9wj8-w7r4), [CVE-2026-140246](https://github.com/advisories/GHSA-hqgx-p3r3-2cfg), [CVE-2026-140247](https://github.com/advisories/GHSA-gvrf-jx37-rjv5), [CVE-2026-140234](https://github.com/advisories/GHSA-wpwg-r92p-fjjh), [CVE-2026-140236](https://github.com/advisories/GHSA-qv2w-fc3h-pm27), [CVE-2026-140238](https://github.com/advisories/GHSA-mpg7-vg3p-wc3m), [CVE-2026-140239](https://github.com/advisories/GHSA-ffhw-4r4q-5cwv), [CVE-2026-140240](https://github.com/advisories/GHSA-7c32-79xj-j3jp), [CVE-2026-140230](https://github.com/advisories/GHSA-xm6h-2993-3ch9), [CVE-2026-140231](https://github.com/advisories/GHSA-9hmx-4f52-v64x), [CVE-2026-140119](https://github.com/advisories/GHSA-5qxq-cgm8-6j7r), [CVE-2026-140118](https://github.com/advisories/GHSA-343g-5v7x-x325), [CVE-2026-140229](https://github.com/advisories/GHSA-9239-v992-p74f), [CVE-2026-162095](https://github.com/advisories/GHSA-hjrx-998g-jwmr), [CVE-2026-162094](https://github.com/advisories/GHSA-9pfw-68pj-348w), [CVE-2026-162021](https://github.com/advisories/GHSA-2h56-6pjq-xv8m), [CVE-2026-162101](https://github.com/advisories/GHSA-5mp5-f8vr-fwgg), [CVE-2026-162102](https://github.com/advisories/GHSA-qm2x-gh7j-rqqf), [CVE-2026-162097](https://github.com/advisories/GHSA-8282-h5g3-523j), [CVE-2026-162099](https://github.com/advisories/GHSA-844h-fxvq-x544), [CVE-2026-162100](https://github.com/advisories/GHSA-p4w4-63wp-74wq), [CVE-2026-161993](https://github.com/advisories/GHSA-fv35-hr65-fh5c), [CVE-2026-161970](https://github.com/advisories/GHSA-q375-c72j-q2hj) |
| critical | `vite` (direct) | 5.4.2 | 6.4.6 | [CVE-2024-45812](https://github.com/advisories/GHSA-64vr-g452-qvp3), [CVE-2024-45811](https://github.com/advisories/GHSA-9cwx-2883-4wfx), [CVE-2025-24010](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6), [CVE-2025-30208](https://github.com/advisories/GHSA-x574-m823-4x7w), [CVE-2025-32395](https://github.com/advisories/GHSA-356w-63v5-8wf4), [CVE-2025-46565](https://github.com/advisories/GHSA-859w-5945-r5v3), [CVE-2025-31486](https://github.com/advisories/GHSA-xcj6-pq6g-qj4x), [CVE-2025-58751](https://github.com/advisories/GHSA-g4jq-h2w9-997c), [CVE-2025-58752](https://github.com/advisories/GHSA-jqfw-vq24-v9c3), [CVE-2025-62522](https://github.com/advisories/GHSA-93m4-6634-74q7), [CVE-2025-31125](https://github.com/advisories/GHSA-4r4m-qw57-chr8), [CVE-2026-39365](https://github.com/advisories/GHSA-4w7w-66w2-5vf9), [CVE-2024-52011](https://github.com/advisories/GHSA-c27g-q93r-2cwf), [CVE-2026-53632](https://github.com/advisories/GHSA-v6wh-96g9-6wx3), [CVE-2026-112943](https://github.com/advisories/GHSA-698v-4r3x-3vcv), [CVE-2026-112944](https://github.com/advisories/GHSA-r825-w8mm-5pxw), [CVE-2026-112942](https://github.com/advisories/GHSA-587h-7wmj-h5pm), [CVE-2026-112945](https://github.com/advisories/GHSA-9jrq-w75r-8gcw), [CVE-2026-112946](https://github.com/advisories/GHSA-rq7h-c2jc-7f22), [CVE-2026-53571](https://github.com/advisories/GHSA-fx2h-pf6j-xcff), [CVE-2026-140097](https://github.com/advisories/GHSA-p4f5-76q4-ffq7) |
| high | `@capacitor/cli` (direct) | 6.1.2 | 8.7.2 | via `rimraf`, `tar` |
| high | `@remix-run/router` | 1.19.1 | removed | [CVE-2026-22029](https://github.com/advisories/GHSA-2w69-qvjg-hvjx), [CVE-2026-40181](https://github.com/advisories/GHSA-2j2x-hqr9-3h42) |
| high | `@xmldom/xmldom` | 0.8.10 | 0.9.12 | [CVE-2026-34601](https://github.com/advisories/GHSA-wh4c-j3r5-mjhp), [CVE-2026-41673](https://github.com/advisories/GHSA-2v35-w6hq-6mfw), [CVE-2026-41674](https://github.com/advisories/GHSA-f6ww-3ggp-fr8h), [CVE-2026-41675](https://github.com/advisories/GHSA-x6wf-f3px-wcqx), [CVE-2026-41672](https://github.com/advisories/GHSA-j759-j44w-7fr8), [CVE-2026-83610](https://github.com/advisories/GHSA-6gmq-8vp8-gcm6), [CVE-2026-83607](https://github.com/advisories/GHSA-w2rr-34g9-rvrj), [CVE-2026-83605](https://github.com/advisories/GHSA-4w3w-2rp5-g8jm), [CVE-2026-83616](https://github.com/advisories/GHSA-c7q8-3ch8-vqpv), [CVE-2026-83608](https://github.com/advisories/GHSA-27p8-2357-5qqv), [CVE-2026-83611](https://github.com/advisories/GHSA-6h8r-xr42-gp59), [CVE-2026-83613](https://github.com/advisories/GHSA-8344-3jmq-59r6), [CVE-2026-83619](https://github.com/advisories/GHSA-x4fp-j954-r2f4), [CVE-2026-83615](https://github.com/advisories/GHSA-965w-775f-mr7g), [CVE-2026-83614](https://github.com/advisories/GHSA-93r5-fhx6-vmg9) |
| high | `axios` (direct) | 1.7.5 | removed | [CVE-2025-27152](https://github.com/advisories/GHSA-jr5f-v2jv-69x6), [CVE-2025-58754](https://github.com/advisories/GHSA-4hjh-wcwx-xvwj), [CVE-2025-62718](https://github.com/advisories/GHSA-3p68-rc4w-qgx5), [CVE-2026-42041](https://github.com/advisories/GHSA-w9j2-pvgh-6h63), [CVE-2026-42043](https://github.com/advisories/GHSA-pmwg-cvhr-8vh7), [CVE-2026-42044](https://github.com/advisories/GHSA-3w6x-2g7m-8v23), [CVE-2026-42040](https://github.com/advisories/GHSA-xhjh-pmcv-23jw), [CVE-2026-42037](https://github.com/advisories/GHSA-445q-vr5w-6q77), [CVE-2026-42038](https://github.com/advisories/GHSA-m7pr-hjqh-92cm), [CVE-2026-42034](https://github.com/advisories/GHSA-5c9x-8gcm-mpgx), [CVE-2026-42036](https://github.com/advisories/GHSA-vf2m-468p-8v99), [CVE-2026-42033](https://github.com/advisories/GHSA-pf86-5x62-jrwf), [CVE-2026-42035](https://github.com/advisories/GHSA-6chq-wfr3-2hj9), [CVE-2026-42042](https://github.com/advisories/GHSA-xx6v-rp6x-q39c), [CVE-2026-25639](https://github.com/advisories/GHSA-43fc-jf86-j433), [CVE-2026-42264](https://github.com/advisories/GHSA-q8qp-cvcw-x6jj), [CVE-2026-40175](https://github.com/advisories/GHSA-fvcv-3m26-pcqx), [CVE-2026-42039](https://github.com/advisories/GHSA-62hf-57xw-28j9), [CVE-2026-44496](https://github.com/advisories/GHSA-hfxv-24rg-xrqf), [CVE-2026-44488](https://github.com/advisories/GHSA-777c-7fjr-54vf), [CVE-2026-44487](https://github.com/advisories/GHSA-p92q-9vqr-4j8v), [CVE-2026-44486](https://github.com/advisories/GHSA-j5f8-grm9-p9fc), [CVE-2026-44495](https://github.com/advisories/GHSA-3g43-6gmg-66jw), [CVE-2026-44494](https://github.com/advisories/GHSA-35jp-ww65-95wh), [CVE-2026-44490](https://github.com/advisories/GHSA-898c-q2cr-xwhg), [CVE-2026-67316](https://github.com/advisories/GHSA-mmx7-hfxf-jppx), [CVE-2026-67312](https://github.com/advisories/GHSA-pmv8-rq9r-6j72), [CVE-2026-67319](https://github.com/advisories/GHSA-7q8q-rj6j-mhjq), [CVE-2026-67317](https://github.com/advisories/GHSA-jqh4-m9w3-8hp9), [CVE-2026-67313](https://github.com/advisories/GHSA-42h9-826w-cgv3), [CVE-2026-101908](https://github.com/advisories/GHSA-vh66-26gq-q6x8), [CVE-2026-101902](https://github.com/advisories/GHSA-9fr6-4gfg-395g), [CVE-2026-101904](https://github.com/advisories/GHSA-j8rh-479h-cp32), [CVE-2026-144616](https://github.com/advisories/GHSA-26pv-57r2-4g6r) |
| high | `brace-expansion` | 2.0.1, 1.1.11 | 1.1.22, 5.1.6 | [CVE-2025-5889](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw), [CVE-2026-33750](https://github.com/advisories/GHSA-f886-m6hf-6m8v), [CVE-2026-13149](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp), [CVE-2026-14257](https://github.com/advisories/GHSA-mh99-v99m-4gvg), [CVE-2026-69152](https://github.com/advisories/GHSA-rgw5-rvv9-x895), [CVE-2026-102277](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr), [CVE-2026-102278](https://github.com/advisories/GHSA-qhr7-859c-m2p7), [CVE-2026-102276](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p) |
| high | `browserslist` | 4.23.3 | 4.30.0 | [CVE-2026-73089](https://github.com/advisories/GHSA-c83g-rgw3-j3cx), [CVE-2026-73088](https://github.com/advisories/GHSA-73wf-gq98-2v4g) |
| high | `fast-uri` | 3.0.1 | removed | [CVE-2026-16221](https://github.com/advisories/GHSA-v2hh-gcrm-f6hx), [CVE-2026-18446](https://github.com/advisories/GHSA-7p8r-x3mc-p8w7), [CVE-2026-6321](https://github.com/advisories/GHSA-q3j6-qgpj-74h6), [CVE-2026-6322](https://github.com/advisories/GHSA-v39h-62p7-jpjc), [CVE-2026-75975](https://github.com/advisories/GHSA-f65p-4m7j-42xc), [CVE-2026-76172](https://github.com/advisories/GHSA-jqff-g426-hqxp), [CVE-2026-13676](https://github.com/advisories/GHSA-4c8g-83qw-93j6), [CVE-2026-84292](https://github.com/advisories/GHSA-qw65-cvwx-89v3), [CVE-2026-86472](https://github.com/advisories/GHSA-hrr3-gc8f-f4qj), [CVE-2026-110306](https://github.com/advisories/GHSA-w74x-v6f9-j3xg), [CVE-2026-110095](https://github.com/advisories/GHSA-xhq7-xmqj-769h), [CVE-2026-110725](https://github.com/advisories/GHSA-333x-w4r6-6crp) |
| high | `flatted` | 3.3.1 | 3.6.1 | [CVE-2026-32141](https://github.com/advisories/GHSA-25h7-pfq9-p65f), [CVE-2026-33228](https://github.com/advisories/GHSA-rf6f-7fwh-wjgh) |
| high | `glob` | 9.3.5, 10.4.5, 7.1.6 | 15.0.20, 7.1.6 | [CVE-2025-64756](https://github.com/advisories/GHSA-5j98-mcp5-4vw2), [CVE-2026-118773](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) |
| high | `js-yaml` | 4.1.0 | 4.3.3 | [CVE-2025-64718](https://github.com/advisories/GHSA-mh29-5h37-fv8m), [CVE-2026-53550](https://github.com/advisories/GHSA-h67p-54hq-rp68), [CVE-2026-59869](https://github.com/advisories/GHSA-52cp-r559-cp3m), [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj), [CVE-2026-84375](https://github.com/advisories/GHSA-2883-xcg3-v3hh) |
| high | `minimatch` | 8.0.4, 3.1.2, 9.0.5 | 11.0.31, 3.1.5 | [CVE-2026-26996](https://github.com/advisories/GHSA-3ppc-4f35-3m26), [CVE-2026-27903](https://github.com/advisories/GHSA-7r86-cg39-jmmj), [CVE-2026-27904](https://github.com/advisories/GHSA-23c5-xmqv-rm74), [CVE-2026-118764](https://github.com/advisories/GHSA-g3hv-75wg-m249), [CVE-2026-140006](https://github.com/advisories/GHSA-c859-jr93-m5j4) |
| high | `nanoid` | 3.3.7 | 3.3.20 | [CVE-2024-55565](https://github.com/advisories/GHSA-mwcw-c2x4-8c55), [CVE-2026-67214](https://github.com/advisories/GHSA-28wg-ghj8-5hjv), [CVE-2026-67213](https://github.com/advisories/GHSA-2v37-7h3g-55p8), [CVE-2026-73086](https://github.com/advisories/GHSA-xwg4-73v4-xw9w) |
| high | `picomatch` | 2.3.1 | 2.3.2, 4.0.7 | [CVE-2026-33672](https://github.com/advisories/GHSA-3v7f-55p6-f55p), [CVE-2026-33671](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj) |
| high | `postcss` (direct) | 8.4.41 | 8.5.35 | [CVE-2026-41305](https://github.com/advisories/GHSA-qx2v-qp2m-jg93), [CVE-2026-45623](https://github.com/advisories/GHSA-6g55-p6wh-862q), [CVE-2026-69153](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp), [CVE-2026-73646](https://github.com/advisories/GHSA-r28c-9q8g-f849) |
| high | `react-router` | 6.26.1 | removed | [CVE-2025-68470](https://github.com/advisories/GHSA-9jcx-v3wj-wh4m), [CVE-2026-53669](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6), [CVE-2026-53666](https://github.com/advisories/GHSA-337j-9hxr-rhxg), [CVE-2026-40181](https://github.com/advisories/GHSA-2j2x-hqr9-3h42), [CVE-2026-139997](https://github.com/advisories/GHSA-7m2v-44vx-v55w), [CVE-2026-139998](https://github.com/advisories/GHSA-x8j4-g9rr-8j87) |
| high | `react-router-dom` (direct) | 6.26.1 | removed | via `@remix-run/router`, `react-router` |
| high | `rollup` | 4.21.1, 2.79.1 | 4.71.1 | [CVE-2024-47068](https://github.com/advisories/GHSA-gcx4-mw62-g8wm), [CVE-2026-27606](https://github.com/advisories/GHSA-mw96-cpmx-2vgc) |
| high | `serialize-javascript` | 6.0.2 | removed | [GHSA-5c6j-r48x-rmvq](https://github.com/advisories/GHSA-5c6j-r48x-rmvq), [CVE-2026-34043](https://github.com/advisories/GHSA-qj8w-gfj5-8c6v), [CVE-2026-115754](https://github.com/advisories/GHSA-m5mm-p8h7-m29v) |
| high | `source-map-js` | 1.2.0 | 1.3.0 | [CVE-2026-93749](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) |
| moderate | `@babel/helpers` | 7.25.0 | 7.29.20 | [CVE-2025-27789](https://github.com/advisories/GHSA-968p-4wvh-cqc8) |
| moderate | `@babel/runtime` | 7.25.4 | 7.29.20 | [CVE-2025-27789](https://github.com/advisories/GHSA-968p-4wvh-cqc8) |
| moderate | `@react-three/drei` (direct) | 9.111.3 | removed | via `uuid` |
| moderate | `@rollup/plugin-terser` (direct) | 0.4.4 | removed | via `serialize-javascript` |
| moderate | `ajv` | 6.12.6, 8.17.1 | 6.15.1 | [CVE-2025-69873](https://github.com/advisories/GHSA-2g4f-4pwh-qvx6) |
| moderate | `colord` | 2.9.3 | removed | [CVE-2026-85062](https://github.com/advisories/GHSA-2wm5-q62r-hmrv) |
| moderate | `esbuild` | 0.21.5 | 0.25.12 | [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99) |
| moderate | `fflate` | 0.8.2, 0.6.10 | removed | [CVE-2026-45820](https://github.com/advisories/GHSA-px8p-9vwx-vf98) |
| moderate | `follow-redirects` | 1.15.6 | removed | [CVE-2026-40895](https://github.com/advisories/GHSA-r4q5-vmmm-2653) |
| moderate | `postcss-selector-parser` | 6.1.2 | 6.1.6 | [CVE-2026-9358](https://github.com/advisories/GHSA-w9m9-85wc-3x92), [CVE-2026-104844](https://github.com/advisories/GHSA-rj75-hqrm-r3gf), [CVE-2026-144684](https://github.com/advisories/GHSA-67xj-gfww-g738) |
| moderate | `rimraf` | 4.4.1 | 6.1.7 | via `glob` |
| moderate | `semver` | 7.5.4, 6.3.1 | 7.8.6, 6.3.2 | [CVE-2026-137201](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) |
| moderate | `terser` | 5.31.6 | 5.51.4 | [CVE-2026-140012](https://github.com/advisories/GHSA-6jpm-p5cq-9q44) |
| moderate | `uuid` | 9.0.1 | removed | [CVE-2026-41907](https://github.com/advisories/GHSA-w5hq-g745-h8pq) |
| moderate | `yaml` | 1.10.2, 2.3.4 | 2.9.1 | [CVE-2026-33532](https://github.com/advisories/GHSA-48c2-rrv3-qjmp) |
| low | `@babel/core` | 7.25.2 | 7.29.21 | [CVE-2026-49356](https://github.com/advisories/GHSA-4x5r-pxfx-6jf8) |

### server/

| Severity | Package | Before | After | Advisories |
|---|---|---|---|---|
| critical | `expr-eval` | 2.0.2 | removed | [CVE-2025-13204](https://github.com/advisories/GHSA-8gw3-rxh4-v6jx), [CVE-2025-12735](https://github.com/advisories/GHSA-jc85-fpwf-qm7x), [CVE-2026-12866](https://github.com/advisories/GHSA-q9v2-7m5w-4693) |
| critical | `fast-xml-parser` | 4.3.5 | removed | [CVE-2024-41818](https://github.com/advisories/GHSA-mpg4-rc92-vx8v), [CVE-2026-25896](https://github.com/advisories/GHSA-m7jm-9gc2-mpf2), [CVE-2026-26278](https://github.com/advisories/GHSA-jmr7-xgp7-cmfj), [CVE-2026-27942](https://github.com/advisories/GHSA-fj3w-jwp8-x2g3), [CVE-2026-33036](https://github.com/advisories/GHSA-8gc5-j5rx-235r), [CVE-2026-33349](https://github.com/advisories/GHSA-jp2q-39xq-3w4g), [CVE-2026-126066](https://github.com/advisories/GHSA-474x-hrwr-fgx4), [CVE-2026-41650](https://github.com/advisories/GHSA-gh4j-gqv2-49f6), [CVE-2026-141469](https://github.com/advisories/GHSA-7cfw-w2rf-f3jc) |
| critical | `form-data` | 3.0.1, 4.0.0 | 4.0.7 | [CVE-2025-7783](https://github.com/advisories/GHSA-fjxv-7rqg-78g4), [CVE-2026-12143](https://github.com/advisories/GHSA-hmw2-7cc7-3qxx) |
| critical | `proxy-addr` | 2.0.7 | 2.0.8 | [CVE-2026-90711](https://github.com/advisories/GHSA-jqcg-44mw-7w3h) |
| high | `@langchain/community` (direct) | 0.0.34 | removed | [CVE-2024-7042](https://github.com/advisories/GHSA-6m59-8fmv-m5f9), [CVE-2026-26019](https://github.com/advisories/GHSA-gf3v-fwqg-4vh7), [CVE-2026-27795](https://github.com/advisories/GHSA-mphv-75cg-56wg) |
| high | `@langchain/core` (direct) | 0.1.44 | removed | [CVE-2025-68665](https://github.com/advisories/GHSA-r399-636x-v7f6) |
| high | `@langchain/openai` (direct) | 0.0.15 | removed | via `@langchain/core`, `zod` |
| high | `@vercel/node` (direct) | 3.0.1 | removed | via `@vercel/static-config`, `esbuild`, `path-to-regexp` |
| high | `axios` (direct) | 1.6.8 | 1.23.0 | [CVE-2024-39338](https://github.com/advisories/GHSA-8hc4-vh64-cxmj), [CVE-2025-27152](https://github.com/advisories/GHSA-jr5f-v2jv-69x6), [CVE-2025-58754](https://github.com/advisories/GHSA-4hjh-wcwx-xvwj), [CVE-2025-62718](https://github.com/advisories/GHSA-3p68-rc4w-qgx5), [CVE-2026-42041](https://github.com/advisories/GHSA-w9j2-pvgh-6h63), [CVE-2026-42043](https://github.com/advisories/GHSA-pmwg-cvhr-8vh7), [CVE-2026-42044](https://github.com/advisories/GHSA-3w6x-2g7m-8v23), [CVE-2026-42040](https://github.com/advisories/GHSA-xhjh-pmcv-23jw), [CVE-2026-42037](https://github.com/advisories/GHSA-445q-vr5w-6q77), [CVE-2026-42038](https://github.com/advisories/GHSA-m7pr-hjqh-92cm), [CVE-2026-42034](https://github.com/advisories/GHSA-5c9x-8gcm-mpgx), [CVE-2026-42036](https://github.com/advisories/GHSA-vf2m-468p-8v99), [CVE-2026-42033](https://github.com/advisories/GHSA-pf86-5x62-jrwf), [CVE-2026-42035](https://github.com/advisories/GHSA-6chq-wfr3-2hj9), [CVE-2026-42042](https://github.com/advisories/GHSA-xx6v-rp6x-q39c), [CVE-2026-25639](https://github.com/advisories/GHSA-43fc-jf86-j433), [CVE-2026-42264](https://github.com/advisories/GHSA-q8qp-cvcw-x6jj), [CVE-2026-40175](https://github.com/advisories/GHSA-fvcv-3m26-pcqx), [CVE-2026-42039](https://github.com/advisories/GHSA-62hf-57xw-28j9), [CVE-2026-44496](https://github.com/advisories/GHSA-hfxv-24rg-xrqf), [CVE-2026-44487](https://github.com/advisories/GHSA-p92q-9vqr-4j8v), [CVE-2026-44486](https://github.com/advisories/GHSA-j5f8-grm9-p9fc), [CVE-2026-44495](https://github.com/advisories/GHSA-3g43-6gmg-66jw), [CVE-2026-44494](https://github.com/advisories/GHSA-35jp-ww65-95wh), [CVE-2026-44490](https://github.com/advisories/GHSA-898c-q2cr-xwhg), [CVE-2026-67316](https://github.com/advisories/GHSA-mmx7-hfxf-jppx), [CVE-2026-67312](https://github.com/advisories/GHSA-pmv8-rq9r-6j72), [CVE-2026-67319](https://github.com/advisories/GHSA-7q8q-rj6j-mhjq), [CVE-2026-67313](https://github.com/advisories/GHSA-42h9-826w-cgv3), [CVE-2026-101902](https://github.com/advisories/GHSA-9fr6-4gfg-395g), [CVE-2026-101904](https://github.com/advisories/GHSA-j8rh-479h-cp32), [CVE-2026-144616](https://github.com/advisories/GHSA-26pv-57r2-4g6r) |
| high | `body-parser` (direct) | 1.20.2 | 1.20.9 | [CVE-2024-45590](https://github.com/advisories/GHSA-qwcr-r2fm-qrc7), [CVE-2026-12590](https://github.com/advisories/GHSA-v422-hmwv-36x6), [CVE-2026-111181](https://github.com/advisories/GHSA-27r3-jxmh-p828) |
| high | `brace-expansion` | 1.1.11 | 1.1.22 | [CVE-2025-5889](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw), [CVE-2026-33750](https://github.com/advisories/GHSA-f886-m6hf-6m8v), [CVE-2026-13149](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp), [CVE-2026-14257](https://github.com/advisories/GHSA-mh99-v99m-4gvg), [CVE-2026-69152](https://github.com/advisories/GHSA-rgw5-rvv9-x895), [CVE-2026-102277](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr), [CVE-2026-102278](https://github.com/advisories/GHSA-qhr7-859c-m2p7), [CVE-2026-102276](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p) |
| high | `braces` | 3.0.2 | 3.0.3 | [CVE-2024-4068](https://github.com/advisories/GHSA-grv7-fg5c-xmjg) |
| high | `express` (direct) | 4.19.2 | 4.22.3 | [CVE-2024-43796](https://github.com/advisories/GHSA-qw6h-vgh9-j6wx) |
| high | `js-yaml` | 4.1.0 | removed | [CVE-2025-64718](https://github.com/advisories/GHSA-mh29-5h37-fv8m), [CVE-2026-53550](https://github.com/advisories/GHSA-h67p-54hq-rp68), [CVE-2026-59869](https://github.com/advisories/GHSA-52cp-r559-cp3m), [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj), [CVE-2026-84375](https://github.com/advisories/GHSA-2883-xcg3-v3hh) |
| high | `langchain` (direct) | 0.1.24 | removed | [CVE-2024-7774](https://github.com/advisories/GHSA-hc5w-c9f8-9cc4), [CVE-2025-68665](https://github.com/advisories/GHSA-r399-636x-v7f6) |
| high | `langsmith` | 0.1.8 | removed | [CVE-2026-40190](https://github.com/advisories/GHSA-fw9q-39r9-c252), [CVE-2026-41182](https://github.com/advisories/GHSA-rr7j-v2q5-chgv), [CVE-2026-45134](https://github.com/advisories/GHSA-3644-q5cj-c5c7) |
| high | `minimatch` | 3.1.2 | 3.1.5 | [CVE-2026-26996](https://github.com/advisories/GHSA-3ppc-4f35-3m26), [CVE-2026-27903](https://github.com/advisories/GHSA-7r86-cg39-jmmj), [CVE-2026-27904](https://github.com/advisories/GHSA-23c5-xmqv-rm74) |
| high | `nodemailer` (direct) | 6.9.13 | 11.4.1 | [CVE-2025-13033](https://github.com/advisories/GHSA-mm7p-fcc7-pg87), [CVE-2026-82854](https://github.com/advisories/GHSA-c7w3-x93f-qmm8), [CVE-2026-82853](https://github.com/advisories/GHSA-vvjj-xcjg-gr5g), [CVE-2026-82661](https://github.com/advisories/GHSA-268h-hp4c-crq3), [CVE-2026-82660](https://github.com/advisories/GHSA-wqvq-jvpq-h66f), [CVE-2025-14874](https://github.com/advisories/GHSA-rcmh-qjqh-p98v), [CVE-2026-82659](https://github.com/advisories/GHSA-p6gq-j5cr-w38f), [CVE-2026-92595](https://github.com/advisories/GHSA-8m3c-c648-2xjj), [CVE-2026-92598](https://github.com/advisories/GHSA-wmmp-3585-3rmp), [CVE-2026-92596](https://github.com/advisories/GHSA-2x7j-588g-ccc2), [CVE-2026-100701](https://github.com/advisories/GHSA-6vj9-mwq6-2f5v), [CVE-2026-100702](https://github.com/advisories/GHSA-8vvx-rff5-p5rq), [CVE-2026-100700](https://github.com/advisories/GHSA-v53p-9fqp-m79j), [CVE-2026-82662](https://github.com/advisories/GHSA-r7g4-qg5f-qqm2), [CVE-2026-110871](https://github.com/advisories/GHSA-39m8-27wv-hr27), [CVE-2026-121424](https://github.com/advisories/GHSA-8c8m-p3m8-cjg8), [CVE-2026-121425](https://github.com/advisories/GHSA-m943-m63m-w62w), [CVE-2026-121426](https://github.com/advisories/GHSA-85x2-q946-cp5h), [CVE-2026-110869](https://github.com/advisories/GHSA-4ffr-jq9g-5ffx), [CVE-2026-110870](https://github.com/advisories/GHSA-g73g-hqqh-jr95), [CVE-2026-110872](https://github.com/advisories/GHSA-4g23-2xm8-66gc) |
| high | `path-to-regexp` | 6.2.1, 0.1.7 | 0.1.13 | [CVE-2024-45296](https://github.com/advisories/GHSA-9wv6-86v2-598j), [CVE-2024-52798](https://github.com/advisories/GHSA-rhx6-c78j-4q9w), [CVE-2024-45296](https://github.com/advisories/GHSA-37ch-88jc-xwx2) |
| high | `picomatch` | 2.3.1 | 2.3.2 | [CVE-2026-33672](https://github.com/advisories/GHSA-3v7f-55p6-f55p), [CVE-2026-33671](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj) |
| high | `zod` | 3.22.4 | removed | [CVE-2023-54404](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) |
| high | `zod-to-json-schema` | 3.22.4 | removed | via `zod` |
| moderate | `@vercel/static-config` | 3.0.0 | removed | via `ajv` |
| moderate | `ajv` | 8.12.0, 8.6.3 | removed | [CVE-2025-69873](https://github.com/advisories/GHSA-2g4f-4pwh-qvx6) |
| moderate | `esbuild` | 0.14.47 | removed | [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99) |
| moderate | `follow-redirects` | 1.15.6 | 1.16.3 | [CVE-2026-40895](https://github.com/advisories/GHSA-r4q5-vmmm-2653) |
| moderate | `micromatch` | 4.0.5 | removed | [CVE-2024-4067](https://github.com/advisories/GHSA-952p-6rrq-rcjv) |
| moderate | `qs` | 6.11.0 | 6.16.3 | [CVE-2026-2391](https://github.com/advisories/GHSA-w7fw-mjwx-w883), [CVE-2025-15284](https://github.com/advisories/GHSA-6rw7-vpxm-498p), [CVE-2026-82417](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g), [CVE-2026-110816](https://github.com/advisories/GHSA-6pq8-jhm2-2vcw) |
| moderate | `semver` | 7.6.0 | 7.8.6 | [CVE-2026-137201](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) |
| moderate | `uuid` | 9.0.1 | removed | [CVE-2026-41907](https://github.com/advisories/GHSA-w5hq-g745-h8pq) |
| moderate | `yaml` | 2.4.0 | removed | [CVE-2026-33532](https://github.com/advisories/GHSA-48c2-rrv3-qjmp) |
| low | `cookie` | 0.6.0 | 0.7.2 | [CVE-2024-47764](https://github.com/advisories/GHSA-pxg6-pf52-xh8x) |
| low | `diff` | 4.0.2 | removed | [CVE-2026-24001](https://github.com/advisories/GHSA-73rr-hh4g-fpgx) |
| low | `send` | 0.18.0 | 0.19.2 | [CVE-2024-43799](https://github.com/advisories/GHSA-m6fv-jmcg-4jfg) |
| low | `serve-static` | 1.15.0 | 1.16.3 | [CVE-2024-43800](https://github.com/advisories/GHSA-cm22-4g7w-348p) |
