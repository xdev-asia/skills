# What is known, what is taste

| Rule you will hear | What stands behind it | Use |
|---|---|---|
| "200 to 300 ms is best" | expert guidance (NN/g: 100 to 500 ms, most are too long rather than too short; design systems and practitioners give similar ranges). We found no experiment that fixes one value | as a start, then measure your own page |
| "Animation helps people understand" | Tversky and others 2002, review: gains over good still pictures were mostly due to extra information or interaction. The exception they name: re-orientation in time and space, which is what an interface does | only for changes of place or state |
| "Animate changes between charts" | Heer and Robertson 2007, 24 people: animated changes (1.25 s) gave lower errors when following objects than a jump for the tested charts; doing it in stages helped in some, and once made it worse | for a view that changes on request, not for live numbers |
| "Animated progress feels faster" | Harrison and others 2010: about 11%, in a last study with 10 people | never instead of being faster |
| "Exit shorter than entrance" | expert guidance (NN/g), common in design systems | yes |
| "Never ease-in" | practice: a slow start feels late. NN/g describes ease-in for things that leave the screen, and warns it can feel unresponsive | start leaving softly but briefly |
| "Only `transform` and `opacity`" | browser guidance: other properties can need layout or paint in every frame | yes for things that move often; a short accordion may animate its row |
| "Springs feel natural" | practice; useful because a spring can start with a speed and turn round | for what a finger throws |
| "Users with reduced motion want nothing to move" | W3C and MDN speak of non-essential movement; people quoted by Val Head did not ask for all of it to go | remove travel, keep fades |
| "Count numbers up, it looks alive" | none found | no: the values on the way are false |
| "Make it wait so people trust it" | a story about one bank's app, told in a video | [Unverified] do not add waiting |

Two facts that decide more than taste:

- Movement at the edge of sight draws the eye by itself. Each needless movement takes attention from the work.
- A transition explains the first time. At the hundredth it only costs time.
