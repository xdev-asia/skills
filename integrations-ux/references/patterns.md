# Templates per integration type

All types share the anatomy in SKILL.md: header with one primary action → Connected list → Catalog; instance detail with Overview · Usage · Settings · Danger zone; a connect dialog that tests before it saves. Below, only what differs per type: the row facts, the connect fields, the test, the statuses and the destructive actions. Rule IDs refer to [rules.md](rules.md).

## API-key model provider (OpenAI-compatible, Anthropic, Gemini, self-hosted vLLM…)
- **Row:** provider icon · instance name (account or endpoint host, CF-10) · status · data boundary internal/external (AI-1) · max data sensitivity (AI-2) · models enabled N · used by N apps/agents · last error.
- **Connect:** base URL (prefilled per catalog kind, editable only for self-hosted) · API key (link to the provider's key page, CF-3) · optional org/project · advanced: timeout, proxy, headers (IA-7).
- **Test:** list models (auth + reachability) then one tiny completion; report capability probes (tool calling, structured output) with date (AI-3).
- **Statuses:** Connected · Needs attention (auth failed, quota, model removed) · Disabled · Draft.
- **Destructive:** Disable · Remove key (rotate first, CF-9) · Delete provider (consumers listed, DX-2). Default-model settings live in a small "Defaults" section at the bottom or in workspace settings, not as a header button competing with "Connect".

## OAuth account (Google Drive, SharePoint, Notion, Facebook Page, Slack workspace)
- **Row:** account identity (email, workspace, page name) · status · granted scopes summary · used by · last sync.
- **Connect:** button "Connect <Service>" → system-browser consent (CF-11) → back with result; partial grant → list what is off and "Grant more" in context.
- **Statuses:** Connected · Partially authorized · Expired (reconnect in place, ST-6) · Revoked by provider (ST-5) · Disabled.
- **Destructive:** Disconnect revokes tokens server-side (DX-6).

## OpenAPI tool set
- **Row:** name · base host · operations N (read-only vs write) · auth type · egress allowed? (AI-4) · used by.
- **Connect:** spec by URL or file → parsed preview (operations, methods; write methods flagged) → credential (header/query, CF-8) → optional end-user identity forwarding explained in one line → Test one GET operation.
- **Statuses:** Ready · Needs attention (spec fetch failed, host not allowlisted, 401) · Disabled.

## MCP server
- **Row:** name · transport (HTTP/SSE) · host · tools exposed N of M (filter) · egress allowed? · used by · last error.
- **Connect:** URL · auth header · Test = `initialize` + `tools/list`; show tool count and names; let the admin select tools when the server exposes many (IA-7, AI-3).
- **Statuses:** Connected · Needs attention (handshake failed, too many tools, host blocked) · Disabled.

## Built-in tools
- No credential: render as a catalog with an enable/disable state per workspace and "Used by N"; a tool that calls out shows its egress requirement on the card (AI-4). Do not repeat the same "Built-in" badge in two places on one card.

## Database / SQL source
- **Row:** engine icon · host/db (no credentials) · read-only? · objects exposed (procedures/tables) · used by · last call.
- **Connect:** engine → host, port, database, user, password (CF-8) → advanced: TLS, timeouts → Test = connect + permission probe; say what the test does not prove (CF-6); recommend a dedicated least-privilege login (SEC).
- **Statuses:** Connected · Needs attention (login failed, permission too broad, unreachable) · Draft.

## Messaging bot (Telegram, Slack, Teams)
- **Row:** platform · bot identity (@username / app name) · linked accounts N · used by flows · last message.
- **Connect:** token/app credentials with the exact field names the platform uses (keep vendor terms untranslated) → Test = getMe / auth.test → show the bot identity; account linking by one-time code with expiry.
- **Statuses:** Connected · Needs attention (token revoked, webhook unreachable) · Disabled.

## Publishing account (Facebook Page, X, LinkedIn…)
- **Row:** page/account name and avatar · permissions granted · posts this month · last post result · used by workflows.
- **Connect:** OAuth (above) with page selection; show which permissions publishing needs and why.
- **Destructive:** Disconnect states which scheduled/approved posts will fail.

## Webhook / trigger (inbound)
- **Row:** name · target (workflow/app) · URL (copy) · events subscribed · last delivery status · success rate 24 h.
- **Create:** target → events (WH-7) → signing secret revealed once (WH-2) → receiver contract shown (WH-6) → Send test event (WH-3).
- **Detail:** Delivery log with Resend (WH-4), retry policy in words (WH-5), roll secret with overlap.
- Schedule triggers belong to the same list with "Schedule" as type: next run, last run result, timezone.

## Outbound extension endpoint (organisation's own HTTP endpoint called by the platform)
- **Row:** name · URL host · extension point (e.g. moderation) · egress allowed? · used by · last call result.
- **Create:** in a dialog, not inline on the list page: name, URL, optional key (CF-8), the request/response contract as a collapsible example, Test with a sample payload.
