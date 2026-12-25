# Changelog
## 1.0.1 — 2026-12-25
The description in SKILL.md held a colon followed by a space, which made the frontmatter invalid YAML for strict parsers. Reworded; the rules are unchanged.
## 1.0.0 — 2026-12-19
Initial skill: canonical page shape for integration types, rule catalogue (IA, CF, ST, DX, ES, SEC, WH, AI, CP, A11Y) with checks and sources, per-type templates (API-key provider, OAuth account, OpenAPI tool, MCP server, built-in tools, DB source, messaging bot, publishing account, webhook/trigger, outbound extension), copy vocabulary with en/vi, audit report and integration spec templates, evaluation cases. Based on NN/g, Carbon, Atlassian, Primer, Shopify, Slack, Zapier, Stripe, GitHub, Google OAuth, RFC 8252, WCAG 2.2 and WAI-ARIA APG pages fetched on 2026-12-19. No live agent evaluation or user test performed.
Revised after one live audit run on a real console: coverage line and evidence source in the report, policy/redirect/outside-area rows in the inventory, types created elsewhere, severity when backend behaviour is unknown, 15-finding cap, design-system inventory step, translated report headings.
