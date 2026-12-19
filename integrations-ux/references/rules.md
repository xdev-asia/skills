# Rule catalogue

Each rule: **ID — rule.** *Check:* how to verify it on a screen or in code. *Why / source.* Sources were read on 2026-12-19 (registry in [sources.md](sources.md)). **[Inference]** marks a step from a source to this domain that the source does not state itself; such rules are judgement, not citation.

Contents: [IA](#ia--information-architecture) · [CF](#cf--connect-flow) · [ST](#st--status-and-health) · [DX](#dx--destructive-actions) · [ES](#es--empty-loading-error-states) · [SEC](#sec--security-and-admin) · [WH](#wh--webhooks-and-triggers) · [AI](#ai--ai-platform-specifics) · [CP](#cp--copy) · [A11Y](#a11y--accessibility)

## IA — Information architecture

- **IA-1 — Every integration type uses the same page shape** (header + primary action → connected list → catalog), the same row anatomy and the same detail layout. *Check:* screenshot every type page side by side; count distinct layouts. More than one is a finding. *Why:* NN/g heuristic 4, "Users should not have to wonder whether different words, situations, or actions mean the same thing… Follow platform and industry conventions." [Inference] applying it across type pages of one area.
- **IA-2 — Connected instances come before the catalog; the catalog is reachable from the empty state.** *Check:* with zero instances, the first screen shows the catalog or a direct "Connect …" action, not a large empty panel. *Why:* Notion separates "Connections" (yours) from "Browse connections" (catalog); NN/g empty states should link straight to the first action. [Inference] on ordering.
- **IA-3 — Navigation depth ≤ 2 and one row of tabs per control.** No tab row inside a tab panel; the page title does not change with a sub-tab. *Check:* count tab rows visible at once. *Why:* NN/g "Use Only One Row of Tabs… avoid stacking tab lists within one tab control"; "Don't mix in-page and navigation tabs". NN/g progressive disclosure: beyond 2 levels usability is typically low.
- **IA-4 — Use tabs only for distinct groups the user does not need to see at once; otherwise one page with subheadings.** *Check:* a "Connected | Catalog" tab pair on a page with few items is a finding. *Why:* NN/g tabs: "If you don't find distinct groupings, tabs are likely the wrong interface control… a single-page layout with subheadings would be more appropriate."
- **IA-5 — Split a catalog by setup model only when the setup differs** (e.g. provisioned inside the product vs connect an existing account). *Why:* Vercel separates Native integrations from Connectable accounts.
- **IA-6 — Search the catalog when it is long; add facets only for large catalogs filtered on known dimensions.** *Why:* NN/g filters vs facets — facets are expensive; a simple filter is often faster.
- **IA-7 — Advanced fields (SSL, proxy, timeouts, headers) behind one labelled disclosure, max 2 levels.** *Why:* NN/g progressive disclosure.
- **IA-8 — Each instance has a detail view** (Overview · Usage · Settings · Danger zone); list rows stay short. *Why:* Shopify settings template nests each connected account in its own section with status and action; Datadog tiles open to Configure tabs.
- **IA-9 — Mark first-party/verified kinds and show the publisher of third-party ones.** *Why:* Linear integration directory.

## CF — Connect flow

- **CF-1 — One form for frequent or expert setup; a wizard only when later steps depend on earlier answers or the task is rare and novice-facing.** *Why:* NN/g wizards.
- **CF-2 — Button verb is "Connect" (or "Add" for things the user creates); the dialog title names the system.** *Why:* Polaris account connection [Unverified: search snippet].
- **CF-3 — Each credential field links to the exact page where the value is found; help text adds information, never repeats the label.** *Why:* Zapier checks D002, D011.
- **CF-4 — Validate host/URL/format client-side before any network call.** *Why:* Zapier D026.
- **CF-5 — Test before save, inline result; map each known failure class to cause + fix** (DNS not found → check host; refused → port/allowlist; auth failed → re-check key; TLS → certificate option; 200 with error body → failure). *Why:* Airbyte tests before creating a source; Retool test + error table; Zapier test-auth warns about 200-with-error.
- **CF-6 — Say what the test does not prove** (reachable ≠ enough privileges). *Why:* Retool [Unverified: search snippet].
- **CF-7 — Allow Save as draft; show `Draft`; block use until complete.** *Why:* Airbyte.
- **CF-8 — Secrets are write-only: shown once at creation; then masked tail, created by/at, last used. Lost → rotate/replace.** *Why:* Stripe keys ("displays it one time… you can't reveal it later").
- **CF-9 — Rotation with overlap (both valid for a window) and a note on where the new value was stored.** *Why:* Stripe rotate with up to 7-day expiry of the old key.
- **CF-10 — Name an instance by the account it represents** (workspace, bot username, page name, host/db), never by a secret. *Why:* Zapier connection label.
- **CF-11 — OAuth: provider page in the system browser (not an embedded view), `state` + PKCE, Connect goes straight to consent, minimal scopes with a reason each, handle partial grants by turning off uncovered features and saying so.** *Why:* RFC 8252 §6, §8.9, §8.12; Slack Marketplace requirements; Google granular permissions; GitHub authorizing apps.
- **CF-12 — Offer expiry for tokens the product issues; scope keys by permission and flag elevated ones.** *Why:* GitHub PATs; Stripe restricted keys.
- **CF-13 — A builder can request a credential from its owner without seeing it.** *Why:* Make credential requests; n8n "can use" sharing.

## ST — Status and health

- **ST-1 — Status in words plus a non-colour cue on every instance:** `Connected`, `Needs attention`, `Expired`, `Disabled`, `Draft`, `Testing…`. *Check:* greyscale screenshot still conveys status. *Why:* WCAG 1.4.1; Carbon status indicators.
- **ST-2 — Severity follows whether the admin must act; a group shows its worst member.** *Why:* Carbon (high = immediate action required); more than 5–6 indicators overwhelm.
- **ST-3 — Health over time:** last used, last error (time + short cause), or "no traffic in 24 h". *Why:* Datadog Missing Data; Stripe per-key request logs.
- **ST-4 — Consumers visible:** "Used by N apps/agents/workflows", linked; shown again before disconnect, rotate or edit. *Why:* Make replace connections across scenarios [Unverified]; [Inference] from DX-1.
- **ST-5 — Tell the admin about changes they did not cause** (expired token, revoked scope, provider deprecation) where they will see it: the row, the area nav badge, and a notification. *Why:* NN/g visibility of system status.
- **ST-6 — Reconnect in place:** keep the instance ID and consumers, reauthorize, confirm. *Why:* Atlassian reauthorize connector.
- **ST-7 — Degrade a failing section, not the page; never disable a control without saying why.** *Why:* Primer degraded experiences.
- **ST-8 — Keep "set up" separate from "allowed by admin"** (a blocked instance shows a lock and the reason). *Why:* Notion connections.

## DX — Destructive actions

- **DX-1 — Confirm only consequential actions** (disconnect, delete, rotate now, revoke) — not routine edits. *Why:* NN/g confirmation dialogs.
- **DX-2 — The dialog states the specific impact** (what stops, which consumers) **and buttons name outcomes** (`Disconnect` / `Keep connected`), not Yes/No or "Are you sure?". *Why:* NN/g confirmation dialogs.
- **DX-3 — Initial focus on the least destructive action; Esc cancels.** *Why:* WAI-ARIA APG modal dialog.
- **DX-4 — Offer a reversible alternative** (Disable/Suspend next to Delete; delayed expiry on rotate). *Why:* GitHub suspend vs uninstall; Stripe rotate.
- **DX-5 — For the rarest, most dangerous actions add a deliberate step** (type the instance name). *Why:* NN/g confirmation dialogs.
- **DX-6 — Delete revokes stored tokens server-side, not only the UI record.** *Why:* Slack Marketplace requirements.

## ES — Empty, loading, error states

- **ES-1 — No blank list: say what appears here and offer the first action.** Three empties: first use, no results (offer clear filters), error/permission (plain words). One primary action; replace the table including its header. *Why:* NN/g empty states; Carbon empty states.
- **ES-2 — Loading per region:** nothing < 1 s; skeleton for a full page < 10 s; spinner for one module; progress with estimate > 10 s. *Why:* NN/g skeleton screens.
- **ES-3 — Errors next to the field, cause + fix, keep input, no blame, codes only when they help.** *Why:* NN/g error message guidelines.
- **ES-4 — Error body 1–2 sentences, likely cause first, imperative CTA, no "sorry/please", never an invented cause.** *Why:* Atlassian error messages; Slack "meaningful & actionable".
- **ES-5 — Confirm saves visibly (toast) and guard unsaved changes.** *Why:* Shopify settings template.

## SEC — Security and admin

- **SEC-1 — Security settings that span integrations** (egress allowlist, who may connect, provider data limits, audit log) **live in one findable place, and each affected integration links to the rule that affects it.** *Check:* can an admin reach the egress allowlist without knowing it hides under a feature tab? [Inference] from Notion admin allow/block lists and Stripe/Retool showing allowlists next to the form that needs them.
- **SEC-2 — Connecting is an admin action by default; can-use is separate from can-view/edit.** *Why:* Linear (admin to install); n8n credential sharing.
- **SEC-3 — Per-integration access restriction by team/role/user where the product has roles.** *Why:* Datadog Restrict Access.
- **SEC-4 — Audit log attributes the user and the integration for each connect, rotate, disconnect and use.** *Why:* GitHub user-to-server attribution.
- **SEC-5 — Per-credential usage log to support least privilege.** *Why:* Stripe request logs.
- **SEC-6 — Never log or display tokens; never store them client-side.** *Why:* Slack requirements.
- **SEC-7 — Show allowlist IPs/hosts next to the form that needs them.** *Why:* Stripe access policies; Retool allowlisting.

## WH — Webhooks and triggers

- **WH-1 — Show the endpoint URL with copy; require HTTPS for live use.** *Why:* Stripe webhooks; GitHub best practices.
- **WH-2 — Signing secret behind "Reveal"; one per endpoint; roll with overlap.** *Why:* Stripe webhooks.
- **WH-3 — "Send test event" action.** *Why:* Stripe.
- **WH-4 — Delivery log per endpoint:** status (Delivered/Pending/Failed), HTTP code, time, next retry, Resend; each failure class mapped to a fix. *Why:* Stripe event deliveries.
- **WH-5 — State the retry policy in the UI** (automatic retry window, or none and manual redelivery). *Why:* Stripe retries up to 3 days; GitHub no auto-retry, manual redelivery within 3 days.
- **WH-6 — Receiver contract next to the URL:** 2xx fast, verify signature on raw body, dedupe by delivery ID, don't rely on order. *Why:* GitHub (respond within 10 s), Stripe.
- **WH-7 — Subscribe to the event types needed, not everything.** *Why:* Stripe.

## AI — AI-platform specifics

These follow from the sources above applied to AI consoles; they are **[Inference]** rules.

- **AI-1 — Show the data boundary on every provider/tool row:** internal (data stays in the organisation) vs external (data leaves), in words. *Basis:* Slack privacy requirements; ST-1.
- **AI-2 — Show the highest data-sensitivity level a provider/tool may receive, and explain a block in place** ("Blocked: app is Regulated, provider accepts up to Internal"). *Basis:* ST-7, ES-3.
- **AI-3 — Capabilities (tool calling, structured output, vision) are shown as probed facts with date and a Re-test action**, not as a global toggle mixed into the list. *Basis:* CF-5, ST-3.
- **AI-4 — A tool that calls out shows the host it needs and whether the allowlist permits it, before run time.** *Basis:* SEC-7, ST-7.

## CP — Copy

- **CP-1 — One sentence of purpose under the title; detail behind "Learn more" or inside the dialog.** No stacked banners on list pages; a warning that applies to one item lives on that item. *Why:* NN/g heuristic 8, "Interfaces should not contain information that is irrelevant or rarely needed. Every extra unit of information… diminishes their relative visibility."
- **CP-2 — Buttons are verbs naming the outcome; statuses are nouns/adjectives from one fixed vocabulary.** See [copy.md](copy.md).
- **CP-3 — Section headings + subheadings explain; body text is not used as a heading.** *Why:* Shopify settings template.
- **CP-4 — Same word for the same thing across all type pages** ("Connect", "Disconnect", "Connected" — not Add/Install/Link/Register by page). *Why:* NN/g heuristic 4.

## A11Y — Accessibility

- **A11Y-1 — Test results, saves and result counts announced via a status role without moving focus.** *Why:* WCAG 4.1.3.
- **A11Y-2 — Dialogs: focus inside, Tab trapped, Esc closes, focus returns to invoker (or a logical element if it was deleted), labelled by the visible title.** *Why:* APG modal dialog.
- **A11Y-3 — Status, required and invalid states have a non-colour cue; required-only-in-red fails (F81).** *Why:* WCAG 1.4.1.
- **A11Y-4 — Status indicators have a text label and ≥ 3:1 contrast.** *Why:* Carbon (its page is inconsistent on 2 vs 3 cues — check before citing a number).
- **A11Y-5 — No silently disabled controls; tooltips only on focusable elements.** *Why:* Primer.
