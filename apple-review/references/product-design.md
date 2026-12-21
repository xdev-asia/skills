# Product discovery and design (workshop synthesis)

Distinguish product practices from mandatory App Review rules. Start with people, not technology. First principles: test assumptions with facts before choosing a solution. Interview target users about current steps, frequency, tools, joys and friction; group repeating observations into 2–3 insights and optionally try the workflow yourself (not a replacement for expert users). App reviews and social posts can generate hypotheses, not proof of market demand. Record sampling limitations. Avoid invented research.

## MVP and design

Brainstorm then prioritize essential features; define a complete user journey, not a large collection of unfinished screens. A small MVP can be suitable for review when useful and complete. Example from workshop: capture a moment, revisit memories, see progress; defer optional themes, tags or AI unless required for the real use case. Privacy, safety and security cannot simply be deferred if applicable. Group screens by task, sketch low fidelity, choose tabs for frequently accessed destinations, sheet for focused actions. Use native platform conventions, official UI kits, SF Symbols and appropriate font licensing. Design separately/adaptively for iPhone, iPad and Mac; support dynamic type, VoiceOver, contrast, keyboard and window resizing as applicable. HIG guidance is not itself a promise of approval.

## Prototype and validate

Prototype main flow before implementation. Ask users to complete a goal without giving click instructions. Observe completion, errors, hesitation, time and qualitative feedback. Test with a small representative group and iterate; five users per round is a workshop heuristic, not a guarantee or sufficient for clinical safety. Repeat with different audience segments as needed. Record what was actually tested. AI agents can accelerate prototypes but do not invent user evidence or test results.

Output: problem statement, audience, evidence, essential workflows, comparison with alternatives, known gaps, test plan and results. For a release candidate connect each advertised feature to a working workflow and review evidence.

## Liquid Glass and native bars in React Native (tested 2026-12-21)

- Apple's Liquid Glass overview (developer.apple.com/documentation/technologyoverviews/liquid-glass): standard SwiftUI/UIKit components adopt it when built with the iOS 26 SDK. Adoption does not require a rewrite; custom-drawn bars never get it.
- A JS-drawn tab bar (custom `tabBar` in `@react-navigation/bottom-tabs`) stays flat. `createNativeBottomTabNavigator` from `@react-navigation/bottom-tabs/unstable` (7.21, with `react-native-screens` 4.30.1) renders a real `UITabBar`: floating glass capsule, selection highlight, SF Symbol icons (`tabBarIcon: { type: 'sfSymbol', name }`). In one app the swap was a JS-only change with no new native dependency. [Unverified] long-term stability: the API is marked `unstable`, so pin versions, test on iOS 26.x and the newest iOS, and decide the fallback at build time, never by shipping two tab bars (2.5.19).
- Trap: content scrolls under the floating bar. The navigator sets `contentInsetAdjustmentBehavior: 'automatic'` only on the first ScrollView in a screen's first-descendant chain; a ScrollView wrapped in a background View gets no inset. Make the ScrollView the screen's first child or pad by the tab bar height, and check every root screen.
- HIG direction for such a redesign: untinted system bars, brand colour as accent and inside content, system backgrounds, light and dark, Dynamic Type, 44 pt targets, SF Symbols, an app icon made in Icon Composer. An iPhone-only app can still be reviewed on iPad in compatibility mode.
- In a category flagged under 4.3(b), a redesign alone is not differentiation. Lead the first screen and first screenshots with the app's own purpose, keep a sensitive feature inside a human-expert section, and make every "reviewed by people" claim in the review notes match a process that actually runs (prompt-version approval, sample checks, report handling).
