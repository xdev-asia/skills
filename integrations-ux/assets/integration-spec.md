# Integration type spec — <type name>

Fill before designing or building a new integration type. Every blank becomes a state, a field or a test.

## Identity
- Type: <model provider / OAuth account / OpenAPI tool / MCP server / DB / bot / publishing / webhook / extension>
- Catalog kinds: <e.g. OpenAI, Anthropic, self-hosted>
- Instance is named by (CF-10): <account / host / bot username — never a secret>

## Credential
| Field | Required | Where the user finds it (link) | Validation before network (CF-4) | Secret? (CF-8) |
|---|---|---|---|---|

- Advanced fields behind disclosure (IA-7):
- OAuth scopes and why each is needed (CF-11):
- Rotation / expiry (CF-9, CF-12):

## Test (CF-5)
- What the test calls:
- What it proves / does not prove (CF-6):

| Failure class | How detected | Message (cause + fix) |
|---|---|---|
| unreachable | | |
| auth rejected | | |
| blocked by egress/allowlist | | |
| 200 with error body | | |

## Statuses that can occur (ST-1)
Connected · Needs attention (<causes>) · Expired · Disabled · Draft · Blocked by policy

## Health (ST-3)
- Last used / last error source:
- Usage log available? (SEC-5)

## Consumers (ST-4)
- What can use an instance (apps, agents, workflows, tools):
- How the count is computed:

## Destructive actions (DX)
| Action | Impact text | Reversible alternative | Extra step? |
|---|---|---|---|
| Disconnect | | Disable | |
| Delete | | | type name? |

## Security (SEC, AI)
- Who may connect / use / view (SEC-2):
- Data boundary internal/external (AI-1):
- Max data sensitivity (AI-2):
- Egress host(s) required (AI-4):
- Audit events (SEC-4):

## Strings
- Keys added in every shipped language:
