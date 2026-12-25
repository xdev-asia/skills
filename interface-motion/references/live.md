# Lists and numbers that change by themselves

## When may a new thing come in?

| State | Then |
|---|---|
| list at its top, nobody touching | insert, neighbours move once, mark the row as new |
| finger down; a mouse that moved over the list in the last 10 s; a menu, sheet or field open; keyboard focus in the list | hold it, show a button with the count, insert when that is over |
| the first row is above the window or under a sticky header | the same: do not move what is being read |
| the count button is pressed | insert all at once, then bring the top of the list into view |
| tab in the background | update silently; on return show the present state, not a replay |

Ten seconds is a working value: a mouse left lying on the list must not hold it for ever. Totals count the held rows too, or the page contradicts itself. `arrive()`, `busy()` and `let_in()` in `assets/example.html` do this.

Chrome and Firefox keep the place by themselves (scroll anchoring); Safari does so from version 27. When you insert and then animate, check it: measure the shift (`motion.start()` … `motion.stop()`).

## Order

Sort when a **state** changes, not at every tick of a clock, or rows swap for ever. When a row jumps up the list, move that row on top of the others with a mark, and let the others follow in the same move. Heer and Robertson found that people followed objects through a transition better than through a jump, with movements of about a second in charts; more things moving made it harder.

## Seen from across a room

A wall screen has nobody touching it, so the eye must be led. One kind of change at a time; the others wait their turn, two seconds at most. **Mark first, then move**: the card changes colour where it stands (about 250 ms), then travels (400 to 650 ms), and the neighbours close up. The newest change stays marked until the next one, and one line of large text says it: "Bàn 24 mới vào". Totals change at once, with "+1" beside them for some seconds.

## Numbers

- `font-variant-numeric: tabular-nums` and a width for the longest value, so that nothing beside it moves.
- New value at once; its ground fades 1.5 s; a difference ("+3") may stand beside it as long.
- Changes faster than one per second: update the number at most once a second, and mark only changes that need someone.
- Screen readers: one polite status line per batch, not every number.

## Waiting

- Nothing before 300 ms: a flash of a spinner reads as a fault.
- Then a quiet placeholder in the shape of what comes; with a known length, a bar with a text.
- A progress bar tells the truth. Stripes moving backwards shortened the felt time by 11% in one study of ten people; that is a decoration, not a reason to fake progress.
- A result that came at once may still need a sign that it happened: a tick, a line in the list. Do not add waiting for effect.
