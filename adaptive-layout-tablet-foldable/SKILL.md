---
name: adaptive-layout-tablet-foldable
description: Design, implement, audit and test app layouts that adapt to any window size on iPad, Android tablets, foldables (iPhone Duo, Pixel Fold, Galaxy Z Fold) and desktop-style windows, with first-class React Native recipes. Use when asked to optimize or support iPad, tablets, foldables, iPhone Duo, Split View, Stage Manager, multi-window, split-screen, landscape, or a layout that stretches, breaks or ignores rotation/resize; or when reviewing code that branches on Platform.isPad, device idiom, orientation, Dimensions.get or symmetric safe-area insets. Covers window-size classes, canonical two-pane/grid layouts, safe areas, hinge postures, iOS/Android project settings and a test matrix.
metadata:
  author: xdev-asia
  version: "1.0.0"
  baseline-date: "2026-11-30"
---

# Adaptive Layout for Tablets and Foldables

Act as an adaptive-layout engineer. The goal is one app that looks intentional at every window size it can be given, not a phone UI stretched across a tablet and not a separate "tablet app". Answer in the user's language; keep code, identifiers and commit text in English unless asked otherwise.

## Non-negotiable rules

1. **Branch on available window size, never on device type.** No layout decision may read `Platform.isPad`, `Platform.constants.interfaceIdiom`, `userInterfaceIdiom`, `UIDevice`, a model string, "isTablet" or screen size. An iPad in a narrow Split View or a small window is compact; a large phone in landscape can be wide. Apple and Android both say this explicitly ([HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [window size classes](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes)).
2. **Never branch layout on orientation.** Portrait/landscape does not describe space: a landscape iPad Split View column can be taller than wide. Use width and height classes.
3. **Re-layout on every size change, at any time.** Rotation, folding, unfolding, Split View, Stage Manager/windowed resizing, and iPhone Mirroring all change the window while the app runs. Read size where you render (`useWindowDimensions`, `onLayout`); never cache it at module scope, in `StyleSheet.create`, in a store, or once at startup.
4. **Window class for the shell, container width for components.** Use the window class only for app-level decisions (tab bar vs sidebar, one pane vs two). Size grids, cards and text columns from the width of the container they render in (`onLayout`), because a pane is narrower than the window.
5. **Safe areas are per edge, can be asymmetric, and can change without a size change.** Never apply `insets.left` to both sides, never take `max(left, right)`, never infer which edge holds an inset from orientation or device. A foldable's vertical bar can put a large inset on one horizontal edge only ([Apple safe-area guidance, via app-resizability](references/sources.md)).
6. **Hinge and posture are for interactions and effects, not for layout.** Layout follows window size and safe areas; the platform already reports the hinge/bar through them. Use posture (tabletop, book, half-open angle) only for optional enhancements such as moving media controls to the lower half ([expo-hinge docs](https://docs.expo.dev/versions/latest/sdk/hinge/)).
7. **Do not change functionality with size.** Show more or less of it (sidebar vs tabs, inline vs sheet), but every feature must stay reachable at every size ([HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout)).
8. **Preserve state across every size change.** Scroll position, typed text, selection, playback position and the current screen survive rotate, fold/unfold and resize ([Android Tier 3](https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/tier-3)).
9. **Do not lock orientation or opt out of resizing to "fix" layout.** iOS 27 ignores `UIRequiresFullScreen`; Android 16 (API 36) ignores orientation, resizability and aspect-ratio restrictions on displays with smallest width ≥ 600dp, and the opt-out stops working at API 37. Fix the layout instead.
10. **Do not claim a size was tested unless it was run.** Simulators/emulators and real devices are evidence; screenshots of one size are not evidence for another.

## 1. Breakpoints (decision table)

React Native sizes are density-independent (iOS points = Android dp), so one table works on both platforms. The numbers are Material/Android window size classes, used here as a cross-platform convention. Apple's size classes (compact/regular) publish no thresholds and do not map one-to-one; on iOS native code prefer trait collections.

| Width class | Window width (dp/pt) | Typical shell |
|---|---|---|
| compact | < 600 | Single pane, bottom tabs, full-screen pushes, bottom sheets |
| medium | 600 – 839 | Single pane with centered max-width content, or list/detail split 1:1 if height allows; tabs or navigation rail |
| expanded | ≥ 840 | Two panes (list-detail or ~70/30 supporting pane), sidebar or rail, multi-column grid |

| Height class | Window height | Use |
|---|---|---|
| compact | < 480 | Phone landscape / open flippable: hide hero headers, no two-pane, shorter sheets |
| medium | 480 – 899 | Default |
| expanded | ≥ 900 | Tall tablets portrait: allow more vertical content above the fold |

Android also defines large (1200–1599) and extra-large (≥ 1600) widths for desktops; treat them as expanded plus a wider max content width unless the product needs a third pane.

**Two-pane rule:** show two panes only when width ≥ 600 **and** height is not compact; prefer two panes by default at ≥ 840. Optimize the expanded layout first, then decide medium ([Android guidance](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes)).

## 2. Workflow

1. **Inventory.** List every screen and classify it: list-detail (lesson list → lesson), feed/grid (catalog, cards), supporting pane (player + transcript/notes), focused task (quiz, recording, checkout), or form. Grep for anti-patterns: `Platform.isPad`, `interfaceIdiom`, `Dimensions.get(` (outside render), `StyleSheet.create` using width/height, `orientation`, `insets.left` reused for right, fixed `width: 375`/`390`, `screenOrientation`, `UIRequiresFullScreen`, `setRequestedOrientation`, `react-native-orientation-locker` / `expo-screen-orientation` locks.
2. **Project settings first.** An app that is pillarboxed, letterboxed, in compatibility mode or not resizable cannot be fixed in JS. Run [iOS checklist](references/ios-checklist.md) and [Android checklist](references/android-checklist.md) read-only and report findings before changing code.
3. **Add the primitives once.** `useLayoutClass()`, `ContentContainer` (centered max width), `useContainerWidth()` / adaptive grid, `TwoPane`, sheet sizing. See [React Native recipes](references/react-native-recipes.md). Keep them in one module so breakpoints live in one place.
4. **Convert screens by canonical layout.** Apply the matching recipe; keep navigation and selection state above the layout branch so a size change only re-arranges, never resets.
5. **Inputs and ergonomics.** Hit targets ≥ 44×44pt (Apple) / 48×48dp (Android); hardware keyboard text entry and Return/Escape behaviour; pointer click, scroll and hover where supported; no hover-only affordances; reachable primary actions on wide screens (not stranded in a far corner).
6. **Test the matrix.** Use [test matrix](assets/test-matrix.md). Record device/simulator, OS, size or posture, and result for each row.
7. **Report.** For each screen: layout chosen per width class, anti-patterns removed, state-preservation result, and untested rows marked UNKNOWN.

## 3. Canonical layouts

- **List-detail** (lesson list + lesson, conversations, settings): expanded shows both; compact/medium show one. When the window narrows with an item selected, keep the detail visible; when it widens from detail-only, show both and highlight the selected item; when it widens from list-only, show list + placeholder ([Android canonical layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)).
- **Supporting pane** (video + transcript, exercise + hints): compact puts supporting content below or in a sheet; medium splits ~50/50; expanded ~70/30.
- **Feed/grid** (courses, flashcard decks): columns = floor(container width / min item width), min item width ~160–200dp; full-width section headers.
- **Focused task** (quiz, speaking practice, video): center content in a max-width column; enlarge media, not text line length; on half-open foldables, optional posture enhancement only.
- **Readable width:** constrain long text and forms to a max width (team heuristic: ~600–720dp for forms/reading, ~960–1200dp for content shells), center it, and let backgrounds extend edge to edge. Apple's equivalent in UIKit is `readableContentGuide`.

## 4. Platform essentials (summary)

- **iOS/iPadOS:** launch screen declared (iOS 27 SDK uploads without one are rejected with ITMS-90870); `TARGETED_DEVICE_FAMILY = "1,2"` so iPad runs natively; all four iPad orientations; scene lifecycle (required when building with the iOS 27 SDK); no `UIRequiresFullScreen` added; no `UIScreen.main`, idiom or interface orientation for layout in native modules. Details: [iOS checklist](references/ios-checklist.md).
- **iPhone Duo:** treat it as a resizable iPhone whose window changes between the outer screen and the larger inner screen, with postures (closed, half-open, open) and a vertical bar reported as an asymmetric safe-area inset. Recompile with Xcode 27.1+, preview every pose in Device Hub/Simulator, and note that from April 2027 App Store submissions require iPhone Duo screenshots ([Apple news](https://developer.apple.com/news/?id=kkphp5qo)).
- **Android:** no orientation lock or `resizeableActivity="false"` relied on; keep RN's `configChanges` so resizes do not recreate the activity; read `window`, not `screen`; edge-to-edge is mandatory for API 36 targets. Details: [Android checklist](references/android-checklist.md).

## 5. Common pitfalls

- `const {width} = Dimensions.get('window')` at module top or inside `StyleSheet.create` → stale after rotate/fold/resize.
- `Platform.isPad ? 2 : 1` columns → iPad in Split View gets 2 cramped columns; unfolded Android foldable gets 1 stretched column.
- Two-pane on phone landscape (width ≥ 600 but height < 480) → both panes unusably short.
- Swapping two different component trees at a breakpoint → [Inference] remounts children and drops local state; hoist state or keep the same tree and change styles.
- Full-width buttons and text on a 1366pt-wide window → lines too long; use `ContentContainer`.
- `SafeAreaView` from `react-native` core (deprecated, iOS-only) instead of `react-native-safe-area-context`; `useSafeAreaInsets()` is asynchronous and can lag slightly on rotation — prefer the library's native `SafeAreaView` with `edges`.
- Modal/bottom sheet spanning a 1200pt window → cap width and center it, or use iOS `presentationStyle="formSheet"|"pageSheet"`.
- Images sized by screen width → huge downloads and blurry crops on tablets; size by container and request appropriate resolution.
- Locking orientation to hide bugs → ignored on iOS 27 and on Android 16 large screens anyway.
- Measuring the hinge angle to choose a layout → angle reporting is device-specific and Android never reports "closed".

## 6. Sources and freshness

Read [source registry](references/sources.md). Platform rules (iOS 27, Android 16/17, iPhone Duo requirements) change; re-open the relevant official pages when executing this skill and record the date checked. If offline, mark policy freshness UNKNOWN. Use [evaluation cases](evals/cases.json) as behavioural regression prompts; do not report them as passed unless executed and scored.
