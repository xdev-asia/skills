# Changelog

## 1.1.0 — 2026-12-24

- Seven rules for behaviour a screenshot does not show: SH-8 (own address per function and record), SH-9 (session expiry keeps input), LY-8 (focus clear of sticky bars), LY-9 (motion), FM-10 (paste and spaces in codes), TB-11 (largest table), KB-6 (input methods and Enter).
- Nine rules for wrong records and wrong values: LY-10 (whose record this is), TB-13 (look-alike names), TB-12 (list order), TB-14 (filters and hidden columns stay visible), FM-11 (stored as typed), FM-12 (unusual values), AB-11 (undo before confirm), CP-4 (dates), CP-5 (unknown values). Eval E10.
- FM-7: a server failure stays on the panel until the next save; a field error goes away once the value is right.
- The audit report has a table for these checks; the screen spec asks for the address, a failed save and an expired session. Eval E09.

## 1.0.0 — 2026-12-24

- First release: density choice, shell, action-bar order, eleven screen patterns, field states, rule catalogue (SH, AB, LY, FM, TB, ST, KB, A11Y, CP), tokens with CSS and an Ant Design theme, screen spec, audit report, eval scenarios.
- Checked before release: two baseline runs without the skill and four runs with it; WCAG citations read against the W3C pages; the Ant Design theme and the CSS sample measured in Chrome.
