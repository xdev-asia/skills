---
name: font-selection
description: Use when choosing, pairing, replacing or loading typefaces for a website, app or document in any language, and when adding a language to an existing product (Vietnamese, Polish, Romanian, Turkish, Bulgarian, Serbian, Greek, Arabic, Persian, Urdu, Hebrew, Thai, Lao, Khmer, Burmese, Hindi and other Indic scripts, Chinese, Japanese, Korean). Also when letters fall back to another font, show as empty boxes, or have marks that collide or are cut off; when Chinese or Japanese characters look foreign to local readers; when Arabic letters come apart; when figures in a table do not line up; when bold or italic looks fake; when a web font is heavy, late, flashes or shifts the layout; when setting font-family order, unicode-range, subsets, lang, line-height or line breaking per language; or when someone asks about a font's licence, self-hosting, or the privacy of Google Fonts.
metadata:
  author: xdev-asia
  version: "1.0.0"
  baseline-date: "2026-12-25"
---

# Font selection

Act as the typographer who also ships the CSS. Answer in the user's language; keep code, font names and identifiers in English.

**The style is the easy half.** What usually goes missing: the font does not contain the language, the line is too low for its marks, `lang` is absent so the wrong regional shapes appear, or nobody looked at real text. "Supports 200 languages" on a specimen page is a claim; a test string is a check.

The project's own brand fonts come first; this skill says which languages they cover and what to put beside them. For the type scale, weights and colour use `ui-ux-design` ([visual](../ui-ux-design/references/visual.md), if installed); this skill goes on from there for language.

## 1. Fill the brief

If the request does not say, choose and tell the user ([long form](assets/font-brief.md)).

```
                          (example: a clinic's booking site)
Languages now / next:     vi, en / km, zh-Hant within a year
Text:                     UI and short notes; no long reading
Smallest and largest:     13 px fine print, 40 px headline
Where:                    web on cheap Android phones, PDF receipts
Feeling, from the brand:  calm, plain, not technical
Must have:                figures that line up, weights 400 and 600, no italics
Licence and hosting:      open licence, own server
Weight budget:            100 KB of fonts on the first screen
```

"Next" decides more than "now": a font that covers today's language and not next year's is chosen twice.

## 2. Choose for the hardest language first

Start with the script that has the fewest good fonts or the tallest marks, then find the Latin that suits it. Not the other way round.

| language | start with | watch for |
|---|---|---|
| Vietnamese | Inter · Source Sans 3 · Be Vietnam Pro; reading: Literata | capitals need line height 1.45 in some fonts; `₫` is often missing |
| Polish, Czech, Romanian, Turkish | Inter · Source Sans 3 · IBM Plex Sans | Romanian Ș Ț (comma) are not Ş Ţ (cedilla); Turkish İ ı need `lang="tr"`; `₺` |
| Russian, Ukrainian, Kazakh | Inter · Source Sans 3; reading: Source Serif 4 | Kazakh letters are missing in many Cyrillic fonts |
| Bulgarian, Serbian | Source Sans 3 · Commissioner | need local shapes **and** `lang`; Inter has none, Sofia Sans shows Bulgarian ones to everybody but `lang="ru"` |
| Greek | Inter · Source Sans 3; reading: Literata | polytonic only if the text is old or religious |
| Arabic | Noto Sans Arabic · IBM Plex Sans Arabic; reading: Noto Naskh Arabic | no letter-spacing, no italic, tall lines |
| Persian | Vazirmatn; reading: Noto Naskh Arabic | an "Arabic" font may lack پ چ ژ گ and ۴ ۵ ۶ |
| Urdu | Noto Nastaliq Urdu; dense UI: Noto Naskh Arabic | Nastaliq needs line height 2.2 |
| Hebrew | Noto Sans Hebrew · Heebo; reading: Frank Ruhl Libre | no capitals, italic is rare |
| Thai | Noto Sans Thai Looped · Sarabun; loopless: Noto Sans Thai · Anuphan | looped for reading, loopless for display and brand |
| Lao · Khmer · Burmese | Noto Sans Lao Looped · Noto Sans Khmer · Noto Sans Myanmar (or Padauk) | tall stacks; no spaces between words; Zawgyi text |
| Hindi, Marathi, Nepali | Noto Sans Devanagari · Mukta | `lang` picks regional letters |
| Bengali, Tamil, other Indic | Noto Sans + the script | the Latin inside may be thin on accents |
| Chinese | Noto Sans SC (mainland) · TC (Taiwan) · HK (Hong Kong) | one family per region; `zh` alone is not enough |
| Japanese | Noto Sans JP · BIZ UDPGothic; reading: Noto Serif JP | never the Chinese font |
| Korean | Noto Sans KR · IBM Plex Sans KR · Pretendard | break lines between words in UI |
| code, tables | JetBrains Mono · IBM Plex Mono · Noto Sans Mono | Fira Code and DM Mono have no Vietnamese |

All of them are under the SIL Open Font License and, except Pretendard, on Google Fonts. Reasons, more options, system-font stacks and test strings: [languages](references/languages.md). **Check the chosen file yourself**: fonts change, and a brand font is not in the list.

Popular Latin fonts with **no Vietnamese**: DM Sans, Figtree, Poppins, Rubik, PT Sans, Golos Text, Sofia Sans. With **no figures of equal width** (`tabular-nums` does nothing): Be Vietnam Pro, DM Sans, Poppins, Lexend, Commissioner.

**Choose by the letters, not the name.** Set the user's own words (the longest label, a price, a name) in two or three candidates at the real size, look, pick, and write one sentence on why. If the look decides nothing, take the one that covers more of "next" and weighs less.

## 3. Pair across scripts

- Match **size and weight as seen**, not names. The Noto Sans families are designed to go together; an unrelated Latin and Thai may need the smaller-looking one enlarged with `size-adjust` until the short letters look the same height.
- One family for the interface, one more for long reading. Each script counts as a face to load, not as a style.
- **Order the list by who should draw the Latin letters.** The browser takes each character from the first font that has it. Thai and Arabic fonts carry their own Latin, often without Polish or Turkish letters.
- For Chinese and Japanese, do not simply put a Latin font first: it also takes `“ ” … —` and sets them narrow. Give the Latin a face limited by `unicode-range`:

```css
@font-face { font-family: "Latin for Han"; src: url(/f/inter-latin.woff2) format("woff2"); font-weight: 100 900; font-display: swap; unicode-range: U+0-B6, U+B8-FF, U+131, U+152-153, U+20AC; }
/* the same family again, or a guest called Nguyễn is drawn in two fonts; add the latin-ext file for Polish or Turkish names */
@font-face { font-family: "Latin for Han"; src: url(/f/inter-vietnamese.woff2) format("woff2"); font-weight: 100 900; font-display: swap; unicode-range: U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+308-309, U+323, U+329, U+1EA0-1EF9, U+20AB; }

/* 1. Each language sets values only */
:root          { --text: Inter, system-ui, sans-serif; --lh: 1.6; --lh-head: 1.3; }
:lang(th)      { --text: Inter, "Noto Sans Thai Looped", "Leelawadee UI", Thonburi, sans-serif; --lh: 1.7; --lh-head: 1.5; }
:lang(ar)      { --text: Inter, "Noto Sans Arabic", "Segoe UI", "Geeza Pro", sans-serif; --lh: 1.7; --lh-head: 1.5; }
:lang(ur)      { --text: Inter, "Noto Nastaliq Urdu", "Urdu Typesetting", serif; --lh: 2.2; --lh-head: 2; }
:lang(zh-Hans) { --text: "Latin for Han", "Noto Sans SC", "PingFang SC", "Microsoft YaHei UI", sans-serif; --lh: 1.7; --lh-head: 1.4; }
:lang(zh-Hant) { --text: "Latin for Han", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei UI", sans-serif; --lh: 1.7; --lh-head: 1.4; }
:lang(ja)      { --text: "Latin for Han", "Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", sans-serif; --lh: 1.7; --lh-head: 1.4; }
:lang(ko)      { --text: "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; --lh: 1.7; --lh-head: 1.4; word-break: keep-all; overflow-wrap: break-word; }

/* 2. One place uses them: the page, and every passage with its own lang */
:where(html, [lang])                    { font-family: var(--text); line-height: var(--lh); }
:where(h1, h2, h3)                      { line-height: var(--lh-head); }
:where(button, input, select, textarea) { font: inherit; }
:where(code, .code)                     { font-family: "JetBrains Mono", ui-monospace, monospace; }
.num                                    { font-variant-numeric: tabular-nums; }
.num, .code                             { white-space: nowrap; }  /* a price or a booking code never breaks in two */
```

- **Do not put `font-family` or `line-height` in the `:lang()` rule itself.** It matches every element inside the page, not only `<html>`, and it outranks `h1 { … }` and `code { … }`: headings get the body's line height and code loses its fixed-width font. Custom properties avoid that.
- **`lang` is part of the font choice.** On `<html>`, and on every passage in another language, the language switcher included. It selects the regional font when the system chooses, the regional letters inside a font, hyphenation, line breaks and capitals. Write one form everywhere: `:lang(zh-Hant)` does not match `lang="zh-TW"`. When a framework writes `zh-TW`, map it where `<html lang>` is set, or list both: `:is(:lang(zh-Hant), :lang(zh-TW))`.
- **Names and other user text** come in any language. Tag them only when you know the language, and check that the letters are in the page's fonts.
- **Right to left:** `dir="rtl"` on `<html>`, `<bdi>` around codes, prices and names, and one kind of digits in a column: European and Arabic digits may come from two fonts and do not line up.
- `lang` does not change shapes inside Noto Sans SC, TC, HK or JP as Google Fonts serves them: each has one region. Change the **family** with `:lang()`.

## 4. Set each script its own way

| script | line height, body · heading | also |
|---|---|---|
| Latin, Cyrillic, Greek, Hebrew | 1.5–1.6 · 1.2 (1.3 when Vietnamese shares the style) | Hebrew has no capitals |
| Vietnamese | 1.5–1.6 · 1.3; 1.45 for capitals, or in Be Vietnam Pro, Plus Jakarta Sans, Lora | no `overflow: hidden` that hugs the letters |
| Arabic, Persian | 1.7 · 1.5 | letter-spacing 0 |
| Urdu in Nastaliq | 2.2 · 2 | 18 px and up |
| Thai, Lao, Indic | 1.7 · 1.5 | letter-spacing 0 |
| Khmer, Burmese | 1.8 · 1.6 | letter-spacing 0 |
| Chinese, Japanese, Korean | 1.7 · 1.4 | emphasis by weight or dots, not slant |

- `line-height: normal` is not a safe default: it ranges from 1.0 (BIZ UDPGothic, Nanum Gothic) to 2.5 (Noto Nastaliq Urdu), and in Sarabun, Inter with Vietnamese and Noto Sans Khmer it is lower than their own marks.
- Body 16 px or more for every script; 14 px the floor for dense or stacked ones, where Latin may use 13.
- Italic belongs to Latin, Cyrillic and Greek. Elsewhere use weight, colour or a box; `font-synthesis-style: none` stops the browser from slanting by itself. Leave weight alone where system fonts are used: a system with only a regular font would lose its bold headings.
- Capitals exist only in Latin, Cyrillic, Greek (and a few others): do not build hierarchy on them. `text-transform: uppercase` is right for Turkish and Greek only with `lang`.
- Line breaks: leave Thai, Lao, Khmer and Burmese to the browser's dictionary, never `word-break: break-all`. Korean UI `keep-all`. Hyphens need `lang` and a dictionary.
- Justify only long reading in wide columns; start-aligned is safer in UI, and for Arabic above all.

## 5. Load only what the page needs

WOFF2, own server, split by `unicode-range`, `font-display: swap`, a fallback with matched metrics, preload for the one file that draws the first screen. Measured on one page of about 3,000 characters: Vietnamese 45–64 KB, Thai 22 KB, Urdu Nastaliq 168 KB, Korean 106 KB, Japanese 557 KB in 47 files, Chinese 780–915 KB; **more for each further weight, by an amount that differs per family: measure the weights you ship**. For Chinese and Japanese, system fonts are a serious option. Recipes, budgets, licence and privacy: [loading](references/loading.md).

## 6. Prove it

Not done until this has run; say what ran and what did not.

1. Paste [scripts/font-coverage.js](scripts/font-coverage.js) in the console of a real page in **each** language. For a language with no page yet, set `window.fontCheck = ['km', 'zh-Hant']` first. Fix everything under `problems`, with two exceptions to explain instead: `notInAnyListedFont` for a script you left to the system fonts on purpose, and `lang` on names whose language you do not know. Then read `drawnByAnotherFont` and check it is the pair you chose.
2. **Look at a picture** of each language at the smallest and largest size, 320 px wide, in a heading, a button, a table and two full lines. Use the [test strings](references/languages.md#test-strings).
3. Once with web fonts blocked: is the fallback readable, and does the page keep its height?
4. On the platforms in the brief. Your machine's installed fonts hide missing ones.
5. Ask a reader of the language to look, before launch. You can check that letters exist; not that they feel right. Say plainly when nobody has.

## Common mistakes

| mistake | instead |
|---|---|
| "Supports Latin Extended" taken as Vietnamese | Test `ẤẦẨẪẬ ỖỘ Ữ Ự ₫` in the file |
| One CJK font for China, Taiwan, Hong Kong and Japan | One family per region, chosen with `:lang()` |
| `:lang(th) { font-family: … }` | `:lang(th) { --text: … }`, used once on `html` and `[lang]` |
| Latin file only beside a Chinese or Japanese font | Add the Vietnamese and `latin-ext` files: names stay in one font |
| `lang="en"` left on a translated page | Set it from the same value that picks the translation |
| Letters in two typefaces inside one word | Change the font, or give the whole language another one; never patch single letters |
| Same tracking for every language | Reset to 0 for Arabic, Thai, Khmer, Burmese and Indic |
| Weights 100 to 900 loaded "to be safe" | The two or three in the brief, or one variable file |
| Preloading every subset | One file; preload ignores `unicode-range` |
| Marks cut in a button after translation | `min-height` and padding, not a fixed height |
| Copying a Windows or Apple font to the server | Name it in the list instead; Microsoft's terms give no right to self-host it. Read the licence of any other |
| "Supports all languages" in the summary | The languages tested, on which browser, by script and by eye |
