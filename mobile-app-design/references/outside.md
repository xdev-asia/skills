# Outside the app: widget, live status, notification, icon, store pictures

Read on Apple's and Google's pages on 2026-12-28; open them again before exporting. **[Own]** marks advice of this skill.

## Which surface

| The fact | iPhone | Android |
|---|---|---|
| looked at several times a day, changes slowly | widget | widget |
| has a start and an end within hours, and the person waits for it | Live Activity: up to 8 hours, its own layout, no ads | Live Update: started by the person, standard template only |
| a parcel arriving in days, a future appointment | notification | notification: parcel tracking, chat, alerts and calendar events are not allowed as Live Updates |
| needs an answer now | notification with up to four actions | notification with actions |
| none of these | nothing, and say so | nothing |

A widget shows one fact and, if useful, one action **[Own]**. Draw it with real data, with none, with old data that says how old, and tinted. In a React Native or Flutter app these surfaces are still written in native code.

## Sizes

- **iPhone widget** on a 393 × 852 screen: small 158 × 158, medium 338 × 158, large 338 × 354; lock screen round 72 × 72, rectangular 160 × 72, one line 234 × 26. On 430 × 932: 170 × 170, 364 × 170, 364 × 382. Margin 16, or 11 for tight pictures. It must hold in full colour, dark, clear and tinted.
- **Live Activity**: 84 to 160 high on the lock screen, 371 wide on 393 × 852. Beside the camera about 52 or 62 × 37, smallest 37 to 45 × 37. An animation lasts up to 2 s. It stays up to 4 hours after the end.
- **Live Update**: standard, long text, call, progress or metric style; no custom view, no colour ground; a title; permission for promoted notifications in the manifest. The chip is at most 96 dp wide, and under 7 characters shows whole.
- **Android widget**: fills its cells without a margin of its own, system corners, layouts by width, colour from the wallpaper where meaning allows.
- **Notification**: Android title under 30 characters and text under 40. No app name in the text on either.

## Icon

- One simple shape, no words, that still reads at 29 pt and in a single colour. That one shape then serves every variant.
- iPhone: 1024 × 1024, square, in layers (Icon Composer; a flat picture is accepted). Six looks: default, dark, clear light and dark, tinted light and dark; the system makes the missing ones. No shadow, shine or bevel of your own.
- Android: foreground and background 108 × 108 dp, everything that matters within the middle 66 × 66, and a one-colour layer. Without that layer the system makes its own since Android 16 QPR2.
- Google Play: 512 × 512 PNG, full square, no corners and no shadow, up to 1 MB.

## Store pictures

- **App Store**: 1 to 10, no transparency, showing the app in use and not only a title or a sign-in. Apple's page contradicts itself on which iPhone size is required: prepare 1206 × 2622 and 1320 × 2868, and see what App Store Connect asks. iPad 2064 × 2752 if it runs there. iPhone Duo pictures are due from April 2027 for builds with the iOS 27.1 SDK.
- **Google Play**: 2 to 8; four or more at 1080 px, 9:16, to be eligible for promotion. The first three show the interface. Feature graphic 1024 × 500.
- First picture: one specific promise in a few words. The next two: what only this app does. Pictures come from the real app with believable data; a drawn screen is a draft and is labelled so in the notes.
- Translate the pictures and the prices, not only the text.
