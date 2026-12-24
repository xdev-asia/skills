# Visual: colour, type, space

## Roles and values

One neutral family and one accent share a hue, `--h`. Lightness does the work, so changing `--h` changes the character and keeps the contrast.

```css
:root {
  color-scheme: light dark;
  --h: HUE;      /* no default on purpose: a number from 0 to 360, from the brand or the subject. Until it is set, no colour works */
  --page: oklch(.97 .006 var(--h));       --surface: #fff;
  --sunken: oklch(.94 .01 var(--h));      --line: oklch(.87 .012 var(--h));      /* decoration, not a control */
  --control: oklch(.60 .02 var(--h));     /* the border of an input, a checkbox, an outlined button */
  --ink: oklch(.25 .02 var(--h));         --muted: oklch(.48 .02 var(--h));
  --accent: oklch(.48 .11 var(--h));      --solid: oklch(.48 .11 var(--h));      /* text and icons · a fill under white text */
  --selected: oklch(.93 .035 var(--h));   --focus: var(--accent);
  --danger: oklch(.46 .12 27);   --danger-bg: oklch(.95 .03 27);
  --warning: oklch(.46 .12 75);  --warning-bg: oklch(.95 .03 75);
  --success: oklch(.46 .12 150); --success-bg: oklch(.95 .03 150);
  --info: oklch(.46 .12 250);    --info-bg: oklch(.95 .03 250);
}
@media (prefers-color-scheme: dark) {
  :root {
    --page: oklch(.17 .012 var(--h));     --surface: oklch(.22 .014 var(--h));
    --sunken: oklch(.27 .014 var(--h));   --line: oklch(.36 .016 var(--h));
    --control: oklch(.62 .02 var(--h));
    --ink: oklch(.94 .008 var(--h));      --muted: oklch(.75 .014 var(--h));
    --accent: oklch(.80 .10 var(--h));    --solid: oklch(.50 .11 var(--h));
    --selected: oklch(.36 .055 var(--h));
    --danger: oklch(.84 .09 27);   --danger-bg: oklch(.30 .045 27);
    --warning: oklch(.84 .09 75);  --warning-bg: oklch(.30 .045 75);
    --success: oklch(.84 .09 150); --success-bg: oklch(.30 .045 150);
    --info: oklch(.84 .09 250);    --info-bg: oklch(.30 .045 250);
  }
}
```

Lowest WCAG ratio over 24 hues (0–345 in steps of 15), calculated in sRGB with clipping:

| pair | light | dark |
|---|---|---|
| ink on page, surface, sunken, selected | 12.9 | 8.9 |
| muted on the same four | 5.29 | 4.79 |
| accent on the same four | 4.87 | 5.71 |
| white on `solid` | 5.91 | 5.44 |
| `control` on page, surface, sunken | 3.28 | 4.09 |
| status text on its tint | 5.88 | 8.15 |

- Change a lightness or raise a chroma and the table no longer holds: measure again. Some hues (about 75–105 and 165–225) are clipped at this chroma on an sRGB screen; the ratios include that.
- A fixed brand colour goes in `--solid` and `--accent` as it is. If white on it is below 4.5:1, use dark text on it, or darken it for text only; do not change the logo.
- Yellow, lime and orange brands: fill with the bright colour under dark text, and take links and icons from the darker accent.
- `line` separates groups and is not enough for an input; an input uses `control`.
- Keep `--h` about 30 away from the status hues in use (danger 27, warning 75, success 150, info 250), or an ordinary button reads as a warning. When the brand is red, a danger button is outlined with an icon and a full verb, never a second solid red.
- Accent marks what can be pressed and what is selected. If headings, icons and decoration are accent too, nothing is.
- Status is colour **and** a word or an icon. Danger is only for danger.
- The surface is lighter than the page in both themes. In dark, depth is lightness, not shadow.
- A user's own theme switch needs both blocks under a `data-theme` attribute as well.

## Selected, hover, focus

```css
.segmented { background: var(--sunken); }
.segmented :is([aria-selected="true"], [aria-current="page"]), .chip:is([aria-pressed="true"], :has(:checked)) { background: var(--selected); color: var(--ink); font-weight: 600; box-shadow: inset 0 0 0 1.5px var(--accent); }
@media (hover: hover) { .row:hover { background: var(--sunken); } }
:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
:root { accent-color: var(--accent); }                  /* native checkbox, radio, range */
@media (forced-colors: active) {                       /* fills and shadows are removed here */
  [aria-selected="true"], [aria-pressed="true"], [aria-current]:not([aria-current="false"]), .chip:has(:checked) { outline: 2px solid Highlight; outline-offset: -2px; }
  button, .button, .card, .badge { border: 1px solid; }
  .button-solid { forced-color-adjust: none; background: Highlight; color: HighlightText; border-color: Highlight; }
  :focus-visible { outline: 3px solid CanvasText; }
}
@media (prefers-reduced-motion: reduce) { *, ::before, ::after { animation: none !important; transition: none !important; } }
```

`selected` on `sunken` differs by only 1.02–1.04:1 in light and 1.35–1.41:1 in dark, so the edge and the weight are required, not decoration. The radio or tick of a choice list does the same job.

Add `<meta name="theme-color" media="(prefers-color-scheme: light)" …>` and its dark pair, equal to the top of the page. It takes hex: `page-audit.js` returns it as `pageColour`.

## Type

- One family is enough; a second only for the one thing or for figures. Choose it for the subject and for its letters, and write down why. System UI is a sound choice for a tool and a weak one for a brand. When no font can be loaded, use it and let size, weight and space carry the voice.
- Browser defaults break the scale: controls come at 13.33 px in another font, headings and `strong` in bold. Start with `button, input, select, textarea { font: inherit }` and `h1, h2, h3, strong { font-weight: 600 }`; 700 only on the one thing.
- The scale: 13 fine print and badges · 14 secondary · 16 body and inputs · 20 section · 28 page or main value · 40 the one thing, on a wide screen or when it is short. Skip steps: 16 beside 18 looks like a mistake, 16 beside 28 is a decision.
- Three levels per block: value, label, fine print. Make the label quieter instead of the value louder.
- Figures that are compared: right-aligned, `font-variant-numeric: tabular-nums`. Dates, money and numbers through `Intl` with the page's locale.
- Headings follow the outline, `h1` then `h2` then `h3`; the size comes from the class.
- Sentence case. Capitals only for abbreviations.

**Vietnamese**

- `<html lang="vi">`; the font must contain U+1EA0–U+1EF9 and Ă Â Đ Ê Ô Ơ Ư (load the `vietnamese` subset). A font without them falls back letter by letter: two typefaces in one word.
- Marks stack on capitals. In three fonts measured, two stacked lines first clear each other at a line height of 1.10 to 1.29, so headings start at 1.3, and there is no `overflow: hidden` or fixed height that hugs the letters.
- All-capitals labels are the worst case. Avoid them.
- Test with real Vietnamese, not with translated length estimates: no measured growth table was found.

## Space and layout

- Inside a group 8, between groups 24, between sections 48: near means related. Before adding a box, double the gap.
- Divide the screen into groups before choosing any gap. Three sizes of element and at most two large ones in view.
- A heading or text above a button: 16 or more, so the button does not stick to the sentence.
- One edge to align to on a phone. On a wide screen use the width for a second task (list and detail, form and summary) or keep the column narrow; do not stretch cards across it.
- Page frame: media queries. Components used in several places: container queries.
- `min-height: 100dvh`, not `100vh`. A fixed bar gets `padding-bottom: calc(12px + env(safe-area-inset-bottom))` with `viewport-fit=cover`, and the page gets the same height as padding.
- Pictures: real ones of the real thing with sizes set. A made-up photo of a real place or person misleads.
- Icons: one set, one stroke, beside a word. Alone only for close, back, search and menu, with a name.
