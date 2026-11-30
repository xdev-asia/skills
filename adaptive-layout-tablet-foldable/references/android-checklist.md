# Android tablets and foldables checklist

Baseline: Android 16 (API 36) behaviour changes, adaptive app quality guidelines (checked 2026-11-30). Run read-only first; report findings before editing manifests.

## Manifest and build

| Check | Pass when | Otherwise |
|---|---|---|
| Orientation | No `android:screenOrientation` lock on the main activity, no `setRequestedOrientation` lock | For apps targeting API 36, `portrait`/`landscape` (and sensor/user/reverse variants) are ignored on displays with smallest width ≥ 600dp, so a locked layout will be shown rotated anyway ([Android 16 changes](https://developer.android.com/about/versions/16/behavior-changes-16#adaptive-layouts)). Fix the layout; lock only phones if product requires it, knowing large screens ignore it. |
| Resizability | No reliance on `android:resizeableActivity="false"`, `minAspectRatio`, `maxAspectRatio` | Same API 36 rule: no effect on sw ≥ 600dp; app fills the window, no pillarboxing. |
| Opt-out property | `android.window.PROPERTY_COMPAT_ALLOW_RESTRICTED_RESIZABILITY` absent, or present with a dated removal plan | Temporary only: it stops applying when the app targets API 37. Games (`android:appCategory="game"`), screens < sw600dp and users who pick the app default in aspect-ratio settings are the documented exceptions. |
| Config changes | Main activity keeps RN's `android:configChanges="keyboard|keyboardHidden|orientation|screenLayout|screenSize|smallestScreenSize|uiMode"` (community template) | Without these, rotate/fold/resize recreate the activity and reload the RN root; JS state is lost unless persisted. |
| Soft input | `android:windowSoftInputMode="adjustResize"` (template default) | Inputs can be hidden behind the keyboard in split-screen. |
| Edge-to-edge | Layout handles system-bar and cutout insets | Apps targeting API 36 cannot opt out of edge-to-edge (`windowOptOutEdgeToEdgeEnforcement` is disabled). Use `react-native-safe-area-context` per edge. |
| State | Screens survive config changes: scroll position, typed text, media position | Tier 3 requires state retention across rotate, fold/unfold and resize, including combinations ([Tier 3](https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/tier-3)). |

## Runtime rules

- Read `useWindowDimensions()` (or `Dimensions.get('window')` at render time), never `screen`, for layout. RN documents `window` as the visible application window and `screen` as the device screen ([RN Dimensions](https://reactnative.dev/docs/dimensions)); [Inference] in split-screen or desktop windowing only `window` describes the app's area.
- Window size class drives the shell; device type never does. A foldable has two different screens; split-screen and desktop windows give arbitrary sizes ([window size classes](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes)).
- Foldables: `FoldingFeature` reports `state` (`FLAT`/`HALF_OPENED`), `orientation`, `isSeparating`, `occlusionType`, `bounds`; no hinge angle. Tabletop = half-opened + horizontal fold; book = half-opened + vertical fold. When `isSeparating`, do not put controls close to the fold; when `occlusionType` is `FULL`, keep content out of `bounds` ([fold-aware apps](https://developer.android.com/develop/ui/compose/layouts/adaptive/foldables/make-your-app-fold-aware)). In RN these are only reachable through a native module (e.g. `expo-hinge`, `@logicwind/react-native-fold-detection`).
- Multi-resume: in multi-window the app may be visible but not focused; keep media/progress updating, release camera/mic when another app takes them.
- Input: external keyboard text entry, switching physical/virtual keyboard without relaunch; mouse/trackpad click, select, scroll; stylus acts as touch and writes into text fields on Android 14+ (Tier 3).
- Touch targets ≥ 48×48dp ([Android accessibility](https://developer.android.com/guide/topics/ui/accessibility/apps)).

## Play Store

- Large-screen screenshots: Google recommends tablet and foldable inner (1:1, 4:3) and outer screens ([adaptive app quality](https://developer.android.com/docs/quality-guidelines/large-screen-app-quality)).
- Tier 2 (adaptive optimized) and Tier 1 (differentiated: postures, drag and drop, stylus) qualify for enhanced promotion/badging.
