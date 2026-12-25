---
name: visual-style
description: Use when a website, landing page or app works but looks plain, flat, dated, ugly or like every other one, or when someone asks for a visual style, art direction, a redesign of the look, a hero section, or help with photos, illustrations, icons, shadows, borders, rounded corners, gradients, glass or texture. Also for choosing between looks and for keeping one look across many screens.
metadata:
  author: xdev-asia
  version: "1.0.0"
  baseline-date: "2026-12-25"
---

# Visual style

A strong idea drawn in the default material still looks like the default. **Choose the material on purpose, see two before you keep one, and hold it on every screen.**

Structure, colour roles, type sizes and states come from `ui-ux-design`; the typeface from `font-selection`; dense back-office work from `admin-portal-design`. Use them with this skill when they are installed. Without them, settle those first: style on top of a broken screen hides the fault and does not repair it. Two things here go past a general type scale on purpose: display sizes on selling pages, and tight headings. **Tight leading is for Latin capitals without stacked marks.** For Vietnamese start headings at 1.2, and go lower only after looking at a picture of two lines with Ấ over Ậ.

## 1. Where the style may live

| Screen | People are | Style lives in | Leave alone |
|---|---|---|---|
| Selling, telling (home, landing, event, shop) | deciding | everything: picture, type size, crop, colour area | the form and the price: plain and exact |
| Reading (article, docs, menu) | reading | opening, pictures, pull-outs | the text column |
| Working (list, form, dashboard) | repeating a task | the frame: menu, sign-in, empty state, icon set, one accent, how surfaces separate | row height, column order, control shape, titles they skim all day |

On a working screen, measure the cost: the first row of data starts no lower, and no fewer rows fit, than before. The frame takes a material from step 2; the rows stay plain. The section rules in step 5 are for pages, not for one working screen. Show the look on a second screen of the app before calling it a style.

## 2. Fill in the style sheet

Copy [assets/style-sheet.md](assets/style-sheet.md). Slots 1, 2, 4 and 6 come first, for two candidates (step 3). Fill the rest for the one you keep, before the full CSS.

1. **Three real things** from the subject's world that can be seen or touched (a rope, a stamped invoice, wet tiles). Not adjectives.
2. **Material**: one row of the table below, or your own described as exactly.
3. **Edge, corner, depth, fill**: how two surfaces are told apart, in numbers.
4. **Pictures**: what they are, who supplies them, how they are cropped and treated.
5. **Icons**: set, stroke, size, and where there are none.
6. **Composition**: what fills the first screen, what is cropped, and the layout of each later section.
7. **Signature**: the one thing remembered tomorrow. One.
8. **Given up**: what this look will not do.

| Material | Edges and depth | Pictures | Suits | Fails when |
|---|---|---|---|---|
| Poster | flat ink, corner 0, no shadow, big crop | one shape or cut-out | events, food, campaigns | much text, many equal items |
| Editorial | hairlines, corner 0, air on one side | photographs of one hand | places, people, culture | there are no photographs |
| Catalogue | no lines; an even ground | every item shot alike | goods compared by eye | pictures come from everywhere |
| Lit | soft layered shadow, light from above, corner 10–16 | the product's own screen | software | there is no real screen to show |
| Soft | thick, round (20+), pressed edges | characters, big simple shapes | children, habits, learning | bad news, dense work |
| Instrument | 1 px grid, corner 2–4, tabular figures | true readings | technical goods, monitoring | the numbers are decoration |
| Crafted | grain, double rules, two inks | line engraving | handmade, heritage, gifts | the maker is a factory |
| Civic | plain fill, thick focus, nothing else | almost none | public services, health, trouble | people buy for joy |
| Atmosphere | full-bleed picture, one solid panel | one strong picture | travel, music, nights out | the picture is weak |

The table is a start, not a menu. The best answer often comes from the subject's own material: sauce held to the light, a tooth's enamel, carbon paper. Describe it with the same columns.

[references/materials.md](references/materials.md) has the CSS for each and how to mix two. [assets/style-board.html](assets/style-board.html) shows all nine with the same words: open it for a person who says "make it nicer" and cannot say how.

**Name your habit first.** Whatever you built last, or reach for without thinking, is a habit. [Inference] In our test, four unrelated briefs all came back as flat fills with hairlines, no outer shadow and no place for a photograph. If the sheet lands there, it needs a reason from the subject. This skill has a habit too: its trials set a giant figure in section after section.

## 3. See two before keeping one

Build the first screen twice, quickly, with the real words: your first answer, and one with a **different material and a different composition**. The first may be your habit; the second may not. Two colourings of one layout is one candidate. Put the pictures side by side at 400 px wide and judge:

- Cover the logo and the words. Which one could belong only to this subject?
- Which still has a clear first thing to look at when it is blurred?
- Which can be kept up by the people who run it, with the pictures they really have?

Keep one and say why in a line. The other stays out of the finished page; hand it over beside the page only as a dropped sketch. If a person is choosing, show both and stop there until they answer.

## 4. Pictures

Take the first that is true, and write it in the sheet:

1. **Supplied photographs.** Crop to one subject, same light and ratio for a set.
2. **The product itself**, as live HTML with real words. If the data is invented, a short caption tells the reader it is an example.
3. **A drawing of a process, a scale or an idea**: what a camera cannot show.
4. **Type, colour and shape alone.** A finished look, not a gap.

A drawing never stands in for goods, a place or a person someone is about to pay for or visit: they expect the thing they saw. A plain drawing may still explain how the place or the goods work. When the page needs those and none were supplied, build the page to work now with 3 or 4, **and** leave the photo ready: a slot with a fixed ratio in the markup (an HTML comment beside the drawing is enough), and a shot list for the owner. [references/pictures.md](references/pictures.md) has the slot, the shot list, icons, illustration, licences, text over pictures and loading.

## 5. Compose every section

- In each section one thing leads: by size, by position, by being the only picture, by space around it, or by colour. **One giant word or figure per page**; the other sections lead by another means. A price is set huge only where it is good news: never for people in grief, debt or illness.
- Something touches or crosses an edge: a crop, a bleed, an overlap. A page of centred islands floats.
- Give each section a job and a layout, listed in the sheet. **Two neighbours never share a layout**, and a section with little to say is short.
- Empty space sits on one side and belongs to something. A void between two small blocks is a missing decision.
- The last section is composed too. Effort that ends with the hero shows.

[references/composition.md](references/composition.md): grids, crops, first screens, landing-page order, phone versions, motion.

## 6. Depth, corners, gradients

- Pick **one** way to separate surfaces: tone, line or shadow. A second needs a job, such as a floating layer.
- One light. All shadows fall the same way, take the hue of the ground, and grow with height.
- Inner corner = outer corner − the gap between them. Three corner sizes at most, plus the full round.
- A gradient is light on a surface or a blend inside a picture. Write `in oklab` and check text at the worst point.
- Glass needs something behind it. Solid is the default, glass the extra, and text passes with the blur off.

Recipes: [references/materials.md](references/materials.md).

## 7. Restyling what exists

List what people know by place (menu, order, names, links, columns) and keep it. Change in this order, looking after each step: spacing and alignment, then type, surfaces, colour area, pictures, signature. Most "ugly" is fixed in the first three. Show before and after at the same size.

## 8. Check

1. Take full-page pictures at 390, 820 and 1440 px, both themes, and **look at them**. Overlaps and crops break in the middle first: look also just above each breakpoint. A page that is dark (or light) by nature may keep one theme; say so, and set `color-scheme`.
2. Shrink the whole page to 300 px wide. Can you count the sections by shape? Do two look the same?
3. Put it beside your last two pages. Same corner, same hero, same card? Say which slot repeats and why.
4. Paste [scripts/style-audit.js](scripts/style-audit.js) in the console: it lists corners, shadows, borders, fonts, pictures without sizes and repeated section layouts (read those at desktop width; on a phone most sections stack alike). Each extra value has a job or goes.
5. Turn off pictures, then `backdrop-filter`: still readable?

Report in the user's language: the material and why, the candidate you dropped, which pictures are drawn or missing with the shot list, and what you did not check. [references/sources.md](references/sources.md) says what was read, and [references/evidence.md](references/evidence.md) which claims to stop repeating.
