# Screen patterns

Wireframes show the canvas under the action bar. `▒` = scrolls. Start group / end group = the action bar. P7 to P10 were each seen on one screen only, and P12 to P14 and the assistant panel are mostly design decisions (see [sources](sources.md)): treat their details as [Inference].

Contents: [P1 Lookup list](#p1-lookup-list) · [P2 Worklist](#p2-worklist) · [P3 Inline catalogue](#p3-inline-catalogue) · [P4 Intake form](#p4-intake-form) · [P5 Record workspace](#p5-record-workspace) · [P6 Document with lines](#p6-document-with-lines) · [P7 Review and approve](#p7-review-and-approve) · [P8 Side by side](#p8-side-by-side) · [P9 Report runner](#p9-report-runner) · [P10 Resource map](#p10-resource-map) · [P11 Task dashboard](#p11-task-dashboard) · [P12 Schedule](#p12-schedule) · [P13 Quick assessment](#p13-quick-assessment) · [P14 Read and sign](#p14-read-and-sign) · [Assistant panel](#assistant-panel)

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
End: `Close · Delete · Search · New · Save`, or ending with the verb that completes the record (`… Save draft · Complete note`). Left: facts to read. Centre: what the user writes. Right: who, when and the outcome. The header does not scroll. Tabs mark which ones hold data. Without a record: disabled commands, one message in the canvas ("Scan or search to start"), and no empty grey form.

## P6 Document with lines
```
├ no. · type · whose ───┬ payer / payment methods ──────┬ invoice details ───────┤
│ amounts, right-aligned│ method, amount, reference [+] │ company, tax code      │
├ lines table ▒ ────────┴───────────────────────────────┴────────────────────────┤
└ selected 4 of 9 · subtotal · covered · discount ·            To pay 1,250,000 ─┘
```
End group finishes with the money verb: `Close · Delete · Search · New · Collect payment`. The amount to pay is the largest number on the screen and sits beside the lines it adds up. **Documents of quantities** (receipt, stock count, transfer) use the same frame: lines are ordered, counted, difference and note; the summary row counts ("68 of 80 counted, 3 short, 2 damaged") and doubles as the filter; End: `Close · Delete · Search · New · Save draft · Post receipt` (AB-9, AB-10).

Lines typed from a scan: the scan sits on the right, 440 or wider and resizable. If the screen also has an assistant, the two share that place with a switch in its header (Scan, Assistant).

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

## P12 Schedule
```
├ [‹][Today][›] 24/12/2026 [Day|Week|Month] [Person ▾]  legend = filter: [Booked 28][In progress 6] [Board|List] ┤
├          06  07  08  09  10 … 19 ────────────────────────────────┬ Selected 280 ───────────────────────────────┤
│ Room 1   [▐ Booked · Lan ][┆ Waiting for approval ┆]             │ whose it is (LY-10), team, time, status     │
│ Room 2        [▐ In progress · Nam ]                             ├ Requests ▒ [Ready 5][Waiting 4][Displaced 1]┤
│ …                      │ now                                     │ name · 2nd identifier · length              │
└──────────────────────────────────────────────────────────────────┴─────────────────────────────────────────────┘
```
Start: the verbs on the selected booking (Move, Extend, Cancel booking), special cases (Emergency), Print ▾. End: `Close · Reload · New`. New is the one word for booking; there is no second "Book" command. No solid button in the bar: each drawer has its own.

**Axes.** One day across many resources, bookings mostly an hour or longer: resources are rows, time runs across, and the whole day fits. Shorter bookings (clinic slots): resources are columns, time runs down, the shortest slot is at least 24px high, and the board opens at the present time. Columns are at least 64px; when they do not fit, the board scrolls sideways with the time axis pinned. Week shows one resource, chosen in the filter: days are columns, time runs down. Month shows a count per day and opens the day. A line marks now. List shows the same data as a table with the same filter.

**A block** has a neutral fill, a status accent, the status icon and word, and whose it is. A narrow one keeps the status icon and the start time, plus "same name" when TB-13 calls for it; its accessible name and Selected carry the rest. Colour means status: booked neutral, in progress info, done positive, late or displaced caution. To follow one person, the Person filter outlines their bookings and dims the others; do not give each person a colour. A request with a time is drawn dashed on the board with the words "Waiting for approval" and holds that time.

**Requests** lists what has no place on the board: Ready (approved, or needs no approval), Waiting (for approval, which is given on a P7 screen), Displaced. Select one, then New, or Enter on a free slot: the drawer opens filled in from it.

**Change.** New, Move and Extend open one drawer: resource, start, length, people. Dragging is a shortcut that opens the same drawer filled in with the old and new time; nothing moves until its solid button (WCAG 2.5.7 needs the way without dragging). The drawer checks every resource and person in the booking, preparation time included, names the clash ("Dr Minh is in Room 3 until 10:30") and offers "Next free time". The server checks again on save. Which clashes block and which only warn is decided by the people who own the schedule; until they decide, all block.

**Knock-on.** Nothing else moves by itself. A booking that slips keeps its place and says so ("Late 10 min" before it starts, "Over by 12 min" once it runs), and so does the one it holds up ("Held up 12 min"). When a change pushes other bookings (Extend, Emergency), the drawer lists each one with a proposed time to accept or edit, or sends it to Requests as "Displaced". The button says it all ("Place emergency, move 2") and saves everything or nothing. A booking in progress is never pushed. Cancel needs a reason, and the booking stays in List.

**Keyboard.** The board is one Tab stop; arrows move between bookings and free slots, Enter on a booking selects it, Enter on a free slot is New with that resource and time. A live update keeps the selection.

## P13 Quick assessment
```
┌ record header: [scan or search…]  name · 2nd identifier · date of birth (age) · alerts     arrived 14:05           ┐
├ Reason and measurements ──────────────────────┬ Decision ──────────────────────┬ Waiting 280 ▒ ────────────────────┤
│ Reason*        [                     ]        │ Suggested: 2 Emergency         │ Assess again: overdue 2           │
│ Consciousness* (Alert)(Voice)(Pain)(None)     │   SpO₂ 88 %, breathing 28      │   name · 2nd id · overdue 6 min   │
│ SpO₂, %*       [88] Low         [Not measured]│ Level* (1)(2)(3)(4)(5) + word  │ Places: waiting / capacity · Free │
│ Blood pressure, mmHg* [120]/[80]              │ Reason if less urgent [   ▾]   │                                   │
│ Pain, 0 to 10* [ ]                            │ Send to* [Area           ▾]    │                                   │
└───────────────────────────────────────────────┴────────────────────────────────┴───────────────────────────────────┘
```
For triage and other decisions made in a minute or two: measurements, a level, a destination. Start: **Critical now** · Unknown person · Assess again · Print ▾. End: `Close · Search · New · Save draft · Send to area`. Everything a decision needs is visible at 1366×768 without scrolling. Focus starts in the scan box and Tab runs down each column.

- **Critical now** sets the most urgent level and its place and sends, in one press, with no required fields; with nobody loaded it creates an unknown person. It never stops to ask: a full place is named in the message instead. The message offers Undo, which takes back the level and the place, until the next person is opened; after that, Assess again corrects it. The record lists what is still missing.
- **Measurements** start empty, with the unit in the label. A small button at the end of each row records "Not measured", which counts as filled in. A pair such as blood pressure is one control with two numbers, each checked on its own. A value outside the usual range gets the word High or Low beside it and no question, because here that is the news; only a likely typing error is asked about, and an impossible one is an error (FM-12). Each set keeps the time it was taken.
- **A short choice** (up to about seven) is a radio group drawn as segments, with no default. A scale shows its number and what its ends mean ("0 none, 10 worst").
- **The suggested level is advice** (FM-14): the person's own choice is never filled in from it. Choosing in the risky direction, here less urgent, asks for a reason; the other way does not.
- **A level is a number and a word.** If the organisation has standard level colours, use them on a small chip only, apart from the status colours in ST-2.
- **Assess again** adds a new set beside the earlier ones, which are text with their time and are not copied into the boxes. A changed level records why. Overdue people come first, in words ("overdue 6 min"); the list updates without taking focus. Opening someone from it uses a new function tab, so the unfinished assessment stays as it is.
- **Unknown person** creates a temporary identity that reads as temporary, sounds and looks unlike the others ("Unknown A-07"), and carries sex, estimated age and a mark to recognise. Identity never holds up sending. It is merged later with P8, keeping every assessment.

Sending can be followed by another assessment, so it needs no confirmation, except an ordinary send to a full place. Afterwards a short message names who went where, the form clears, and focus returns to the scan box for the next one.

## P14 Read and sign
```
├ [To sign 28] [Waiting for others 3] [Returned 2] [Signed today 12] ───────────────────────────────────────────┤
├ documents 320 ▒ ─────────┬ Discharge letter · version 2 · whose it is (LY-10) ────────────────────────────────┤
│ ☑ Discharge letter · 4 p │ Signers: 1 Dr Lan, signed 09:12 → 2 You          Page 3 of 4   [−] 100 % [+]       │
│    name · 2nd identifier ├────────────────────────────────────────────────────────────────────────────────────┤
│ ☐ Prescription · 1 p     │ the document, fitted to the width ▒                                                │
└──────────────────────────┴────────────────────────────────────────────────────────────────────────────────────┘
```
P7 with a document in place of the detail, and a signature in place of Approve. Start: **Mark as read** · Compare versions · History · Print. End: `Close · Reload · Reject · Sign 6 read`.

- **Only read documents can be signed.** Mark as read becomes available when every page has been shown down to its end; it ticks the row and opens the next one. The tick is the only way into a batch: it cannot be set in the list, only removed there. The solid button counts the ticks. With none: disabled, "Read a document first". Page Down scrolls and then goes on to the next page, so the whole path works from the keyboard. The tick shows that the pages were displayed, not that they were understood.
- **Asked for "Sign all"?** Offer "Sign 6 read": one PIN for the batch keeps the time saving. A kind of document that its owners mark "sign alone" (a consent, for example) is ticked and counted like the others, but follows after the batch in its own dialog with its own PIN.
- **One dialog confirms and signs:** each document with its kind, whose it is and version, what the signature means (author, reviewed, approved), "Cannot be undone", and the PIN. The PIN is never stored or logged; a wrong one says how many tries are left and signs nothing. A certificate that is missing or expired disables Sign with that reason before any reading is wasted.
- **What was shown is what is signed.** If the file changed since it was displayed, it is skipped, loses its tick and says "Changed, read again".
- **Results are per document.** Failed ones keep their tick and a reason. No answer: check first, then offer a retry (AB-9). Focus goes to the next unread document.
- **A signed document is read-only** and shows, on screen and on paper, the signer's name, the date and time, and the meaning. A correction is a new version: the old one stays with its signatures, and the new one is signed again by everyone, from the first signer.
- **Signers in order:** the next one sees the document under Waiting for others, with the name it waits for. It can be read there, not ticked. **Reject** acts on the open document, never on the ticked ones; its dialog names it, asks for a reason and returns it to its author.

[Unverified] Whether one PIN may cover a batch, which certificate is needed and what voids an earlier signature depend on the country and the certificate: ask the people responsible before building.

## Assistant panel
```
├ record header ─────────────────────────────────────────────────────────────────┬ Assistant 320 ───────────────┤
│ facts │ Course in hospital*                                     │ decision 44  │ About: name · 2nd identifier │
│       │  typed text…                                            │ "2 required" │ [Summarise] [Draft note]     │
│       │  ┆ AI draft, not checked ┆ text…  [Mark checked] [Undo] │ (folded)     │ answer [source 1] ▒ [Insert] │
│       │ Medicines (never filled by the assistant)               │              │ [Ask a question…      ] [Ask]│
└───────┴─────────────────────────────────────────────────────────┴──────────────┴──────────────────────────────┘
```
Not a screen: a panel added to P5, P6 or P7. On P7 the detail is read-only, so it answers and summarises there and has no Insert. It is not on P14, where people must read the document itself. **Assistant** is a toggle in the start group, only on screens that have a record; no floating chat button, which covers data and puts a command outside the bar (AB-1). The panel pushes the content. While it is open below 1600px, the supporting right panel folds to its strip, which counts the required fields still empty in it (in P7 the list folds; in P6 a scan shares its place and width with the assistant instead); below 1200px the assistant is a drawer. Ask is a quiet button. Draft note writes in the panel, section by section, and each section has its own Insert that names the field it goes to.

One conversation belongs to one record: switching tabs switches the conversation, and a late answer lands only where it was asked. Rules for what it says and writes: [AI-1 to AI-6](rules.md#ai--assistant). Enter asks, Shift+Enter adds a line (KB-6 applies), Stop is always there, and the finished answer is announced once, not word by word. When the service fails, the panel says so, keeps the question, and the form works as before.

**Dictation** is a microphone button at the end of a text field, on or off in words as well as colour. The text arrives in that field as unsaved typing, one Undo removes it, and it stops when the record changes. Voice never runs a command that saves, sends or signs. [Convention]
