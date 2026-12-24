# Rule catalogue

Each rule: **ID — rule.** *Check:* how to verify it. *Why.* Sources are in [sources.md](sources.md). **[Convention]** marks a choice made once so that screens match; another consistent choice could work as well. Heights and widths come from a field study of one portal (see sources) and are conventions too.

Contents: [SH shell](#sh--shell) · [AB action bar](#ab--action-bar) · [LY layout](#ly--layout) · [FM forms](#fm--forms) · [TB tables](#tb--tables-and-filters) · [ST states](#st--states-and-colour) · [KB keyboard](#kb--keyboard) · [A11Y](#a11y--accessibility) · [CP copy](#cp--copy)

## SH — Shell
- **SH-1 — Three bars above the canvas: top bar 40, function tabs 32, action bar 44.** *Check:* measure from the window top to the first panel; more than 124px, or a fourth bar, is a finding. A bar that is a few pixels off is not. [Convention]
- **SH-2 — Working context (department, site, warehouse, shift) is visible and changeable from every screen.** Changing it with unsaved work asks first, then reloads the open tabs. *Why:* it scopes all data; a wrong context means a wrong record. [Convention]
- **SH-3 — One nav model feeds rail, panel, search, favourites and tabs**, so names never differ. *Check:* open one function from each; the title is the same. *Why:* supports WCAG 3.2.4, which asks for consistent identification, not identical words; one word is [Convention].
- **SH-4 — At most three menu levels; a module with more than about 12 functions gets groups or a filter box.** [Convention]
- **SH-5 — Tabs: keep state, dot for unsaved, overflow list with "close others", home not closable.** Two records of the same type open as two tabs named by record. [Convention]
- **SH-6 — A short screen code is optional and sits after the name in muted text** ("Intake · A01"). Search matches it. Useful for support and training; never the only name. [Convention]
- **SH-7 — An unavailable module or function is hidden, or listed as disabled with a reason.** A menu item that does nothing is a finding. [Convention]

## AB — Action bar
- **AB-1 — All screen commands in one bar at the top, in two groups.** *Check:* no second toolbar, no floating or bottom bar. [Convention]
- **AB-2 — End group order: Close · Delete · Search/Reload · New · other decisions (Reject, Undo) or a quiet Save draft · Save or the completing verb.** Screens omit, never reorder. *Check:* write the order of five screens in a table and compare. *Why:* WCAG 3.2.3 asks for a consistent relative order of repeated navigation; [Convention] in applying it to commands, and for this particular order.
- **AB-3 — One solid button at most in the bar, last in the end group.** It stays the same button when the state changes: an approved item shows Approve disabled and Undo approval enabled, both in place. Panels with their own submit (a filter) may have one more; see TB-1. Delete is a quiet button with a danger icon or text; the confirm dialog carries the solid danger button. [Convention]
- **AB-4 — Overflow is computed from the width.** Start-group commands move into ⋯ from the end; the end group never overflows, and drops its icons before its words. Below 768px, when the words do not fit on one line, it keeps the solid button and moves the rest into ⋯ in the same order, or wraps to a second line. *Check:* at 1024px every command is still reachable. [Convention]
- **AB-5 — Related commands share a split button** whose main part does the common one ("Print ▾": label, card, form). [Convention]
- **AB-6 — If people can customise the bar, they may reorder or hide start-group commands only**; the end group is fixed. "Save for everyone" is a separate, permissioned action. [Convention]
- **AB-7 — Delete does not touch the solid button: when nothing stands between them, keep the order and leave a divider or a gap of 24px or more. Its dialog names the record and what goes with it.** Reject may sit next to Approve because it needs a reason before it runs; a one-click Reject may not. *Why:* WCAG 3.3.4 (reversible, checked or confirmed).
- **AB-8 — Search in the bar opens the record finder (many criteria) on form screens; the scan box in the record header takes one known code.** On list screens the search button belongs to the filter panel and is left out of the bar. [Convention]

- **AB-9 — A completing command that cannot be undone (post, submit, pay) confirms with the facts:** what, how many, where to, what is unusual ("80 lines to Warehouse A, 3 short, 2 damaged"), and that it cannot be edited afterwards. After it: the record is read-only, says who and when, and focus goes to New. No answer from the server: show "Checking whether it was posted" and check before offering a retry. *Why:* WCAG 3.3.4 for legal, financial and stored data.
- **AB-10 — Ctrl+S saves, and never runs a different completing command.** That one gets Ctrl+Enter, which opens its confirmation. [Convention]

## LY — Layout
- **LY-1 — Grey canvas, white panels, 8px gaps, 12px padding, 4px radius, no shadow.** Shadow only on layers that float. [Convention]
- **LY-2 — The window does not scroll; one named region does.** Exception: when the canvas is shorter than about 480px (small window, 200% zoom, phone), the canvas itself scrolls under the bars, and each table keeps at least 5 rows. Under about 240px of canvas the top bar and tabs scroll away too. Table header, totals row and action bar stay visible. *Check:* at 1366×768, scroll to the last row; commands and column names are still there. [Convention]
- **LY-3 — Side panels have a fixed or resizable width (240–320); the main panel takes the rest.** Dividers work from the keyboard (arrow keys) **and** by click without dragging (a collapse button or preset widths), and remember their position. *Why:* WCAG 2.1.1 and APG window splitter for the keyboard; WCAG 2.5.7 for the no-drag pointer way, which keyboard support does not satisfy.
- **LY-4 — The record header (who or what this is) is the first panel and stays the same component on every screen about that subject.** With no record loaded it is a search or scan box with focus. [Convention]
- **LY-5 — Only one row of tabs inside a screen.** Function tabs belong to the shell; a second in-page level becomes panels or anchors. [Convention]
- **LY-6 — Narrower: the supporting panel gives way first (<1200): it folds to a 44px strip that opens as a drawer.** In P4 and P5 that is the right panel; in P7 it is the list on the left, never the thing being decided on. Then columns drop (4→3→2), then labels move on top (<768). Content reflows at 320px without two-way scrolling, except data tables. *Why:* WCAG 1.4.10.
- **LY-7 — Wide screens (≥1920): text and table columns grow; numbers, dates and codes keep their width.** Two short fields stretched to 700px each are a finding. [Convention]

## FM — Forms
- **FM-1 — Labels to the left in one fixed column per panel, 28px controls, 8px between rows, 16px between columns.** Labels wrap to two lines rather than truncate. On top below 768px and in comfortable density. [Convention]
- **FM-2 — Field order follows how the information arrives** (the document in the clerk's hand, the spoken interview), and Tab follows the same order: down the column or across the row, one choice per app. [Convention]
- **FM-3 — Four field states look different** (editable, required, read-only, disabled). *Check:* a greyscale screenshot; required and read-only are still recognisable. *Why:* WCAG 1.4.1, 3.3.2.
- **FM-4 — Width hints at the value:** date 128, code 96–128, money 128 right-aligned, name and address flexible. [Convention]
- **FM-5 — Units sit inside the control's end and are part of the label or description** ("Weight, kg"). [Convention]
- **FM-6 — A code plus a name is one lookup control** (type either; shows both), not two linked boxes. [Convention]
- **FM-7 — Validate on leaving a field and on Save.** Save is busy until the answer comes, so a second press does nothing; if someone else changed the record meanwhile, say who and when and offer to reload. Save focuses the first error and says how many there are. Errors are text by the field; a server failure is a banner on the panel, and the values stay. *Why:* WCAG 3.3.1.
- **FM-8 — Optional detail goes behind one "More details" link in the panel**, showing how many of its fields are filled. It expands in place, and the table below gives up the height. [Convention]
- **FM-9 — Every default the system fills in is visible and editable** (date, department, price list). [Convention]

## TB — Tables and filters
- **TB-1 — Filter panel above the table: 3–6 labelled fields in one row, then Reset (icon) and Search, solid on every list whose bar has no solid button.** Enter in any field searches. The rest goes under "More filters". [Convention]
- **TB-2 — A list opens with a useful scope applied** (today, my department) and shows it in the filter; never an unfiltered dump of the whole table. [Convention]
- **TB-3 — Header and rows 36, text 12–13, one line per row with an ellipsis and the full value on focus or hover.** Header on a tint, sticky. [Convention]
- **TB-4 — Text left, numbers and money right with tabular figures, codes and dates in fixed width, status as a word.** Pin the row number and name at the start and the row actions at the end. [Convention]
- **TB-5 — Sort and filter behave the same on every list.** Over one page, they run on the server. [Convention]
- **TB-6 — Footer: total on the left, pager on the right; page size 20, 50, 80 or 100.** Totals of money sit in a sticky summary row. [Convention]
- **TB-7 — Opening a row: click the name or press Enter; double-click may be a shortcut, never the only way.** [Convention]
- **TB-8 — Editable grids show the edit state per cell and the unsaved count; row delete can be undone until Save.** Editable cells may drop the 3:1 border at rest when the whole column is editable: the border shows on hover and focus, and the column header says so with `*` or an edit icon. A cell that does not apply shows "—", not a grey box. [Convention]
- **TB-10 — Entry grids are typed down the column:** Enter or ↓ goes to the same column of the next line, Tab to the next editable cell. A quantity people must count starts empty, not with the expected number; "Fill the empty ones" is a separate command. The lines of one document are not paged. [Convention]
- **TB-9 — People may resize, reorder and hide columns, by dragging or from a menu (WCAG 2.5.7); the choice is remembered, with "Reset columns".**

## ST — States and colour
- **ST-1 — Status is a word plus a dot or icon; colour repeats it.** *Why:* WCAG 1.4.1.
- **ST-1b — Status legends sit above what they explain, carry the counts and act as the filter.** Tiles and rows stay neutral; colour is a dot, icon or header. [Convention]
- **ST-2 — One status vocabulary and colour map per app**, kept in code: neutral (not started), info (in progress), positive (done), caution (needs attention), negative (blocked, critical). For places: free is neutral, in use is info, needs cleaning or attention is caution, out of service is negative. Do not use one colour for two meanings on a screen. [Convention]
- **ST-3 — Counts of zero are quiet.** Only non-zero counts that need work get a coloured badge; a red "0" is a finding. [Convention]
- **ST-4 — Empty states are specific:** nothing yet (+ New if allowed) · no match (+ Clear filters) · nothing selected (say what to pick) · failed (+ Try again) · no permission. [Convention]
- **ST-5 — First load: skeleton in the shape of the region. Reload: keep the old rows, dimmed.** Never blank a table the user is reading. [Convention]
- **ST-6 — After Save: a short message, the record stays, focus goes to the next likely command.** The message is a status region. *Why:* WCAG 4.1.3.
- **ST-7 — Critical facts about the subject (allergy, credit hold) are in the record header, in words, on every screen.** [Convention]

## KB — Keyboard
- **KB-1 — Everything works from the keyboard, and the frequent path needs no mouse:** scan or type, Tab, choose, Save, New. *Why:* WCAG 2.1.1.
- **KB-2 — One shortcut map for the app; shortcuts show in tooltips and menus.** Suggested [Convention]: Ctrl+K search, Ctrl+S save, F8 new, F9 find, Alt+1…9 function tab, Esc close the top layer; the next most frequent start-group commands get a free key each. Keep away from F2 (edits a cell in grids), F4 (opens a native select), F6 (moves between browser panes) and Ctrl+N, Ctrl+T, Ctrl+W (the browser keeps them in a normal tab). Try the map in every supported browser and system: on Linux, browsers use Alt+digit for their own tabs. Avoid single character keys. *Why:* WCAG 2.1.4.
- **KB-3 — The action bar is one toolbar:** one Tab stop, arrows inside. *Why:* APG toolbar pattern.
- **KB-4 — Focus starts in the first field that needs input (the scan box on counter screens) and returns there after New.** [Convention]
- **KB-5 — Scanners type fast and end with Enter.** Enter in the scan box loads the record; Enter elsewhere never saves the form. A scan that lands in another field must not overwrite it silently: detect the burst or put the scan prefix on the device. [Convention]

## A11Y — Accessibility
- **A11Y-1 — One `h1` per screen (may be visually hidden); panel titles are `h2`.** *Why:* WCAG 1.3.1 and 2.4.6 for real, descriptive headings; exactly one `h1` is [Convention].
- **A11Y-2 — Every control has a programmatic name** (`<label for>`, or `aria-label` on icon buttons). *Check:* count unnamed inputs and buttons in the DOM; the target is 0. *Why:* WCAG 4.1.2.
- **A11Y-3 — Text 4.5:1, control borders and icons that carry meaning 3:1**, read-only values included. WCAG exempts disabled controls, but keep 4.5:1 where people still need to read the value. *Why:* WCAG 1.4.3, 1.4.11.
- **A11Y-4 — Targets at least 24×24px, or spaced so.** 28px controls pass; a 12px tab-close glyph needs a larger hit area. *Why:* WCAG 2.5.8.
- **A11Y-5 — Dense does not mean small:** the layout survives 200% zoom. *Why:* WCAG 1.4.4.

## CP — Copy
- **CP-1 — One word per command in the whole app** (Search, not Search/Find/Refresh). Keep a table with every shipped language. *Why:* supports WCAG 3.2.4, which asks for consistent identification, not identical words; one word is [Convention].
- **CP-2 — Buttons are verbs in sentence case; panel titles are nouns; no mixed languages on one screen.** [Convention]
- **CP-3 — Abbreviations only when every user knows them**; the first use in a header has a full name on hover and focus. [Convention]
