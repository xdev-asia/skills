---
name: data-charts
description: Use when building, choosing, fixing or reviewing charts, graphs, dashboards, KPI tiles, sparklines or printed reports in a web product, in any chart library or plain SVG. Also when chart labels collide or vanish on a phone, one value dwarfs the rest, the last month is unfinished, data has gaps or zeros, too many series share one chart, colours fail for colour-blind readers or in black and white, a chart refreshes live, or numbers must read correctly in Vietnamese.
metadata:
  author: xdev-asia
  version: "1.0.0"
  baseline-date: "2026-12-25"
---

# Data charts

A chart answers one question. **Write the answer as a sentence that code computes, draw the least that proves it, and test it with the data you do not have yet.**

Most charts are right for the sample and wrong next month: the headline was typed by hand, the label fell off at 320 px, the new value broke the scale, nobody printed it. Those are the four places to spend care.

Page structure, colour roles and states come from `ui-ux-design`; dense portals from `admin-portal-design`. If your environment has its own chart skill or library rules, use them for the drawing and this one for the checks.

## 1. One line per chart, before drawing

| Question | Answer now (computed) | Form | Unit, period, as of | Compared with | Not known |
|---|---|---|---|---|---|

- No question, no chart. A single value is a number with its comparison named, not a gauge.
- Exact values wanted: a table. Shape or comparison wanted: a chart. Both: both.
- Two sources that should agree and do not (parts against the total): compute the check, show the difference and ask. The warning must also fire when one side is zero or missing: that is when it matters most.

## 2. Form

| Question | Draw | Not |
|---|---|---|
| how it moved over time | line; columns for amounts per period, up to about 30 | joined lines between categories |
| which is larger | bars from zero, sorted by value | a pie to compare parts |
| what share is this one | bar on a 100% track, or a pie of two or three | exploded or 3D pies |
| what changed | bars left and right of zero, sorted by change | two pies side by side |
| two measures together | two panels, one time axis | two y axes: both scales are arbitrary, so crossings mean nothing |
| many series | grey lines with one or two named, or panels on one scale, twelve at most, then a sorted table with sparklines | a rainbow and a legend |
| how sure | dot with a range, or a band, saying what the range covers | error bars on bars |
| against a limit | the limit drawn and named on the same scale | red and green alone |

More cases and why: [references/forms.md](references/forms.md).

## 3. The sentence is code

Headline, comparison and warnings come from the same data as the marks, with a branch for: normal · nearly equal · reason recorded · no earlier period · earlier value zero or negative (no percentage) · all zero · one point · latest period unfinished · missing neighbour · nothing. When several apply, the one that makes the others untrustworthy leads: no data, then sources that disagree, then a recorded reason, then the comparison; the rest become notes. When you deliver a page with typed sentences, it is a picture of today: say so.

An unfinished period is drawn differently, labelled "to 9 Dec", left out of the headline, and compared only with the same number of days. A projection for the whole month names its assumption ("at this month's daily pace") and is drawn as an outline, not as a bar.

## 4. Hard data

- **Missing is not zero**, and a row that is not in the file is missing too: build the list of periods yourself and look each one up. Leave a gap that says why. Zero is drawn as zero, and a value of zero is still a value. A closed day is a third thing. **A reason that comes with the data is always shown**, in its own words if you have no translation; never replace it with a guess such as "check the meter".
- **One value dwarfs the rest.** Keep the scale true and print every value; if the small ones matter, give them their own panel with its own named scale, or use a table. **Never shorten or break a bar**: a drawn break did not stop people misjudging the difference.
- **Percentages are parts of a whole only if the data says so**, not because they add up to about 100. Parts that do not add up (106%): show the total and ask.
- **Long names** wrap or go above the bar. Never "…" on the only copy of a name.
- **Points in the thousands**: draw the lowest and highest value per pixel, so that a three-minute spike survives.

## 5. Labels when it is narrow

Measure text; do not guess by width of the screen. Then drop in this order: every second tick, other ticks, values of ordinary marks. **Notes ("unfinished", "no data", "limit") are never dropped or cut, and each names its own period**, because the tick above it may be gone. When values no longer fit over their marks, drop them all except the one in the headline, and add an axis with three or four lines.

[assets/example.html](assets/example.html) does steps 3 to 7 in one file: computed sentence, unit, fitting, notes, gap, negative values, table, dark, print.

## 6. Colour

Grey for context and **one** colour for what the sentence is about. Need series colours: four, in this order, same hue in both themes, labelled on the chart.

```css
:root{color-scheme:light dark;                 /* light, dark; checked on white, #f1f4f9, and #17191f, #22252c */
 --s1:light-dark(#2841b9,#5b81fe); --s2:light-dark(#9c470d,#f49665); --s3:light-dark(#339798,#00f5f8); --s4:light-dark(#610257,#af578a);
 --context:light-dark(#8a93a6,#646e82)}
```

The four keep at least 3:1 against those grounds (grey is 2.8:1 on the light tint and 3.0:1 on the dark one, so its values are also printed), stay apart in simulated colour blindness and print as four greys. Good and bad also differ by sign, position or word. How they were found, sequential and diverging scales: [references/drawing.md](references/drawing.md).

## 7. Readers who cannot see or touch it

- The sentence is visible text. The SVG has `role="img"` and a name; a table of the same numbers opens beside it.
- Nothing important lives only in a tooltip. The touch target is the whole column of the plot, not the dot.
- **Paper**: print in grey, redrawn at paper width, tables open unless every value is already on the marks, no empty half pages, page controls gone. Print to PDF and look at it.
- **Live**: show the time of the last reading, say when it is stale, offer pause or a slower rate, never move focus or the scale under a reader. Details: [references/drawing.md](references/drawing.md).

## 8. Numbers in the reader's language

One function decides the unit for axis, labels, sentence and table; the same decimals throughout. In Vietnamese: `1.250.000`, `37,5`, "1,25 tỷ đồng". `Intl` short compact form writes tỷ as **T**, which reads as trillion in English: use the long form or put "tỷ đồng" in the subtitle. Group by the business's own day and time zone, weeks from Monday. [references/numbers.md](references/numbers.md).

## 9. Check

1. **Run it with data it has not seen**: one point, all zero, negative, a gap, a value 20 times larger, 14 series, a 45-letter name, an unfinished period, empty, error.
2. Look at pictures at 280 to 320 px, full width, both themes, and at the printed PDF in grey.
3. Paste [scripts/chart-audit.js](scripts/chart-audit.js) in the console at each width: text contrast, size, overlaps and cut labels inside SVG, marks under 3:1, colours that print alike, missing name or table, `NaN`. It looks for the table inside the `<figure>` or through `aria-details`, and does not see bars made of HTML or canvas. It cannot judge the form, the scale or a false claim.
4. Cover the title. Does the drawing alone lead to the same sentence?

Report in the reader's language: each question with its answer, what the data cannot say, what is typed and not computed, and what you did not check. Popular rules that do not hold up are in [references/evidence.md](references/evidence.md).
