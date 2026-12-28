# First run, permissions, paying, reminders, rating

Rules were read on the linked pages on 2026-12-28. **[Second hand]** means a report about a rule, not the rule. None of this is legal advice; name the date and the source when you use a row, and send contract questions to a lawyer.

These screens go wrong in looks more often than in content: the same outlined boxes, a void in the middle, identical on both phones. Sections 3 and 4 of SKILL.md apply here as everywhere.

## First run

1. **A result before an account.** Show something true for this person on the first or second screen. Apple: an app without significant account features must work without a login ([5.1.1(v)](https://developer.apple.com/app-store/review/guidelines/)).
2. **A question earns its place** when its answer changes what is on the screen, and the person sees that change. If nothing is calculated, there is no "calculating".
3. **Later is always possible**, and closing the app halfway comes back to the same step.
4. **Teach where it is used.** Card tours gave no gain and made tasks feel harder in one test of [70 people](https://www.nngroup.com/articles/mobile-tutorials/).
5. **Length is not the goal.** One app cut 28 steps to 19: more people finished, sales did not change significantly ([about 24,000 users](https://www.revenuecat.com/blog/growth/everlove-onboarding-experiment.md)). Judge by people who stay or pay.

## Permissions

Ask when the feature is used, with the reason. In mock-ups 74% agreed at launch without a reason and 92% in context with one ([473 people](https://www.usenix.org/system/files/sec21-elbitar.pdf)); on real phones refusals were 7.1% with an explanation and 15.4% without ([1,719 people](https://www.usenix.org/system/files/sec21-cao-weicheng.pdf)). Having a reason mattered, its wording did not.

| | iPhone | Android |
|---|---|---|
| Your own screen before the system's | one button, "Tiếp tục", that always opens the request; no "Not now" and no "Allow" on it ([Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)) | must offer "Không, cảm ơn" ([guide](https://developer.android.com/training/permissions/requesting)) |
| Simplest | a normal feature button that triggers the request, no extra screen | the same |
| After a no | another way to do it: type the address, pick one photo | the same; do not send people to Settings to change their mind |
| Photos, contacts | the system picker, no permission | the system picker, no permission |
| Notifications | when the person sets something worth a reminder | the same; off until asked since Android 13 |

Plan for half of the users never seeing a push: medians were 49% on iPhone and 53% on Android in 2025 ([a vendor's customers](https://www.airship.com/blog/your-guide-to-airships-mobile-app-push-notification-benchmarks-for-2026/)).

## The paying screen

It answers, from top to bottom: what I get, what I pay and when, how I leave. One coloured button. Then:

- **The amount that will be charged is the largest price.** Apple asks for exactly this ([subscriptions](https://developer.apple.com/app-store/subscriptions/)), and Google lists a yearly plan shown mainly by its monthly cost as a violation ([policy](https://support.google.com/googleplay/android-developer/answer/9900533?hl=en)). The monthly equivalent stays small beside it.
- **With a trial, three dates**: today nothing is paid, the day of the reminder, the day and amount of the charge.
- **Close and "use the free version" are there at once**, at normal size. Google lists a missing or unclear dismiss button as a violation when the app works without paying.
- Restore purchases, terms and privacy as small text buttons; how to cancel in one line.
- Price, currency and trial right come from the store at that moment. Draw also: the trial already used, prices that did not load, payment waiting, and the state after paying.
- Localise the price and the plan length, not only the words.

## When someone asks for a trick

Do the useful half and say what the rest runs into.

| Asked for | What it runs into | Do |
|---|---|---|
| free-trial switch on the paying screen | Apple has rejected it under 3.1.2 since January 2026 ([RevenueCat quotes the letter](https://www.revenuecat.com/blog/growth/rip-toggle-paywall)) **[Second hand]**; the same article knows of no such ban on Google Play | two named plans, one with the trial |
| yearly price as "1.093 đ a day" | Apple and Google, as above | the yearly amount first |
| the ✕ after five seconds | Google, as above; Apple rejections reported **[Second hand]** | at once |
| wheel, countdown, second offer after closing | the US regulator's [complaint of June 2026](https://www.ftc.gov/system/files/ftc_gov/pdf/Growthmind-Wisey-Complaint.pdf) lists timers that restart and wheels that always win (allegations, no ruling). In Vietnam a price cut may not exceed 50% ([Decree 128/2024, in a law journal](https://lsvn.vn/giam-gia-khuyen-mai-hang-hoa-dich-vu-khong-duoc-vuot-qua-50-gia-ban-a148560.html)) **[Second hand]** | one real offer with a real end, set up in the store; no return after a no |
| long quiz, "building your plan…" | the same complaint: results that ignore the answers | few questions, the effect visible, no staged wait |
| five stars drawn before the rating request | Apple disallows custom review prompts (5.6.1); Google: no question [before or with the card](https://developer.android.com/guide/playcore/in-app-review) | the system's own request after a success |
| push for discounts and to win people back | Apple 4.5.4: only after an explicit yes, with a way out in the app | a switch of its own, off at the start |
| guilt on the "no" button or in reminders | aggressive designs won 42% against 11% and a strong backlash ([1,963 people](https://oag.ca.gov/sites/all/files/agweb/pdfs/privacy/shining-a-light-on-dark-patterns.pdf)); the US Amazon settlement asks for a [clear decline](https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-secures-historic-25-billion-settlement-against-amazon) | a plain "Không, cảm ơn" |

More trials are not yet more money: judge a change by net revenue after refunds and by who stays, and wait for the first renewal.

## Law by place, on 2026-12-28

- **Vietnam.** Personal data: consent for each purpose, silence is not consent ([Law 91/2025](https://congbao.cdnchinhphu.vn/CongBaoCP/VanBan/2025/6/45578/57730-1-2025971-97291-2025-qh15.pdf), Article 9, since 1 January 2026). Continuous services: notice at least 7 working days before the term ends, and the consumer may end the contract at any time ([Law 19/2023](https://apolatlegal.com/wp-content/uploads/2025/05/Law-On-Protection-of-Consumer-Rights-2023.pdf), Article 42, unofficial translation). No Vietnamese case about interface design was found.
- **United Kingdom.** For contracts made from 1 January 2027 ([government guidance](https://assets.publishing.service.gov.uk/media/6b198c6032c9f5eec411ecb6/subscription-contracts-rules-guidance.pdf)): a reminder before a trial ends, before a renewal of 12 months or more, and about every six months on shorter terms, in a form the person can keep (email, SMS; a push that disappears does not count); leaving online when joining was online; 14 days to cancel at the start and again after a trial or a yearly renewal.
- **European Union.** The Digital Fairness Act was [proposed](https://commission.europa.eu/law/law-topic/consumer-protection-law/digital-fairness-act_en) on 11 November 2026 and is not law yet.
- **United States.** The federal "click to cancel" rule was struck down in July 2025 and [restarted](https://www.ftc.gov/news-events/news/press-releases/2026/03/ftc-seeks-public-comment-response-advance-notice-proposed-rulemaking-regarding-negative-option) in March 2026; older law on online subscriptions and state laws still apply.

## Reminders, streaks, rating

- Each kind of notification has its own switch. At most what the app's rhythm needs. In a seven-week test with 17,500 users of a shop app, more marketing pushes meant [more uninstalls](https://doaj.org/article/32f944560a3f4051b62e902b2300f23b) (abstract read).
- Text: what happened and what to do, in under 40 characters where possible. The badge counts unread things and nothing else.
- Remind about a day after the last use, and stop after a week without use, saying so. Both are Duolingo's own account, one product with a daily habit ([interview](https://www.youtube.com/watch?v=_CCwoQZH5hI), [talk](https://www.youtube.com/watch?v=P6FORpg0KVo)).
- A streak counts one real use, forgives a missed day, and can be switched off. A tax app needs none.
- Rating: after the person has finished something that matters, never on first launch or during first run ([Apple](https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews)); the system shows it at most three times in 365 days. The same moment for everyone: asking only happy people is filtering.
