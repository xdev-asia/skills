# visual-style — xDev Agent Skill

Version 1.0.0 · research baseline 2026-12-25. Give a website, landing page or app a look of its own and keep it on every screen: a style sheet of eight decisions, nine materials with CSS (and a board that shows them side by side), two candidates before one is kept, pictures and what to do when there are none, a layout for every section, depth, corners, gradients and glass, and a browser script that counts what the look is made of. Works with any framework and with agents that implement the [Agent Skills format](https://agentskills.io/specification). Written in English; output follows the user's language.

## Install
Copy the whole `visual-style/` directory into your agent's skill directory (`.claude/skills/` in Claude Code, `.agents/skills/` in a compatible Codex project). No dependencies. `scripts/style-audit.js` is pasted in a browser console and only reads. `assets/style-board.html` loads fonts from Google Fonts; without a network it falls back to system fonts.

Example: `Use visual-style with ui-ux-design to design the home page of our pottery studio: fill the style sheet, show two candidates with different materials, then build the one you keep.`

Restyle: `Our class list looks like every other admin page. Use visual-style to give the app a look of its own without moving anything staff know.`

## Structure
- SKILL.md: where style may live, the style sheet, two candidates, pictures, sections, depth, restyling, checks
- references/materials.md: CSS for the nine materials, shadows, corners, gradients, grain, glass, dark theme
- references/composition.md: first screens, crops, page sequence, landing pages, phone, motion
- references/pictures.md: photo slot, shot list, one treatment, text over pictures, illustration, pictures made by a model, icons
- references/evidence.md: popular claims about looks, and what the sources show
- references/sources.md: links, how each was read, ten video lessons
- assets/style-board.html: the same words in nine materials
- assets/style-sheet.md: the sheet to fill
- scripts/style-audit.js: corners, shadows, edges, fonts, pictures, repeated section layouts
- evals/: behaviour regression scenarios

## Related
`ui-ux-design` for structure, colour roles, type and states; `font-selection` for the typeface; `admin-portal-design` for dense internal portals.

## Limits
Taste is not measured here: the materials, numbers and section rules are this skill's own conventions, and no user test was run. Pages were viewed in Chrome 159 on Linux only. No photograph was available in any trial, so the photo slots were never tried with a real one. The notes on law are pointers, not legal advice, and Vietnamese law was not researched.
