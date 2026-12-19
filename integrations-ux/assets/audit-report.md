# Integrations UX audit — <product>, <date>

Scope: <routes / build / commit> · Screens: <desktop width, themes, narrow width> · Method: integrations-ux v1.0.0 rule catalogue. Claims without evidence are marked [Inference].

Coverage: <screens taken (theme × width × page/dialog), screens missing and audited from code only, backend behaviour not checked>. Translate headings into the user's language.

## Summary
<3–5 lines: the biggest problem, its consequence for the admin, the proposed direction.>

## Inventory

| Kind (type / policy / redirect / outside area) | Route | Primary action and where it sits | Layout pattern (regions in order) | Matches canonical shape? | Evidence source (screen / code) |
|---|---|---|---|---|---|
| type: Model providers | /integrations/… | | | yes / partly / no | |

## Findings (ranked)

| # | Rule | Page | Evidence (screenshot region or file:line) | Consequence for the admin | Fix | Severity |
|---|---|---|---|---|---|---|
| 1 | IA-1 | all | | | | High |

Severity: **Critical** (security exposure, data loss, broken consumer without warning) · **High** (blocks or misleads a frequent task) · **Medium** (slows or confuses) · **Low** (polish).

## Target IA

```
<area nav / type pages / instance detail / connect dialog — as in SKILL.md anatomy, filled for this product>
```

## Shared parts
| Part | Exists in design system? | Where to add if missing (design system / app) |
|---|---|---|

## Migration order
1. <shared parts first: status badge with text, instance row, connect dialog, destructive dialog>
2. <one type page migrated end to end as the reference>
3. <remaining type pages; old routes redirect>
4. <security consolidation (SEC-1)>

## Not fixed / open questions
- <decision needed from product owner>

## Verification done
- <commands run, screenshots taken, flows clicked — only what was actually done>
