# Loading fonts

## What it costs

One page of 3,000 characters (the Universal Declaration of Human Rights in each language), one weight, Chrome 159, fonts from the Google Fonts css2 service, 2026-12-25. The service splits each family by `unicode-range`; a self-hosted family split the same way should be close.

| text | family | files | KB |
|---|---|---|---|
| English | Noto Sans · Inter | 1 | 13 · 23 |
| Vietnamese | Be Vietnam Pro · Inter · Google Sans | 3 · 3 · 4 | 45 · 62 · 64 |
| Russian · Greek | Inter | 2 | 31 |
| Hebrew | Noto Sans Hebrew | 2 | 18 |
| Thai · Lao | Noto Sans Thai Looped · Sarabun · Noto Sans Lao Looped | 2 | 21–22 |
| Khmer · Burmese | Noto Sans Khmer · Padauk · Noto Sans Myanmar | 2 | 33 · 46 · 57 |
| Hindi | Noto Sans Devanagari · Mukta | 2 | 59 · 117 |
| Arabic | Noto Sans Arabic · Noto Naskh Arabic | 2 | 58 · 63 |
| Urdu | Noto Nastaliq Urdu | 2 | **168** |
| Korean | Noto Sans KR · IBM Plex Sans KR | 11 | 106 · 147 |
| Japanese | IBM Plex Sans JP · Noto Sans JP · BIZ UDPGothic | 47 | 438 · 557 · 658 |
| Simplified Chinese | Noto Sans SC | 27 | **782** |
| Traditional Chinese | Noto Sans TC · HK | 28 | **874 · 915** |

Budget (judgement): up to 100 KB on the first screen for an alphabet, 200 KB for Nastaliq or two scripts. For Chinese and Japanese either accept 0.5–1 MB per weight on a brand page, use the web font for headings only, or use the system fonts. A headline of fixed words can be cut to its own letters: `&text=` in the css2 address, or your own subset.

Weights, for the three files a Vietnamese page needs from the same service: Inter 400 alone 62 KB, 400 and 600 102 KB, three weights or the whole variable range 140 KB. Noto Sans 400 alone 72 KB, 400 and 700 already 213 KB. So the second weight is the expensive one and a third costs little: when a variable file is served, take the weights you need from it, and compare totals in the network panel. Static families (IBM Plex Sans Arabic, Sarabun, Be Vietnam Pro) pay in full for each weight, and can still be the lighter choice: for 400 and 600 together the Arabic file of Noto Sans Arabic was 163 KB, the two of IBM Plex Sans Arabic 87 KB.

## Self-hosting recipe

1. Take the original from the foundry or the google/fonts repository with its licence file. Note the version.
2. Cut one WOFF2 per script and keep the layout features. With fontTools (a build-time tool; this command was written from its known options and **not run** here, so check the result with `font-coverage.js`):

```bash
pyftsubset Inter.ttf --unicodes="U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB" \
  --layout-features='*' --flavor=woff2 --output-file=inter-vietnamese.woff2
```

   `--layout-features='*'` keeps `locl`, `tnum` and the joining and stacking rules. Never cut Arabic, Indic, Khmer or Burmese by single letters: keep the whole script, plus U+200C–200D and U+25CC.
3. Declare one `@font-face` per file, same family name, each with its `unicode-range`. The browser downloads a file only when the page has a character in its range. Copy the ranges Google serves for that family: open its css2 address in a browser.
4. Chinese, Japanese, Korean: keep the slices of the service (101–124 files per family), which Google groups by characters that occur together on real pages. Do not cut a "common 3,500 characters" file: names and places fall outside it.
5. Serve with `Cache-Control: public, max-age=31536000, immutable` and a hash in the file name.

```css
@font-face { font-family: Inter; src: url(/f/inter-vietnamese.3f2a.woff2) format("woff2"); font-weight: 100 900; font-display: swap;
  unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
```

WOFF2 alone is enough for today's browsers.

**Licence.** The SIL Open Font License lets you use, bundle and sell with a product, not sell the font by itself. Ship the licence text with the files. Cutting a font counts as modifying it: when the licence names a *Reserved Font Name*, the cut version normally needs another family name. Among the fonts here that applies to Source Sans 3, Source Serif 4, Source Code Pro, the Noto Sans CJK families, Lora, Merriweather, Assistant, David Libre, Scheherazade New and Pretendard. This is not legal advice. Windows fonts may be named in the list but not copied to a server.

## First paint and layout shift

- `font-display: swap` for text: the fallback shows at once, then changes. `optional` for body text when shifts matter more than the brand: on a slow visit the fallback stays. `block` only for icon fonts.
- **Match the fallback's size**, and the change is hardly seen:

```css
@font-face { font-family: "Inter Fallback"; src: local("Arial"), local("Liberation Sans"); size-adjust: 104.6%; ascent-override: 92.6%; descent-override: 23.1%; line-gap-override: 0%; }
:root { font-family: Inter, "Inter Fallback", system-ui, sans-serif; line-height: 1.6; }
```

  `size-adjust` = width of your text in the web font ÷ width in the fallback. The overrides = the web font's ascent and descent (in em) ÷ `size-adjust`. **Measure with text in the page's language**: Inter against Liberation Sans, which has Arial's widths, gave 104.6% in Vietnamese and 106.8% in English. With these values 2,500 characters of Vietnamese broke into as many lines as Inter at 320, 600 and 900 px; without them the fallback was 1 to 3 lines shorter.
- **Arial and Liberation Sans are not on every system** [Unverified: Android was not tested]. For phones add a second face with `src: local("Roboto")` and its own numbers (Inter against Roboto: 106.6% in Vietnamese, 107.5% in English), and list both.
- One set of numbers per site is enough when the languages differ by about 2%, as here: take the main language. Otherwise declare a face per language and choose it in the `:lang()` list.
- The fallback has to contain the language. Arial has no Thai, Khmer or Chinese: write one fallback face per script, over the system font of that platform, or leave size alone and set `line-height` and `min-height`.
- An explicit `line-height` without a unit removes most of the height change by itself.
- Browser support, from MDN's data: `size-adjust` Chrome 92, Firefox 92, Safari 17; `ascent-override` Chrome 87, Firefox 89, Safari 27.3. Where missing, the fallback just looks a little different.

## Preload

One file, the one that draws most of the letters above the fold: for Vietnamese the **Latin** file, since the Vietnamese one holds only the marked letters; for Thai or Arabic the file of that script.

```html
<link rel="preload" href="/f/inter-latin.3f2a.woff2" as="font" type="font/woff2" crossorigin>
```

`crossorigin` is needed even on your own server, or the preloaded file is not the one the page uses. Preload does not look at `unicode-range`: a list of every subset downloads every subset. Choose the file from the page's language on the server. Never preload Chinese or Japanese slices.

## Hosted services and privacy

- With the Google Fonts service the visitor's browser sends Google its IP address, the address asked for, the user agent and the referring page. Google says it uses the IP address to answer and for security, sets no cookies and does not log them, and that self-hosting sends it nothing.
- A Munich court (LG München I, 20 January 2022, 3 O 17493/20) held that passing a visitor's IP address to Google this way without consent broke data-protection law, noting that the fonts can be used without that connection, and awarded €100. One regional court, one case: whether it applies elsewhere is a question for a lawyer.
- The old speed argument, "the visitor already has it from another site", is gone: Chrome has split its cache by site since version 86.
- Default: self-host. Reasons to use the service: a prototype, or many scripts and no build step. Then add `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` and mention it in the privacy notice.

## Apps and documents

- iOS and Android: the system font already has every script here in some form, scales with the user's text size, and costs nothing. Bundle a font for the brand's headings, and check that the app falls back to the system font for scripts it lacks.
- PDF and Office files: embed the font, or the receiver may see another one. Some PDF libraries do no shaping ([Unverified] which ones): test Arabic, Thai, Khmer and Hindi in the real output before promising it. If letters come apart, print to PDF from a browser engine instead.
- Email: Gmail and several others ignore web fonts. Choose a system stack that covers the language.

## Check

Network panel, cache off: the number of files, the total, none twice, none from a host you did not intend. Then `scripts/font-coverage.js`: nothing in `failedToLoad`, and `declaredNotLoaded` empty or explained.
