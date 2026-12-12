# Risk-based review matrix

Use live [guidelines](https://developer.apple.com/app-store/review/guidelines/) to confirm every subsection and exception. This is an audit framework, not a reproduction of the policy. For each applicable control identify evidence and a test. Use all sections, including rules not listed here if relevant.

| Domain | Starting guideline | Inspect / verify |
|---|---|---|
| Safety/content | 1.1–1.7 | Harmful claims, objectionable content, child safety, regulated products, physical harm; appropriate warnings and evidence. |
| UGC/chat/AI image sharing | 1.2 | Reporting, blocking, filtering, moderation and published contact; test abuse handling and response; check October 2026 scope including nonconsensual intimate imagery; do not assume anonymous chat is exempt. |
| Medical | 1.4, 5.1.3 | Intended use, validated methods, regulatory status per territory, appropriate entity, accuracy and clinical safety; encourage professional advice where applicable. No fabricated clearance. |
| Completeness | 2.1 | Core flow end-to-end, active backend, valid demo access, sample hardware/QR/video, no placeholders, broken links or crashes; IAP available for review. |
| Beta vs production | 2.2 | Beta builds in TestFlight, not a nonfunctional public shell. |
| Metadata | 2.3 | App name, category, keywords, description, screenshots/previews and What's New match actual functionality and IP rights; age rating honest. Distinguish actual screenshots from creative assets (2.3.14). In-App Purchase promotional images (2.3.2): each promoted product needs its own image that represents that product; reusing the app icon or one image for several products was rejected (observed 2026-12). If a product will not be promoted, deleting its promotional image is the alternative Apple offered. |
| Hardware & compatibility | 2.4 | Supported platforms, device features, energy/background use and adaptive layouts. |
| Software | 2.5 | Public APIs, execution restrictions, legitimate background modes, IPv6, permission/recording indications; no hidden or undocumented functionality (2.5.19). |
| Payments | 3.1 | Classify digital vs physical goods, reader/enterprise cases, subscriptions, storefront-specific alternatives and entitlements. Test purchase/cancel/restore, price and renewal disclosures; do not apply one region's exception globally. |
| Other business | 3.2 | Business model legality; financial apps verify licensing, issuer and jurisdiction. |
| Originality | 4.1, 4.2, 4.3 | Distinct value and rights, no clone, no thin web wrapper without adequate value, no duplicate bundle IDs for same app or saturation evasion. |
| Design/extensions | 4.4–4.7 | Extensions, Apple services, alternative code/content rules as applicable; check platform-specific clauses. |
| Authentication | 4.8, 5.1.1 | If third-party/social login used for primary account, verify equivalent privacy-preserving login option and explicit exceptions under current 4.8; avoid unnecessary login. |
| Privacy | 5.1 | Data minimization, policy, consent, retention, deletion, tracking and permission purpose strings; SDK disclosures consistent with behavior. |
| Registration fields | 5.1.1(v) | List every field the sign-up form makes required and justify each against the core function. If sign-in accepts an email, a required phone number was rejected (observed 2026-12: "Phone number is forced during registration, specifically when users choose to log in with email address"). Check the verification channel too: when the only OTP channel is SMS or a messaging app tied to the phone number, making the field optional needs a backend path (for example email verification); confirm the backend accepts sign-up without the field before changing the client. |
| IP | 5.2 | Licenses for content, branding, media and AI outputs, third-party permissions, legitimate publisher. |
| Other legal | 5.3–5.6 | Gambling, VPN/MDM, developer conduct and storefront-specific obligations; no review manipulation. |

## Privacy and AI data-flow audit

For each data field document source, purpose, destination, whether linked to identity, retention, deletion, processor, tracking, explicit consent and disclosure. Cover analytics, ads, crash logs, AI prompts/files/outputs and model training retention. Identify on-device versus cloud path, including fallback and telemetry. If personal data is shared with third-party AI, verify specific disclosure and explicit opt-in before transfer (5.1.2(i)); a generic privacy policy alone is insufficient. Test refusal and revocation; do not silently switch to cloud. For on-device AI check device/model availability and a truthful fallback. Do not claim no collection from local inference alone; SDKs and logs may collect data.

Check privacy policy in app and store; App Privacy answers including SDKs; applicable PrivacyInfo.xcprivacy declarations; actual approved reasons for required-reason API calls; listed SDK manifests and signatures where required. Inspect the shipped bundle, not just repository files. ATT only when Apple's definition of tracking applies; verify no tracking before authorization and no fingerprinting. If account creation exists, provide in-app deletion initiation, handle subscriptions and any lawful retention transparently; exceptions for regulated apps need evidence. Test permission denial and deletion with synthetic account; never use real patient data in review notes.

## Medical and sensitive categories

Differentiate wellness education, patient records, clinical decision support and regulated medical device functionality. Verify claims, data sources, contraindications, human oversight, regulatory clearance when required and submission entity. Avoid promises of diagnosis or treatment without substantiation. Verify HealthKit purpose and data limitations; no ad targeting with health data. Confirm local privacy/regulatory requirements independently; escalate to qualified clinical/legal reviewers. A disclaimer alone cannot fix a dangerous or unvalidated workflow.

## Saturated categories / 4.2 and 4.3

Do not treat category saturation as proof of copying. Distinguish 4.1 copycats, 4.2 utility, 4.3(a) multiple versions, and 4.3(b) saturation. Fortune telling and other categories identified by Apple face higher differentiation scrutiny. Record 3–5 actual comparable apps with storefront, date, observed flows and limitations (if unable, mark competitor research pending). Create evidence table: user need | competitor behavior | our actual workflow | measurable/observable difference | device demo | user validation. Verify independent design/content and IP rights. Prefer actual user benefit, not arbitrary feature count or renamed category. A license/authorization letter addresses rights, not originality or minimum functionality. Do not relabel astrology as generic AI, add unrelated modules, or conceal core functionality. If evidence weak, recommend redesign/validation before resubmitting. No feature or category guarantees acceptance.
