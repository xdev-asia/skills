# Sources

All opened on **2026-12-25**. Font choices, line heights, smallest sizes, budgets and every sentence called judgement are this skill's own conventions.

## Measured here
Chrome 159 on Linux, fonts from the css2 service, and the regular file of each family in the google/fonts repository. Another version, browser or system may differ.
- **Letter coverage, OpenType `locl` and default metrics**: read from about 140 font files at [google/fonts](https://github.com/google/fonts/tree/main/ofl); names, licence, subsets, axes from each family's `METADATA.pb` (for example [Be Vietnam Pro](https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/METADATA.pb)). "Missing" means missing from that file.
- **Every recommended family answers** at `https://fonts.googleapis.com/css2?family=…`; the number of files is counted there.
- **Mark heights**: canvas, one test string per language at 200 px, regular weight. Taller combinations exist.
- **Regional shapes**: the same text under two `lang` values, compared pixel for pixel (Han, Bulgarian, Serbian, Urdu digits). Loops in Thai and Lao: by eye.
- **Equal figures**: ten digits, twenty times each, with and without `tabular-nums`.
- **Weights**: network panel, first 3,000 characters of the Universal Declaration from [efele.net/udhr](https://efele.net/udhr/).
- **NFD, letter-spacing on Arabic, capitals under `lang`, `keep-all`, `auto-phrase`, `:lang()` matching, `text-autospace` default, fallback metrics**: small test pages.
- **`:lang()` overriding `code` and `h1`**: computed styles on two small pages, with the property in the `:lang()` rule and with custom properties.
- **Second measurement by another run, 320 px, six languages**: Vietnamese names on Japanese and Chinese pages, weights of Noto Sans Arabic and IBM Plex Sans Arabic, fallback numbers against Roboto, `slashed-zero` in Inter.
- The coverage script against the browser's own report (`CSS.getPlatformFontsForNode`): the counted missing letters agreed on the seeded page.

## Scripts and layout
- W3C layout requirements: [Japanese](https://www.w3.org/TR/jlreq/) (2.4.2 line gap, 3.1.7 line start), [Chinese](https://www.w3.org/TR/clreq/) (3.1.1 typefaces, 5.1 punctuation by region, 6.2 justification, 6.4 line gap), [Korean](https://www.w3.org/TR/klreq/) (7.1.1 line breaking), [Arabic and Persian](https://www.w3.org/TR/alreq/) (writing styles, digits, 7.2 justification, 7.3 stretching), [Indic](https://www.w3.org/TR/ilreq/) (syllables, letter spacing). The South-East Asian address `/TR/sealreq/` returned 404; the [Thai](https://www.w3.org/TR/thai-lreq/), [Lao](https://www.w3.org/TR/laoo-lreq/), [Khmer](https://www.w3.org/TR/khmr-lreq/), [Hebrew](https://www.w3.org/TR/hebr-lreq/) and [Urdu](https://www.w3.org/TR/arab-ur-lreq/) documents are mostly lists of links.
- Orthography notes by Richard Ishida: [Thai](https://r12a.github.io/scripts/thai/th.html) (loops, italic, sara am), [Lao](https://r12a.github.io/scripts/laoo/lo.html), [Khmer](https://r12a.github.io/scripts/khmr/km.html) (stacks, styles), [Burmese](https://r12a.github.io/scripts/mymr/my.html), [Urdu](https://r12a.github.io/scripts/arab/ur.html), [Arabic](https://r12a.github.io/scripts/arab/arb.html), [Hebrew](https://r12a.github.io/scripts/hebr/he.html) (italic, bold), [Hindi](https://r12a.github.io/scripts/deva/hi.html) (emphasis, Marathi forms). His Thai page says both Noto Thai faces have loops; the served Noto Sans Thai has none.
- W3C articles: [line breaking](https://www.w3.org/International/articles/typography/linebreak.en), [justification](https://www.w3.org/International/articles/typography/justification.en), [why use lang](https://www.w3.org/International/questions/qa-lang-why), [styling by language](https://www.w3.org/International/questions/qa-css-lang), [language tags](https://www.w3.org/International/articles/language-tags/).
- Unicode: [Han unification](https://www.unicode.org/faq/han_cjk.html), [Myanmar and Zawgyi](https://www.unicode.org/faq/myanmar.html). [myanmar-tools](https://github.com/google/myanmar-tools): detector and converter; the last release found is from 2020.
- Diacritics: [Microsoft character design standards](https://learn.microsoft.com/en-us/typography/develop/character-design-standards/diacritics) (Romanian comma, Turkish cedilla); [Vietnamese Typography](https://www.vietnamesetypography.com/design-challenges/) (where the marks sit, capitals). [OpenType language tags](https://learn.microsoft.com/en-us/typography/opentype/spec/languagetags).

## CSS
- [CSS Text 3](https://www.w3.org/TR/css-text-3/) (cursive scripts and letter-spacing, Korean breaking, Turkish i), [CSS Text 4](https://www.w3.org/TR/css-text-4/) (`auto-phrase`, `text-autospace`), [CSS Fonts 4](https://www.w3.org/TR/css-fonts-4/) (language in a font, `unicode-range`, synthesis; it also drafts a `generic(nastaliq)` name).
- MDN: [letter-spacing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/letter-spacing), [text-transform](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-transform), [font-synthesis](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis), [hyphens](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hyphens), [word-break](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/word-break), [line-break](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-break), [font-display](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display), [preload](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload). Browser versions: [browser-compat-data](https://github.com/mdn/browser-compat-data); its `hyphens` list has no entry for Vietnamese or Thai, and marks Polish and Turkish as not supported in Chrome.
- [WCAG 2.2, text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html), with the exception for scripts that do not use a property.

## Sizes and line heights others use
- [BBC World Service site code](https://github.com/bbc/simorgh/tree/latest/src/app/components/ThemeProvider/fontScripts): sizes and line heights per script.
- [Digital Agency, Japan](https://design.digital.go.jp/dads/foundations/typography/); [KRDS, Korea](https://www.krds.go.kr/html/site/style/style_03.html).
- Material Design: [version 1](https://m1.material.io/style/typography.html) (tall and dense scripts one size step larger with more line height; avoid Bold in tall scripts), [version 2](https://m2.material.io/design/typography/language-support.html) (Vietnamese counted as tall). Both are old.

## Fonts on systems
- Windows: [Windows 11 list](https://learn.microsoft.com/en-us/typography/fonts/windows_11_font_list) (Urdu Typesetting is in an optional package), [script and font support](https://learn.microsoft.com/en-us/globalization/fonts-layout/font-support), [Segoe UI](https://learn.microsoft.com/en-us/typography/font-list/segoe-ui), [Leelawadee UI](https://learn.microsoft.com/en-us/typography/font-list/leelawadee-ui).
- Apple: [system fonts](https://developer.apple.com/fonts/system-fonts/). Some are marked as downloaded on demand, PingFang HK among them.
- Android: [fonts.xml](https://github.com/aosp-mirror/platform_frameworks_base/blob/main/data/fonts/fonts.xml): Noto per script. Makers change it.

## Loading, licence, privacy
- web.dev: [font best practices](https://web.dev/articles/font-best-practices), [reduce font size](https://web.dev/articles/reduce-webfont-size). Chrome: [improved fallbacks](https://developer.chrome.com/blog/font-fallbacks), [cache partitioning](https://developer.chrome.com/blog/http-cache-partitioning). Google: [css2 service](https://developers.google.com/fonts/docs/css2), [how Korean was sliced](https://developers.googleblog.com/en/google-fonts-launches-korean-support/).
- [OFL FAQ](https://openfontlicense.org/ofl-faq/): 2.6 subsetting is modification; 5.1 reserved names. [Microsoft font redistribution FAQ](https://learn.microsoft.com/en-us/typography/fonts/font-faq).
- [Google Fonts FAQ](https://fonts.google.com/faq): privacy; Google Sans open since November 2025. [Noto, how to use](https://fonts.google.com/noto/use).
- LG München I, 20 January 2022, 3 O 17493/20: [text of the judgment](https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2022-N-612). Whether it was appealed or followed was not checked.
- [Noto CJK](https://github.com/notofonts/noto-cjk/blob/main/Sans/README.md): regional and full files. [Pretendard](https://github.com/orioncactus/pretendard): licence; last release found v1.3.9, November 2023; its letters were not read here. [Can I email, @font-face](https://www.caniemail.com/features/css-at-font-face/).

## Not verified
- How any of this looks on Windows, macOS, iOS, Android, Firefox or Safari.
- Whether readers of each language prefer these fonts: no user study was looked for, and no native reader checked the samples.
- Which PDF libraries shape complex scripts; the `pyftsubset` command, which was not run.
- Smallest sizes per script: conventions, supported only by the guides above.
