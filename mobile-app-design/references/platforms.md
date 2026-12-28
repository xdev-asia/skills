# The two systems in numbers

Read on Apple's and Google's own pages on 2026-12-28 (iOS 27, Android 17). Links: [sources.md](sources.md). **[Own]** marks a value of this skill, **[Inference]** a conclusion no page states. Units: pt on iPhone, dp and sp on Android. When a figure matters, open the page again: Apple changed several of these within the year.

## Old advice that is now wrong

| You may remember | Now | Since |
|---|---|---|
| iPhone tab bar is an opaque strip | floats on glass over the content; can shrink on scroll if you ask for it | iOS 26 |
| Swipe back starts at the left edge | works from the whole content area; side swipes inside a pushed screen compete with it | iOS 26 |
| Action sheet slides up from the bottom | grows from the control that was tapped; set its source | iOS 26 |
| Section headings in ALL CAPS | title case, taller rows, rounder groups | iOS 26 |
| System blue is #007AFF | 0,136,255 light and 0,145,255 dark; use the semantic colour | June 2025 |
| An icon on every menu item | sparingly; within a group, all or none | June 2026 |
| A key switches the new look off | ignored when built with the iOS 27 SDK | iOS 27 |
| iPhone apps have a fixed size, lock portrait | resizable; orientation is only a preference | iOS 27 |
| Launch screen is optional | required by the iOS 27 SDK | iOS 27 |
| Android bottom bar is 80 dp | 64 dp; the tall one is no longer recommended | May 2025 |
| Bottom app bar with actions | docked or floating toolbar, never together with the navigation bar | May 2025 |
| Colour the Android system bars | draw behind them; no way out | target 36 |
| Catch `onBackPressed` | not called; use the predictive back callbacks | target 36 |
| Lock orientation on large screens | ignored from 600 dp | Android 16, 17 |
| Duration and easing tokens | springs | May 2025 |
| Read the SMS code yourself | held back three hours; use SMS Retriever or User Consent | Android 17 |

Google Play has required target 36 for new apps and updates since 31 August 2026, so the target 36 rows apply to every update.

## Bars

**iPhone.** The bar at the bottom holds places, never actions. Use as few as the app needs: the page gives no maximum, but what does not fit becomes "More". Labels always, one word if possible, filled symbols. It stays on pushed screens; only a modal covers it. One tab may stand apart (iOS 27), or the search tab. An accessory above the bar is for something app-wide such as a player, not for this screen's checkout button.
Top: title under 15 characters, never the app's name; at most three groups; symbols rather than words, except Edit and Select; a symbol and a word side by side read as one button. One tinted action at the trailing side. No background of your own behind bars: the system fades content at the edge.
Apple publishes no height for the bar. The kit draws 62 pt, 21 pt from the edges **[Own]**.

**Android.** Navigation bar: 3 to 5 items, labels required, one line, never cut. Symbol 24, pill 56 × 32, active symbol filled. Fewer than three places: tabs at the top. App bar 64 dp; one action, two if needed. Floating button 56 dp or larger, one per screen; the small one is no longer recommended.

## Type

| Use | iPhone style, size/line | Android role, size/line |
|---|---|---|
| Screen title | Large Title 34/41 bold | Title Large 22/28; Headline 28/36 or Display 36/44 in flexible bars |
| Group title | Title 2 22/28 · Headline 17/22 semibold | Title Medium 16/24 |
| Text, row title | Body 17/22 | Body Large 16/24 |
| Second line of a row | Subhead 15/20 | Body Medium 14/20 |
| Small print | Footnote 13/18, Caption 2 11/13 is the floor | Body Small 12/16, the floor |
| Button | Headline 17 | Label Large 14/20 |

- iPhone body goes to 53 pt at the largest accessibility setting while Large Title only reaches 60: small text grows much more than large text. Android goes to 200%, also uneven.
- Material puts Vietnamese among scripts that need lines about 7% taller; parts with a fixed height do not adapt by themselves. Multiply Android line heights by 1.07 and never fix the height of a button.
- Use the system typeface unless the brand truly needs another; a typeface of your own must follow the text size and bold settings.

## Space, rows, corners

- Side margin 16 on both. Android grid 8, with 4 for small parts.
- Android rows 56, 72, 88 dp for one, two, three lines; grouped rows with 4 dp inner and 16 dp outer corners. Apple states no row height; 52 and up suits the taller iOS 26 look **[Own]**.
- iPhone corners are concentric: inner radius = outer radius − the gap. Near the screen edge use a full round.
- Read the safe areas from the system. Never write 47, 59 or 24 into the layout.
- Android: nothing to tap or drag inside the gesture strips at left, right and bottom.

## Colour

- iPhone: semantic colours; a grouped list is a light group on a grey ground. Tint goes on the one main action, the selected tab and a status. A custom colour needs light, dark and a higher-contrast version of each.
- Glass: bars and controls only, never glass on glass, never cards. The user can turn it frosted or solid, so text must pass without it.
- Android: roles in pairs (`primary` with `onPrimary`, `surfaceContainer` with `onSurface`). Decide once whether to follow the wallpaper; an app whose colours carry meaning should not **[Inference]**.
- Both: 4.5:1 for text, 3:1 for large text and symbols. Follow the system's light or dark setting. Apple advises against a switch in the app; Google thinks it a good idea.

## Sheets, menus, messages

- iPhone sheet: half and full height, handle when it can be resized, Cancel or ✕ leading, Done or ✓ trailing. Swipe down closes; with unsaved changes it asks. Long tasks get the full screen. Never two sheets.
- Android sheet: first position at most 50% of the height, 28 dp top corners, handle 32 × 4, up to 640 dp wide. Tap outside, swipe, Back or an item closes it. A full-height one needs a visible close button.
- iPhone alert: critical things only, verbs, up to three buttons; the default is not Cancel. Android dialog: two buttons at most, the confirming one at the trailing edge, no "Are you sure?".
- Snackbar: one at a time, one action, no icon, above the bar and the floating button. Without an action 4 to 10 s; with one it stays.
- iPhone has no such part, and Apple asks to avoid things that vanish on a timer. That is an absence, not a ban **[Inference]**: change the row, keep "Undo" in it, or offer a place for recently deleted things.

## Libraries

npm and pub.dev on 2026-12-28; none was tested here. Take the newest that your SDK supports.

| Part | React Native, Expo | Flutter |
|---|---|---|
| Stack and back | `expo-router` or `@react-navigation/native-stack` | `go_router`; page transitions and edge swipe follow the system |
| Tabs | `expo-router/native-tabs` (SDK 58; at most five on Android) | `NavigationBar`; for iPhone glass `cupertino_native_better` |
| Sheet | `@lodev09/react-native-true-sheet`, or the router's `formSheet` | `smooth_sheets` |
| Lists | `@shopify/flash-list` 2 or `@legendapp/list` | the built-in builders |
| Keyboard | `react-native-keyboard-controller` | built in; check insets |
| System controls | `@expo/ui` | `cupertino` widgets on iPhone, by hand: switches, dialogs and bars do not change by themselves |
| Haptics | `expo-haptics` | `HapticFeedback` |
| Pictures | `expo-image` | `cached_network_image` |

Flutter had neither Liquid Glass nor Material 3 Expressive built in; both were plans in August 2026. Test tab lists for scroll to top: Expo's page names weak `FlatList` support there.
