# Materials

Numbers are starting points chosen for this skill, not findings. `--leading` is for Latin text without stacked marks: for Vietnamese use at least 1.2 at first, then lower it while two lines of capitals with marks still clear each other (it depends on the font). Colours use `--ground`, `--surface`, `--ink`, `--accent` and `--h` (the hue); take them from your own roles.

## One block per material

```css
/* Poster: the ground is a colour, ink sits flat on it */
.poster   { --corner:0; --edge:none; --shadow:none; --title:clamp(3rem, 11vw, 8rem); --leading:.88 }
/* Editorial: hairlines carry the grid, pictures carry the colour */
.editorial{ --corner:0; --edge:1px solid var(--ink); --shadow:none; --title:clamp(2.25rem, 5vw, 4.5rem); --leading:1.04 }
/* Catalogue: one even ground behind every item, no box round it */
.catalogue{ --corner:0; --edge:none; --shadow:none; --title:1.125rem; --leading:1.35 }
/* Lit: three shadows, one light, a hairline ring so the edge survives on white */
.lit      { --corner:14px; --edge:none; --title:clamp(2.25rem, 4.5vw, 4rem); --leading:1.08;
            --shadow:0 0 0 1px oklch(.4 .06 var(--h)/.08), 0 2px 4px oklch(.4 .06 var(--h)/.06), 0 12px 24px -6px oklch(.4 .06 var(--h)/.14) }
/* Soft: thickness instead of shadow */
.soft     { --corner:24px; --edge:none; --shadow:inset 0 -5px 0 oklch(from var(--fill) calc(l - .12) c h); --title:clamp(2.25rem, 5vw, 4rem); --leading:1.08 }
/* Instrument: a grid of readings */
.instrument{ --corner:3px; --edge:1px solid var(--line); --shadow:none; --title:1.0625rem; --leading:1.4; font-variant-numeric:tabular-nums }
/* Crafted: two inks on a ground with grain */
.crafted  { --corner:0; --edge:3px double var(--ink); --shadow:none; --title:clamp(2.25rem, 4.5vw, 3.75rem); --leading:1.06 }
/* Civic: nothing but words, a thick focus and a solid button */
.civic    { --corner:0; --edge:none; --shadow:none; --title:clamp(2rem, 4vw, 3rem); --leading:1.12 }
/* Atmosphere: a picture edge to edge and one solid panel */
.atmosphere{ --corner:14px; --edge:none; --shadow:inset 0 0 0 1px oklch(1 0 0/.16); --title:clamp(2rem, 4.5vw, 4rem); --leading:1.08 }
```

`oklch(from …)` is relative colour: write a fixed fallback before it if old browsers matter.

**Mixing.** One material owns the page; a second may own one kind of thing (Editorial page, Instrument for its figures). Say which. Three is a collage.

**Dark theme.** Shadows nearly vanish on dark, so Lit and Soft must also step the surface lighter, and a selected item goes lighter than its track, not darker. Poster keeps its colour ground and only gets deeper. Grain goes down to a third.

## Depth

```css
:root{ --s: oklch(.3 .05 var(--h)) }
.rest    { box-shadow:0 1px 2px color-mix(in oklch, var(--s) 14%, transparent) }
.raised  { box-shadow:0 1px 2px color-mix(in oklch, var(--s) 10%, transparent), 0 8px 20px -6px color-mix(in oklch, var(--s) 18%, transparent) }
.floating{ box-shadow:0 2px 6px color-mix(in oklch, var(--s) 10%, transparent), 0 24px 48px -12px color-mix(in oklch, var(--s) 28%, transparent) }
```

- Height means something: resting content, a thing you can pick up, a layer over the page. Three heights are enough.
- A tight dark shadow plus a wide faint one reads as an object near a surface; one large grey blur reads as dirt.
- A light border and a shadow on the same box do the same job twice. A dark ring at 8% under a shadow is different: it keeps the edge on white.
- Forced-colours mode drops shadows and gradients. Anything found only by its shadow needs `border:1px solid transparent`, which appears there.

## Corners

`inner = max(0px, outer - gap)`. A 16 px card with 8 px padding holds 8 px pictures. Corners are character, not conversion: see [evidence.md](evidence.md). Large corners on small things look swollen: keep the corner under a third of the height unless it is a full round. Pictures cut by a rounded parent need `overflow:clip` on the parent.

## Gradients

```css
background:linear-gradient(in oklab 180deg, oklch(.98 .01 var(--h)), oklch(.92 .035 var(--h)));   /* light on a ground */
```

- Two stops of near hue read as light. Two far hues read as decoration.
- Hex, `rgb()` and `hsl()` stops still blend in sRGB, where the middle of two far hues goes grey. Write `in oklab`. `in oklch` keeps more colour but walks round the hue wheel and can add hues nobody chose.
- On a button: 4 to 7% lightness between top and bottom, and an inner top highlight. More looks like a sweet.
- Long, faint gradients can band, in OKLCH too. Grain hides it.
- Text over a gradient passes at its worst point, not its average.

## Grain and texture

```css
.grain{position:relative;isolation:isolate}
.grain::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;mix-blend-mode:multiply;opacity:.3;
 background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
```

Put it on the ground, never over text. A texture with a visible repeat, or one that says "paper" on a payroll system, is costume.

## Glass

```css
.glass{background:oklch(.2 .03 var(--h));border:1px solid oklch(1 0 0/.16)}                 /* solid is the default */
@supports (backdrop-filter:blur(1px)){@media (prefers-reduced-transparency:no-preference){  /* glass is the extra */
  .glass{background:oklch(.2 .03 var(--h)/.78);backdrop-filter:blur(18px) saturate(1.3)}}}
```

A browser that does not know the transparency query stays solid, which is the safe side. Use glass for controls or one panel over a picture, a map or moving content, not for the content itself. On a flat ground it is a grey box that costs paint time. Check text over the brightest thing that can pass beneath it.
