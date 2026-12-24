# Portal UI audit — <product>, <date>

Scope: <modules, build> · Screens: <n of total, widths> · Method: admin-portal-design v1.2.0 · Claims without evidence are marked [Inference]. Translate the headings into the user's language.

Coverage: <what was opened, what was not, states not seen, roles not tried>. Personal data hidden in screenshots: <yes/no>.

## Summary
<3–5 lines: the main inconsistency, what it costs users, the direction>

## Inventory
| Screen | Module | Pattern (P1–P14) | End group, in the order seen | Solid button | Control / row height | Required · read-only · disabled look | Unnamed controls | Empty text |
|---|---|---|---|---|---|---|---|---|

## Behaviour checks (a screenshot does not show these; write "not tried" where you did not)
| Failed save stays visible | Reload, Back, shared link | Session expiry keeps input | Focus clear of sticky bars | Input method and Enter | Paste, spaces in codes | Largest table | Two similar names | One digit too many | Suggested or AI-written values marked |
|---|---|---|---|---|---|---|---|---|---|

## Findings (ranked, at most 15)
| # | Rule (ID, or pattern P#) | Screens | Evidence (measurement or screenshot) | Consequence | Fix, and the shared component that carries it | Severity |
|---|---|---|---|---|---|---|

Severity: **Critical** (the system itself stores or shows wrong data, or work is lost; an accepted typing error is High) · **High** (blocks some users or a frequent task, makes a wrong record or a wrong click likely, or leaves data out of view) · **Medium** (slower) · **Low** (polish).

## Keep
<what already works and must survive>

## Shared components
| Component | Exists? | Rules it enforces | Screens that use it |
|---|---|---|---|

## Migration order
1. Tokens and shell · 2. Shared components · 3. One reference screen per pattern · 4. The rest, by module

## Open questions / not verified
