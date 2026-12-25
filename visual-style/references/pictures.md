# Pictures, illustration and icons

## A slot that is ready for the photograph

The page must look finished today and take the photograph later without a new layout.

```html
<!-- PHOTO hero-vat: see the shot list. Replace the svg by the img below. -->
<figure class="shot" style="--ratio:4/5">
  <svg viewBox="0 0 400 500" role="img" aria-label="Diagram: layers of fish and salt in a vat">…</svg>
  <!-- <img src="vat-800.avif" srcset="vat-480.avif 480w, vat-800.avif 800w, vat-1600.avif 1600w" sizes="(min-width:900px) 42vw, 100vw"
            width="800" height="1000" alt="Cross-section of a wooden vat, fish and salt in layers" fetchpriority="high"> -->
</figure>
<style>.shot{margin:0;aspect-ratio:var(--ratio);overflow:clip}.shot>*{width:100%;height:100%;object-fit:cover;object-position:var(--focus,50% 50%)}</style>
```

- The first large picture: `fetchpriority="high"`, never `loading="lazy"`. Pictures below the first screen: `loading="lazy"`.
- Facts and headings live in text beside the slot, so that changing the drawing for a photograph loses no words.
- `width` and `height` always, so nothing jumps. A picture that is only mood gets `alt=""`.
- Prefer real people doing the real thing and goods seen in use beside something of known size. Generic stock tends to be skipped, and a stock face never stands beside a testimonial.
- No grey boxes, no "photo here" text on the finished page, and no hotlinked stock.
- `<picture>` offers AVIF, then WebP, then JPEG. A large picture set as a CSS background loads late: use an `<img>`.

## Shot list

One line per picture, so someone with a phone can take it: **what is in it, from where, ratio and least width, light and ground, what must not be in it.**

> hero-vat · hands lifting the lid, steam or drops visible · from chest height, 1 m · 4:5, 1600 px wide · window light from the left, no flash · no faces without consent, no other brands

Five good pictures beat twenty: one wide, one close, one of hands or use, one of the thing alone, one of the people.

## One treatment

Write the four settings and apply them to all: ratio, subject size in the frame, ground, colour. When pictures come from many hands, a shared crop and a shared ground do more than a filter. A tint laid over everything also hides the goods: never on things people buy, food or skin.

## Text over a picture

Prefer beside or below. If it must be on the picture, the text sits on a panel or on a part you darkened on purpose, and passes 4.5:1 (3:1 when large) **against the lightest pixel under it, for every picture that may be put there**. A text shadow alone does not count.

## Illustration

- Draw when it shows what a camera cannot: inside, over time, how much, which part.
- Fix the hand first: line weight, corner, number of colours, light side, how faces and hands are drawn. Three drawings in one hand look made for the place; ten from a pack look bought.
- SVG written by code is good at plans, sections, charts, tools, simple objects and repeated shapes. It is poor at people, hands and animals beyond simple characters. Choose what it is good at.
- Free packs have terms: Open Peeps and Humaaans are CC0, Storyset asks for credit, and unDraw forbids scripted downloading and embedding.
- Look at each drawing at the size it ships. Limbs that miss bodies and tools that miss hands are common.

## Pictures made by a model

Use only with the owner's agreement, for abstract, textural or clearly drawn work. Never for the actual goods, dish, room, staff, customers, before-and-after or evidence. Check hands, text, flags, uniforms and local detail.

In the EU, Article 50 of the AI Act has applied since 2 August 2026: a realistic invented person, place or product can count as a deep fake and must be disclosed clearly, and so can a product picture that flatters the product. New York requires disclosure of synthetic performers in advertising since June 2026. Vietnamese law was not researched. This is a reason to ask someone qualified, not legal advice. Links are in [sources.md](sources.md).

## Icons

- One set, one stroke, one size per place. Open sets: Lucide (ISC), Tabler (MIT), Phosphor (MIT), Material Symbols (Apache 2.0). SF Symbols may not go in logos or app icons, and their licence for websites was not checked. Sizes: 16 with small text, 20 with body text, 24 alone. Scale the stroke with it or it goes thin.
- An icon earns its place when it is found faster than the word: search, close, play, a file type in a long list. A line icon above each heading of a marketing section is filler: show the thing or drop it.
- Words beside icons, except a few everybody knows, and those still have an accessible name.
- Filled for selected and line for the rest works only when a second cue goes with it.
- Align by eye: a triangle and a circle of the same box look different in size.
