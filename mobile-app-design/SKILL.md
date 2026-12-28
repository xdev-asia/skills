---
name: mobile-app-design
description: Use when designing, prototyping, building or reviewing screens of a phone app for iPhone or Android (SwiftUI, Compose, React Native, Expo, Flutter, or an HTML mock-up), or when an app looks like a website on a phone, looks empty or generic, feels wrong on one of the two systems, breaks with large text, or is getting a new look. Also for tab bars, sheets, back, swipes, haptics, the keyboard, safe areas and dark mode on phones, for onboarding, permission prompts, paywalls, push notifications and rating prompts, and for widgets, app icons and store screenshots.
metadata:
  author: xdev-asia
  version: "1.0.0"
  baseline-date: "2026-12-28"
---

# Mobile app design

An app sits beside the other apps on the same phone and is compared with them. **Build it from the phone's own parts, and spend your invention on one thing.** Good flow and good wording drawn as a web page still feel like a web page.

`ui-ux-design` gives structure, colour roles, states and wording; `visual-style` the look; `adaptive-layout-tablet-foldable` tablets and foldables; `apple-review` the store's rules. Use them when they are installed.

## 1. Before drawing, write six lines

1. **Job**: what someone opens the app to do, in one sentence, and how many times a day.
2. **Moment**: where they stand, what is in the other hand, the light, the network, their age.
3. **Main task**: reached from opening the app in how many taps. It is on the first screen.
4. **Places**: the two to five things at the bottom of the screen, as nouns of one or two words. One place only: no bar.
5. **The one thing of its own**: a picture, a gesture, a way to show the main fact. Everything else is standard.
6. **Outside the app**: where the main fact is seen without opening it (widget, lock screen, notification), or "nowhere" and why. Sizes and limits, also for the icon and store pictures: [references/outside.md](references/outside.md).

Both systems get the **same words, the same order and the same places**. They get different parts.

## 2. Take real parts

| You are making | Start from |
|---|---|
| Swift, Kotlin | the system's stack, tab bar, list, sheet, menu and date control; no copies |
| React Native, Expo, Flutter | the parts that wrap the system's own: [references/platforms.md](references/platforms.md), "Libraries" |
| An HTML mock-up | copy [assets/phone-kit.html](assets/phone-kit.html): both phones at real size with status bar, floating bar, toolbar, grouped list, sheet, form, menu, dialog, switch, snackbar, dark theme and large text. Replace content and colour; keep the parts |

A mock-up is drawn at the phone's real size with the status bar and the home line present. What does not fit there does not fit.

## 3. A screen, from top to bottom

1. **Top**: the title where the system puts it; one or two symbol buttons at the trailing side. On a pushed screen, the back symbol without a word.
2. **The lead**: one thing that wins at arm's length: the number, the picture, the next step. At least twice the size of body text, or a full-width picture. A title alone is not a lead.
3. **The body**: rows in groups. iPhone: a white group on a grey ground, hairlines that start where the text starts. Android: tonal rows with 2 dp gaps. A box with an outline is for a field.
4. **The action**: iPhone: the tinted symbol at the top right, or one full button in the content. Android: the floating button. One coloured button per screen: the action done most often gets it, and creating something rare is a plain symbol. A home screen with several equal tasks may have none.
5. **The bottom**: content runs under the bar to the glass edge, and the last row scrolls clear of it.

Everything that can be tapped is one of: a button with a fill, a symbol in a bar, a whole row, a tab. Underlined words belong to a sentence of legal text and nowhere else.

**A short screen fills itself by size, not by boxes**: make the lead larger, put the button at the bottom, let one picture bleed to the edges. Text in the top third with a void under it is an unfinished screen.

## 4. The two systems

| | iPhone (iOS 26, 27) | Android (Material 3 Expressive) |
|---|---|---|
| Places | glass bar **floating** above the content; search may stand apart as a round button | full-width solid bar, 64 dp, 3 to 5 items, pill behind the active symbol |
| Title | large, shrinks on scroll | app bar, 22 sp; 28 or 36 in the flexible ones |
| Create | tinted symbol in the toolbar | floating button, one per screen |
| Short task | sheet inset from the edges; ✕ left, ✓ right, handle when it can be resized | sheet from the bottom, opens to half at most, scrim, handle |
| Choose or delete | menu or action sheet that grows **from the button tapped** | menu, bottom sheet or a dialog with two buttons |
| "Done, undo?" | the row itself changes and offers undo; there is no toast part | snackbar with one action, above the bar; it waits when it has an action |
| Back | symbol, and a swipe from anywhere in the content | swipe from **both** edges with a preview, and an arrow |
| Surfaces | glass on bars only, never on cards | tone, not shadow, not blur |
| Text | body 17, smallest 11 | body 16, smallest 12 |
| Smallest target | 44 pt | 48 dp |

Sizes, sources and the list of **old advice that is now wrong** (opaque bars, 80 dp, `onBackPressed`, sheets from the bottom edge, locked portrait): [references/platforms.md](references/platforms.md). Read it before using any number from memory, a UI kit or a video older than mid-2025.

## 5. Under the finger

- 44 and 48 are floors. In tests errors kept falling to about 9.6 mm, some 60 dp, and people over 65 did better above 14 mm. Give the main and the repeated action 56 to 60, and more at the edges of the screen, where people miss most.
- Every tap shows something at once: the row darkens, the button dips. Then the result, or the wait, in the same place.
- Every swipe, long press and drag has a visible twin. In one study people had never found about half of the hidden ones.
- Bars, sheets, lists and the keyboard move with the finger and can be caught halfway. A destructive swipe acts when the finger lifts, not during.
- One haptic for one meaning (done, failed, value changed, snapped), few of them, and never as the only sign.
- Each field names its kind, so that the right keyboard, autofill and SMS codes work. The keyboard never covers the field or the button.

Values, the haptic map and the state list: [references/feel.md](references/feel.md).

## 6. Real conditions

- **Large text is ordinary**: about one user in five enlarges it, and in one audit 64% of leading apps failed somewhere. At 200%, rows stack, buttons grow taller, bars keep their size, nothing is cut. A big number shrinks to fit its line.
- **Vietnamese** needs lines about 7% taller, and labels are longer than in English: check Ễ, Ộ and Ậ in tabs, buttons and titles.
- Each screen is drawn in its bad states too: first time, offline with old data and its time, one item, two hundred items, permission refused, a group done in part (the lead names what is left), interrupted by a call and opened again.
- Dark is drawn, not inverted. Sheets are lighter than the page behind them.

**First run, permission requests, paying, reminders, rating**: the store rules, laws and dates are in [references/first-run-and-paying.md](references/first-run-and-paying.md). Read it before drawing any of them, and when someone asks for a trick seen in a popular app: do the useful half and name the rule the rest runs into.

**A new look for an app people already use**: list the three things done most and where they are now. They stay on the first screen, in the same place or nearer. Saved people, recent items and shortcuts survive. No advertisement moves in where a main task was. App Store reviews of two Vietnamese bank redesigns were angry about exactly this.

## 7. Check

1. HTML: `node scripts/phone-check.mjs "page.html?os=ios" --os ios --also "text=2"`, then the same for `android` (`--os` sets the size and the target, the address picks your screen; `--frame ".phone"` when phones stand side by side, without the small phone). It takes pictures in light, dark and on a small phone, and lists underlined actions, small targets, outlined boxes, cut text, text that did not grow and rows caught under a bar. A built app: screenshots from the simulator at normal and largest text, light and dark.
2. **Look at the pictures.** Shrink one to 200 px wide: which thing wins? Cover the content: do the bars alone tell iPhone from Android?
3. Go through these; each "no" is a sign of a website in a shell:
   - back swipe works on every screen, and changing tabs five times does not add five steps to Back;
   - lists bounce or stretch at the end, and a tap on the iPhone status bar goes to the top;
   - switches, date controls, dialogs and menus are the system's;
   - no grey flash on tap, no selectable button text;
   - a sheet can be flicked away, and scrolling inside it does not close it;
   - an animation can be interrupted.
4. On a real phone, one-handed, with real data. If you could not, say so.

Report in the user's language: the six lines, what differs between the two systems and why, what was tried on what, and what was not. Claims to stop repeating (the fixed thumb zone, skeletons feel faster) are in [references/evidence.md](references/evidence.md); links are in [references/sources.md](references/sources.md).
