# settings-page-design — xDev Agent Skill

Version 1.0.0 · research baseline 2026-12-26. Design, restyle and review settings pages: one frame for all of them (tinted ground, one sheet, no cards), a labelled example of what a setting does, rows and control widths, when to save, and checks. Works with any framework and with agents that implement the [Agent Skills format](https://agentskills.io/specification). Written in English; output follows the user's language.

## Install
Copy the whole `settings-page-design/` directory into your agent's skill directory (`.claude/skills/` in Claude Code, `.agents/skills/` in a compatible Codex project). No dependencies.

Example: `Our notification settings page looks empty and ugly. Use settings-page-design to redo it, and show me the plainest settings page in the same frame.`

## Structure
- SKILL.md: look first, the frame with CSS, the example, rows, saving, checks
- references/sources.md: links, and which numbers are this skill's own
- evals/: behaviour regression scenarios

## Related
`ui-ux-design`, `visual-style`, `admin-portal-design`, `vietnamese-ux-writing`.

## Limits
The look is one owner's choice, not a measured result. Pages with more than about eight settings also need search or a second menu level, which this skill does not cover.
