# iOS / iPadOS / iPhone Duo checklist

Baseline: iOS 27, Xcode 27.1 (checked 2026-11-30). Run read-only first and report what you read; change settings only with the developer's agreement. The authoritative native guidance is Apple's `app-resizability` agent skill (UIKit) where available; this list is the React Native–oriented summary.

Read every source that sets a key: `Info.plist` (including `~ipad` variants), `project.pbxproj` build settings, and any `.xcconfig`. A key missing from one source proves nothing; when two set the same key, the project file wins.

## Project settings

| Check | Pass when | Otherwise |
|---|---|---|
| Launch screen | `UILaunchScreen`, `UILaunchScreens`, `UILaunchStoryboardName`, `UILaunchStoryboards` or `INFOPLIST_KEY_UILaunchScreen_Generation` is set | Report: iOS 27 SDK uploads without a launch screen are rejected with `ITMS-90870` ([TN3208](https://developer.apple.com/documentation/technotes/tn3208-preparing-your-apps-launch-screen-to-meet-app-store-requirements)). One key is enough; leave an existing storyboard alone. |
| Device family | `TARGETED_DEVICE_FAMILY = "1,2"` (iPhone + iPad) | iPad runs the iPhone app in compatibility mode; nothing in JS can fix that. The RN community template sets `1,2` ([template PR #183](https://github.com/react-native-community/template/pull/183)). |
| iPad orientations | `UISupportedInterfaceOrientations~ipad` (or the plain key if no `~ipad`) lists all four orientations | Name the missing ones. All four are needed for arbitrary iPad window resizing; a `supportedInterfaceOrientations` override or orientation-lock library can still lock the scene. A portrait-only *iPhone* declaration is normal. |
| Full-screen opt-out | `UIRequiresFullScreen` absent, or `UIRequiresFullScreenIgnoredStartingWithVersion` already set | Report: iOS 27 ignores `UIRequiresFullScreen` and resizes anyway ([TN3192](https://developer.apple.com/documentation/technotes/tn3192-migrating-your-app-from-the-deprecated-uirequiresfullscreen-key)). Do **not** delete it and do **not** add the "Ignored…" key yourself: deleting makes the app resizable before layouts are ready, and the version value is the developer's release decision. Remove it only after resizing has been tested on every screen. |
| Scene lifecycle | `UIApplicationSceneManifest` with `UISceneConfigurations` and a `UIWindowSceneDelegate` (e.g. `SceneDelegate.swift`) | Apps built with the iOS 27 SDK that have not adopted scene lifecycle crash at launch. The RN community template ships `SceneDelegate.swift` from 0.88.0 ([template PR #246](https://github.com/react-native-community/template/pull/246)); for older apps follow the RN upgrade helper / [Apple migration guide](https://developer.apple.com/documentation/UIKit/transitioning-to-the-uikit-scene-based-life-cycle). |
| Multiple scenes | `UIApplicationSupportsMultipleScenes` = `false` unless deliberately supported | [Inference] RN's `Dimensions`/`useWindowDimensions` are app-global, so multi-window support in RN needs dedicated work; out of scope for this skill. |

## Native code (AppDelegate, SceneDelegate, native modules, libraries)

Grep: `UIScreen.main`, `mainScreen`, `userInterfaceIdiom`, `UI_USER_INTERFACE_IDIOM`, `interfaceOrientation`, `statusBarOrientation`, `UIDevice.current.orientation`, `UIApplication.shared.keyWindow`, `UIApplication.shared.windows`, `safeAreaInsets.left` reused for right, `topLayoutGuide`, hardcoded 20/44/49/34pt bar heights.

- Window creation: `UIWindow(windowScene:)` in the scene delegate, never `UIWindow(frame: UIScreen.main.bounds)`.
- Size/scale: read from the view or its `traitCollection` (`displayScale`, `horizontalSizeClass`), never from `UIScreen.main`.
- Layout decisions: size classes (`horizontalSizeClass == .regular` means "room"; test `.regular`, not `!= .compact`), never idiom or orientation.
- Safe area: constrain to `safeAreaLayoutGuide` leading/trailing anchors; read insets per edge at layout time; never store them. iOS 27.1 adds `traitCollection.verticalBarEdge` for the iPhone Duo bar; read the inset when you need its size.
- Keyboard: `keyboardLayoutGuide` instead of converting keyboard frames from notifications.
- Third-party native libraries (orientation lockers, video players, camera, bottom sheets): check their issue trackers for iOS 27/iPadOS windowing support before release.

## iPhone Duo specifics

- Recompile with Xcode 27.1+ and inspect every pose and orientation in Device Hub / Simulator ([Apple news, 2026-10-05](https://developer.apple.com/news/?id=kkphp5qo)).
- Postures as exposed by Simulator test tooling: closed (outer screen), half-open (hinge angle 1–179°, system chooses the lit screen), open/flat (inner screen). Screen and window size change between them; layout must follow `useWindowDimensions` + safe areas.
- The vertical bar is reported as an asymmetric horizontal safe-area inset; one edge can carry it while the other is zero, in portrait or landscape.
- App Store: iPhone Duo screenshots add an "optimized" badge; from April 2027 they are required for all submissions.
- Exact point dimensions of the Duo screens are not listed here (not verified); read them from the Simulator at test time.

## iPad behaviour

- iPad apps can be full screen or windowed (freely resizable, several windows on screen). Apps are not told which multitasking configuration the user chose ([HIG Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking)).
- Support hardware keyboard, trackpad/mouse pointer and Apple Pencil as touch; respect standard shortcuts; Full Keyboard Access should reach every control ([HIG Keyboards](https://developer.apple.com/design/human-interface-guidelines/keyboards), [Pointing devices](https://developer.apple.com/design/human-interface-guidelines/pointing-devices)).
- Minimum control size 44×44pt ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)).
