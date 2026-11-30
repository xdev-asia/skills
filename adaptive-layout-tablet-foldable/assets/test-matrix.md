# Adaptive layout test matrix

Mark PASS only with evidence (device/simulator, OS, size or posture, screenshot or note); FAIL, UNKNOWN or N/A with reason otherwise. Run every row on each primary screen (home, list, detail, focused task, forms, modals/sheets, settings).

## Per screen, per row: verify
- Nothing clipped, overlapping, hidden under a bar, notch, hinge/vertical bar or home indicator; per-edge safe areas correct.
- Layout matches the width/height class table (compact/medium/expanded); no stretched full-width text or buttons on wide windows.
- State kept after the change: scroll position, typed text, selection, current route, media position.
- Every feature reachable; hit targets ≥ 44pt / 48dp.

## iOS / iPadOS
- [ ] iPhone small (e.g. SE-class) portrait; large iPhone portrait and landscape (landscape = compact height: no two-pane).
- [ ] iPad mini and iPad 13-inch class, full screen, all four orientations.
- [ ] iPad windowed: drag the window to its minimum size, then widen slowly across 600 and 840pt; each transition re-lays out without reload.
- [ ] iPad split/tiling configurations (half and narrow side) in both orientations.
- [ ] Rotate while a modal/sheet is open; rotate during text entry with hardware keyboard attached.
- [ ] Hardware keyboard: text entry, Return submits, Tab/Full Keyboard Access reaches controls; trackpad click/scroll/hover.
- [ ] Largest Dynamic Type / accessibility text sizes at compact and expanded widths.
- [ ] iPhone Duo (Xcode 27.1+ Simulator / Device Hub): closed, half-open (several angles), open; portrait and landscape; transition while on each primary screen; vertical-bar inset on the correct edge only.

## Android
- [ ] Phone portrait/landscape (compact width / compact height).
- [ ] Medium Tablet emulator, 8-inch (1024×640dp) and 10.5-inch (1280×800dp) classes, both orientations.
- [ ] Foldable emulators: Pixel Fold, Foldable (1:1 inner), Foldable (4:3 inner); fold/unfold on every primary screen; tabletop and book postures (enhancement only).
- [ ] Split-screen: resize divider across breakpoints; app not focused keeps updating; camera/mic released and regained.
- [ ] Resizable emulator / desktop windowing: minimize, maximize, restore.
- [ ] Combinations: resize then rotate; rotate then fold/unfold.
- [ ] External keyboard connect/disconnect without relaunch; mouse/trackpad click, select, scroll; stylus input in text fields (Android 14+).
- [ ] Not letterboxed/pillarboxed or in compatibility mode on sw ≥ 600dp (API 36 target).

## Release evidence
- [ ] Screenshot set for store listings: iPad, iPhone Duo (required from April 2027), Android tablet and foldable inner/outer.
- [ ] Untested rows listed as UNKNOWN in the report.
