# font-selection — xDev Agent Skill

Version 1.0.0 · research baseline 2026-12-25. Choose, pair, set, load and check typefaces for a product in one or more languages: a short brief, named open-licence fonts for some thirty languages with what each lacks, line height and spacing per script, loading with measured weights, privacy and licence notes, a test string per language and a browser script that proves which font drew each letter. Works with any framework and with agents that implement the [Agent Skills format](https://agentskills.io/specification). Written in English; output follows the user's language.

## Install
Copy the whole `font-selection/` directory into your agent's skill directory (`.claude/skills/` in Claude Code, `.agents/skills/` in a compatible Codex project). No dependencies. `scripts/font-coverage.js` is pasted in a browser console; it adds a tiny test font and one hidden element for a moment, removes both, and changes nothing else.

Example: `Use font-selection to choose fonts for our booking site in Vietnamese, English and Khmer: fill the brief, compare two candidates per script with our own words, then set the CSS and check it in the browser.`

Check: `Use font-selection to find out why some letters on our Vietnamese pages look different, and fix it.`

## Structure
- SKILL.md: brief, choice by language, pairing, setting per script, loading, checks, common mistakes
- references/languages.md: fonts, system stacks, notes and test strings per script
- references/loading.md: measured weights, self-hosting, fallback metrics, preload, privacy, licence
- references/sources.md: what each source supports, what was measured, what is unverified
- assets/font-brief.md: brief, candidate table, decision and check record
- scripts/font-coverage.js: missing letters, two fonts in one word, wrong or absent `lang`, tight lines, false bold and italic, uneven figures, fonts not loaded
- evals/: behaviour regression scenarios

## Related
`ui-ux-design` for the type scale, colour and layout; `admin-portal-design` for dense internal portals.

## Limits
Fonts change: the lists describe the files served on the baseline date, so check the file you ship. Rendering was seen in one browser (Chrome 159 on Linux) only; Windows, macOS, iOS and Android were not. Recommendations of style, line heights and budgets are judgement, compared with published guides where they exist. The samples were not read by native speakers of each language. Nothing here is legal advice.
