# Changelog

## 1.4.0 — 2026-12-25

- From a reading of the interfaces people praise and complain about most: LY-11 (tooltips and submenus on hover) and TB-16 (picked values on top of a long filter); additions to LY-2 (visible scrollbars), TB-7 (the name is a real link) and ST-5 (nothing moves while loading).
- The screen spec asks how many screens and keystrokes the job takes today; the audit counts them for the most frequent job.
- Evals E19 and E20.
- Checked before release: one task (a returns list and form for 200 clerks) written three times with 1.3.0 and three times with this text. None of the three with 1.3.0 named the six points (real link, nothing moves while loading, visible scrollbar, wait before a tooltip, diagonal way to a submenu, picked values on top); all three with this text did. The table row in `SKILL.md` and the job count in the screen spec were not tested on their own. No user test.

## 1.3.0 — 2026-12-24

- New reference `surfaces.md`: canvas, panel, inset, row and status values for light and dark, rules SF-1 to SF-9, row states that can be combined, and what is known about "eye care" backgrounds and dark mode.
- LY-1 and the CSS: a panel now has a 1px line as well as its tone, so groups stay visible on weak screens and in forced colours.
- The test system is marked by colour and by word (SF-5).
- Evals E16 to E18.
- Checked before release: the same six questions answered twice without and twice with the new text. With it both runs gave the same light and dark values; without it each run made up its own dark palette. The CSS sample was looked at in Chrome in light, dark and forced colours. Wording changed after the last run was not tested again. No user test.

## 1.2.0 — 2026-12-24

- Three screen patterns: P12 Schedule, P13 Quick assessment (triage), P14 Read and sign; and an Assistant panel to add to P5, P6 or P7, with a line on dictation.
- Rules AI-1 to AI-6 for an assistant; FM-13 (number fields, with a parser and its cases), FM-14 (a system suggestion is not the person's answer), TB-15 (grouped rows with subtotals).
- FM-12: where unusual values are the daily work, the usual range adds High or Low; only a likely typing error is asked about.
- Made clearer: focus after completing on queue screens (AB-9, ST-6), Ctrl+Enter without a confirmation (AB-10), leaving with unsaved work (AB-11), switches are not tabs (LY-5), folding for P12 to P14 (LY-6), narrow schedule blocks (ST-1, TB-13), the end group of P5, a scan beside the lines in P6.
- Evals E11 to E15; the audit report has a check for suggested and AI-written values.
- Checked before release: two designs of four screens with 1.1.0, three with the new text (one outside healthcare), then two runs of 16 questions; the parser run on 35 inputs. The wording changed after the last run was not tested again. No user test.

## 1.1.0 — 2026-12-24

- Seven rules for behaviour a screenshot does not show: SH-8 (own address per function and record), SH-9 (session expiry keeps input), LY-8 (focus clear of sticky bars), LY-9 (motion), FM-10 (paste and spaces in codes), TB-11 (largest table), KB-6 (input methods and Enter).
- Nine rules for wrong records and wrong values: LY-10 (whose record this is), TB-13 (look-alike names), TB-12 (list order), TB-14 (filters and hidden columns stay visible), FM-11 (stored as typed), FM-12 (unusual values), AB-11 (undo before confirm), CP-4 (dates), CP-5 (unknown values). Eval E10.
- FM-7: a server failure stays on the panel until the next save; a field error goes away once the value is right.
- The audit report has a table for these checks; the screen spec asks for the address, a failed save and an expired session. Eval E09.

## 1.0.0 — 2026-12-24

- First release: density choice, shell, action-bar order, eleven screen patterns, field states, rule catalogue (SH, AB, LY, FM, TB, ST, KB, A11Y, CP), tokens with CSS and an Ant Design theme, screen spec, audit report, eval scenarios.
- Checked before release: two baseline runs without the skill and four runs with it; WCAG citations read against the W3C pages; the Ant Design theme and the CSS sample measured in Chrome.
