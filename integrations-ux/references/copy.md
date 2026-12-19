# Copy for integrations screens

Write every string in each language the product ships; keep vendor terms (API key, Bot token, Webhook, OAuth, MCP) in the vendor's own spelling. Sentence case, no exclamation marks, no "sorry/please" in errors (ES-4).

## One vocabulary across all type pages (CP-4)

| Concept | Use | Avoid mixing with |
|---|---|---|
| Start connecting an external account/system | **Connect** | Add, Link, Install, Register, Integrate |
| Create something the user defines (webhook, extension endpoint, OpenAPI tool) | **Add** | Create, Register, New |
| Remove the link but keep config | **Disconnect** | Remove, Unlink |
| Remove completely | **Delete** | Remove, Destroy |
| Pause without removing | **Disable** / **Enable** | Turn off, Deactivate, Suspend (pick one) |
| Check credentials work | **Test connection** | Verify, Ping, Check |
| Replace a secret | **Rotate key** / **Replace token** | Regenerate, Reset |
| Re-grant OAuth | **Reconnect** | Re-authorize, Refresh |

## Status words (ST-1)

| Status | Meaning | Admin action |
|---|---|---|
| Connected | last test/use succeeded | none |
| Needs attention | failing; cause shown next to it | open and fix |
| Expired | credential or grant expired | Reconnect / Replace |
| Disabled | turned off by an admin | Enable |
| Draft | saved without a passing test | finish setup |
| Testing… | test in progress (live region) | wait |
| Blocked by policy | admin allowlist/sensitivity rule forbids use (ST-8) | change policy or ask admin |

## Patterns

- **Page subtitle (one sentence):** "Model providers your apps and agents can call." — not a paragraph about how it works.
- **Empty with catalog below:** "No model provider connected yet. Connect one to let apps answer." + catalog.
- **Field help (CF-3):** "Find it in OpenAI → API keys." with the link; not "Enter your API key".
- **Test success:** "Connected. 12 models available." (status role).
- **Test failure (cause + fix):** "Can't reach api.example.com. Check the URL, or add the host to Allowed destinations." / "The key was rejected. Create a new key and paste it again."
- **Disconnect dialog title:** "Disconnect OpenAI?" **Body:** "3 agents and 1 workflow use this provider and will stop answering until another provider is chosen." **Buttons:** `Disconnect` (destructive) · `Keep connected` (focused).
- **Secret after creation:** "Copy this key now. You won't see it again." then masked `sk-…4f2a · created 19 Dec by An · last used 2 h ago`.
- **Blocked explanation (AI-2):** "Not available for this app: the app handles Regulated data and this provider accepts up to Internal."

## Vietnamese (vi) equivalents

| en | vi |
|---|---|
| Connect | Kết nối |
| Add | Thêm |
| Disconnect | Ngắt kết nối |
| Delete | Xoá |
| Disable / Enable | Tắt / Bật |
| Test connection | Kiểm tra kết nối |
| Rotate key | Thay khoá |
| Reconnect | Kết nối lại |
| Connected | Đã kết nối |
| Needs attention | Cần xử lý |
| Expired | Hết hạn |
| Disabled | Đã tắt |
| Draft | Bản nháp |
| Testing… | Đang kiểm tra… |
| Blocked by policy | Bị chặn bởi chính sách |
| Used by N | N nơi đang dùng |
| Keep connected | Giữ kết nối |
