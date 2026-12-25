---
name: interface-motion
description: Use when adding, fixing, reviewing or removing animation in a web interface, such as menus, dialogs, side panels, sheets, accordions, tabs, toasts, lists that gain, lose or reorder rows, numbers that change, live boards, swipe, drag and reorder, page transitions, loading, scroll scenes on a product page. Also when a screen "jumps", "feels jerky", "feels cheap" or "feels slow", when the owner asks to make it smooth or lively, when a click is ignored until an animation ends, or when reduced motion has to be honoured.
metadata:
  author: xdev-asia
  version: "1.0.0"
  baseline-date: "2026-12-25"
---

# Interface motion

Motion answers one question: **what just changed, and where did it go?** If nobody would ask, it changes at once.

"Jerky" is seldom a lack of animation. Look for it in this order: a list or page that shifts without being asked, a click that waits, a box that starts again from zero when it is interrupted, slow work on the main thread. Fix those before adding anything.

Colour, layout and states come from `ui-ux-design`; a portal used all day keeps its motion rules from `admin-portal-design` (200 ms or less, no entrances). Everything here is for the web platform; the numbers also suit native apps.

## 1. One line per moment, before code

| Moment | How often per person per day | The question it answers | What moves, from where | ms in / out | With reduced motion |
|---|---|---|---|---|---|

Fill it for every moment that moves **and** write the list of moments that do not. The second column decides:

| How often | Motion |
|---|---|
| opened from the keyboard, or many times an hour (command box, table tabs, context menu, row selection) | none |
| several times a day (menu, dialog, side panel, toast) | short, from the thing that opened it |
| rarely, once (first run, finished, product page) | may take longer and have character, once |

Then read the list as a whole: things that move at the same moment share one start and one length. Two boxes may move at once; five are noise.

## 2. Numbers

| What | In | Out |
|---|---|---|
| press, toggle, colour | 100 ms | 100 |
| menu, tooltip | 150 | 105 |
| content of a tab, a changed view | the old one goes at once, the new one fades in for 150 | |
| dialog, side panel, toast, accordion | 240 | 170 |
| rows that change place, whatever the reason | 240 | |
| something crossing most of a large screen | 300 to 400 | 200 to 280 |
| a mark that says "this is new" | at once | fades over 1500 |

Arriving: `cubic-bezier(.2,.8,.2,1)`. Leaving, and moving from one place to another: `cubic-bezier(.4,0,.2,1)`; the arriving curve covers a third of the way in its first frame, so a panel that leaves with it seems to vanish. Travel is short: 6 to 16 px for a menu or dialog, the full width only for a panel fixed to an edge. No bounce on work screens. The ranges come from published guidance and practice, not from a test that found them best ([references/evidence.md](references/evidence.md)).

## 3. It can turn round at any moment

People close a menu while it opens. Test that, not the finished state.

- **The state changes on the click.** Data, focus and `aria-expanded` first; the motion only shows it. No `isAnimating`, no disabled trigger, no `await` of an animation before saving, removing or inserting.
- Anything that opens is **two states and a CSS transition**, which turns round from where it is. `@keyframes` start from their first frame, so they are only for what cannot be reversed.
- While it leaves, it takes no clicks (`pointer-events: none`), the backdrop too.
- A list that changes: measure where rows are **now**, change the DOM, move them home together (`relayout()` in the example). A removed row is gone at once: the rows that close up explain it. Never animate `height` or `top` of rows one by one.
- A finger decides the place while it is down; after that a spring starts from the finger's speed.

[assets/example.html](assets/example.html) has all of it in one file, no libraries: tokens, menu, dialog, side panel, accordion, toast with undo, list, changed number, rows that arrive by themselves, sheet that follows the finger. Copy the behaviour, not the look; or use the project's motion library the same way.

**Exits differ by browser.** Closing a native `<dialog>` or popover with `transition: display allow-discrete` was animated in Chrome 159, but it vanished at once in Firefox 149, and Safari 27 switched it off. That is a fine fallback: arriving explains, leaving only tidies up. If leaving must be seen in every browser, keep it open with a class such as `going`, and close it when the motion ends, as the sheet in the example does. View transitions and scroll timelines: check support for the browsers you promise.

## 4. Things that change by themselves

1. **Nothing moves under a finger, a pointer about to click, an open sheet or a reader who has scrolled.** Hold the change, count it ("3 đơn mới") and let the person bring it in. This is the fault most often left behind after a "make it smooth" job: put a pointer on a row and wait for the next arrival.
2. The new value stands there at once, and its ground fades for about 1.5 s. Do not count up: every number on the way is false.
3. Several changes at once go into one batch: one move, then marks on what changed. At a distance, one line of text says it ("Bàn 24 mới vào").
4. The mark says what kind of change in words or shape, not only by colour.
5. Offer pause. Anything that moves or updates by itself for more than five seconds beside other content needs a way to stop it (WCAG 2.2.2).

More: [references/live.md](references/live.md). Swipe, drag, reorder, with thresholds: [references/gestures.md](references/gestures.md).

## 5. A page that should feel alive

One scene shows the product doing its work, driven by something real (the level falls, the route fills); the rest of the page stands still. Everything is already there in its final state without script, without scrolling and on paper: motion only retells it. No hijacked scrolling, no parallax, no block after block sliding in. A pinned scene costs at most one extra screen of scrolling. [references/pages.md](references/pages.md).

## 6. Reduced motion

Not "everything off". Travel, zoom, parallax, bounce, smooth scrolling and autoplay go; a fade of 120 ms or less, colour changes and following the finger stay. Write distances as `calc(16px * var(--go))` and set `--go` to 0, so no rule is forgotten. Repeat every check in this mode: a class that waits for `transitionend` now waits for ever.

## 7. Check by measuring

Screenshots show the end, so they pass every broken animation. Paste [scripts/motion-check.js](scripts/motion-check.js) in the console, or load it from your browser tool:

```js
motion.rules()                                          // transition: all, layout properties, over 500 ms, endless
await motion.flip("#open", "#panel", "#panel .close")   // closes at 30% and 70%: jumps, ignored clicks, last click wins
motion.start(); /* use the page */ motion.stop()        // what moved, jumped, shifted, stalled
```

`flip()` is for boxes that open. For a list, start the recording, act twice within 100 ms, stop.

Run each again with reduced motion on. A `fix` line is a defect or needs a reason; `look` needs your eyes. When a number surprises you, run it three times and on a page you know is right: a busy machine drops frames. The script cannot judge whether a motion is needed, or how it feels: slow it to 10% in the browser's animation panel, and try touch on a real phone.

Then use the page fast and badly: double click, Escape half way, five toggles, scroll while a row arrives, undo during the exit, 200% text.

Report in the reader's language: the table from step 1, what you took out, which browsers and modes you measured, and what needs a real device.
