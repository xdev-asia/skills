# Section 3: Business

One row per clause of the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) (page "Last Updated: October 16, 2026", read in full 2026-12-24). Open the live clause before you cite it. "Check" is this skill's suggested audit step: it may go further than the clause, so never quote it to a developer or to App Review as Apple's wording. Skip a row only when "Applies to" is clearly false, and record why. Evidence: source = code and config; binary = signed release artifact; runtime = the release build on a device; store/docs = App Store Connect, licences, contracts.

| Guideline | Applies to | Check | Evidence |
|---|---|---|---|
| 3 (introduction) | Every paid or growth feature | Notes explain a non-obvious business model; compare price with what is delivered; no paid, filtered or rewarded ratings. | runtime, store/docs |
| 3.1.1 | Anything digital that is unlocked or bought | List every unlock path (codes, QR, web, crypto): digital ones use In-App Purchase. Restore works on a clean install. Bought credits never expire. Odds shown before buying a random item. Free trial states length, what ends and the price after. | source, runtime, store/docs |
| 3.1.1(a) | Buttons or links to outside payment for digital goods | For each storefront: is the link allowed, is an entitlement needed, is it present in the build. Re-read this rule and Apple's regional page (source registry, "Payment options by region") on the day; the conditions differ. South Korea, for example, allows another payment provider inside the app rather than a link out, and needs a separate binary for that storefront without In-App Purchase in it. | source, runtime, store/docs |
| 3.1.2(a) | Auto-renewable subscriptions | State the ongoing value; shortest period is seven days or more; sign in on a second device; test an old paying account after the switch. | runtime, store/docs |
| 3.1.2(b) | More than one subscription tier | Products of one kind share a subscription group; upgrade, downgrade and cross-grade in the sandbox; no double charge. | runtime, store/docs |
| 3.1.2(c) | Subscription screens | On the purchase screen itself: name, what the user gets, full renewal price, period, how to restore; for a trial, its length and the price after it. Say that it renews and how to cancel. Terms and privacy links work. Title, length and price are required by Schedule 2 of the License Agreement; the amount billed is the most prominent price (Apple's subscriptions page). | runtime, store/docs |
| 3.1.3 | Apps that rely on 3.1.3(a)-(g) | Name the exact sub-clause relied on; no in-app call to pay elsewhere outside the allowed storefronts. | runtime, store/docs |
| 3.1.3(a) | Magazines, books, audio, music, video | Content types match the list; account link has the entitlement where needed. | binary, runtime, store/docs |
| 3.1.3(b) | Accounts that carry purchases from web or other platforms | Each item bought elsewhere is also sold as In-App Purchase in the app. | runtime, store/docs |
| 3.1.3(c) | Business or school tools | Show the organization contract flow; no consumer sale outside In-App Purchase. | runtime, store/docs |
| 3.1.3(d) | Tutoring, coaching, consultations | Classify each session: live and one-to-one, or group, or recorded. Only the first may use other payment. | runtime, store/docs |
| 3.1.3(e) | Physical goods, in-person services | Checkout uses Apple Pay or card, never In-App Purchase; the linked page takes no in-app currency. | runtime, store/docs |
| 3.1.3(f) | VoIP, cloud storage, mail, hosting companions | No purchase and no call to buy anywhere in the app. | runtime |
| 3.1.3(g) | Ad campaign tools, boosted posts | Boosts shown in the same app use In-App Purchase. | runtime, store/docs |
| 3.1.4 | Accessories, toys, instruments | Optional hardware unlock also has an In-App Purchase path; no unrelated product required. | runtime, store/docs |
| 3.1.5(i) | Crypto wallets | Account is enrolled as an organization. | store/docs |
| 3.1.5(ii) | Crypto mining | No on-device mining code, SDKs included. | source, binary |
| 3.1.5(iii) | Crypto exchanges | Licence per storefront; other storefronts switched off. | store/docs |
| 3.1.5(iv) | ICO, futures, crypto securities | Submitting entity is an approved financial institution. | store/docs |
| 3.1.5(v) | Rewards in crypto | No coin for downloads, invites or social posts. | source, runtime |
| 3.2.1(i) | Cross-promotion | The app has its own function without the promotion. | runtime |
| 3.2.1(ii) | App recommendations | Editorial content exists; it does not look like a store. | runtime |
| 3.2.1(iii) | Rentals | Only approved rental content expires. | runtime, store/docs |
| 3.2.1(iv) | Wallet passes | Passes are for payment, offers or identification only. | runtime |
| 3.2.1(v) | Insurance | Price is free; no In-App Purchase; licence per region. | store/docs |
| 3.2.1(vi) | Donations by nonprofits | Approval on file; Apple Pay works; use of funds and tax receipt shown. | runtime, store/docs |
| 3.2.1(vii) | Tips and gifts between users | Trace one gift end to end: 100% arrives and nothing digital is unlocked. | runtime |
| 3.2.1(viii) | Trading, investing, money management | Developer account is the licensed institution; licence per storefront. | store/docs |
| 3.2.2(i) | Lists of apps, extensions, plug-ins | No store-like browsing of third-party software. | runtime |
| 3.2.2(iii) | Ads | Ad share of screens and time; no automatic taps or hidden impressions. | source, runtime |
| 3.2.2(iv) | Fundraising by others | Collection happens outside the app and the app is free. | runtime, store/docs |
| 3.2.2(v) | Region or carrier checks | Each restriction has a legal or licence reason written in the notes. | source, store/docs |
| 3.2.2(vii) | Growth or follower tools | No automation against another service's terms. | source, runtime |
| 3.2.2(viii) | Derivatives trading | No binary options; licence in every storefront. | store/docs |
| 3.2.2(ix) | Personal loans | Maximum APR and due date visible before applying; APR with fees is 36% or less; full repayment is not due within 60 days. | runtime, store/docs |
| 3.2.2(x) | Rating prompts, rewards, referral gates | No feature, content or reward depends on a rating, a review or another download. | source, runtime |
