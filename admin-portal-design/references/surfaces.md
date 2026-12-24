# Surfaces and background colour

Contents: [Decide first](#decide-first) · [Values](#values) · [Rules](#rules) · [Row states](#row-states) · [When someone asks for another background](#when-someone-asks-for-another-background) · [Check](#check)

Sources and how much of each was read: [sources.md](sources.md#surfaces-and-colour-read-on-the-baseline-date).

## Decide first

| question | answer |
|---|---|
| Light or dark as the default? | **Light.** Dark is a setting of the user, with its own values, never the light theme inverted |
| Grey or white canvas? | **Chosen once for the app, never per screen.** Grey, because portal screens hold several panels side by side; a single document is one panel on the same grey. White only for an app where nearly every screen is one list or one document |
| How many levels? | canvas → panel → one inset level (table head, disabled fill, side tint). In light the inset tone is the canvas tone again; in dark it is a third tone. Menus and dialogs float above. A panel inside a panel is a heading and a line, not a fourth tone |
| What separates a panel from the canvas? | the tone **and** a 1px line, in both themes. Shadow only on what floats |
| Where does colour that means "where am I" go? | in the frame (top bar, a chip beside the name), always with the word; never in the canvas |

## Values

Use these unless the project has its own set. All pairs were computed with the WCAG formula.

| role | light | dark | holds |
|---|---|---|---|
| canvas | `#e6ebf1` | `#0d1419` | panel to canvas 1.20 / 1.16 |
| panel, field | `#ffffff` | `#18232b` | |
| inset: table head, disabled fill | `#e6ebf1` | `#25323c` | muted text 5.26 / 5.41 |
| subtle, row hover | `#f3f6f9` | `#1f2b34` | muted text 5.81 / 5.95 |
| row selected | `#e3f2f5` | `#17363f` | muted text 5.49 / 5.29 |
| line (panel edge, divider) | `#d5dde7` | `#31404b` | 1.37 / 1.50 on the panel: decoration, not a control edge |
| line-strong (control border) | `#75869c` | `#6b7c8c` | 3.72 / 3.72 on the panel |
| ink | `#1b2738` | `#e6edf3` | 15.07 / 13.52 |
| muted | `#526176` | `#9aa8b6` | 6.31 / 6.58 |
| accent as text or mark | `#0b7285` | `#4fb8cc` | 5.59 / 6.89 |
| solid button, white text on it | `#0b7285` | `#0c8097` | 5.59 / 4.62 |
| required and empty (always with `*`) | `#fff6e5` | `#2b2416` | muted text 5.88 / 6.33 |
| dark top bar, white text | `#0b3a4a` | `#0b3a4a`, or the panel tone | 12.22 |
| test system's top bar, white text | `#6b2d8f` | `#6b2d8f` | 8.76 |
| negative: text on tint | `#a61b1b` on `#fdecec` | `#ffb4ab` on `#43201f` | 6.58 / 8.44 |
| caution | `#7a4a00` on `#fff1d6` | `#f5c56b` on `#3a2c12` | 6.70 / 8.45 |
| positive | `#14653a` on `#e4f5ea` | `#8fdcae` on `#16352a` | 6.28 / 8.26 |
| info | `#0b5a78` on `#e3f2f8` | `#8fd0ea` on `#15323f` | 6.67 / 7.94 |

A lighter canvas is as good a choice: `#edf1f5`, `#f0f4f5` or `#f4f4f4`. Most large systems use CIE lightness 93 to 97 in light, and in dark a panel 4 to 8 lightness points above a near-black canvas. `#e6ebf1` (92.8) is at the dark end of that and passes with little to spare; do not go darker. Check every text and border colour on the **canvas**, not only on white. A muted grey such as `#6b7280` passes on white (4.83) and fails on `#f5f5f5` (4.43).

## Rules

- **SF-1 — The panel edge is a 1px line plus the tone.** Between canvas and panel the step is only 1.03 to 1.20 in light and 1.04 to 1.36 in dark in the systems compared, so the tone alone is weak. WCAG does not ask for 3:1 there as long as headings and spacing show the group; a field border does need 3:1. *Check:* take the background colours away; every group is still visible. [Convention]
- **SF-2 — The working ground is neutral, or a grey with a slight tint, and the same everywhere.** *Why:* strong or tinted grounds use up the colours that status needs. FAA-HF-STD-010A asks for achromatic grounds; NIST GCR 15-996 for no saturated ones.
- **SF-3 — Strong colour is for what needs action.** Ordinary states are a muted tint or a dot with the word. The red of a problem is never also the red of something normal ("closed", "off", a brand button). *Why:* in the one independent test that varied colour, more alarms were missed when ordinary status was red and green (10 operators; the difference was not clearly significant).
- **SF-4 — Status text is dark on a pale tint, with an icon and the word.** Mid greens and ambers fail as text even on white (`#16a34a` 3.3, `#d97706` 3.2). Pale red and pale green look alike to people with red-green colour blindness, so the word carries the meaning.
- **SF-5 — The test system does not look like the live one:** another top-bar colour, the word TEST in the bar, in the page title and on every print, set by the server and not by a user setting. Example: `#6b2d8f` with white text, 8.76. *Why:* SAFER 2025, System Management 2.2. No measurement shows how much a colour alone helps, so the word is not optional. The live bar never changes colour for another reason.
- **SF-6 — Department, branch or role is a name in the top bar.** A chip of colour (8px) beside it is allowed; a coloured canvas or header per department is not.
- **SF-7 — The top bar and the rail take one treatment for the whole app:** the panel tone with a 1px line, or one dark or tinted frame. Both are current practice in large systems, and no source shows one works better. Dark frame: text and icons at 4.5:1, and the current item marked by more than a slightly lighter fill.
- **SF-8 — Dark theme: surfaces get lighter as they rise,** because shadows hardly show. The canvas is a near-black, not `#000`. Status, accent, required tint and charts get their own dark values. Pictures and scans keep a neutral ground of their own.
- **SF-9 — Everything still works when the system takes the colours (forced colours, Windows contrast themes).** Fills and shadows go, borders stay. So the selected tab, the current rail item, the selected row, the solid button and the read-only field each have a mark that is not a fill. *Check:* DevTools → Rendering → `forced-colors: active`, then a real contrast theme. *Why:* CSS Color Adjustment; WCAG 1.4.1 for the marks.

```css
:root {
  color-scheme: light;
  --canvas: #e6ebf1; --panel: #fff; --inset: #e6ebf1; --hover: #f3f6f9; --selected: #e3f2f5;
  --line: #d5dde7; --line-strong: #75869c; --ink: #1b2738; --muted: #526176; --accent: #0b7285; --solid: #0b7285;
}
:root[data-theme="dark"] {
  color-scheme: dark;
  --canvas: #0d1419; --panel: #18232b; --inset: #25323c; --hover: #1f2b34; --selected: #17363f;
  --line: #31404b; --line-strong: #6b7c8c; --ink: #e6edf3; --muted: #9aa8b6; --accent: #4fb8cc; --solid: #0c8097;
}
.panel { border: 1px solid var(--line); background: var(--panel); }
tbody tr:hover { background: var(--hover); }
tbody tr[aria-selected="true"] { background: var(--selected); }
[role="tab"][aria-selected="true"] { box-shadow: inset 0 -2px var(--accent); }
nav [aria-current]:not([aria-current="false"]), tr[aria-selected="true"] > :first-child { box-shadow: inset 3px 0 var(--accent); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }      /* an outline, not a shadow: it stays in forced colours */
.dot { fill: currentColor; }                                                    /* an SVG or a character, not a background */
@media (forced-colors: active) {
  [role="tab"][aria-selected="true"] { border-block-end: 3px solid Highlight; }  /* selection is an edge, focus is a ring */
  nav [aria-current]:not([aria-current="false"]), tr[aria-selected="true"] > :first-child { border-inline-start: 3px solid Highlight; }
  .btn { border: 1px solid ButtonBorder; }
  .btn-solid { forced-color-adjust: none; border-color: Highlight; background: Highlight; color: HighlightText; }
  .field input[readonly] { border-color: Canvas; }                               /* a transparent border turns into a visible box here */
}
```

## Row states

Each state has its own channel, so one row can carry all of them.

| state | look |
|---|---|
| hover | subtle fill |
| selected | selected fill, a 3px accent bar at the start edge, the checkbox, `aria-selected` |
| selected and hovered | stays selected |
| keyboard focus | a 2px ring inside the row |
| unread or new | name at weight 600 and an 8px dot, with "Unread" for screen readers |
| warning | icon and word in the status column; the row is not tinted |
| look-alike name | the words "Same name" beside it (TB-13) |

Rows are separated by 1px lines. Many people like stripes, but the tests show little or no gain in speed and a mixed one in accuracy; they conflict with hover and selected fills, so a table with selectable rows has none. [Convention]

## When someone asks for another background

Say once what is known, offer what helps, and let them decide.

| the request | what is known | offer |
|---|---|---|
| "White hurts the eyes, make it grey" | No study compared `#fff` with greys as light as `#f0f0f0`. `#f5f5f5` gives off about 9% less light than white; the brightness button changes far more | screen brightness matched to paper in the room's light, no reflections (German rule ASR A6 and ISO 9241-303: 100–150 cd/m² at about 500 lx); a dark theme as an option |
| "Green or yellow protects the eyes" | The studies disagree: in one, 40 students on pale green had wider pupils and were no faster or more accurate, and the light level was not reported; in another, 341 people read better on warm grounds than on green or blue (abstract read; its exact tints are not known here) | keep the neutral ground; a tint also takes away from green and amber as status. If they still want it: only a trace of the hue in the canvas grey (`#e8ede9`), panels stay white, contrast checked again, and nobody calls it eye protection |
| "Dark mode is healthier" | Dark text on light reads better in most tests, most of all for small text. Reported eye strain mostly does not differ. Some people with cloudy lenses read better on dark | light as the default, dark as a choice; dark rooms (below about 200 lx: radiology, night control rooms) may start in dark |
| "A grey control-room screen makes people five times better" | That test changed the whole interface, not the grey | SF-3 |

Never write that a background colour prevents eye strain or raises output: no source here shows it.

## Check

1. Read the computed colour of canvas, panel, line, field border, muted text and accent on **both** grounds, in both themes. Text 4.5:1 (aim for 6:1 on values people act on, as NIST GCR 15-996 asks), control borders 3:1.
2. Count the background tones on one screen: more than three behind content is a finding.
3. Remove the fills (SF-1), force the colours (SF-9), look at a grey-scale screenshot (SF-4).
4. Put a selected, a hovered, an unread and a warning row side by side.
5. Look at it on the cheapest monitor in the building. Pale greys may vanish there; this has not been measured, so look.
