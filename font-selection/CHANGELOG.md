# Changelog

## 1.0.0 — 2026-12-25

- First version: brief, fonts by language, pairing, setting per script, loading, licence and privacy, test strings, coverage script and evals.
- Checked before release: every recommended Google Fonts family against its METADATA and its css2 address, letter coverage read from the regular font file of about 140 families, figures and mark heights measured in Chrome 159, one page of text per language weighed.
- The script was run on a page with seeded faults, a page in 16 languages without faults, an edge-case page and an empty page; its answer on missing letters was compared with the browser's own list of fonts used.
- One task (a booking app in six languages) was done once without and once with the skill. Without it the answer had sound fonts and `:lang()` variables, but every fact was marked unverified and no weights were given. With it the answer had measured weights and a browser check in each language. One run each: an example, not a measurement of the skill's effect.
- Corrected after that run, and tested again in the browser: names in Vietnamese on Chinese, Japanese and Urdu pages were drawn in two fonts. Also corrected: fallback numbers for Roboto, which file to preload, user text in unknown languages, right-to-left tables, two sizes that disagreed.
- Not done: other browsers and systems, real phones, a reading by native speakers, the other evals.
