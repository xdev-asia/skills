# integrations-ux — xDev Agent Skill

Version 1.0.1 · research baseline 2026-12-19. Design, build and audit the Integrations area of a B2B, developer or AI-platform console: model providers and API keys, tools (OpenAPI, MCP, built-in), data sources, messaging bots, publishing accounts, webhooks and triggers, extension endpoints, egress allowlists. One canonical page shape for every integration type, a rule catalogue with IDs and sources, per-type templates, copy vocabulary (en/vi), an audit report template and an integration spec template. Compatible with agents implementing the [Agent Skills format](https://agentskills.io/specification). Written in English to maximize portability; output follows user language.

## Install
Copy this entire `integrations-ux/` directory into your agent's supported skill directory (for example `.agents/skills/` in a compatible Codex project, or `.claude/skills/` in Claude Code). Consult host docs. No scripts or external dependencies.

Example invocation: `Use integrations-ux to audit our /integrations area. Screenshot each type page, inventory layouts, report findings with rule IDs and evidence, and propose a target IA with a migration order that keeps routes working.`

Implementation invocation: `Use integrations-ux to add a Telegram bot connection: fill the integration spec, build the connect dialog with test-before-save, statuses in words, consumers and a disconnect dialog. Use our design system components.`

## Structure
- SKILL.md: top rules, workflow (audit / design / single-screen fix), canonical anatomy, pitfalls
- references/rules.md: rule catalogue (IA, CF, ST, DX, ES, SEC, WH, AI, CP, A11Y) with checks and sources
- references/patterns.md: templates per integration type
- references/copy.md: action and status vocabulary, message patterns, en/vi table
- references/sources.md: source registry with verification status
- assets/: audit report template, integration spec template
- evals/: behaviour regression scenarios

## Limits
Rules cite pages fetched on 2026-12-19; items marked [Unverified] or [Inference] are not source statements. AI-platform rules (AI-1..AI-4) are judgement, not citation. No usability test with real admins was run to produce this package. The skill does not choose a design system; compose from the one the project uses.
