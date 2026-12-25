# data-charts — xDev Agent Skill

Version 1.0.0 · research baseline 2026-12-25. Build, fix and review charts, dashboards and printed reports that stay right when the data changes: one question per chart, a headline sentence computed from the data, forms by question, gaps, outliers and unfinished periods, labels that fit a phone, four series colours for light and dark, screen reader, paper and live screens, Vietnamese numbers, and a browser script that audits text and colours inside SVG charts. Works with any chart library and with agents that implement the [Agent Skills format](https://agentskills.io/specification). Written in English; output follows the user's language.

## Install
Copy the whole `data-charts/` directory into your agent's skill directory (`.claude/skills/` in Claude Code, `.agents/skills/` in a compatible Codex project). No dependencies. `scripts/chart-audit.js` is pasted in a browser console and only reads.

Example: `Use data-charts to build the monthly sales report. The data file is replaced every night, and the manager prints it in black and white.`

Review: `Use data-charts to review this dashboard: which charts mislead, which break on a phone, and what happens when a month is missing?`

## Structure
- SKILL.md: question line, form, computed sentence, hard data, labels, colour, access, numbers, checks
- references/forms.md: choosing a form, panels, number tiles, uncertainty, limits, empty charts
- references/drawing.md: axes, series colours and how they were found, contrast, screen reader, paper, live
- references/numbers.md: Vietnamese numbers and dates as `Intl` prints them, days and weeks, the sentence
- references/evidence.md: popular chart rules, and what the studies show
- references/sources.md: links and how each was read
- assets/example.html: one column chart that does it all, in one file
- scripts/chart-audit.js: text contrast, size, overlap and cut-off inside SVG, pale marks, colours that print alike, missing name or table
- evals/: behaviour regression scenarios

## Related
`ui-ux-design` for page structure, colour roles and states; `admin-portal-design` for dense internal portals; `visual-style` for the look around the charts.

## Limits
The audit script reads SVG only: canvas charts are listed, not checked, and it cannot judge the form, the scale or a false claim. The colours were tested by calculation and simulation, not with people. No study with Vietnamese readers was found in a short search. Maps, network graphs and 3D are not covered.
