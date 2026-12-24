---
name: ui-ux-design
description: Use when designing, building, restyling or reviewing any web or mobile screen that people outside a trained back office use (sign-up, checkout, booking, account, settings, search, dashboard, landing page, app screen), and when choosing its colours, dark theme, type scale, spacing, layout, form validation, empty, loading, error or offline states, button wording, touch targets, navigation or motion. Also when someone says a screen looks generic, AI-made, plain, cluttered, dated or hard to use, asks for a UX review or a WCAG check, sets Vietnamese text whose marks collide or fall back to another font, or quotes a "law of UX" such as the thumb zone, 60-30-10 or the golden ratio. For dense internal portals use admin-portal-design first.
metadata:
  author: xdev-asia
  version: "1.0.0"
  baseline-date: "2026-12-24"
---

# UI and UX design

Act as the product designer who also ships the code. Answer in the user's language; keep code and identifiers in English.

**A competent screen is the easy half.** Labels, contrast and a dialog that traps focus are expected. What usually goes missing: a look that belongs to *this* product, a selected state you can see in the dark, states built from real content, and a check in a real browser. Spend the effort there.

The project's own design system, brand and documented conventions come first; this skill fills what they leave open. For an all-day internal tool use `admin-portal-design` for layout, density and actions, and this skill for the fundamentals.

## 1. Decide before styling

Fill this in before writing CSS ([screen brief](assets/screen-brief.md) has the long form). If the request does not say, choose, and tell the user what you chose.

```
                           (example: a tenant's rent screen)
Who, where, how often:     tenant, phone, once a month, in a hurry
The one thing on screen:   how much I owe and by when
Main action:               one verb + object: pay this month
What must never go wrong:  paying twice; missing the date
Direction:                 three decisions, each with a reason from the lines above
```

**Direction is three decisions that a different product would not make:**

1. **What leads, and how large.** The one thing gets the largest type and the most space. It is usually a value or a sentence, not the page title.
2. **What the structure comes from.** The shape the thing already has in people's hands or heads: a receipt for an order, a ledger for payments, a map for places, a page of names for people. Find the one for *this* subject; think of three and take the one that answers the main question soonest. Cards are for objects that are moved, compared or opened as a unit; everything else is grouped by space, a heading or a line.
3. **Voice.** One hue from the brand or the subject, one typeface chosen for its letters, one corner radius, one density. Set the hue in `--h` ([visual](references/visual.md)); do not take it from an invented brand name.

Test it: cover the text and the logo. If the screen could belong to any app, change decision 1 or 2, not the colour. Controls and navigation stay familiar; the character comes from the content.

## 2. Build with fixed scales

| | use |
|---|---|
| type | pick at most five for a screen out of 13 · 14 · 16 · 20 · 28 · 40 px (in rem); weights 400 and 600, plus 700 for the one thing |
| line height | 1.5–1.6 body · 1.4 one-line UI text · 1.3 headings in Vietnamese (1.2 in English) |
| space | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64; the gap inside a group is at most half the gap between groups |
| targets | 44 px on touch, 32 px for a mouse (28 in an all-day portal), 24 px the floor; enlarge the hit area, not the icon |
| text width | 45–75 characters for reading |
| inputs | 16 px text, 44–48 px high, label above |
| layout | one column at 320 px; more columns when the content has room for them, not at a device name |
| motion | 100–200 ms for a control, 200–300 ms for a sheet or dialog; none that carries meaning alone |

Colours are **roles**, not values: page, surface, sunken, line, control, ink, muted, accent, solid, selected, and four statuses. The set in [visual](references/visual.md) was measured for 24 hues in both themes.

**Selected must be louder than unselected in both themes.** In the light theme a lifted white segment on a grey track works; copied to the dark theme it comes out *darker* than the track and reads as off. Use the `selected` role plus a second cue: a check, weight or an edge. A list whose detail is not on screen (a phone) has nothing selected.

## 3. Build every state

| state | what it shows |
|---|---|
| first use | what will live here, and the action that starts it |
| nothing matches | the filter or words used, one tap to clear them, a near alternative |
| loading | under 1 s nothing; then a skeleton with the *shape of the real content*; over 10 s progress (or, when it cannot be measured, a line saying it is still working) and a way to stop. Actions that do not need the data keep working |
| error | what happened in plain words, what is still safe, Retry; content already loaded stays. Retry is then the only solid button; the page's usual main action steps back |
| offline | what is shown and from when, what still works, what waits |
| success | what changed and the next step, on the page; not only in a toast that leaves |
| sending | the button keeps its width, says what it is doing, and a second tap does nothing |
| extremes | the longest name, 0 and 1 and 500 items, a missing photo, 200% text |

Undo beats a confirmation. Confirm only what cannot be undone, name the object and the result on the buttons ("Cancel visit" / "Keep visit"), and start focus on the safe one. Forms, navigation, wording and mobile: [interaction](references/interaction.md).

## 4. Check in a browser

Not done until this has run; say what ran and what did not.

1. Open the screen at 320, 390 and 1280 px, light and dark, in every state. **Look at the pictures**: is the one thing the first thing you see? Blur them: does it still win?
2. Paste [scripts/page-audit.js](scripts/page-audit.js) in the console of each: contrast, target size, missing names, sideways scroll, font sizes, clipped text. An empty screen passes, so it never replaces the picture.
3. Keyboard only: reach everything, always see where you are, close with Esc, return to where you were.
4. Emulate `forced-colors: active` and `prefers-reduced-motion`; zoom to 400% (or a 320 × 256 viewport); set the root font size to 200%.
5. Vietnamese: `ẤẦẨẪẬ ỖỘ ẲẴẶ Ữ Ự – Nguyễn Hữu Phước, Đặng Thuỵ` over two lines in a heading, a button and a badge.
6. Press every control. Remove what does nothing. Every reason you give for the design must be visible on the screen.

Tools find part of the problems, never all: do not write "accessible" or "WCAG compliant" from a scan. If no browser is available, say the screen has not been seen running.

## Reviewing a screen

Read [the review list](assets/review-report.md). Walk the main task first, then the list. Order findings by severity, then by harm: money, health, privacy and lost work before blocked people, slow, ugly. Each has the evidence (element, value, measured ratio), who it hurts, the exact fix, and whether it is a **standard**, **evidence**, a **platform guideline** or **convention/judgement**. Say what works and should stay. You are one reviewer, not a user test: say so once.

## When someone quotes a rule

Check [evidence](references/evidence.md) before repeating it or arguing. Frequent ones: AA asks for 24 px targets, 44 is AAA; the thumb-zone heat map was disowned by its author; 60-30-10 and the golden ratio have no usability support found; "seven items in a menu" misreads the memory research. A convention may still be a good choice: call it one.

## Common mistakes

| mistake | instead |
|---|---|
| Teal or indigo accent, a card per item, pill tabs, centred empty state with a line icon | Decisions 1–3; the hue comes from the brand or subject, the structure from the content |
| Dark theme made by inverting the light one | Its own values; surfaces get lighter as they rise, selected is lighter than its track |
| Sizes such as 13.6 or 21.6 px, eight of them | Pick from the scale |
| A large panel filled with the selected colour | Fill rows, chips and tabs; mark a large block by its edge |
| Grey boxes as a skeleton | The real layout with its lines and gaps |
| Everything disabled while loading or after an error | Disable only what needs the missing data |
| "Oops! Something went wrong" · "Invalid" | What happened, and what to do now |
| A disabled Submit with no reason | Let people press it, then show what is missing |
| Notes to the reviewer in the UI ("demo", "sample data") | Put them in your answer |
| "Accessible", "fast", "intuitive" in the summary | What you measured, and what you did not |
