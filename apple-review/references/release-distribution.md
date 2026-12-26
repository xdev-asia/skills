# Release and distribution

## Choose a legitimate channel

- Public App Store: general audience, production review.
- Custom Apps/private: designated organizations via Apple Business/School Manager, App Review still applies. Check organization eligibility and deployment method.
- Unlisted: limited audience with valid reason, App Review and separate approval; anyone with link can download, so enforce authentication and authorization in app/backend. Switching between public/private after approval generally needs a new record; public-to-unlisted is an exception via request. Not a rejection workaround.
- Enterprise: qualifying organization's employee-only use, distinct program; do not distribute to public or external customers.
- TestFlight: beta, up to 100 eligible internal and 10,000 external testers, 90-day build life at baseline; external first build requires beta review, subsequent builds may need review; Internal Only builds cannot be promoted externally or to store. Ad Hoc: registered devices/UDIDs, correct profile, verify annual limits with Apple. Firebase Ad Hoc distribution does not bypass signing or device enrollment.
- Regional alternative distribution / notarization: assess current territorial eligibility and separate policies; not equivalent to App Store review.

## Dated technical baseline (2026-11-28)

- Since 2026-04-28, relevant uploads require Xcode 26+ and applicable SDK 26+. Since 2026-09-09, iOS/iPadOS deployment target must be at least iOS 13. Starting April 2027, Apple announces SDK 27+ and deployment target iOS 15+ for iOS/iPadOS ([Submitting](https://developer.apple.com/app-store/submitting/), re-read 2026-12-24; look there, not only on Upcoming Requirements). Confirm platform-specific SDK table and date on submission day; build SDK and deployment target differ.
- SDK 27 launch-screen validation: consult TN3208 and check compiled Info.plist, not just UI code. Verify accepted Xcode versions in release notes; beta SDK acceptance for TestFlight is not necessarily production acceptance.
- Age rating: ASC November 19 release notes introduce Shared Location and Dating and Relationships descriptors; updates/questionnaire changes require declarations and all apps by 2027-01-12. Announcement has a different rollout date; check current console. Verify territory-specific ratings, permits and App Compliance page (including mainland China AI/security declarations when applicable).
- Screenshots: live reference at baseline requires medium Dynamic Island iPhone and 13-inch iPad if supported; no alpha, 1–10 screenshots per required set. iPhone Duo screenshots announced for April 2027 (specific screenshot reference mentions SDK 27.1+; broader announcement says submissions generally); recheck exact scope before submission. Do not hard-code old screenshot sizes into validation. Validate localizations and real candidate UI. Creative assets have separate rules.
- Check upcoming ODR/Background Assets changes if relevant; review current export compliance, encryption declarations, agreements, tax/banking, rights and storefront-specific trader/legal information.

## What the App Review Information section must contain (App Review Help, read 2026-12-24)

- Purpose, audience, concept and business model for a new app; for an update, what changed and where to find it.
- Device models and OS versions tested. External services used for core features (data, sign-in, payment, AI). Regional differences, or a statement that there are none.
- Demo account that works at submission and does not expire: one per role; one with an expired subscription when auto-renewable subscriptions exist, so the purchase flow can be reviewed; any one-time code in the notes. Without the code Apple may need a call, which typically takes three to five business days.
- Required hardware: a video filmed on a physical device while it pairs and works, not a screen recording.
- In-App Purchase: Paid Apps Agreement active, products reviewed in the sandbox, storefront or device limits explained in the notes.
- Documents by clause where they apply: clearance or study for 1.4.1, licences for 3.1.5, 3.2.1, 3.2.2 and 5.3, rights for 4.1 and 5.2, ethics approval for 5.1.3, law-enforcement partnership for 1.7.
- Demonstration mode instead of an account needs Apple's prior approval (2.1(a)).

## Signing and CI

Identify target, Team, bundle ID, version/build, entitlements, certificates and profile. Certificate authenticates signer; provisioning and entitlements govern permissions, while Info.plist and runtime prompts govern privacy. Separate DEV/UAT/PROD identifiers where needed, not duplicate public listings. Test production configuration without real personal data. Ensure App Store signed release archive, correct environment, no debug credentials, no private API, release build on supported real devices; validate archive and upload. Inspect actual signed entitlements and plist using Xcode/codesign on macOS. Check iOS minimum target, device families, orientation and fallback for unsupported APIs/model hardware. Flutter: review flavors, Runner config, Podfile/lockfiles, plugin manifests and native archive; React Native: iOS target, pods, JS bundle and native dependencies. Swift: project settings, packages, Info.plist, entitlements and archive. No framework is inherently compliant.

Xcode Cloud for Apple-centric managed CI; Fastlane for flexible automation including cross-platform pipelines, with macOS runner and Xcode for iOS. CI steps: test → build/archive → validate/sign → upload → processing → beta → human review gate → submit → approved release. Separate production credentials and protect branches/secrets; ASC API .p8 auth is not signing certificate. Never commit secrets. Use least-privilege keys, temporary keychains, protected variables and artifact retention. TestFlight upload does not automatically mean submission; verify build processing, export compliance and selected build. Use manual release if needed. No fixed review SLA; budget rework.

## Checking that a framework upgrade reached the binary

Observed 2026-12 with React Native 0.88 and its prebuilt iOS core: after `react-native` went from 0.88.1 to 0.88.2 in `package.json`, `pod install` finished without an error but left the pod `React-Core-prebuilt` on 0.88.1, as pinned in `Podfile.lock`. The native part of the correction was therefore missing. `pod update React-Core-prebuilt` moved it.

- Compare the versions in `Podfile.lock` with `package.json` in a test, so a half upgrade cannot be released unnoticed.
- Look into the exported IPA, not only into the lock file: find a symbol that exists only in the corrected version (`nm` on the framework) or the version string.

## Fastlane metadata pushes and Phased Release

Observed 2026-12: pushing metadata with `deliver` / `upload_to_app_store` (metadata only, screenshots skipped) removed the version's Phased Release setting, and it had to be recreated afterwards through the App Store Connect API (`appStoreVersionPhasedReleases`). The cause is in deliver's source (read 2026-12-24, fastlane 2.227.1 and 2.243.0): `phased_release` defaults to `false`, and with `false` deliver deletes an existing Phased Release. Leaving the option out therefore removes the setting too. Pass `phased_release: true` for every version that should have it; deliver then also creates it if it is missing:

```ruby
upload_to_app_store(
  skip_binary_upload: true,
  skip_screenshots: true,
  phased_release: true
)
```

Read the setting back (and other version settings) after every metadata push, before submitting.

Observed 2026-12-26 with fastlane 2.243.0: App Store Connect answered 500 while the first of seven screenshots was created. `deliver` treats any error there as "will appear later" and polls every 30 seconds for 20 minutes (`SPACESHIP_SCREENSHOT_UPLOAD_TIMEOUT`, in minutes), with the old set already deleted. What worked: stop the run, read the version back (six pictures, wrong order), run the same push again with that variable set to 1. Attach the build and submit only after a read-back shows every screenshot `COMPLETE`, in the right number and order.

Observed 2026-12 with fastlane 2.243.0, when `upload_to_app_store` also created the version (`overwrite_screenshots: true`, no build):
- The new version started with the previous version's screenshot sets, the iPhone Duo set included. `overwrite_screenshots` deleted all of them and uploaded only the sets in the screenshots folder. The live version kept its own sets. Decide for each set: upload a new one or leave it empty on purpose.
- `demoAccountRequired` was false afterwards although the demo user name and password were still there. In deliver's source the flag is set from the review information passed to it, so a lane that passes only notes turns it off. Turn it back on and read it back.
- The new version had no review attachment, no selected build and no Phased Release. Set them before submitting.
- To correct one field later, update that field through the App Store Connect API instead of running the whole push again.

## Adding a letter or other attachment while Waiting for Review

Observed 2026-12-26, one app: a PDF was added to the App Review Information of a version in `WAITING_FOR_REVIEW` through the App Store Connect API (`appStoreReviewAttachments`). The version state, the build and the submission stayed the same, so no withdrawal was needed.
- Read it back twice. Right after the upload the state was `UPLOAD_COMPLETE` with an empty checksum; about a minute later it was `COMPLETE` with the MD5 of the file.
- Write the letter for the build that Apple holds, not for a newer one on TestFlight. Check it against the commit of that build and against the notes sent with it.
- [Unverified] whether a reviewer who has already started sees the new file. Apple does not say.

### Replacing the build together with its letter

Observed 2026-12-26, one app, through the API alone, about 90 seconds from withdrawal to `WAITING_FOR_REVIEW` (App Review's answer is not known yet):

- Prepare and check everything first (build `VALID`, texts, letter, every number and name in them against the live server). Withdraw last. The place in the queue is lost.
- If only the review notes and What's New change, update those two fields. A full metadata push can reset the demo account flag, the phased release, the attachments and the screenshots.
- The old letter stays attached after a withdrawal. Delete it, upload the new one, wait for `COMPLETE` with the checksum of your file, and let the submit step stop on any other attachment.
- If an earlier letter or note said the app has no AI and the new build has some, say first that this is no longer true. Then name where the AI is, what is sent, the consent, how to report an answer and how to withdraw. (2.3.1(a), 5.1.2(i), 1.2)

## Swapping the build or merging versions while Waiting for Review

Observed 2026-12 with no new In-App Purchase in the version: cancel the submission with `PATCH reviewSubmissions/<id>` `canceled:true`; the version becomes DEVELOPER_REJECTED. Rename it with `versionString` if needed, attach the new build, then create a new `reviewSubmission` and `reviewSubmissionItem` and submit, all by API. The queue position resets, so do this only when the change is worth the wait. First-time In-App Purchases may still need the web flow (see the rejection playbook).
