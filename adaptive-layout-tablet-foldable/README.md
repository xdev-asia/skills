# adaptive-layout-tablet-foldable — xDev Agent Skill

Version 1.0.0 · research baseline 2026-11-30. Practical guidance for apps that must look intentional at every window size: iPad (full screen, windowed, Split View/Stage Manager), Android tablets, foldables (iPhone Duo, Android book-style and flip foldables) and desktop-style windows. React Native recipes first; native iOS/Android checklists included. Compatible with agents implementing the [Agent Skills format](https://agentskills.io/specification). Written in English to maximize portability; output follows user language.

## Install
Copy this entire `adaptive-layout-tablet-foldable/` directory into your agent's supported skill directory (for example `.agents/skills/` in a compatible Codex project, or `.claude/skills/` in Claude Code). Consult host docs. No scripts or external dependencies.

Example invocation: `Use adaptive-layout-tablet-foldable to audit this React Native app for iPad and iPhone Duo. Check iOS/Android project settings read-only, list device-type and orientation branches, propose the shell layout per width class and a test plan.`

Implementation invocation: `Use adaptive-layout-tablet-foldable to add useLayoutClass and a two-pane lesson list/detail for expanded windows. Keep state across resize and fold. Do not change Info.plist without asking.`

## Structure
- SKILL.md: rules, breakpoints, workflow, canonical layouts, pitfalls
- references/: React Native recipes, iOS/iPadOS/iPhone Duo checklist, Android checklist, source registry
- assets/: test matrix
- evals/: behavior regression scenarios

## Limits
Breakpoints are the Android/Material window size classes used as a cross-platform convention; Apple publishes size classes without numeric thresholds. Code recipes are patterns to type-check and test in the target app, not a published package. No device or simulator run was performed to produce this package. Re-check platform rules (iOS 27, Android 16/17, App Store and Play requirements) at execution time.
