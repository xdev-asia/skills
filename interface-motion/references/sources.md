# Sources

Read on 2026-12-25. F = read in full or in the parts used, T = transcript read, M = only title, description and counts.

## Standards and browsers
- W3C: [2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) (A), [2.3.1 Three flashes](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) (A), [2.5.7 Dragging movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) (AA), [2.3.3 Animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) (AAA). F
- W3C [CSS Transitions](https://www.w3.org/TR/css-transitions-1/): a transition that is reversed half way is shortened. F (that section)
- MDN: [@starting-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style), [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API), [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion), [interpolate-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size). F
- [Browser support data](https://github.com/mdn/browser-compat-data) for `display`: Chrome 117; Firefox no ([bug 1834877](https://bugzilla.mozilla.org/show_bug.cgi?id=1834877)); Safari 18, switched off for popovers and dialogs since Safari 27 ([bug 311648](https://webkit.org/b/311648)). The exits were also measured here in Chrome 159 and Firefox 149, not in Safari.
- web.dev: [high-performance animations](https://web.dev/articles/animations-guide), [Interaction to Next Paint](https://web.dev/articles/inp). F

## Studies
- Heer, Robertson, [Animated transitions in statistical data graphics](https://idl.cs.washington.edu/files/2007-AnimatedTransitions-InfoVis.pdf), 2007. F
- Tversky, Morrison, Bétrancourt, [Animation: can it facilitate?](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf), 2002. Abstract and the parts on when it fails.
- Harrison, Yeo, Hudson, [Faster progress bars](https://www.chrisharrison.net/projects/progressbars2/ProgressBarsHarrison.pdf), 2010. Abstract and the last study.

## Guidance
- NN/g: [duration](https://www.nngroup.com/articles/animation-duration/), [purpose](https://www.nngroup.com/articles/animation-purpose-ux/). F
- Val Head, [Designing safer web animation](https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/). F
- IBM Carbon, [Motion](https://carbondesignsystem.com/elements/motion/overview/): one style for work, one for rare moments. F
- Emil Kowalski, [skills](https://github.com/emilkowalski/skills) (MIT): eight of its motion skills read. They go further into feel, springs and React libraries; install them beside this one if you use Motion or Base UI. Nothing was copied.

## Videos (views · likes on that day)
| Video | Channel | Counts | Read | Taken | Not taken |
|---|---|---|---|---|---|
| [The Ridiculous Engineering Of Animations](https://www.youtube.com/watch?v=z3Lo5QT7nME) | Enrico Tartarotti, with Emil Kowalski | 448,646 · 7,412 | T | frequency decides; open from where it lives; turn round half way | adding time so that people trust the result |
| [UI Animation, Motion Design & Micro Interaction Basics](https://www.youtube.com/watch?v=-L_MwLVYWDs) | Jake Pomper Design | 117,424 · 4,867 | T, first third | functional, structural, emotional motion | "delight" as a reason by itself |
| [11 Micro Animations](https://www.youtube.com/watch?v=ld1zhQMXxXU) | Kole Jain | 95,510 · 3,637 | T, most | a tooltip waits before it shows | endless shimmer, 500 ms bouncing tags |
| [Subtle, yet Beautiful Scroll Animations](https://www.youtube.com/watch?v=T33NN_pPeNI) | Beyond Fireship | 2,039,518 · 89,881 | M | | blocks hidden until scrolled to |
| [My Top 5 Techniques for Web Animation](https://www.youtube.com/watch?v=9eHEOAn2FOA) | Olivier Larose | 278,211 · 14,556 | M | | |

Views say what people watch, not what works.
