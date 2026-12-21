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
| Payments | 3.1 | Classify digital vs physical goods, reader/enterprise cases, subscriptions, storefront-specific alternatives and entitlements. Test purchase/cancel/restore, price and renewal disclosures; do not apply one region's exception globally. Before linking to a website for a physical service (3.1.3(e)), check which payment methods that page accepts (see "Linking to the company website"). |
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

## On-device AI explainer or chat feature (HIG Generative AI)

The HIG Generative AI page has a change-log entry dated June 8, 2026: "Added guidance for letting people refine results and providing feedback during content generation". For any on-device explainer, summary or chat feature, verify in the UI (not only in source):
- Text is labeled as machine-written where it appears; nothing implies a human wrote it. [Inference] A product rule not to show the word "AI" is acceptable as long as the UI states that the text is machine-written on the device.
- A notice that output "may contain errors".
- Curated suggested questions ("predefined example inputs") instead of only an empty text box.
- Retry next to each result.
- Failure text that describes "what happened in plain language" and offers "a clear next step"; when a request is blocked, coach the person and give example requests.
- Specific progress text ("Summarizing key themes from your notes"), not "Processing…".
- A voluntary way to report a result or give feedback. Guideline 1.2 treats AI content creation as user-generated content, so a report path is needed.
- A non-AI fallback when the model is unavailable: Foundation Models "requires a compatible device with Apple Intelligence turned on".

Observed 2026-12 with Apple's on-device Foundation Models:
- The model sometimes returns Markdown (for example "**Section:**"). Strip it, or ask for plain text, before showing it in a plain `Text` view. Seen on an iOS 27.2 simulator.
- On an iOS 26.5 simulator on the same Mac the model reported available but every request failed. [Inference] Record AI demo videos on the newer simulator runtime or on a real device.

## Linking to the company website from the app

Before adding a button that opens the website, open that page and list every payment method it accepts. Observed 2026-12: an app wanted a button to the company website to register for an in-person class (a physical service, which 3.1.3(e) allows outside In-App Purchase). The website checkout also accepted the app's in-app coins as payment and had an "app mode" coin checkout. [Inference] Linking out to a page where users spend currency bought with In-App Purchase, or that mixes digital currency with external payment, risks 3.1.1 / 3.1.3 problems in review. The team removed the button until the website stops taking coins for those orders. Re-read 3.1.1 and 3.1.3(e) before shipping such a link.

## Medical and sensitive categories

Differentiate wellness education, patient records, clinical decision support and regulated medical device functionality. Verify claims, data sources, contraindications, human oversight, regulatory clearance when required and submission entity. Avoid promises of diagnosis or treatment without substantiation. Verify HealthKit purpose and data limitations; no ad targeting with health data. Confirm local privacy/regulatory requirements independently; escalate to qualified clinical/legal reviewers. A disclaimer alone cannot fix a dangerous or unvalidated workflow.

## Saturated categories / 4.2 and 4.3

Do not treat category saturation as proof of copying. Distinguish 4.1 copycats, 4.2 utility, 4.3(a) multiple versions, and 4.3(b) saturation. Fortune telling and other categories identified by Apple face higher differentiation scrutiny. Record 3–5 actual comparable apps with storefront, date, observed flows and limitations (if unable, mark competitor research pending). Create evidence table: user need | competitor behavior | our actual workflow | measurable/observable difference | device demo | user validation. Verify independent design/content and IP rights. Prefer actual user benefit, not arbitrary feature count or renamed category. A license/authorization letter addresses rights, not originality or minimum functionality. Do not relabel astrology as generic AI, add unrelated modules, or conceal core functionality. If evidence weak, recommend redesign/validation before resubmitting. No feature or category guarantees acceptance.

Observed 2026-11/12 (one storefront, horoscope/BaZi/Zi Wei category):
- **Saturation is not a ban.** About 30 new apps in that category were approved on the same storefront in November–December 2026, while one app in it was rejected 4.3(b) twice in the same weeks. Before advising, list recent approvals: iTunes Search API (`https://itunes.apple.com/search?term=<term>&country=<cc>&entity=software&limit=30`, then sort by `releaseDate`) and read each description. This shows what passes now, not why; Apple does not publish reasons.
- **Approved apps showed one clear hook** in their descriptions, for example true-solar-time chart calculation combining two systems, a chart turned into a multi-hour audio reading, a long written report, or AI readings that cite the chart position behind each statement. The rejected app was a bundle of many generic readings with most entry points and all in-app revenue tied to them, and the rejection screenshot showed a generic birth-date form. [Inference] A focused, demonstrable difference beats feature count.
- **History raises scrutiny.** [Inference] An app with earlier 4.3(a) and 4.3(b) rejections, a lost App Review Board appeal and an Extended Review warning is judged more strictly than a first submission with similar features. Weigh the account risk (the warning mentions removal from the Developer Program) above any single feature.
- **Reintroducing removed features after a scope cut was approved:** one group per version; lead with what competitors lack and can be shown on device (for example named human experts writing or reviewing readings, rather than another automated generator); ask App Review first (reply in App Store Connect, request a call, or book an App Review appointment) with a short concept and mock screens before building; never hide the feature behind flags, accounts or regions, rename it, or move it to a new app record or developer account to avoid review.
