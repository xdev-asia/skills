# Section 4: Design

One row per clause of the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) (page "Last Updated: October 16, 2026", read in full 2026-12-24). Open the live clause before you cite it. "Check" is this skill's suggested audit step: it may go further than the clause, so never quote it to a developer or to App Review as Apple's wording. Skip a row only when "Applies to" is clearly false, and record why. Evidence: source = code and config; binary = signed release artifact; runtime = the release build on a device; store/docs = App Store Connect, licences, contracts.

| Guideline | Applies to | Check | Evidence |
|---|---|---|---|
| 4 (introduction) | Every app | Main flow works on the newest OS; open issues from the last version have an owner. | runtime |
| 4.1(a) | Every new app | Compare first screens and icon side by side with the three closest apps; write down what is original. | runtime, store/docs |
| 4.1(b) | Clients, "official" looking apps | Name, icon and sign-in screen cannot be mistaken for another service. | runtime, store/docs |
| 4.1(c) | Name and icon | Search the store for the name and brand words; keep written approval if used. | store/docs |
| 4.2 | Every app | List what the app does that its website cannot; the main task can be repeated with value. | runtime |
| 4.2.1 | AR features | The AR scene responds to the user or the place. | runtime |
| 4.2.2 | Content and brand apps | Share of screens that are only links, ads or web clippings. | runtime |
| 4.2.3(i) | Companion apps | Main flow on a device without the other app. | runtime |
| 4.2.3(ii) | First-launch downloads | Fresh install on a mobile network: size shown, user asked. | runtime |
| 4.2.6 | Template or app-builder products, agencies | The content owner's developer account submits; or one app holds all clients. | store/docs |
| 4.2.7(a) | Remote desktop mirrors of specific software | Connection only to a user-owned host on the local network. | source, runtime |
| 4.2.7(b) | Remote desktop | Nothing runs on the client beyond streaming. | source, runtime |
| 4.2.7(c) | Remote desktop | No account creation in the client. | runtime |
| 4.2.7(d) | Remote desktop | No store-like browsing or purchase in the client. | runtime |
| 4.2.7(e) | Cloud clients | The app is not a thin client for a cloud-hosted app. | runtime |
| 4.3(a) | Regional or client variants | One record; variations inside it. List the account's other apps and compare them. | binary, store/docs |
| 4.3(b) | Saturated categories | One-sentence hook visible in the first screens; recent approvals in the category listed (see the risk matrix). | runtime, store/docs |
| 4.4 | Any extension | Store text names each extension; no ads or purchases inside it. | runtime, store/docs |
| 4.4.1 | Keyboard extensions | Works without full access and without network; next-keyboard key present; opens no app except Settings. | source, runtime |
| 4.4.2 | Safari extensions | Requested sites are the minimum; Safari's own interface untouched. | source, runtime |
| 4.5.1 | Store data, rankings | Only approved feeds; no scraping of Apple sites. | source |
| 4.5.2(i) | MusicKit | Playback starts on a user action with standard controls; no payment, ad or data demanded for access. | source, runtime |
| 4.5.2(ii) | MusicKit, synced music | Licence for each synced or exported track; cover art not in marketing. | store/docs |
| 4.5.2(iii) | MusicKit user data | Purpose string names playlists or favorites; no use for identification or ads. | source, runtime |
| 4.5.3 | Push, Live Activities, Game Center | Message list with trigger and frequency; no unsolicited messages. | source, runtime |
| 4.5.4 | Push notifications | Decline notifications: the app still works. Marketing pushes have their own opt-in and an off switch in the app. No sensitive text on the lock screen. | source, runtime |
| 4.5.5 | Game Center | Player ID absent from screens, logs and third parties. | source, runtime |
| 4.5.6 | Emoji in UI or images | No image copies of Apple emoji in the bundle. | binary |
| 4.7 | Mini apps, chatbots, emulators, streaming games | Inventory all software not in the binary; each item passes the same review as the app. | source, runtime, store/docs |
| 4.7.1 | 4.7 software | Report and block work inside each mini app or chatbot; purchases follow 3.1. | runtime |
| 4.7.2 | 4.7 software | List every native bridge exposed; permission on file. | source |
| 4.7.3 | 4.7 software | Consent appears per item, per permission. | runtime |
| 4.7.4 | 4.7 software | Index page with universal links to every item. | runtime, store/docs |
| 4.7.5 | 4.7 software | Under-age account cannot open an over-age item. | runtime |
| 4.8 | Third-party or social login for the main account | The equivalent option is as easy to find; the extra one meets all three privacy conditions; or name the exception that applies. | source, runtime |
| 4.9 | Apple Pay | Read the sheet for one-time and recurring payment against the four items; correct button and mark. | runtime |
| 4.10 | Paywalls | Nothing behind payment is only a system capability such as push, camera, gyroscope or iCloud storage. | runtime, store/docs |
