# ui-ux-design — xDev Agent Skill

Version 1.0.0 · research baseline 2026-12-24. Design, build and review web and mobile screens: a short brief with three direction decisions, fixed scales, a role palette measured for 24 hues in light and dark, Vietnamese type, forms, every state, wording, mobile, an evidence table for popular "UX laws", a browser audit script and a review template. Works with any framework and with agents that implement the [Agent Skills format](https://agentskills.io/specification). Written in English; output follows the user's language.

## Install
Copy the whole `ui-ux-design/` directory into your agent's skill directory (`.claude/skills/` in Claude Code, `.agents/skills/` in a compatible Codex project). No dependencies. `scripts/page-audit.js` is pasted in a browser console; it reads the page and changes nothing.

Example: `Use ui-ux-design to design the booking screen of our clinic app for patients: fill the brief, choose the direction, build every state, then check it in the browser.`

Review: `Use ui-ux-design to review our checkout on a phone. Rank by harm, give the exact fix and say what each finding rests on.`

## Structure
- SKILL.md: brief and direction, scales, states, browser check, reviewing, common mistakes
- references/visual.md: colour roles for light and dark with measured contrast, selected and forced colours, type, Vietnamese, space
- references/interaction.md: forms and validation, navigation, feedback, mobile, wording
- references/evidence.md: popular rules against what was found, usable numbers, law, what was not found
- references/sources.md: standards, studies, guidelines and video lessons
- assets/: screen brief, review report
- scripts/page-audit.js: contrast, targets, names, scroll, clipping, type sizes
- evals/: behaviour regression scenarios

## Related
`admin-portal-design` for dense internal portals: its layout, density, action order and surfaces come first there. `adaptive-layout-tablet-foldable` for tablets and foldables. `integrations-ux` for the integrations area of a console. `font-selection` for the fonts of each language. `visual-style` for the look: material, pictures, composition and depth.

## Limits
Scales, timings and the direction method are conventions, not measured optima. Contrast figures are calculated in sRGB, not measured on a display. No user test was run. Vietnamese law and Vietnamese screen-reading studies were not covered.
