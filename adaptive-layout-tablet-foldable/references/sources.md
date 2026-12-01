# Source registry

Baseline research: 2026-11-30. Links are authoritative starting points, not frozen policy. Re-open the relevant pages when executing the skill, record the section and date checked, and report conflicts instead of guessing. Only directly observed sources support a verified claim; items marked [Inference] or [Unverified] in this skill are not.

## Apple (checked 2026-11-30)
- [HIG: Layout](https://developer.apple.com/design/human-interface-guidelines/layout): size classes, "determine layout based on size classes, not device type or orientation", keep functionality the same as size changes, safe areas, layout guides.
- [HIG: Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking), [HIG: Windows](https://developer.apple.com/design/human-interface-guidelines/windows): full-screen vs windowed iPad, freely resizable windows, apps get no indication of the multitasking configuration.
- [HIG: Designing for iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados), [Keyboards](https://developer.apple.com/design/human-interface-guidelines/keyboards), [Pointing devices](https://developer.apple.com/design/human-interface-guidelines/pointing-devices), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) (44×44pt minimum control size).
- [iPhone Duo developer news (2026-10-05)](https://developer.apple.com/news/?id=kkphp5qo): Xcode 27.1, Device Hub poses, Duo screenshots badge, screenshots required from April 2027.
- [TN3208 launch screen](https://developer.apple.com/documentation/technotes/tn3208-preparing-your-apps-launch-screen-to-meet-app-store-requirements), [TN3192 UIRequiresFullScreen](https://developer.apple.com/documentation/technotes/tn3192-migrating-your-app-from-the-deprecated-uirequiresfullscreen-key), [Scene-based life cycle](https://developer.apple.com/documentation/UIKit/transitioning-to-the-uikit-scene-based-life-cycle).
- Apple `app-resizability` agent skill (distributed with Xcode agent skills; not publicly linkable): scene lifecycle required for iOS 27 SDK, no `UIScreen.main`/idiom/orientation for layout, asymmetric and changing safe-area insets, `verticalBarEdge` (iOS 27.1), prerequisite checks for launch screen, iPad orientations and `UIRequiresFullScreen`.

## Android (checked 2026-11-30)
- [Use window size classes](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes): width 600/840/1200/1600dp, height 480/900dp, "not intended for isTablet-type logic".
- [Canonical layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts): list-detail transitions, supporting pane 50/50 medium and 70/30 expanded, adaptive feed grid.
- [Make your app fold aware](https://developer.android.com/develop/ui/compose/layouts/adaptive/foldables/make-your-app-fold-aware): `FoldingFeature`, tabletop and book postures, no hinge angle in the API.
- [Android 16 behavior changes](https://developer.android.com/about/versions/16/behavior-changes-16): orientation/resizability/aspect-ratio ignored on sw ≥ 600dp for API 36 targets; temporary opt-out ends at API 37; edge-to-edge opt-out disabled.
- [Adaptive app quality](https://developer.android.com/docs/quality-guidelines/large-screen-app-quality), [Tier 3](https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/tier-3): state continuity, multi-window, keyboard/mouse/stylus, test devices and emulators.
- [Accessibility: touch targets 48×48dp](https://developer.android.com/guide/topics/ui/accessibility/apps).

## React Native and libraries (checked 2026-11-30)
- [useWindowDimensions](https://reactnative.dev/docs/usewindowdimensions), [Dimensions](https://reactnative.dev/docs/dimensions) (prefer the hook; values change on rotation and foldables; `window` vs `screen`), [Height and width](https://reactnative.dev/docs/height-and-width) (unitless density-independent pixels).
- [Platform](https://reactnative.dev/docs/platform) (`isPad`, `interfaceIdiom`: device facts, not available space), [Modal](https://reactnative.dev/docs/modal) (`pageSheet`/`formSheet`), [Pressable](https://reactnative.dev/docs/pressable) (`onHoverIn`/`onHoverOut`, platform support not stated), [SafeAreaView (deprecated)](https://reactnative.dev/docs/safeareaview).
- [react-native-safe-area-context](https://github.com/AppAndFlow/react-native-safe-area-context): per-edge `edges` with `additive`/`maximum`, prefer native `SafeAreaView` over the async hook on rotation, `initialWindowMetrics`, `useSafeAreaFrame`.
- RN community template: [PR #183 iPad resizing (device family 1,2 + four iPad orientations)](https://github.com/react-native-community/template/pull/183), [PR #246 SceneDelegate](https://github.com/react-native-community/template/pull/246) (present in template 0.88.0), Android `configChanges` in the template manifest.
- [expo-hinge](https://docs.expo.dev/versions/latest/sdk/hinge/): `useHinge`, Android API 30+ / iOS 27.1+, "use hinge state for interactions and effects, not layout". [@logicwind/react-native-fold-detection](https://www.npmjs.com/package/@logicwind/react-native-fold-detection) (Android, maintenance not verified).
- [Agent Skills specification](https://agentskills.io/specification) (format checked).

## Not verified at baseline
- iPhone Duo screen point dimensions and default window sizes per pose.
- Exact iPad Split View / windowed minimum widths on iPadOS 27.
- Platform support of `Pressable` hover events per RN version.
- Whether `expo-hinge` works in a bare RN app beyond the docs' instruction to install `expo` first.
- No device or simulator test was run to produce this skill.
