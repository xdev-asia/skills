# Swipe, drag, reorder

Every threshold here is a working value from a tested sample, not a finding from a study: start with it, then try it on a phone.

## Every gesture has two halves

**Finger down:** the thing is where the finger is. No transition, no spring, no easing. Write `transform` on the element itself.
**Finger up:** a spring without bounce starts from the current place with the finger's speed (px/s over the last 80 ms; a pause before letting go counts as zero). `Spring` in `assets/example.html` solves this exactly, so it behaves alike at 60 and 120 Hz. `6.6 / w` is the time in seconds to 99% of the way: w 22 to open (300 ms), 28 to close (235 ms), 30 to snap back (220 ms).

| Decision | Value |
|---|---|
| movement before it counts as a drag | 8 px; then start from there, so the thing does not hop 8 px |
| which axis | whichever passes 8 px first; the other one stays with the browser (`touch-action: pan-y` on a row that swipes sideways) |
| far enough | 40% of the width or height, unless it is being thrown back faster than 200 px/s |
| a flick | more than 48 px and 450 px/s outwards for a row, 500 px/s for a sheet |
| pulled past the end | it gives, less and less, up to 16 px in a list and 32 px for a sheet |
| edge of the screen | leave 20 px at left and right to the system's own back swipe |
| the point of no return | shown before letting go: the ground takes its full colour, the word is readable |

- `setPointerCapture`, one gesture at a time, and handle `pointercancel` as "put it back".
- The next touch catches a moving thing where it is.
- **Everything a drag does, a button or menu does too** (WCAG 2.5.7), and the keyboard: arrow keys on the grip, Escape puts it back. Announce the new position.
- After a drag, swallow the click that the browser sends.
- Hold to confirm fills at a steady speed and empties fast.

## Reorder

- Lift: shadow or 2% scale, never the layout.
- Neighbours swap when the **leading edge of the dragged row passes the middle of the neighbour's resting place**. Comparing with where the neighbour is drawn now makes them flicker.
- Near the top or bottom 72 px the list scrolls, faster closer to the edge.
- On letting go, the row travels to its place; the order is saved at once, not after the move.

## Undo

The row leaves, the gap closes, a toast offers undo for 8 s and waits while it is hovered, focused or covered by a sheet. Undo while the row is still leaving turns the same row round. If more than one thing can be undone, keep a list of handled items with "Hoàn tác" beside each: a toast holds only the last one.

## Reduced motion

Following the finger stays, it is the person's own movement. After letting go, the thing is at its place at once.
