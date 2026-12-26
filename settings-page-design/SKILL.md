---
name: settings-page-design
description: Use when designing, restyling or reviewing a settings, preferences or configuration page in a web app or admin console, or when someone says such a page is ugly, empty, too wide, or full of grey help text. Also for deciding where a settings menu, a switch, a Save button or an explanation of a rule belongs.
metadata:
  author: xdev-asia
  version: "1.0.0"
  baseline-date: "2026-12-26"
---

# Settings page design

A settings page asks people to change something they cannot see. **Show what the setting does, and let that picture lead the page.** Tidy rows alone give a page that is correct and still looks unfinished.

Structure and states come from `ui-ux-design`, wording from `vietnamese-ux-writing` for Vietnamese, dense operations screens from `admin-portal-design`. Use them when they are installed.

## 1. Look before drawing

1. Take a picture of the page at 1440 and at the widest window its users have. Write down the longest line in characters, the widest control in pixels, and the share of the window that is empty.
2. List every fact and control on the page. Each one is still there at the end, or your report says where it went.
3. Count the settings pages that share the shell. The look must hold on the plainest of them, not only on this one.

If someone already refused a version as ugly, moving the same boxes will not help. Change the ground, the size of the title, and what leads.

## 2. The frame

One frame for all settings pages; choose it once.

| Part | Do |
|---|---|
| Ground | One solid tint of the brand hue: start at 10% and move it until it reads as that colour and not as grey, with body text still at 4.5:1. It carries the menu directly: no card around the menu, no picture behind it |
| Sheet | One opaque white surface with the title bar and the page, 8–10px from the window, corners 16–18px. It is the only raised thing |
| Title | Once, 24–30px, one line of description under it; search and icon buttons at the end of the same line. Breadcrumb only when the menu does not show where you are |
| Menu | Text at full ink, current item on a white tile with the icon in the accent |
| Sections | Rows with a hairline between them, straight on the sheet; no card inside the sheet. A heading only when the page has two sections or more: with one, the page title is the heading |

On a phone the sheet is the whole window and the menu is a drawer. In dark, the sheet is lighter than the ground and has a 1px border; a shadow is not seen there.

```css
.shell { display: grid; grid-template-columns: 248px minmax(0, 1fr); min-height: 100dvh;
         background: color-mix(in oklab, var(--accent) 10%, var(--ground)); }
.sheet { display: flex; flex-direction: column; margin: 8px 8px 8px 0; border: 1px solid var(--line); border-radius: 16px; background: var(--sheet); overflow: clip; }
.page  { flex: 1; display: grid; container-type: inline-size; padding: 24px 0 0 32px; }   /* the example runs off the end and the bottom */
.cols  { display: grid; gap: 32px; grid-template-rows: auto 1fr; } /* stacked: rows keep their height */
.rows  { max-width: 820px; padding: 0 32px 32px 0; }   /* in line with the title, not centred */
.row   { display: flex; flex-wrap: wrap; gap: 8px 32px; align-items: center; justify-content: space-between; padding: 16px 0; }
.row + .row { border-top: 1px solid var(--line); }
@container (min-width: 960px) { .cols:has(.example) { grid-template: 1fr / minmax(0, 820px) minmax(400px, 1fr); } }
@media (max-width: 767px) { .shell { grid-template-columns: minmax(0, 1fr); background: var(--sheet); } .menu { display: none; /* a drawer */ } .sheet { margin: 0; border: 0; border-radius: 0; } }
```

With `@xdev-asia/ui` this is `AppShell frame="sheet"`, `SettingsLayout` and `FormSection layout="plain"`; check that the installed version has them.

## 3. The example

Fill in this line for each page before drawing it: **"When this setting changes, a person sees ___."**

- **It can be filled in**: draw that thing as live HTML beside the rows, on a panel in the brand colour that runs off the right and bottom edge of the sheet. This is what leads the page.

  | Setting | Example |
  |---|---|
  | an assistant that asks before it acts | a short exchange that ends in its request to confirm |
  | email or push notifications | the message, with a subject line of real length |
  | brand colour, logo, date format | a header, a button and a list row that use it |
  | password or session rules | the sign-in message a person meets |

- **It cannot** (storage, API keys, a time limit nobody sees): no example. Rows at the start of the sheet, in line with the title, and the rest of the sheet stays white. A drawing, an illustration or a second copy of the text does not earn the place. When several pages hold one or two settings each, propose joining them in your report; do not move settings between pages unasked.

Rules for the example:
- A visible caption starts with "Example" ("Ví dụ") and says what it shows, because names and figures in it are invented. Use `example.com` addresses.
- The caption and the example start at the top of the panel; space left over stays below them. On a very wide window give the example a larger size, not a second example.
- Show the hardest moment, not the greeting: the assistant stops and asks; the email reports a failure.
- It is a picture: `inert`, so its buttons take no focus and no click. The rows make sense without it.
- It shows only what the product does today. Check each action in it against the facts from step 1.
- Below 960px of page width it goes under the rows, and the title leads there.

## 4. Rows

- One setting, one row: name and at most two short lines at the start, one control at the end. Text stops at 60 characters or so.
- A control is as wide as its longest value needs, usually 200–320px, never the page. On a phone it drops under its text and the value is not cut.
- A paragraph that lists rules becomes short lists under headings that say who acts: "Asks you first", "Never touches". The example then carries the rest of the explanation.
- Current value beside the choice: "Workspace default" needs "now: model-x" in the hint.
- Never invent an option, a status or a saved time to fill a control. One known option is shown as one option.
- A link to where things are managed sits in the row it belongs to.

## 5. Saving

| Controls on the page | Saving |
|---|---|
| only switches, selects, radio buttons | each applies at once; a switch always means "at once" |
| text, or values that only make sense together | one Save for the section, near it; the choices there are checkboxes, not switches |

One section uses one way. A failed change goes back to its old value and says so beside the control. A person who may see but not change gets disabled controls and one line saying who can change them.

## 6. Check

1. Pictures at 390, 820, 1440 and 1920px, light and dark. Look at them.
2. Shrink to 300px wide: is there one clear first thing to look at? On a page without an example it is the title.
3. Render the plainest settings page in the same frame and look at it beside this one.
4. Contrast of menu text on the ground, and of the caption on the panel at its lightest point.
5. Tab through: no stop inside the example. Nothing from the list in step 1 is missing.

Report: what leads the page, what is invented in the example, which facts moved, what you did not check. [references/sources.md](references/sources.md) lists what was read and which numbers are our own.
