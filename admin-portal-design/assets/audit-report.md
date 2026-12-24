# Portal UI audit — <product>, <date>

Scope: <modules, build> · Screens: <n of total, widths> · Method: admin-portal-design v1.0.0 · Claims without evidence are marked [Inference]. Translate the headings into the user's language.

Coverage: <what was opened, what was not, states not seen, roles not tried>. Personal data hidden in screenshots: <yes/no>.

## Summary
<3–5 lines: the main inconsistency, what it costs users, the direction>

## Inventory
| Screen | Module | Pattern (P1–P11) | End group, in the order seen | Solid button | Control / row height | Required · read-only · disabled look | Unnamed controls | Empty text |
|---|---|---|---|---|---|---|---|---|

## Findings (ranked, at most 15)
| # | Rule (ID, or pattern P#) | Screens | Evidence (measurement or screenshot) | Consequence | Fix, and the shared component that carries it | Severity |
|---|---|---|---|---|---|---|

Severity: **Critical** (wrong data, or a wrong click that loses work) · **High** (blocks some users or a frequent task, or makes a wrong click likely) · **Medium** (slower) · **Low** (polish).

## Keep
<what already works and must survive>

## Shared components
| Component | Exists? | Rules it enforces | Screens that use it |
|---|---|---|---|

## Migration order
1. Tokens and shell · 2. Shared components · 3. One reference screen per pattern · 4. The rest, by module

## Open questions / not verified
