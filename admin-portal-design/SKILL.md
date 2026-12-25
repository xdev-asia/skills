---
name: admin-portal-design
description: Use when designing, building, restyling or auditing an internal admin console, back-office or operations portal that people work in all day (ERP, hospital or clinic system, service desk, billing, warehouse, CRM), especially dense multi-module screens with an icon rail, open-function tabs, a page toolbar of commands, long forms, grids and master-detail panels. Also when someone says a portal screen is cluttered, inconsistent between modules, too sparse, hard to scan or slow for expert users; when choosing toolbar button order, control heights, required and read-only field styling, table density, split panels, status colours, the page background, panel and header colours or a dark theme; when designing a booking or shift schedule, a triage or quick-assessment screen, an e-signature queue, or an AI assistant inside a portal; or when standardising many screens into a few layouts. Not for marketing pages or consumer apps.
metadata:
  author: xdev-asia
  version: "1.4.0"
  baseline-date: "2026-12-25"
---

# Admin and portal design

Act as product designer and front-end engineer for a tool people use eight hours a day. The goal: any screen in any module looks and behaves like the others, the working data stays in view, and the next command is always in the same place. Answer in the user's language; keep code and identifiers in English.

**One convention beats many good screens.** Designed one at a time, screens each come out reasonable and all different: Save on the left here, on the right there. This skill fixes the choices that must not vary. Follow it as written, unless the project already has a documented convention: then keep that one, apply it everywhere and say which rule it replaces; whatever it leaves open follows this skill, and the solid button stays on the completing command wherever that sits. If someone asks for a one-off that breaks a rule, say once what it costs and offer the version that keeps it; the choice is theirs.

## First: which density?

| the screen is | use |
|---|---|
| used for hours by trained staff, on a desktop, with many fields or rows and several functions open at once | **workstation** density: this skill in full |
| used now and then by an admin (users, settings, billing plan) | **comfortable** density: 32–36px controls, labels on top, one column, Save at the end of the form or in the page header; no action bar, no function tabs. The field-state, empty-state, copy and accessibility rules still hold |
| opened on a phone at the point of work | a separate screen for that one task: find or scan the subject, 1–5 fields, Save under them; 44px targets, 16px inputs, the critical facts in view. No rail, tabs or action bar |

One density per app area. Never mix them on one screen.

## The shell (workstation)

```
┌ top bar 40 ─ apps · logo │ working context: [Department] [Warehouse] │ search · help · alerts · account ┐
├rail┬ function tabs 32 ─ [Intake ×][Patients ×●][Billing ×]                                        ▾ all ┤
│ 44 ├ action bar 44 ─ [feature commands … ⋯]                    [Close][Delete][Search][New][ Save ] ────┤
│    ├ canvas (grey, 8px padding, 8px gaps) ────────────────────────────────────────────────────────────── ┤
│    │  record header / filter panel                                                                      │
│    │  panels (white in light), 1px line, 12px padding, no shadow                                        │
└────┴──────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

- **Three fixed bars, 116px in total, then the canvas.** Never add a fourth: no breadcrumb row, page-title banner or second toolbar. The active function tab is the visible title; render the same text as a visually hidden `h1`.
- **Working context sits in the top bar centre** (department, warehouse, branch, shift) because it scopes all data on every screen. It is a control, not a label.
- **The rail holds 6–9 modules.** Clicking one opens a 260px panel *over* the canvas with its functions, at most three levels, filterable. Search (Ctrl+K) finds functions, commands on this page and records.
- **Function tabs keep state**: data, filters, scroll and focus survive switching, and each has its own address, so reload, Back and a shared link work. A dot marks unsaved work, and closing such a tab asks first.

## The action bar

Every command of the screen lives here, once, in this order:

| start group: feature commands | end group: record commands, always this order |
|---|---|
| by frequency; related ones in a split button ("Print ▾"); what does not fit goes in ⋯ | **Close · Delete · Search or Reload · New · Save** |
| | with a draft *and* a final step: … **New · Save draft · Post**; Save draft is quiet |

- Leave out what a screen does not support; **never reorder** and never move the bar to the bottom.
- The last button of the end group is the only solid one: Save, or the verb that completes the screen (Approve, Pay, Run report). On a screen with nothing to complete, there is no solid button in the bar.
- A decision screen puts its decisions where Save would be: `Close · Delete · Search · New · Reject · Undo approval · Approve`, minus what it does not support.
- One solid button per *surface*: the bar has one, and a filter panel, drawer or dialog has its own. A screen whose bar already has a solid button applies its filters on Enter or change instead of adding a solid Search.
- Unavailable now: stays in place with `aria-disabled="true"`, focusable, does nothing, and its reason is linked with `aria-describedby` (a native `disabled` button cannot be reached by keyboard). Never allowed for this role: not rendered.
- A command that only changes what one panel shows (add a line, attach a file, expand) goes in that panel's header. A command on the whole record, or one that opens another function, goes in the bar. In a list, commands on the *selected* row go in the bar; the row itself carries only open and remove. Never the same command twice.
- An on/off command ("Mark as emergency") is a toggle button (`aria-pressed`) in the start group, and its state is also a word in the record header.

## Pick a screen pattern

Pick one before drawing. Wireframes and rules are in [references/screen-patterns.md](references/screen-patterns.md).

| the user needs to | pattern |
|---|---|
| find a record and open it | **P1 Lookup list** |
| work through today's queue by status | **P2 Worklist** |
| maintain a short code table | **P3 Inline catalogue** |
| register something at a counter | **P4 Intake form** |
| work on one subject across many aspects | **P5 Record workspace** |
| enter a header, then lines, then totals or payment | **P6 Document with lines** |
| pick an item on the left, review and decide on the right | **P7 Review and approve** |
| compare or merge two records | **P8 Side by side** |
| choose a report, set parameters, run it | **P9 Report runner** |
| see the state of physical places now (beds, rooms, tables, bays) | **P10 Resource map** |
| start the day: counts, then drill in | **P11 Task dashboard** |
| book people, rooms or equipment over time, and avoid clashes | **P12 Schedule** |
| measure, choose a level and send on, in a minute or two (triage) | **P13 Quick assessment** |
| read documents and sign them, alone or in turn | **P14 Read and sign** |
| ask, summarise or draft with AI beside the record | **Assistant panel** on P5, P6 or P7, with rules AI-1 to AI-6 |

No match: combine two patterns by panel, and say which.

## Numbers

Workstation: control 28 · table header and row 36 · form row pitch 36 (28 + 8) · panel padding 12 · gap between panels 8 · label column 88–152, one width per panel · type 12 labels and table text, 13–14 values, 14/600 panel titles, nothing under 12 · radius 4 · icon 16. Tokens, state colours and an Ant Design theme: [references/tokens.md](references/tokens.md).

## Surfaces and background

Values for both themes, row states and the evidence: [references/surfaces.md](references/surfaces.md). Take the values from its table; do not make up a dark palette.

- Light is the default, dark is the user's choice. One canvas tone for every screen of the app.
- Three tones behind content at most: canvas, panel, inset. A panel has the lighter tone **and** a 1px line, in both themes; shadow only on what floats.
- The canvas is a neutral or barely tinted grey, the same everywhere. Department or role is a name in the top bar. The test system has its own top-bar colour **and** the word TEST in the bar, the page title and on prints.
- Strong colour is for what needs action. Status is dark text on a pale tint with an icon and a word.
- Hover, selected, focus, unread and warning each have their own channel, so a row can carry all of them.
- The selected tab, the current rail item and the solid button stay recognisable when the system replaces the colours (`forced-colors`).
- "Eye care" green, "white hurts the eyes", "dark is healthier": say what is known (the table there), then offer screen brightness and the dark theme.

## Field states

Four states, four different looks. Colour is always the second signal.

| state | look | code |
|---|---|---|
| editable | the panel tone (white in light), 1px border at 3:1 | |
| required | the same + `*` on the label; a pale warm tint is allowed as an extra, gone once filled | `required` |
| read-only | no fill, no border box, normal text; focusable and copyable | `readOnly` |
| disabled | grey fill, muted text, the reason as text beside it | `disabled` |

A value people must read is never `disabled`. `readOnly` exists only for text inputs and textareas: show a read-only select, checkbox or radio as text.

## Workflow

**Design or build a screen**
1. Fill [assets/screen-spec.md](assets/screen-spec.md): user, task, how many screens and keystrokes the job takes today, volume per day, monitor size, commands, fields. Ask only for what changes the pattern.
2. Pick the pattern and density. Sort every command into start group, end group, panel or row. Drop the fields nobody needs for this task before making rows tighter: in a study of 20 intensive-care doctors, a screen with 102 relevant values gave fewer errors than one with 1,008.
3. Lay out at 1366×768 first, then 1920×1080. Budget the height: a 768px monitor leaves about 640px for the page in a normal browser window, so about 520px for the canvas. Extra width goes to the text and table columns; extra height goes to the table. Label and number columns do not stretch.
4. Reuse the project's components. If several screens need the action bar, filter panel, record header, field row or empty state, build each once as a shared component.
5. Write the states: first load, reload with old rows dimmed, empty, no match, error, saving, no permission.
6. Check against [references/rules.md](references/rules.md), then run it: keyboard only (Shift+Tab under the sticky bars too), the users' own input method, 200% zoom, 320px wide, 1366×768, the longest real text, the largest real table, a failed save, an expired session.

**Audit a portal**
1. Sample at least one screen per pattern and per module; for the most frequent job, count the screens and dialogs it passes through; screenshot at 1440×900 and measure in the browser (computed heights, fonts, colours, unnamed controls). Hide personal data before taking screenshots, and never save or submit.
2. Fill the inventory in [assets/audit-report.md](assets/audit-report.md): pattern, action-bar order, density, states. The differences between rows are the findings.
3. Rank by the severity scale in the template, then by number of screens affected (write "unknown" if nobody counted). Give the shared component that fixes each one.

From supplied measurements or one screenshot only: skip the inventory and the behaviour checks, keep the findings table, and list what was not verified.

**Standardise many screens**: map every screen to P1–P14, build the shell and shared components, migrate one screen per pattern as the reference, then the rest by module. Do not redesign screens one by one.

On `@xdev-asia/ui`, the `xdev-ui-admin` skill has the matching parts (`ActionBar`, `data-density="compact"`, `data-ground="portal"`); use this skill for the decisions and that one for the code.

## Common mistakes

| mistake | instead |
|---|---|
| Save first on one screen and last on another; a bottom toolbar on report screens | the fixed end group, in the action bar |
| Grey used for both read-only and disabled fields and for disabled buttons | the four field states above |
| Required shown by background colour only | `*` on the label and `required` |
| One empty text everywhere ("press the button below") with no button | a message per cause, with the real action |
| Solid tiles in red, green and yellow with a legend at the bottom | neutral tile, status word and icon, colour as an accent; legend on top doubles as the filter |
| `div` labels beside inputs, icon buttons with no name | make `label` a required prop of the shared field and icon button |
| Whole-page scroll that loses the header and commands | shell fixed; the table body or one panel scrolls |
| A canvas colour per department; a green "eye care" page | neutral canvas, the name in the top bar (SF-2, SF-6) |
| Dark theme made by inverting; panels that melt into the canvas | the dark values, a lighter panel with a line (SF-1, SF-8) |
| Airy cards, 48px rows and hero numbers on a counter screen | workstation density |
| Buttons and rows that jump while the page loads; a tooltip for every button the pointer crosses | space kept for what arrives late (ST-5); a wait before the first tooltip (LY-11) |
| A failed save shown in a message that leaves after a few seconds | a banner that stays until the next save |
| Enter that ends a Vietnamese or Chinese word also picks the highlighted row | ignore keys while the input method composes (KB-6) |
| Two people with the same name in a result list, told apart by nothing | two identifiers per row, look-alikes marked in words (TB-13) |
| A value cut or rounded on Save without a word | one length and precision for the box and the store (FM-11) |
| "Are you sure?" on every small step | Undo; confirm only the short list in AB-11 |
| One colour per person on a schedule; a drop that moves the booking at once | colour means status, a filter outlines the person; a drop opens the filled-in drawer (P12) |
| The system's suggested level already selected | the suggestion beside an empty field, with its reasons (FM-14) |
| "Sign all" for documents nobody opened | "Sign 6 read", one PIN for the batch (P14) |
| A floating chat button; AI text that lands in the form looking like the user's own | a toggle in the bar and a docked panel; drafts marked until checked (AI-2) |
| Hundreds of thousands of records behind a pager and no default filter | default scope (today, my department), server sort and filter |
