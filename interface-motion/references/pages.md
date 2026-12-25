# Pages that should feel alive

"It stands there like a leaflet" asks for the product to be seen working, not for blocks that slide in.

## One scene

1. Name the thing the product changes (water in the soil, a route, a queue). That is what moves.
2. Draw its **final state in HTML**. Script plays the way there, once, when half of it is in view.
3. Let the visitor cause it: a switch ("Thử khi trời không mưa"), a slider, a step they press. It is more convincing than autoplay and needs no pause button.
4. Everything after that scene is still. Feedback on buttons and fields is enough. If the owner asks for something at every scroll stop, answer with content (a real screen, a photo, a changed layout per section) and at most one more thing the visitor can press.

## Four tests of a still page

- **Script off**, **reduced motion**, **printed**, and **one full-page picture**: is every word, price and screen there, in its finished state? Fields half filled and screens "before the click" mean the page only works while it plays.
- The one exception is the empty stretch that a pinned scene leaves in a full-page picture. Nothing may be missing in it, and on paper the pin is off.
- Print catches a scene half way: on `beforeprint` jump to the final state.
- Content that starts at `opacity: 0` and waits for an observer is missing in all four. Animate from the finished state backwards, and only for what is still below the window when the script starts.

## Scrolling

- The page scrolls at the speed of the finger. No hijacked wheel, no snapping between full screens, no parallax: these are the triggers named by people with vestibular disorders.
- A pinned scene holds the page while the visitor scrolls. At most **one** extra screen of height, none on a phone, and the same information in still form for those who skip it.
- **A scene driven by scrolling**: progress = how far the section has passed, from 0 to 1, and every position is computed from it, so scrolling back plays it backwards. Read the scroll place once per frame, write only `transform` and `opacity`. The shown value may trail the finger by about 100 ms, no more. Off screen, stop the loop and leave the final state. On a phone do not pin: play once in view, or let the page's own scroll be the clock.
- `animation-timeline` needs a fallback that shows the end state: `@supports (animation-timeline: view())` around the motion, not around the content.
- Movement that lasts longer than five seconds beside text needs a pause control.

## Between pages

A cross-document view transition (`@view-transition { navigation: auto }`) is progressive: where it is missing, the page simply changes. Keep it to a 150 ms cross-fade, plus one shared element at most (the photo that becomes the header). Give a name to that element only while it takes part. Under reduced motion switch it off.
