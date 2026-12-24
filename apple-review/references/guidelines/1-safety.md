# Section 1: Safety

One row per clause of the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) (page "Last Updated: October 16, 2026", read in full 2026-12-24). Open the live clause before you cite it. "Check" is this skill's suggested audit step: it may go further than the clause, so never quote it to a developer or to App Review as Apple's wording. Skip a row only when "Applies to" is clearly false, and record why. Evidence: source = code and config; binary = signed release artifact; runtime = the release build on a device; store/docs = App Store Connect, licences, contracts.

| Guideline | Applies to | Check | Evidence |
|---|---|---|---|
| 1.1 | Any app with text, images, sound or model output | Walk every content source (bundled, remote, user, generated) and list anything that could shock, disgust or offend; decide remove, age-gate or moderate. | source, runtime |
| 1.1.1 | Content about people, groups, religion, ethnicity, gender | Search bundled and remote content for mockery or attacks on a group; satire exemption only for professional satirists. | source, runtime |
| 1.1.2 | Games, news, video | Review violent scenes for realism; confirm enemies are not defined only by a real race, culture, government or company. | runtime |
| 1.1.3 | Weapon, hunting, shop or classifieds features | Try to list and buy firearms or ammunition in the app; read copy for reckless use. | runtime, store/docs |
| 1.1.4 | Dating, chat, image generation, media | Prompt or search for explicit content with the production filter; confirm it is refused. | runtime |
| 1.1.5 | Religious or scripture content | Check each quotation against a named edition; have a knowledgeable person read the commentary. | source, runtime |
| 1.1.6 | Prank, simulator, "tracker", device-status features | For each claimed measurement or function, show the real data source. "For entertainment" wording does not help. | source, runtime, store/docs |
| 1.1.7 | Content or offers tied to war, attack, epidemic | List campaigns, events and store copy tied to a current tragedy; remove commercial use. | runtime, store/docs |
| 1.2 | Posts, comments, chat, profiles, uploads, generated content | First ask what people mainly use the app for. Apps that end up being used primarily for random or anonymous chat, Chatroulette-style experiences, objectifying real people (such as hot-or-not voting), pornography, physical threats or bullying do not belong on the App Store, whatever tools they have. For the rest, all four are needed: filter, report, block, contact. Post one violation the filter should stop: it does not appear. Post one that gets past the filter: it can be reported, and a named owner answers in a stated time. Block the author. Find the published contact details. With no other users (an AI assistant only) there is nobody to block: say so in the notes. | runtime, store/docs |
| 1.2.1 | Apps with creators who publish or sell inside the app | Confirm creator content is moderated under 1.2, paid content is marked and sold under 3.1.1, and nothing adds native functionality. | runtime, store/docs |
| 1.2.1(a) | Creator apps with content above the app's rating | Declare an under-age test account and open an over-age item; it must be labeled and blocked. | runtime |
| 1.3 | Kids Category apps | Capture network traffic for identifiers sent to third parties; try each link and purchase without passing the parental gate; keep the ad service's Kids policy link. | source, runtime, store/docs |
| 1.4.1 | Health measurement, diagnosis, treatment, symptom content | List each health claim with method, validation and source. Reject any claim to take an x-ray or read blood pressure, temperature, glucose or oxygen from device sensors alone. Doctor reminder visible before a decision; clearance link in the notes. | source, runtime, store/docs |
| 1.4.2 | Any dose calculation | Name the approved entity or clearance; without one, remove the calculator. | source, store/docs |
| 1.4.3 | Alcohol, tobacco, vape, cannabis, pharmacy | Check copy, rewards and shop items; confirm licence and region limits for pharmacies or legal cannabis. | runtime, store/docs |
| 1.4.4 | Driving, map, speed features | Name the official source of checkpoint data; check that no reward or leaderboard encourages speed. | source, runtime |
| 1.4.5 | Challenges, bets, fitness targets, AR while moving | Read each challenge or streak rule for risk of injury; add limits and stop conditions. | runtime |
| 1.5 | Every app | Open the Support URL while signed out; send a test message and get an answer. Contact is reachable inside the app too. Wallet passes carry the issuer's contact. | runtime, store/docs |
| 1.6 | Any app that stores or sends user data | Check transport security exceptions, token storage (Keychain, not plain preferences), secrets in the bundle, and access control on each API with another user's ID. | source, binary, runtime |
| 1.7 | Crime reporting | Show the agreement with local law enforcement; limit storefronts to where it is active. | store/docs |
