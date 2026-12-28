# How it feels: touch, motion, haptics, states

**[Doc]** Apple or Google page. **[Craft]** a named designer's or library's value. **[Own]** this skill's choice, a start to adjust on a phone.

## Press

- On finger down, within the same frame: iPhone row fills with a grey, button dips to about 0.97 **[Craft]**; Android ripple. A tap that starts a wait turns the button itself into the wait, same size, same place.
- Under 200 ms show nothing more; from 200 ms a loading sign; over 5 s real progress **[Doc, Android; used for both: Own]**.
- Do the thing at once and correct later only when it can be undone and rarely fails: a like, a tick. Money, medicine and messages wait for the answer and say so.

## Swipe, drag, sheet

- Follow the finger from the first pixel, keep its speed when it lifts **[Craft]**. A light, reversible effect may happen during the swipe; closing or deleting happens on release.
- A fast flick closes a sheet even after a short way. After the list inside has scrolled to its top, ignore dragging for 100 ms, so that a hard scroll does not close it **[Craft]**.
- Rows: one or two actions behind a swipe, and the same ones in a menu or on the detail screen. On iPhone, long press opens a menu; on Android it selects or picks up.
- A sideways strip inside a pushed screen fights the back swipe. Give it a visible end, or arrows, and test it from both edges on Android.
- In an HTML prototype that draws its own back swipe, set `touch-action: pan-y` on the inner scroller too, not only on the page: the browser reads the value [up to the nearest scroller](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action) and no further. In one trial the swipe otherwise went back twice in Chrome.
- Pull to refresh is an extra: the screen also refreshes itself when it opens.

## Motion

| | iPhone | Android |
|---|---|---|
| Default | spring, response 0.55, damping 1.0: no bounce **[Doc]** | expressive springs, damping / stiffness: small 0.6/800, sheet 0.8/380, full screen 0.8/200 **[Doc]** |
| Calm app | the same | standard: 0.9/1400, 0.9/700, 0.9/300 **[Doc]** |
| Colour, opacity | no bounce | damping 1.0 |

For CSS: a sheet at 500 ms with `cubic-bezier(.32,.72,0,1)` **[Craft]**; Android's own stand-ins are 350, 500 and 650 ms. With "Reduce Motion": fades in place of slides, following the finger stays. Nothing done fifty times a day gets a show.

## Haptics

| Moment | Meaning | iPhone | Android |
|---|---|---|---|
| finished something that matters | success | notification, success | `CONFIRM` |
| refused, wrong code | error | notification, error | `REJECT` |
| wheel, slider step, picking in a strip | value changed | selection | `SEGMENT_TICK`, `CLOCK_TICK` |
| dragged thing lands, sheet snaps | contact | impact, light | `GESTURE_END` |
| scrolling, opening a screen, plain tap | nothing | none | none |

The families are Apple's and the constants Android's; matching them to moments is **[Own]**. Android's advice is no buzz rather than a poor one. Respect the system switch.

## Keyboard and fields

| Kind | iPhone `textContentType` · keyboard | Android autofill hint · input type | Web prototype |
|---|---|---|---|
| email | `username` or `emailAddress` · email | username, email | `type=email autocomplete=username` |
| new password | `newPassword` | new password | `autocomplete=new-password` |
| SMS code | `oneTimeCode` · number | SMS code | `inputmode=numeric autocomplete=one-time-code` |
| phone | `telephoneNumber` · phone | phone | `type=tel autocomplete=tel` |
| money | decimal, with the grouping typed for them (1.150.000) | decimal | `inputmode=decimal` |

- One field for a code, not six boxes that break pasting. Pasting an account number works, spaces and all.
- Name the return key for what it does: Next, Search, Send. The last one submits.
- Pick, scan or paste before type: in a study of 37,370 people phones were slower than desktops by about 15 words a minute.
- The main button rises with the keyboard, or the form scrolls to it. Tap outside closes the keyboard and does not lose text.

## States to draw

| State | Draw |
|---|---|
| Opening | iPhone: the first screen without text. Android: the icon on a colour, up to a second. Not a third splash of your own |
| First time | the real screen with one clear start, not an apology |
| Waiting | the frame of the content if the layout is known, so that nothing jumps; it is not proven to feel faster |
| Offline | the last data, "Cập nhật lúc 17:00", what still works, what is waiting to be sent. No alert at opening |
| One item, two hundred items | both |
| Long names, long money | "Nguyễn Thị Phương Thảo", 1.250.000.000 đ |
| Permission refused | the screen still works another way: type the address, pick a photo |
| Interrupted | a call or a dead battery in the middle: the same step, with what was typed |
| Signed out, new phone | how to come back without the old phone |
