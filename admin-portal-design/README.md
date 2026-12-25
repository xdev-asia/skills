# admin-portal-design — xDev Agent Skill

Version 1.4.0 · research baseline 2026-12-25. Design, build, audit and standardise dense admin, back-office and operations portals: a shell of three bars and a canvas, one action-bar order, fourteen screen patterns with wireframes, rules for an AI assistant panel, sizes and colour roles, a rule catalogue with IDs and checks, an Ant Design theme, a screen spec and an audit template. Works with any framework and with agents that implement the [Agent Skills format](https://agentskills.io/specification). Written in English; output follows the user's language.

## Install
Copy the whole `admin-portal-design/` directory into your agent's skill directory (`.claude/skills/` in Claude Code, `.agents/skills/` in a compatible Codex project). No scripts or dependencies.

Example: `Use admin-portal-design to design the goods-receipt screen of our warehouse portal: fill the screen spec, pick the pattern, then build it with our components.`

Audit: `Use admin-portal-design to audit these 10 screens. Inventory pattern, action order, density and field states, then rank the findings and name the shared component that fixes each.`

## Structure
- SKILL.md: density choice, shell, action bar, pattern table, numbers, field states, workflow, common mistakes
- references/screen-patterns.md: P1–P14 and the assistant panel, with wireframes
- references/rules.md: rules SH, AB, LY, FM, TB, ST, KB, A11Y, CP, AI
- references/surfaces.md: background, panel and status colours for light and dark, rules SF, row states, requests for another background
- references/tokens.md: token layers, sizes, colour roles, CSS, Ant Design theme
- references/sources.md: field study and standards
- assets/: screen spec, audit report
- evals/: behaviour regression scenarios

## Related
`ui-ux-design` for the fundamentals (forms, wording, accessibility, evidence) and for screens outside the back office. `integrations-ux` for the integrations area of a console. The `xdev-ui-admin` skill of `@xdev-asia/ui` for code with that library.

## Limits
The sizes and the action order are conventions drawn from one portal, not measured optima; no user test was run. Rules marked [Convention] can be replaced by a project's own documented choice.
