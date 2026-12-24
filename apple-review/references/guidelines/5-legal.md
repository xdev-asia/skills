# Section 5: Legal

One row per clause of the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) (page "Last Updated: October 16, 2026", read in full 2026-12-24). Open the live clause before you cite it. "Check" is this skill's suggested audit step: it may go further than the clause, so never quote it to a developer or to App Review as Apple's wording. Skip a row only when "Applies to" is clearly false, and record why. Evidence: source = code and config; binary = signed release artifact; runtime = the release build on a device; store/docs = App Store Connect, licences, contracts.

| Guideline | Applies to | Check | Evidence |
|---|---|---|---|
| 5 (introduction) | Every storefront | List storefronts and the local rule that applies; mark what needs a lawyer. | store/docs |
| 5.1.1(i) | Every app | Policy opens from the app and the store page, matches the data inventory, names third parties and AI providers, tells how to withdraw and delete. | source, runtime, store/docs |
| 5.1.1(ii) | Any protected resource or usage data | Read each purpose string: names the feature and gives an example, one full sentence, translated in every language, one per resource, SDK requests included. Consent can be withdrawn in the app. | source, binary, runtime |
| 5.1.1(iii) | Photos, contacts, location, files | Replace full access with the system picker or share sheet; each requested field has a use. | source, runtime |
| 5.1.1(iv) | Every permission | Deny each permission: the unrelated flow continues and an alternative exists (typing an address). No pre-prompt that pushes toward Allow. | runtime |
| 5.1.1(v) | Accounts | Browse without login where possible. Required sign-up fields are justified. Deletion starts in the app, removes data, needs no phone call or email. Social token can be revoked. | source, runtime |
| 5.1.1(vi) | Every app | No capture of credentials typed into web views or other fields, SDKs included. | source, binary |
| 5.1.1(vii) | SafariViewController | No hidden or zero-size controller; no tracking through it. | source, runtime |
| 5.1.1(viii) | People search, enrichment | Source and consent for each personal record not typed by the user. | source, store/docs |
| 5.1.1(ix) | Banking, health, gambling, cannabis, air travel, crypto | Account holder is the entity that provides the service; not an individual. | store/docs |
| 5.1.1(x) | Lead forms, onboarding | Skip the field: every feature still works. | runtime |
| 5.1.2(i) | Analytics, ads, AI, any sharing | Before the first request leaves the device: screen names the receiver, the data and the purpose, with a real choice. Decline: nothing is sent. No reward or lock tied to push, location or tracking. | source, runtime, store/docs |
| 5.1.2(ii) | New use of old data | Compare the purpose told at collection with today's use; ask again when it changed. | source, store/docs |
| 5.1.2(iii) | Profiling, AI memory, analytics | User can see, delete and switch off the profile; no re-identification of "anonymous" data. | source, runtime |
| 5.1.2(iv) | Contacts, photos, installed-app checks | Contacts are not uploaded for own use; no query of installed apps for ads. | source, binary |
| 5.1.2(v) | Invite features | Nothing preselected, no Select All, message preview shown with the sender. | runtime |
| 5.1.2(vi) | HealthKit, HomeKit, ClassKit, ARKit, camera depth | Trace each such field: never reaches ads, marketing or data mining. | source |
| 5.1.2(vii) | Apple Pay | Order data is not shared for other purposes. | source |
| 5.1.3(i) | Health and fitness data | List the exact health data types shown to the user; none reach ads or data brokers. | source, runtime, store/docs |
| 5.1.3(ii) | HealthKit writers | Test and sample data never written to HealthKit; no health record in iCloud containers or backups. | source, runtime |
| 5.1.3(iii) | Health research | Consent covers purpose, risk, confidentiality, contact, withdrawal; guardian for minors. | runtime, store/docs |
| 5.1.3(iv) | Health research | Approval document on file. | store/docs |
| 5.1.4(a) | Apps used by children | Birth date asked only for legal reasons; the app is still useful at any age; no third-party analytics or ads. | source, runtime |
| 5.1.4(b) | Apps that may collect data from minors | Parental consent is separate from the parental gate; store text does not imply a child audience outside the Kids Category. | runtime, store/docs |
| 5.1.5 | Location | Feature fails without location or location is optional; no emergency dispatch or vehicle control; approximate location considered. | source, runtime |
| 5.2.1 | Every app | Inventory of fonts, images, music, data and AI output with licence; owner or licensee submits. | source, store/docs |
| 5.2.2 | Third-party APIs, embedded sites | Terms allow this use; written authorization ready. | store/docs |
| 5.2.3 | Downloaders, converters, players | No save or convert from third-party media without authorization. | runtime, store/docs |
| 5.2.4(a) | Store text, in-app copy | No wording or badge implying Apple's endorsement. | runtime, store/docs |
| 5.2.4(b) | Store images | No self-made "Editor's Choice" badge. | store/docs |
| 5.2.5 | Interface, icon, name | Compare with Apple's own apps; Activity rings and Weather data follow Apple's rules; no Apple emoji. | runtime, store/docs |
| 5.3.1 | Contests, giveaways | Sponsor named and is the developer. | runtime |
| 5.3.2 | Contests, giveaways | Rules open in the app and state that Apple is not involved. | runtime |
| 5.3.3 | Real-money gaming | No In-App Purchase product funds a bet. | store/docs |
| 5.3.4 | Real-money gaming, lotteries | Licence per region, geo-restriction tested from outside, price is free, no gambling aid. | runtime, store/docs |
| 5.4 | VPN | NEVPNManager in use; organization account; data screen before any purchase; policy promises no sale; licence in the notes. | source, runtime, store/docs |
| 5.5 | MDM, configuration profiles | Capability granted; data screen before use; policy promises no sale. | binary, runtime, store/docs |
| 5.6 | Every app | Walk purchase, cancel and consent screens for pressure, hidden price or confusing buttons. | runtime, store/docs |
| 5.6.1 | Rating prompts | Only the system review prompt; no custom star dialog in front of it. Replies to reviews carry no personal data. | source, runtime |
| 5.6.2 | Developer account | Legal name, address, contact and support page are current. | store/docs |
| 5.6.3 | Growth work | No paid installs, fake reviews or keyword schemes; agency contracts checked. | store/docs |
| 5.6.4 | Live apps | Track crash rate, one-star themes and refund requests per version. | store/docs |
