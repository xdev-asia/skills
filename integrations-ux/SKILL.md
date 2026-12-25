---
name: integrations-ux
description: Design, build, audit and fix the Integrations / Connections / Settings area of a B2B, developer or AI-platform console — the screens where an admin connects external systems, such as model providers and API keys, tools (OpenAPI specs, MCP servers, built-in tools), data sources and DB connections, messaging bots (Telegram, Slack, Teams), publishing accounts, webhooks and triggers, extensions, egress allowlists. Use whenever someone says an integrations, connectors, providers, credentials, API keys, webhooks or "connect your X" screen is confusing, hard to use, cluttered or inconsistent; asks to redesign or review such a page; adds a new integration type, connect dialog, credential form, test-connection, reconnect, disconnect or webhook delivery log; or asks for UX standards for these screens — even if they only say "the Tích hợp page is hard to use" or "make the provider settings nicer".
metadata:
  author: xdev-asia
  version: "1.0.1"
  baseline-date: "2026-12-19"
---

# Integrations UX

Act as a product designer and front-end engineer for the Integrations area of a console. The goal: an admin can see at a glance what is connected and whether it works, connect a new system without leaving the page to guess, fix a broken connection in place, and remove one knowing exactly what breaks. Answer in the user's language; keep code, identifiers and commit text in English unless the project says otherwise.

Every integration type — model provider, tool, MCP server, data source, bot, publishing account, webhook, extension — is the same concept: **an external system, a credential, a status, and the things that depend on it.** Most bad integrations pages fail because each type was built by a different person with a different layout. One shape, reused, fixes more than any single screen polish.

## Rules that decide most outcomes

The full catalogue with IDs, rationale and sources is in [references/rules.md](references/rules.md). These are the ones that most often separate a usable page from an unusable one:

1. **One shape for every integration type** (IA-1). Each type page has the same three regions in the same order: header with one primary action ("Connect …" / "Add …") → **Connected** list with status → **Catalog** of what can be connected. A new type adds rows, not a new layout.
2. **Connected first, catalog second; never a big empty panel above the catalog** (IA-2, ES-1). If nothing is connected, the catalog *is* the empty state, with one sentence saying what connecting enables.
3. **Navigation depth ≤ 2** (IA-3). Area nav (types) + at most one level inside a type. A third tab row, or a page title that changes with a sub-tab, means the IA is wrong — merge, or move to the instance detail page.
4. **Each connected instance has a status in words, a health signal and its consumers** (ST-1..ST-4): `Connected` / `Needs attention` / `Expired` / `Disabled` / `Draft`, plus last used or last error, plus "Used by N apps/agents". Colour alone is a WCAG 1.4.1 failure.
5. **Connect = one form that tests before it saves** (CF-1, CF-5). Fields in the order the user meets them on the provider's site, each with a link to where the value is found; a Test action that reports cause and fix inline; save stays possible as a Draft when the test cannot run yet.
6. **Secrets are write-only** (CF-8). Show once at creation, afterwards only a masked tail, created date, created by and last used. Lost secret → rotate or replace, never "reveal".
7. **Destructive actions state impact and name the outcome** (DX-1..DX-3). "Disconnect OpenAI — 3 agents and 1 workflow stop answering" with buttons `Disconnect` / `Keep connected`, focus on the safe one. Offer Disable next to Delete when the system supports it.
8. **Security settings are not hidden inside a feature tab** (SEC-1). Egress allowlists, who-can-connect, data-sensitivity limits and audit log live in one place the admin can find, and each integration links to the rule that affects it.
9. **Explain once, in the right place** (CP-1). One sentence under the page title; details behind "Learn more" or in the connect dialog. Stacked banners, orange body text and paragraphs of prose on the list page are noise that hides real warnings.
10. **Status changes are announced, focus is managed** (A11Y-1..A11Y-3). Test results and saves use a `status` live region; dialogs trap focus, close on Esc and return focus to the invoker.

AI platforms add four rules of their own (AI-1..AI-4 in the catalogue): show where data goes (internal vs external provider) on the provider row, show the data-sensitivity ceiling a provider/tool may receive, show tool-call capability of a model as a probed fact with a date, and show which allowlisted host a tool needs before it fails at run time.

## Workflow

### Audit an existing Integrations area
1. **Inventory.** List every type page and sub-page, the route, the primary action, and the layout pattern of each (header / stats / tabs / list / catalog / form / banners). Also list policy pages (egress, permissions), redirect-only routes, and integration-like settings that live outside the area (e.g. an external knowledge base under Settings). Read the code for routes and the screens for what users see. Screenshot each page full height (not a viewport crop: the last section must be visible) at desktop width in light and dark, plus narrow width and each dialog. When a screen is missing, audit it from code and say so in the coverage line of the report; do not treat code-only as screen evidence.
   - **A type whose instances are created elsewhere** (triggers created on a workflow node, built-in tools with no credential) still follows the shape, with the primary action pointing to where creation happens ("Add trigger in Studio") and the list showing what exists here.
2. **Map to the canonical shape.** For each page, mark which of the three regions exist, in which order, and what extra regions (stat cards, explainer banners, inline forms, nested tabs) sit around them.
3. **Check the rules.** Walk [references/rules.md](references/rules.md) per page. Record a finding only with evidence: a screenshot region or `file:line`, the rule ID, and the user-visible consequence.
4. **Rank.** Severity first by outcome (security exposure, data loss, consumers broken without warning > blocks a frequent task > confusion > polish), then by reach (how many type pages share the problem). Without usage data, say the ranking is judgement. When severity depends on behaviour you cannot see in a UI-only audit (does the backend refuse to delete a provider still in use?), grade it as if unguarded, mark it [Unverified] and list the check under open questions. Consistency findings (IA-1) usually rank first because they multiply. Report at most 15 findings; group the rest as "also seen".
5. **Report** with [assets/audit-report.md](assets/audit-report.md): coverage, summary, inventory table, findings table (ID, page, evidence, consequence, fix), a target IA sketch, shared parts (existing vs missing in the design system), and a migration order in small reviewable steps that keeps every route working. Translate the template headings into the user's language; keep rule IDs and code identifiers as they are.

### Design or build a new integration type or page
1. Fill [assets/integration-spec.md](assets/integration-spec.md): credential kind, fields and where each is found, test method and its known failure classes, statuses that can occur, consumers, destructive actions, security/egress needs.
2. Pick the matching template in [references/patterns.md](references/patterns.md) (API-key provider, OAuth account, OpenAPI/MCP tool, DB connection, bot, publishing account, webhook/trigger, outbound extension endpoint).
3. Compose from the project's design system; do not build a look-alike card or badge. First read the design system's component index or per-component docs (README, AGENTS.md, Storybook) and list which of these exist: list row, status dot/badge with text, resource card, drawer, form dialog, confirm dialog, disclosure, description list, copy button, segmented control/filter chips, banner. Missing generic primitives (test-connection result, masked secret summary, delivery log row) go into the design system once; product-specific shells (the type page, the instance row) go into the app.
4. Write copy with [references/copy.md](references/copy.md): verbs on buttons, statuses as words, errors as cause + fix.
5. Cover the states: first use, connected-healthy, needs attention, expired, disabled, draft, testing, test failed (per failure class), saving, permission denied, catalog search with no result, loading per region.
6. Verify in the running app: connect, test failure, test success, reconnect, disable, disconnect with consumers, keyboard-only path, screen-reader announcement of the test result. Claim only what you ran.

### Fix one screen without redesigning the area
Keep the current IA; apply the rules that fit inside the page (status words, consumers, copy, secret handling, destructive dialog, empty state). Write down the IA findings you did not fix so they are not lost.

## Canonical page anatomy

```
Integrations                                   (area: one nav item)
├─ Type nav: Model providers · Tools · Data sources · Messaging · Publishing · Triggers · Extensions
│            (order by frequency of use; security/egress is NOT one of these — see SEC-1)
└─ Type page
   ├─ Header: title · one-sentence purpose · primary action "Connect <type>"
   ├─ Connected (N)            ← list or table, one row per instance
   │    row: icon · name (account it represents) · status in words · health (last used / last error)
   │         · used by N · data boundary (internal/external) · ⋯ menu · "Manage"
   ├─ Catalog                  ← available kinds; search when > ~12; "Connected" marker on kinds in use
   └─ (optional) Type settings ← rare, collapsed, at the bottom (e.g. default model)

Instance detail (page or drawer):  Overview · Usage (consumers, request log) · Settings (credential: masked, rotate) · Danger zone
Connect dialog:  fields (+ where to find) → Test → result (cause + fix) → Save / Save as draft
```

## Pitfalls seen in real consoles
- Stat cards ("Configured 2 · Needs setup 0 · Catalog 4") above a list that already shows the same counts: remove, or turn the one non-zero problem count into a filter link.
- A "Connected | Catalog" tab pair *plus* a "Configured" heading *plus* a filter dropdown — three ways to say one thing.
- Static "types available" cards that are not actionable sitting above the real list.
- A registration form embedded under an empty state on the list page instead of a connect dialog.
- Every card showing the same badge twice (corner tag and footer path) while the useful facts (status, consumers, egress need) are missing.
- A global toggle (e.g. "auto-probe tool calling") placed between the search box and the list.
- Error and warning text coloured but not labelled; warnings that apply to one item shown as a page banner.

## Output expectations
- Audits: findings with rule IDs and evidence, ranked; a target IA; a migration order. No finding without evidence.
- Designs: the filled integration spec, the page and dialog structure, copy in every language the product ships, the state list.
- Code: shared components first, routes preserved (redirect old URLs), behaviour tests for each state, both themes and keyboard checked.
- Mark inferred claims as inference; cite the source for a rule when the user asks why.
