# Section 2: Performance

One row per clause of the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) (page "Last Updated: October 16, 2026", read in full 2026-12-24). Open the live clause before you cite it. "Check" is this skill's suggested audit step: it may go further than the clause, so never quote it to a developer or to App Review as Apple's wording. Skip a row only when "Applies to" is clearly false, and record why. Evidence: source = code and config; binary = signed release artifact; runtime = the release build on a device; store/docs = App Store Connect, licences, contracts.

| Guideline | Applies to | Check | Evidence |
|---|---|---|---|
| 2.1(a) | Every submission | On a real device with the release build: open every screen and link, no placeholder, no crash. Demo account works at submission and does not expire; one with an expired subscription if subscriptions exist; one per role; one-time codes in the notes. | binary, runtime, store/docs |
| 2.1(b) | Any In-App Purchase | Buy each product in the sandbox from the release build. Paid Apps Agreement active. Any product a reviewer cannot find is explained in the notes. | runtime, store/docs |
| 2.2 | Beta labels, trial builds | Search the bundle and store text for beta, demo, test wording; testers are not paid or rewarded. | binary, store/docs |
| 2.3 | Every submission | Compare each sentence and image of the store page with the submitted build, once per version. | store/docs |
| 2.3.1(a) | Every submission | Notes name each new or changed feature and its tap path; no "bug fixes" only when features changed; no claim the build cannot show. | runtime, store/docs |
| 2.3.1(b) | History of rejections or promises | List earlier promises to App Review and compare them with this build. | store/docs |
| 2.3.2 | In-App Purchase shown in metadata or promoted | Screenshots and description mark paid items. Each promoted product has its own image (not a screenshot, not like the app icon), name and description; start a purchase from the store page and complete it in the app. | runtime, store/docs |
| 2.3.3 | Every submission | Per device type, count screenshots that show the app in use: more than half. Retake after any interface change. | store/docs |
| 2.3.4 | App previews | Each shot is a capture of the submitted build; overlays only explain. | store/docs |
| 2.3.5 | Every submission | Compare the primary category with Apple's definition and the core flow. | store/docs |
| 2.3.6 | Every submission | Re-answer the questionnaire against the build, including chat, web access, generated content, ads. | store/docs |
| 2.3.7 | Name, subtitle, keywords | Count characters; search for prices, trademarks, competitor names, unverifiable claims ("best", "number 1"). | store/docs |
| 2.3.8 | Every submission | Icon, screenshots and preview suit age 4+ whatever the app rating; alternate icons look related. | store/docs |
| 2.3.9 | Screenshots, previews | Names, faces, phone numbers and messages in every image are fictional; list the rights holder of each picture. | store/docs |
| 2.3.10 | Cross-platform apps | Search strings, images, web views and screenshots for other platforms' names, badges, status bars or navigation keys. | source, binary, store/docs |
| 2.3.11 | Pre-orders | Compare the release candidate with the pre-order page; restart the pre-order after a business-model change. | store/docs |
| 2.3.12 | Updates | Each significant change since the live version is named; generic text only for fixes. | store/docs |
| 2.3.13 | In-App Events | Open each event deep link on a clean install; dates match in every storefront. | runtime, store/docs |
| 2.3.14 | Creative assets on the store page | No price or discount, no unverifiable claim, no other app used to mislead, suitable for all ages. | store/docs |
| 2.4.1 | iPhone apps | Run the release build on an iPad in compatibility mode through the main flow; no cut-off control, no crash. | runtime |
| 2.4.2 | Video, location, AR, on-device AI, ads | Profile energy and thermal state for ten minutes of normal use; no unrelated background work, including in ad SDKs. | source, runtime |
| 2.4.3 | tvOS | Complete the main flow with the Siri Remote only; a required controller is stated in the metadata. | runtime, store/docs |
| 2.4.4 | Help, error and setup text | Search strings for restart, turn off Wi-Fi, disable; remove unless it is the app's core purpose. | source, runtime |
| 2.4.5(i) | Mac App Store | Inspect the sandbox entitlement and each exception. | binary |
| 2.4.5(ii) | Mac App Store | No installer, nothing written to shared locations. | binary, runtime |
| 2.4.5(iii) | Mac App Store | Log out and in without consent: nothing starts. Quit the app: no process remains. | runtime |
| 2.4.5(iv) | Mac App Store | Watch network and disk on first run for downloaded code. | runtime |
| 2.4.5(v) | Mac App Store | Search for privilege escalation and setuid. | source, binary |
| 2.4.5(vi) | Mac App Store | First launch shows no licence key or own copy protection. | runtime |
| 2.4.5(vii) | Mac App Store | No other updater framework in the bundle. | binary |
| 2.4.5(viii) | Mac App Store | Launch on the shipping macOS; no Java or removed runtime. | binary, runtime |
| 2.4.5(ix) | Mac App Store | All localizations are in the bundle. | binary |
| 2.5.1 | Every app | Scan the archive for private selectors and deprecated frameworks; for each special framework name the visible feature that uses it. | source, binary |
| 2.5.2 | Remote config, JS bundles, plug-ins, WebView shells | List everything downloaded at run time; over-the-air updates may not add features that were not reviewed. | source, binary, runtime |
| 2.5.3 | File sharing, push, network tools | Scan bundled files and SDKs; check push volume limits. | source, binary |
| 2.5.4 | Any background mode | For each declared mode show the user-visible feature that needs it; remove the rest. | source, binary, runtime |
| 2.5.5 | Every networked app | Run the main flow on an IPv6-only (NAT64) network; no hard-coded IPv4 address. | source, runtime |
| 2.5.6 | In-app browser | Confirm the engine; an alternative engine needs the entitlement and an eligible region. | source, binary |
| 2.5.8 | Launchers | The app does not present itself as a replacement home screen. | runtime |
| 2.5.9 | Camera, reading, games, link handling | Press volume and silent switch on every main screen; links open where the user expects. | source, runtime |
| 2.5.11(i) | SiriKit, App Shortcuts | Run each registered intent with no companion app installed. | source, runtime |
| 2.5.11(ii) | SiriKit, App Shortcuts | Read every phrase and alias; no generic or third-party name. | source |
| 2.5.11(iii) | SiriKit, App Shortcuts | Run each request by voice; no marketing step before the result. | runtime |
| 2.5.12 | Call or message blocking | Marketing text states the feature and criteria; data flow shows no other use. | source, store/docs |
| 2.5.13 | Biometric sign-in | Check the framework used and the non-biometric path for under-13 accounts. | source, runtime |
| 2.5.14 | Camera, microphone, screen or session recording SDKs | Start each recording: consent first, then a visible or audible sign. Include session-replay SDKs. | source, runtime |
| 2.5.15 | File pickers | Open the picker; Files and iCloud Drive items appear. | runtime |
| 2.5.16 | Widgets, extensions, notifications | Each widget and notification maps to a feature of the app. | runtime |
| 2.5.16(a) | App Clips | Compare the clip with the main binary; no ads. | binary, runtime |
| 2.5.17 | Matter accessories | Pairing starts with Apple's framework; other Matter components are certified. | source, store/docs |
| 2.5.18 | Any display ads | No ads in widgets, extensions, notifications, keyboards or App Clips. Full-screen ads are marked as ads and have a large close button. A user can report an ad and see targeting information in the app. | source, runtime |
| 2.5.19 | Every submission | Scan the release bundle for screens, strings and flags not named in the notes; remove code, do not just hide it. | source, binary, store/docs |
