# Composition

## First screens

Choose by what you truly have. Draw it as boxes first; if two of the boxes are the same size, decide which one leads.

| You have | First screen | Mind |
|---|---|---|
| one strong photograph | edge to edge or 7 of 12 columns, subject off centre, words on the calm side | the phone crop is another crop, not a squeeze |
| software | the real screen, large, cropped by the bottom edge, on the task people came for | real words, "example" beside it, readable on a phone |
| goods | the item, large, price and action beside it | the second item peeks in, so people see there are more |
| a fact or a number that surprises | type at 3 to 6 times the next size | say where the number is from |
| something they can try | the smallest working version, already filled in | works by keyboard; useful before any typing |
| only words | one sentence set as a picture: huge, cropped or stacked, on a colour | the next section shows real things at once |

Every one names what this is, for whom, and the one next step, without scrolling, at 390 × 844 and 1280 × 720. The next section shows its top edge.

## Moving away from the centre stack

- **Uneven columns**: 7/5, 8/4, 5/2/5. Equal halves need a real pair.
- **Crop**: cut the subject by the frame. What is left out makes it large.
- **Overlap**: a picture crosses the seam between two grounds, 48 to 120 px.
- **Bleed on one side**: `margin-right:calc(50% - 50vw)` inside a centred column, with `overflow-x:clip` on the page.
- **Hang**: the heading in the margin, the text in the column.
- **Scale jump**: 6 : 1 between the largest and the body, with nothing in between.
- **Repeat, then break**: five in a row and the sixth does something else, because it is the one that matters.

Use one or two on a page. All of them at once is noise.

## A page as a sequence

Name each section by its job: *promise, proof, how it works, choose, price, doubt answered, act*. Then give it a layout from a different family than its neighbour:

`full-bleed picture · split uneven · wide object with a caption · list with a rule · table · large type alone · strip or timeline · pair · form with a summary`

A good sequence also changes ground (light, tint, dark, picture) and height (tall, short). Three grounds are plenty. A section that holds one sentence is 200 px, not a screen.

**Three equal cards with an icon, a title and two lines** are right for three equal, short, comparable things. If one matters more, make it larger. If they are steps, draw the order. If they are features, show the feature.

## Landing pages

- Order by the reader's doubts, in their words: What is it? Is it for me? Does it work? What does it cost? What if it goes wrong? How do I start?
- One main action, the same words each time it appears. Repeat it where a doubt has just been answered.
- Proof is checkable: a named place, a dated figure, a real screen. No invented logos, quotes, ratings or counters. If there is no proof yet, show how it works.
- Price, or why there is none and what decides it.
- The page works with scripts blocked: no section waits at `opacity:0` for an observer.

## Phone

Recompose, do not stack. Decide which picture survives, its new crop (`<picture>` with a tall source), and which section becomes a strip or closes up. The type jump shrinks (6 : 1 becomes 3 : 1) but stays a jump. Long words in Vietnamese stay short per syllable, German does not: test the longest heading.

## Motion

One moved thing that explains (a page turning, a level filling, a route drawn) is worth more than every block sliding in. A reveal on scroll plays once, 100 to 400 ms, on secondary content only, and not on pages about health, money or work. `prefers-reduced-motion` gets the end state. Nothing needed is hidden until scroll.

A carousel hides what is on slides 2 and up: show the items as sections or a strip. If one is demanded, it does not turn by itself, and nothing lives only inside it. Moving backgrounds need a visible pause control when they run longer than 5 seconds.
