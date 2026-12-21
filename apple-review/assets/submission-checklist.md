# Submission checklist

Mark PASS only with evidence; FAIL, UNKNOWN or N/A with reason otherwise.
- [ ] Official guidelines, upcoming requirements, platform SDK, ASC release notes and territory rules checked today.
- [ ] Audience, meaningful core workflows and product utility validated; differentiation evidence if saturated category.
- [ ] Saturated category (4.3(b)): recent approvals on the target storefront listed with their one distinguishing hook; our hook stated in one sentence and visible in the first screens; App Review asked before reintroducing a feature that was cut after a 4.3(b) rejection.
- [ ] Production release archive/version/build/commit verified; supported OS/device families, launch screen, signing and entitlements validated.
- [ ] Real device fresh install, update, main workflow, permissions denied, network failure/IPv6, accessibility, orientations and fallback tested as applicable.
- [ ] No placeholder, broken flow, hidden feature, debug credential, inaccessible backend or undisclosed remote config.
- [ ] Login/guest mode/4.8 and in-app account deletion tested where applicable.
- [ ] Sign-up requires only data the core function needs (5.1.1(v)); optional identifiers (for example a phone number when email sign-in exists) are optional in the client and accepted as missing by the backend.
- [ ] Data inventory, privacy policy, App Privacy disclosures, manifests, required reasons, SDK signatures, ATT and AI sharing consent match actual behavior.
- [ ] UGC safeguards, child safety, medical/financial/other regulated features and permissions verified as applicable.
- [ ] IAP/subscription/payments by territory, restore and disclosures tested with appropriate sandbox.
- [ ] Each promoted In-App Purchase has its own promotional image that is not the app icon (2.3.2); each product's review screenshot shows the purchase screen of the submitted build; first-time products are attached to the version's submission.
- [ ] On-device AI explainer/chat: machine-written label, "may contain errors" notice, suggested questions, Retry, plain-language failure with next step, specific progress text, report/feedback path (1.2) and non-AI fallback checked in the UI; model output free of Markdown; AI demo video recorded on a working runtime.
- [ ] Any button opening the company website: that page's payment methods checked; it does not accept In-App Purchase currency or mix it with external payment (3.1.1, 3.1.3(e)).
- [ ] After a fastlane/API metadata push, Phased Release and other version settings re-checked.
- [ ] Metadata matches actual build: category, age rating, description, What's New, rights, screenshots, preview, creative assets, support and privacy URLs.
- [ ] ASC compliance questions, encryption/export, agreements, pricing, territories and distribution checked.
- [ ] Dedicated reviewer access, sample data/QR, hardware video when needed and precise review notes prepared privately.
- [ ] TestFlight/Ad Hoc testing completed as appropriate; no Internal Only build intended for production.
- [ ] Build upload processed, correct build selected, review submission and release approved by human.
- [ ] Post-release monitoring and feedback plan; future changes reviewed again.
