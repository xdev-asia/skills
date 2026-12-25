# Official source registry

Baseline research: 2026-11-28. Links below are authoritative starting points, not frozen policy. Reopen the relevant pages at execution time, record exact section, effective date, applicability and date checked. If pages conflict (e.g. screenshot scope or rollout dates), consult the specific reference and live App Store Connect requirements; report the ambiguity rather than guessing. Only directly observed sources support a verified claim.

## Core policy and recent changes (checked 2026-11-28)
- [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/): sections 1–5, Before You Submit, After You Submit.
- [October 16, 2026 guideline update](https://developer.apple.com/news/?id=92th7e5i): updated 1.2 moderation scope; 2.3.14 creative assets; 2.5.19 undisclosed features.
- [Earlier privacy clarification](https://developer.apple.com/news/?id=ey6d8onl): 5.1.2(i) third-party AI sharing and consent.
- [Upcoming requirements](https://developer.apple.com/support/upcoming-requirements/), [Submitting](https://developer.apple.com/app-store/submitting/), [ASC release notes](https://developer.apple.com/help/app-store-connect/release-notes/): live requirements and announced changes.
- [Age rating update](https://developer.apple.com/news/?id=yxkh08us), [age rating definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions).
- [Screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications), [iPhone Duo announcement](https://developer.apple.com/news/?id=kkphp5qo).
- [SDK 27 launch screen requirement](https://developer.apple.com/documentation/technotes/tn3208-preparing-your-apps-launch-screen-to-meet-app-store-requirements).

## Review operations (checked 2026-11-28)
- [Review overview](https://developer.apple.com/distribute/app-review/) (the older `/app-store/review/` address redirects here, seen 2026-12-24; lists common issues), [Review Help](https://developer.apple.com/help/app-review/).
- [Complete review information](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/), [submit an app](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app).
- [Review status](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status/), [contact reviewer](https://developer.apple.com/help/app-review/after-submitting-for-review/contact-app-review/), [appointment](https://developer.apple.com/help/app-review/before-submitting-for-review/app-review-appointment/), [appeal](https://developer.apple.com/help/app-review/after-submitting-for-review/appeal-to-the-app-review-board), [expedite](https://developer.apple.com/help/app-review/after-submitting-for-review/request-expedited-review).

## Read for version 1.7.0 (2026-12-24)
- [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), full text, page "Last Updated: October 16, 2026": source of the clause files.
- App Review Help: [information for a complete review](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review), [In-App Purchases for review](https://developer.apple.com/help/app-review/before-submitting-for-review/configure-in-app-purchases), [compatible devices](https://developer.apple.com/help/app-review/before-submitting-for-review/test-compatible-devices), [Bug Fix Submissions](https://developer.apple.com/help/app-review/after-submitting-for-review/bug-fix-submissions), [2.3.3 screenshots](https://developer.apple.com/help/app-review/guideline-reference/2-3-3-screenshots), [4.1 copycats](https://developer.apple.com/help/app-review/guideline-reference/4-1-prevent-copycat-rejection), [5.1.1(ii) purpose strings](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-purpose-strings), [5.1.1(v) account deletion](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion).
- Subscriptions: [License Agreement](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/), Schedule 2 section 3.8 only, and [auto-renewable subscriptions](https://developer.apple.com/app-store/subscriptions/), section "Clearly describing subscriptions".
- Not re-read for 1.7.0: SDK, screenshot size, age rating, distribution and HIG pages. The baseline date stays 2026-11-28.

## Read for version 1.7.1 (2026-12-24)
Read for the points named here, not in full.
- In-App Purchase: [promoting products](https://developer.apple.com/app-store/promoting-in-app-purchases/) (unique image, not a screenshot, not like the app icon), [submit an In-App Purchase](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase) and [submission with unresolved issues](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/manage-a-submission-with-unresolved-issues) (edit, resubmit, removed items).
- [Review status](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status): when a reply is enough. [Account deletion](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion): manual processing.
- [Submitting](https://developer.apple.com/app-store/submitting/): the April 2027 SDK and deployment-target minimums.
- [Regulated medical device status](https://developer.apple.com/help/app-store-connect/manage-app-information/declare-regulated-medical-device-status): who must declare.
- HIG Generative AI as text: [JSON version of the page](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/generative-ai.json), readable without JavaScript.
- [Foundation Models acceptable use](https://developer.apple.com/support/terms/acceptable-use-requirements-for-the-foundation-models-framework): prohibited uses.
- fastlane deliver source, versions 2.227.1 and 2.243.0: `options.rb` and `upload_metadata.rb`, `phased_release` only.

## Read for version 1.8.0 (2026-12-25)

- React Native start-up race, `EXC_BAD_ACCESS` in 0.88.0 and 0.88.1: https://github.com/react/react-native/issues/60014
- React Native 0.88.2 release notes: https://github.com/facebook/react-native/releases/tag/v0.88.2

## Read for version 1.7.2 (2026-12-24)
Read for the points named here, not in full.
- [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/): 1.2 (what does not belong on the App Store), 2.5.19, 5.1.2(i).
- Appeals: [review overview](https://developer.apple.com/distribute/app-review/) (one per submission), [appeal page](https://developer.apple.com/help/app-review/after-submitting-for-review/appeal-to-the-app-review-board) (one per rejected or removed app; reply first; when not to appeal), [review status](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status) (resubmitting closes the appeal). The first two word the limit differently.
- HIG Generative AI, [JSON version](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/generative-ai.json): "Let people share feedback on outputs".
- For the sample project in `evals/files`: [screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications) and the fastlane 2.243.0 source (`upload_metadata.rb`, `age_rating_declaration.rb`) for file names and keys.

## Payment options by region (opened 2026-12-24)
Starting points for 3.1.1(a). Terms, fees and minimum OS versions change, so read the page for each storefront on the day. The list may be incomplete: a storefront missing here is not proof that Apple allows nothing there.
- United States: no entitlement is needed for buttons, external links or other calls to action (Guidelines 3.1.1(a)).
- [European Union](https://developer.apple.com/support/payment-options-on-the-app-store-in-the-eu/): entitlement and StoreKit External Purchase APIs, iOS 26.2 or later.
- [Japan](https://developer.apple.com/support/app-distribution-in-japan/): iOS 26.2 or later.
- [Brazil](https://developer.apple.com/support/app-distribution-in-brazil/): iOS 26.5 or later.
- [South Korea](https://developer.apple.com/support/storekit-external-entitlement-kr/): an approved payment provider inside the app, not a link out; separate binary only for that storefront; the entitlement cannot be used in the same app with In-App Purchase.
- [Netherlands, dating apps only](https://developer.apple.com/support/storekit-external-entitlement/).

## Privacy (checked 2026-11-28)
- [App Privacy Details](https://developer.apple.com/app-store/app-privacy-details/), [User Privacy and Data Use](https://developer.apple.com/app-store/user-privacy-and-data-use/).
- [Manage app privacy](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/) (read 2026-12-24): answers are app-level, are published on Publish, and should reflect the version currently on the App Store.
- [SDK requirements](https://developer.apple.com/support/third-party-SDK-requirements/), [privacy manifest](https://developer.apple.com/documentation/bundleresources/privacy-manifest-files), [required reason API](https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api), [account deletion](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/).

## Distribution (checked 2026-11-28)
- [TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/), [internal testers](https://developer.apple.com/help/app-store-connect/test-a-beta-version/add-internal-testers/).
- [Distribution methods](https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/set-distribution-methods), [unlisted](https://developer.apple.com/support/unlisted-app-distribution/), [enterprise](https://developer.apple.com/programs/enterprise/).
- [Xcode distribution](https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases).

## Additional references to consult as applicable (not independently rechecked in this baseline)
- [HIG](https://developer.apple.com/design/human-interface-guidelines/), [design resources](https://developer.apple.com/design/resources/), [fonts](https://developer.apple.com/fonts/), [SF Symbols](https://developer.apple.com/sf-symbols/), [marketing assets](https://developer.apple.com/app-store/marketing/guidelines/).
- [HIG: Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) (read 2026-12-21; change log entry June 8, 2026).
- [StoreKit](https://developer.apple.com/documentation/storekit/), [Apple Intelligence Foundation Models](https://developer.apple.com/documentation/foundationmodels/), [App Store Connect API](https://developer.apple.com/documentation/appstoreconnectapi/), [Xcode Cloud](https://developer.apple.com/xcode-cloud/).
- [Fastlane](https://docs.fastlane.tools/), [Firebase distribution](https://firebase.google.com/docs/app-distribution), [Agent Skills format](https://agentskills.io/specification) (format checked).

## Workshop provenance
App Development with Swift (VN), Class 9–10, 2026-11-28, user-supplied slides and transcript. Product discovery, first principles, prioritization, sketches, HIG, prototype, usability testing, MVP completeness, differentiation, distribution routes, signing, environment separation and Fastlane/Xcode Cloud inform the workflow. Workshop anecdotes, time estimates and examples are not policy; live Apple documentation takes precedence. No private workshop recording or client details included.
