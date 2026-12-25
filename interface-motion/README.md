# interface-motion — xDev Agent Skill

Version 1.0.0 · research baseline 2026-12-25. Add, fix, review or remove motion in web interfaces: a table of moments decided by how often they happen, durations and curves, boxes that can turn round half way, lists and numbers that change by themselves, swipe, drag and reorder with thresholds, product pages that feel alive without hiding content, reduced motion, and a browser script that interrupts a box half way and measures what jumps. Works with plain CSS and JavaScript or any motion library, and with agents that implement the [Agent Skills format](https://agentskills.io/specification). Written in English; output follows the user's language.

## Install
Copy the whole `interface-motion/` directory into your agent's skill directory (`.claude/skills/` in Claude Code, `.agents/skills/` in a compatible Codex project). No dependencies. `scripts/motion-check.js` is pasted in a browser console; it reads the page, and clicks only what you name in `motion.flip()`.

Example: `Use interface-motion on this page. The owner says it feels jerky and clicks get lost.`

Review: `Use interface-motion to review the motion of our admin: what should go, what breaks when it is interrupted, and what happens with reduced motion?`

## Structure
- SKILL.md: table of moments, numbers, turning round, live changes, lively pages, reduced motion, checks
- references/gestures.md: swipe, drag, reorder, undo, with thresholds
- references/live.md: when new rows may come in, order, numbers, waiting
- references/pages.md: one scene, four tests of a still page, scrolling, between pages
- references/evidence.md: popular motion rules, and what stands behind them
- references/sources.md: links and how each was read
- assets/example.html: menu, dialog, side panel, accordion, toast with undo, list, number, sheet that follows the finger, in one file
- scripts/motion-check.js: declared rules, recording of what moved, interruption test
- evals/: behaviour regression scenarios

## Related
`ui-ux-design` for layout, colour and states; `visual-style` for the look of a product page; `admin-portal-design` for portals used all day; `data-charts` for charts that change. For more on springs, feel and React libraries: [emilkowalski/skills](https://github.com/emilkowalski/skills).

## Limits
The script measures place, opacity and time in the browser it runs in. It cannot judge whether a motion is needed or how it feels, and it does not test touch. Thresholds for gestures are working values from tested samples, not results of a study. Native apps, 3D, video and character animation are not covered.
