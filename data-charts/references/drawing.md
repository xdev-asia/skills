# Drawing, colour, screen reader, paper, live

## Axis and marks
- Three to six grid lines, fewer on a phone, thin and pale. The zero line is stronger.
- Label on the mark or at the end of the line. A legend, if it must be, follows the order seen on the chart.
- Same width-to-height ratio for charts meant to be compared.
- Bars 60 to 75% of the step. Lines 2 px or more. Text 12 px or larger **after** scaling: an SVG with a fixed `viewBox` shrinks its text, so draw to the real width with a `ResizeObserver`.
- **A limit line** carries its name where no mark reaches it: above the shortest marks, or outside the plot. **Last year** beside this year: a short line across each column, or a paler column; one of the two, explained once.
- Do not smooth: a curve invents peaks between points.

## Series colours
Found by a search over OKLCH: 3.1:1 or more against two grounds per theme, then the largest smallest distance between any pair as seen normally and in simulated protanopia, deuteranopia and tritanopia (full severity, matrices as commonly published, recalled and not checked against the paper), with lightness steps of at least 0.05 for grey printing. Smallest OKLab distance: 0.165 light, 0.186 dark. A simulation is not a test with people. A brand colour may replace `--s1`; check the set again.

- **Ordered values**: one hue, lightness steps in one direction, both ends labelled in words. On dark grounds readers do not agree whether light or dark means more, so the scale is always shown.
- **Diverging**: only when the middle means something (zero, target). Two hues, pale middle.
- **Not a rainbow**: it has no order, and in one study of heart scans readers found fewer problem areas with it.
- Hatching, dashes and shapes carry the difference on paper and for colour-blind readers; three patterns are enough.

## Contrast
WCAG 1.4.11 asks 3:1 for the parts **needed to understand** the chart. Context marks and grid lines may be paler when the values are also printed or in a table opened from the page. Text on or beside marks follows the text rule, 4.5:1.

## Screen reader and keyboard
- `<svg role="img" aria-label="…">` with the sentence and where the table is. Decorative sparkline beside its number: `aria-hidden="true"`.
- Describe the trend and the extremes, not "a blue bar chart". `aria-describedby` flattens a table to a string: never point it at one.
- There is no standard keyboard pattern for charts. If points can be explored: one tab stop, arrows between points, Escape closes, the value is read out.
- Tooltips on hover also open on focus, can be hovered themselves and close with Escape (WCAG 1.4.13).

## Paper
```css
@media print{
  :root{color-scheme:light}
  figure{break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  details::details-content{content-visibility:visible;height:auto}   /* closed tables print */
  summary,button,.controls{display:none}
}
```
`light-dark()` follows `color-scheme`; a theme set by a class needs its own print rule. `::details-content` is recent: where it is missing, open the details in `beforeprint`. A `ResizeObserver` may not run before printing, and a chart drawn for a phone is blown up on A4: redraw at the paper's width in `beforeprint`, back in `afterprint`, with `viewBox` and `width:100%` as the fallback. A table whose numbers are already all printed on the marks can stay closed; count the pages either way.

## Live
- Refresh no faster than the data changes or the person can act.
- Auto-updating content beside other content needs a way to pause, hide or slow it (WCAG 2.2.2, level A), with no five-second allowance.
- Print the time of the newest reading. After two missed readings say it is old, keep the last values, mark them.
- Changed numbers are replaced in place, without animation. Announce a new problem once, politely; not every tick.
- Keep the scale still while someone reads. When a value leaves it, extend in one step and say so.
- History on one screen: minimum and maximum per pixel column, plus a colour for columns beyond the limit, at least 3 px wide.
