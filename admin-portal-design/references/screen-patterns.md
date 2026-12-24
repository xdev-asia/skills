# Screen patterns

Wireframes show the canvas under the action bar. `▒` = scrolls. Start group / end group = the action bar. P7 to P10 were each seen on one screen only: treat their details as [Inference].

Contents: [P1 Lookup list](#p1-lookup-list) · [P2 Worklist](#p2-worklist) · [P3 Inline catalogue](#p3-inline-catalogue) · [P4 Intake form](#p4-intake-form) · [P5 Record workspace](#p5-record-workspace) · [P6 Document with lines](#p6-document-with-lines) · [P7 Review and approve](#p7-review-and-approve) · [P8 Side by side](#p8-side-by-side) · [P9 Report runner](#p9-report-runner) · [P10 Resource map](#p10-resource-map) · [P11 Task dashboard](#p11-task-dashboard)

## P1 Lookup list
```
┌ filter: [Search text……………] [Department ▾] [From → To]           [↺] [Search] ┐
├ table ▒ sticky header ────────────────────────────────────────────────────────┤
└ 1,240 records                                        ‹ 1 2 3 … 25 › [50 ▾] ───┘
```
Start: Export, Print. End: Close · New. The filter's Search is the solid button. One text box searches code, name and phone; do not make people choose the field first. Opens with a default scope.

## P2 Worklist
P1 plus status tabs with counts between filter and table: `[Waiting 12] [In progress 3] [Done]`. The default filter is today and the user's own place. Row commands (Start, Transfer, Record service) are in the start group and act on the selected row; with no selection they are disabled and say so. Show waiting time as a sortable number. Refreshes by itself without moving the selected row, and shows the update time. Zero counts are quiet.

## P3 Inline catalogue
```
┌ Areas ─────────────────────────── [Filter…] ┐
│ #  Name*              Note           Order  🗑 │ ▒ editable cells
└ 14 rows · 2 unsaved ────────────────────────┘
```
For code tables of up to about 200 rows and 6 columns. New adds a row at the top with focus in its first cell; Save writes all changes. Above that size, or with nested data: P1 + drawer. End: Close · Reload · New · Save. Offer "Active" off instead of delete for a value already in use. Cells: TB-8, TB-10; do not tint the whole column.

## P4 Intake form
```
┌ record header: [scan or search…]  photo · identity fields, 4 columns ──────────┐
├ Visit (form) ──────────┬ Insurance (form) ────────┬║ live side list ───────────┤
│ label  [control]       │ label  [control]         │║ rooms: waiting / capacity │ ▒
├════════ split ═════════┴══════════════════════════┤║ click = choose the room   │
│ Services: [service ▾][room ▾][price]      [+ Add] │║                           │
│ table of lines ▒                      total ──────│║                           │
└───────────────────────────────────────────────────┴───────────────────────────┘
```
End: Close · Delete · Search · New · Save. Starting sizes: header 88 (photo 64), side list 240, at least 3 service rows visible. The required fields, the total and Save are visible at 1366×768 in a normal window; when height runs out, optional fields fold into "More details" first, then the forms scroll inside their panel. The side list helps to decide (which room is free): name, waiting/capacity as numbers, and the word Free, Busy or Full; choosing a full room asks for confirmation. Below 1200px it folds to a strip (LY-6). Fields that do not apply stay in place, disabled. After Save, focus goes to the usual next command; New clears the form and returns to the scan box. When the search finds a likely duplicate, offer "Use the existing record" before creating.

## P5 Record workspace
```
┌ record header: scan · name · age · alerts ─────────────────────────────────────┐
├ [Overview][Orders][History][Results][Other] ───────────────────────────────────┤
├ facts 220 ─────┬ main form, panels stacked ▒ ───────────┬ decision 280 ────────┤
│ measured values│ Reason* / Findings / Assessment        │ owner, date, outcome*│
└────────────────┴────────────────────────────────────────┴──────────────────────┘
```
Left: facts to read. Centre: what the user writes. Right: who, when and the outcome. The header does not scroll. Tabs mark which ones hold data. Without a record: disabled commands, one message in the canvas ("Scan or search to start"), and no empty grey form.

## P6 Document with lines
```
├ no. · type · whose ───┬ payer / payment methods ──────┬ invoice details ───────┤
│ amounts, right-aligned│ method, amount, reference [+] │ company, tax code      │
├ lines table ▒ ────────┴───────────────────────────────┴────────────────────────┤
└ selected 4 of 9 · subtotal · covered · discount ·            To pay 1,250,000 ─┘
```
End group finishes with the money verb: `Close · Delete · Search · New · Collect payment`. The amount to pay is the largest number on the screen and sits beside the lines it adds up. **Documents of quantities** (receipt, stock count, transfer) use the same frame: lines are ordered, counted, difference and note; the summary row counts ("68 of 80 counted, 3 short, 2 damaged") and doubles as the filter; End: `Close · Delete · Search · New · Save draft · Post receipt` (AB-9, AB-10).

Void and refund are start-group commands with a confirmation that names the amount and document. Computed amounts are read-only text, not disabled boxes.

## P7 Review and approve
```
├ items 320 ▒ ───┬ [Summary][Lines] detail, read-only ▒ ─────────────────────────┤
│ time · status  │ whose it is (LY-10), then label–value text; changes marked    │
├ attachments ───┼ comment [………………………………] ───────────────────────────────────────┤
└────────────────┴───────────────────────────────────────────────────────────────┘
```
Start: View results, History (each opens a drawer so the item stays in view). "Attach file" sits in the attachments header. End: `Close · Reject · Undo approval · Approve`. Reject needs a reason; Undo confirms and names the item. The decision moves to the next item and keeps the list position; after the last one, say the queue is empty. Item already decided by someone else: show who and when, reload it, apply nothing. Several at once: checkboxes in the list, the button says how many ("Approve 5"), and the result lists the ones that failed. The detail is text, not a form full of disabled inputs.

## P8 Side by side
Two equal panels with the same fields in the same order and one shared scroll. Name them by role: "Will be removed" and "Will be kept", never "1" and "2". Mark the differing fields, with words or an icon as well as a tint. End: `Close · Merge`. The confirmation repeats both record names and what moves. A swap button sits between the panels.

## P9 Report runner
```
├ reports 280 ▒ ─┬ parameters ────────────────────────┬ output 240 ──────────────┤
│ [filter…] tree │ Period* · Department · …           │ printer, copies, language │
├────────────────┴ preview ▒ (after Run) ─────────────┴──────────────────────────┤
```
Start: Print, Export ▾ (Excel, raw data). End: `Close · Run`. The same white panels and top action bar as every other screen. The last parameters are remembered per report. A run that may take more than a few seconds goes to the background and notifies.

## P10 Resource map
```
├ [Ward ▾] [Room type ▾]   legend = filter: [All 5] [● In use 3] [◐ Cleaning 1] [○ Free 1] ┤
├ tile 180×96 (min 144×72): code · status word + icon · occupant · note ────────────────────────────────┤
```
Fit all places on one screen when they fit at the minimum size, else group by area and scroll; when tiles shrink, drop the note first, then the occupant's second line unless another occupant has a similar name (TB-13), never the code or status. Start: the verbs on the selected place (Assign, Move, Mark as cleaned, Print ▾). End: Close · Reload; the Map/List switch sits with the legend. Assign and Move open a drawer to choose the second object, with their own solid button; dragging is only a shortcut (LY-3, WCAG 2.5.7).

Neutral tile with a coloured status dot or header, not a solid fill; the text keeps 4.5:1. Status word and icon on every tile. The counts and the legend are one control, on top. A tile is a button: click selects, commands are in the action bar. Offer a list view of the same data.

## P11 Task dashboard
Counters (each opens the worklist with that filter) → work by status → the detail list; side column "Needs attention". Every number is a link. Zero is muted. Pad no numbers ("00"). No chart when there is nothing to chart: a one-line message instead of an empty donut.
