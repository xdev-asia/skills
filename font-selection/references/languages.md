# Languages

How to read this file. **Checked** = read from the font file and its METADATA in the google/fonts repository on 2026-12-25, or rendered in Chrome 159. Everything called "reading", "calm", "start with" is **judgement**. *Marks* = height of the test string's tallest letter plus its deepest one, in em: at a lower line height two lines can touch. *Normal* = the line height the browser uses for `normal`.

Contents: [Latin and Vietnamese](#vietnamese) · [Cyrillic](#cyrillic) · [Greek](#greek) · [Arabic script](#arabic-persian-urdu) · [Hebrew](#hebrew) · [Thai, Lao, Khmer, Burmese](#thai-lao-khmer-burmese) · [Indic](#indic-scripts) · [Chinese, Japanese, Korean](#chinese-japanese-korean) · [Figures and code](#figures-and-code) · [Many languages, one family](#many-languages-one-family) · [Setting table](#setting-table) · [Test strings](#test-strings)

## Vietnamese

Latin with two marks on one vowel. The font needs U+1EA0–U+1EF9, Ă Â Đ Ê Ô Ơ Ư and `₫`.

| font | for | marks · normal | checked notes |
|---|---|---|---|
| Inter | UI, all sizes; also Cyrillic and Greek | 1.32 · 1.21 | real italic; needs `tabular-nums` |
| Source Sans 3 | dense UI, forms, long pages | **1.19** · 1.42 | lowest marks of the 13 measured; figures already of equal width; x-height is small: 15 looks like Inter's 13 |
| Be Vietnam Pro | brand and headings; drawn around Vietnamese | 1.43 · 1.26 | figures of unequal width and no `tnum`; no Romanian Ș Ț, no `₺`; static weights |
| Literata · Source Serif 4 | long reading | 1.37 · 1.24 | real italics, optical sizes |

System: `system-ui, "Segoe UI", Roboto, sans-serif`.

- Marks of others: Noto Sans 1.29, Roboto 1.28, IBM Plex Sans 1.28, Montserrat 1.20, Lexend 1.30, Lora 1.39, Plus Jakarta Sans 1.41. Capitals set these numbers; small letters alone need 1.13–1.22. So headings in sentence case start at 1.3, as `ui-ux-design` says, and capitals or the fonts above 1.35 take 1.45. Seen on screen: at 1.3 the marks of Ỗ and Ấ touch the g and y above in Be Vietnam Pro, Lora and Plus Jakarta Sans; at 1.45 they do not.
- **No Vietnamese at all:** DM Sans, Figtree, Poppins, Rubik, PT Sans, PT Serif, Golos Text, Sofia Sans, Fira Code, DM Mono.
- **Vietnamese but no `₫`:** Lora, Geist, Onest, Google Sans Flex, Estedad. The price falls to another font. Write `VND` or choose another font.
- **Store text composed (NFC).** Text pasted from some systems has the marks apart (NFD). With files cut by `unicode-range`, `ễ` in NFD fell to another font inside a font that has it.
- Marks are drawn beside, above or on either side of the circumflex depending on the font: compare `ế ề ể ẫ` at the smallest size before choosing.

## Other Latin

Inter, Source Sans 3 and IBM Plex Sans (figures of equal width by default) hold every language here.

- **Romanian** uses comma-below: Ș ș Ț ț (U+0218–U+021B). The cedilla letters Ş Ţ are a different character, right for Turkish Ş. Look for the wrong ones in old data and replace them there. Many fonts redraw them under `lang="ro"`; do not rely on it.
- **Turkish, Azerbaijani**: i → İ and ı → I. `text-transform: uppercase` gives `İSTANBUL` only under `lang="tr"`; without it, `ISTANBUL`. `₺` is missing in Be Vietnam Pro, Open Sans, JetBrains Mono, Roboto Mono, Geist, Google Sans Flex.
- **Polish, Czech, Hungarian**: check Ł Ż Ů Ő and ď ť, whose caron looks like an apostrophe. These are often absent from the Latin that comes with other scripts: IBM Plex Sans Thai, IBM Plex Sans Arabic, IBM Plex Sans JP and KR, Noto Sans SC, TC, JP and KR, Nanum Gothic, Kantumruy Pro lack several. Put a real Latin font first.
- **German** ß becomes SS in capitals; long words need `lang="de"` and `hyphens: auto`, or `overflow-wrap`.

## Cyrillic

| font | Bulgarian | Serbian | Kazakh Ә Ғ Қ Ң |
|---|---|---|---|
| Source Sans 3 · Source Serif 4 | yes | yes | yes |
| Commissioner · Lora | yes | yes | yes |
| Google Sans | yes | yes | yes |
| Manrope | yes | no change seen | **missing** |
| Noto Sans | none | yes | yes |
| Inter · Roboto | none | none | yes |
| JetBrains Mono | none | none | **missing** |
| Sofia Sans | **always, unless `lang="ru"`** | shows the Bulgarian forms | **missing** |

"Yes" for Bulgarian and Serbian means the letters were seen to change on screen with `lang`. Apart from Sofia Sans they show **only** with `lang="bg"` or `lang="sr"`. Sofia Sans works the other way round: Ukrainian, Serbian or untagged Russian text in it gets Bulgarian letters. Bulgarian readers know both forms: the local one is a preference that a local brand will notice, not an error to block a release (judgement). Serbian differs most in *italic* б г д п т. PT Serif Italic did not change. Commissioner has no figures of equal width.

System: `system-ui, "Segoe UI", Roboto`.

## Greek

Inter, Source Sans 3, Commissioner; reading: Literata, Source Serif 4. Polytonic (ἀ ὖ ᾳ) is complete in Inter, Source Sans 3, Literata, Noto Sans and Noto Serif, not in Roboto, IBM Plex Sans or Source Serif 4. In capitals Greek drops its accents: `text-transform: uppercase` does that only under `lang="el"`.

## Arabic, Persian, Urdu

Naskh is the ordinary book and screen style. Nastaliq slopes and hangs. It is the usual style for Urdu in Pakistan; in Iran it is the admired hand for titles and verse, while running Persian is set in Naskh. "Sans" and Kufi designs suit interfaces and headings (judgement).

| font | for | marks · normal | checked notes |
|---|---|---|---|
| Noto Sans Arabic | UI, Arabic and Persian and Urdu letters | 1.45 · 2.11 | very tall `normal`: always set line-height. Noto Sans Arabic UI is a lower cut for buttons (`normal` 1.36), served without Latin |
| IBM Plex Sans Arabic | UI with a technical feeling | 1.45 · 1.50 | static weights; its Latin lacks Polish and Turkish |
| Vazirmatn | Persian UI | 1.67 · 1.56 | variable; own Latin |
| Noto Naskh Arabic · Amiri | long reading | 1.30 · 1.71; 1.80 · 1.76 | Amiri is bookish |
| Noto Nastaliq Urdu | Urdu | 2.14 · 2.50 | 168 KB for one page |
| Gulzar | Urdu, short text | 1.84 · 2.70 | one weight |

System: Arabic, Persian `"Segoe UI", "Geeza Pro", "Noto Naskh Arabic", sans-serif`; Urdu `"Noto Nastaliq Urdu", "Urdu Typesetting", serif` (Apple systems include the first; on Windows 11 the second is an optional download).

- **An Arabic font is not a Persian font.** Readex Pro lacks پ چ ژ گ ک ی and the Persian digits; Tajawal lacks چ ژ گ ک ی and the digits; Rubik lacks Urdu ٹ ڈ ڑ ہ ے.
- `lang` matters here too: the digits ۴ ۶ ۷ have other shapes in Urdu. In Noto Naskh Arabic they changed under `lang="ur"`, not under `fa`.
- Digits: Persian uses U+06F0–06F9, eastern Arab countries U+0660–0669, the Maghreb European digits. Format with `Intl` and the full locale; do not swap digits by font.
- Letter-spacing 0. CSS says not to break joined letters and Chrome 159 ignores letter-spacing on Arabic, but support differs, so a design that depends on tracking is lost.
- No italic. Slanting exists but has no fixed meaning; weight or colour carries emphasis.
- Justified text in browsers stretches only the word spaces, which opens white rivers. Start-align.

## Hebrew

UI: Noto Sans Hebrew (marks 0.95 · normal 1.36), Heebo (its Latin is Roboto's), IBM Plex Sans Hebrew. Reading: Frank Ruhl Libre, Noto Serif Hebrew. System: `"Segoe UI", "Arial Hebrew", sans-serif`. David Libre has a `normal` line height of 1.0.

No capitals; italic exists but is rare and even its direction is not agreed, so emphasise with a slightly bolder weight. Vowel points (niqqud) appear in teaching, poetry and children's text: test `בְּרֵאשִׁית` if the product has them. Hebrew letters all have one height, between Latin capitals and small letters: compare sizes by eye when both share a line (judgement).

## Thai, Lao, Khmer, Burmese

**Looped or loopless.** Thai letters traditionally carry small open loops. Loopless designs look like Latin and are used mostly for advertising and titles. For body text, forms and older readers use looped (judgement, consistent with W3C notes).

| script | start with | marks · normal |
|---|---|---|
| Thai, looped | Noto Sans Thai Looped · Sarabun (used by the Thai state gazette) · IBM Plex Sans Thai Looped; reading: Noto Serif Thai | 1.42 · 1.60; Sarabun **1.58 · 1.30** |
| Thai, loopless | Noto Sans Thai · IBM Plex Sans Thai · Anuphan · Prompt · Kanit | 1.28 · 1.51; Anuphan 1.34 · 1.30 |
| Lao | Noto Sans Lao Looped; loopless: Noto Sans Lao · Phetsarath (no Latin) | 1.43 · 1.60; 1.39 · 1.65 |
| Khmer | Noto Sans Khmer · Kantumruy Pro (light, modern); reading: Noto Serif Khmer | **1.42 · 1.36**; **1.34 · 1.18**; **1.64 · 1.36** |
| Burmese | Noto Sans Myanmar · Padauk | 1.54 · 2.18; 1.38 · 1.47 |

Bold = the browser's `normal` is lower than the font's own marks.

System: Thai `"Leelawadee UI", Thonburi`; Lao `"Leelawadee UI", "Lao Sangam MN"`; Khmer `"Leelawadee UI", "Khmer Sangam MN"`; Burmese `"Myanmar Text", "Myanmar Sangam MN"`; then `sans-serif`, which is Noto on Android.

- The plain names mislead: **Noto Sans Thai** and **IBM Plex Sans Thai** are the loopless ones. Google Sans is looped.
- Thai and Vietnamese in one family: Sarabun, Prompt, Kanit. Anuphan lacks Ỷ ỷ.
- No spaces between words. Lines must break between words, which browsers do with a dictionary; `<wbr>` or U+200B corrects one bad break. Do not scatter U+200B by hand through the text: nobody can see it, and search breaks.
- Letter-spacing 0: Khmer and Burmese stacks must stay whole, and Thai sara am ำ needs special handling when letters are spaced.
- Khmer has a display style, Muol or Moul, for titles and signs. Never for body.
- Noto Serif Myanmar has no Latin and no European digits: pair it.
- **Burmese: Unicode or Zawgyi?** Zawgyi is an old encoding that uses the same code points in another order, so no font can show both correctly. Store Unicode; detect and convert old user text with [myanmar-tools](https://github.com/google/myanmar-tools), not with a hand-written rule. If Burmese looks scrambled in a good font, suspect the data.

## Indic scripts

| script | UI | reading or brand | checked notes |
|---|---|---|---|
| Devanagari (Hindi, Marathi, Nepali) | Noto Sans Devanagari · Mukta | Noto Serif Devanagari · Tiro Devanagari Hindi | marks 1.29–1.32; regional forms under `lang="mr"` and `"ne"` |
| Bengali, Assamese | Noto Sans Bengali · Hind Siliguri | Noto Serif Bengali | 1.24 |
| Tamil | Noto Sans Tamil · Mukta Malar | Anek Tamil | 1.17; words are long, letters wide |
| Telugu · Kannada | Noto Sans Telugu · Noto Sans Kannada | | 1.34 · 1.26 |
| Malayalam | Noto Sans Malayalam · Manjari | | 1.16; Manjari's `normal` is 1.10 |
| Gujarati | Noto Sans Gujarati · Mukta Vaani | | 1.17; Hind Vadodara lacks the Gujarati digits |
| Gurmukhi (Punjabi) | Noto Sans Gurmukhi · Mukta Mahee | | 1.30 |
| Odia · Sinhala | Noto Sans Oriya · Noto Sans Sinhala | | 1.24 (Sinhala) |

System: `"Nirmala UI", "Kohinoor Devanagari", sans-serif` (on Apple: Kohinoor Bangla, Kohinoor Gujarati, Kohinoor Telugu, Tamil Sangam MN and so on).

- Joined letters (conjuncts) must not be cut by tracking, a drop cap or a one-letter avatar: cut by grapheme cluster (`Intl.Segmenter`), and look: Node 24 still splits Tamil ஸ்ரீ and Burmese ကျွန်ုပ် inside what readers see as one unit.
- Italic and bold are not traditional emphasis in Hindi. Google's older Material guidance advised against Bold in these scripts because readers found it too heavy: try 500 or 600.
- Money and counts group as 12,34,567: `Intl.NumberFormat('hi-IN')`.

## Chinese, Japanese, Korean

One code point, several correct drawings. Unicode encodes 直 骨 令 once; China, Taiwan, Hong Kong, Japan and Korea draw them differently. The wrong region stays readable and looks foreign.

| language and tag | UI | reading or brand | system |
|---|---|---|---|
| Simplified, `zh-Hans` | Noto Sans SC | Noto Serif SC | `"PingFang SC", "Microsoft YaHei UI"` |
| Traditional, Taiwan, `zh-Hant` | Noto Sans TC | Noto Serif TC · LXGW WenKai TC (brush-like) | `"PingFang TC", "Microsoft JhengHei UI"` |
| Hong Kong, `zh-Hant-HK` | Noto Sans HK · Chiron Hei HK | Noto Serif HK · Chiron Sung HK | `"PingFang HK", "Microsoft JhengHei UI"` |
| Japanese, `ja` | Noto Sans JP · BIZ UDPGothic (a "universal design" face) · IBM Plex Sans JP | Noto Serif JP · Shippori Mincho | `"Hiragino Sans", "Yu Gothic UI"` |
| Korean, `ko` | Noto Sans KR · IBM Plex Sans KR · Pretendard | Noto Serif KR · Gowun Dodum | `"Apple SD Gothic Neo", "Malgun Gothic"` |

- **The served fonts hold one region each.** Under `lang="ja"`, Noto Sans SC drew exactly the same pixels as under `zh-Hans`; so did JP, TC and Chiron Hei HK when their `lang` changed. The full "Noto Sans CJK" files are made to switch by `lang`, at about twice the size.
- Two different characters are not a font matter: 国 and 國 need a translation. Noto Sans JP lacks many simplified characters (11 of 17 in one ordinary sentence), so Chinese in it falls apart into two fonts.
- With no web font the system picks by `lang`: 直 changed between `ja` and `zh-Hans` in the same generic font.
- Punctuation belongs to the region: mainland commas sit low and to the side, Taiwan and Hong Kong centre them; quotation marks are “ ” against 「 」. Hence the `unicode-range` face for Latin.
- Latin letters look small beside Han. Enlarge the Latin face 3–8% with `size-adjust` if it shows (judgement).
- Space between Han and Latin: `text-autospace: normal`. Chrome 159 starts at `no-autospace`, although the draft says `normal`. Do not type spaces by hand.
- Emphasis: weight, 「 」 or dots (`text-emphasis: dot`), not slant.
- Lines: Chinese and Japanese break between characters, with rules for punctuation; `line-break: strict` for Japanese books. Headings: `word-break: auto-phrase` (Chrome 119 and later) or `<wbr>`. Korean may break at syllables or words: words in UI and ragged text (`keep-all` with `overflow-wrap: break-word`), syllables in narrow justified columns.
- Body text is justified in Chinese and Japanese books. On a phone keep it start-aligned unless the column is a whole number of characters.
- Government guides agree on the size: Japan's Digital Agency, 16 px and up, never below 14, line height at least 1.5; Korea's KRDS, 16 px and up, 17 for its own font, at least 1.5.
- Thin weights (100–300) suffer first in dense characters: stay at 400 and up for text (judgement).

## Figures and code

- A column of numbers needs figures of equal width. Equal by default: IBM Plex Sans, Source Sans 3, Source Serif 4, Noto Sans, Noto Serif, Roboto, Open Sans, Nunito Sans, Heebo and the Noto CJK families. With `font-variant-numeric: tabular-nums`: Inter, Google Sans, Geist, Manrope, Public Sans, Figtree, Plus Jakarta Sans, Montserrat, Lora, Literata, Merriweather. **Neither, `tabular-nums` changes nothing:** Be Vietnam Pro, DM Sans, Poppins, Lexend, Commissioner, Assistant, BIZ UDPGothic. Then set the numbers in another family. Equal figures can still slip where the font kerns `11` (seen in Liberation Sans, which has Arial's widths): `font-kerning: none` on the column.
- Code: JetBrains Mono, IBM Plex Mono, Noto Sans Mono, Source Code Pro. All four have Vietnamese and Cyrillic; Greek is missing in IBM Plex Mono. For codes `0` and `O` must differ: IBM Plex Mono and JetBrains Mono do it by themselves. `font-variant-numeric: slashed-zero` works only if the font has it; Inter as Google serves it does not. Ligatures such as `=>` off where people read codes letter by letter: `font-variant-ligatures: none`.
- Han in code is two columns wide only in a font made for it, such as Noto Sans Mono CJK.

## Many languages, one family

- **Noto Sans** plus one Noto family per script: the widest reach, plain in character.
- **Google Sans**: one name, open licence since November 2025, with Latin, Vietnamese, Cyrillic, Greek, Arabic, Hebrew, Thai (looped), Lao, Khmer and the main Indic scripts; every test string for them was covered. No Burmese, Chinese, Japanese or Korean. Weights 400–700. It is recognisably another company's typeface: fine for a tool, a poor voice for a brand (judgement).
- **IBM Plex Sans**: Latin, Cyrillic, Greek, and separate families for Arabic, Hebrew, Thai, Devanagari, Japanese, Korean. A stronger common voice than Noto (judgement).

## Setting table

Starting points, not laws. The BBC column is what the BBC World Service site's code uses for body text on phones and wide screens (line height ÷ size).

| script | body | heading | smallest | BBC |
|---|---|---|---|---|
| Latin, Cyrillic, Greek, Hebrew | 1.5–1.6 | 1.2 | 13 | 1.33–1.38 |
| Vietnamese | 1.5–1.6 | 1.3 (1.45) | 13 | 1.33–1.38 |
| Arabic, Persian | 1.7 | 1.5 | 14 | 1.60–1.63 |
| Urdu Nastaliq | 2.2 | 2.0 | 18 | (as Arabic, in Naskh) |
| Thai, Lao | 1.7 | 1.5 | 14 | 1.38–1.75 |
| Khmer · Burmese | 1.8 | 1.6 | 14 | Burmese 1.73–1.78 |
| Devanagari | 1.7 | 1.5 | 14 | 1.47–1.75 |
| Bengali · Tamil · Sinhala | 1.7 | 1.5 | 14 | 1.88–2.00 · 1.67–2.00 · 1.56 |
| Chinese, Japanese, Korean | 1.7 (1.5–2.0) | 1.4 | 14 | 1.38–1.75 |

- W3C's Japanese and Chinese requirements put the gap between lines at half to one character: 1.5–2.0. Longer lines take the larger value.
- WCAG 2.2, 1.4.12 lets people set line height 1.5, letter-spacing 0.12 em and word-spacing 0.16 em; the text must survive. A script that does not use one of these is excepted.
- Two scripts in one line take the taller one's line height. Set it on the block, not on the inner span.
- Fixed heights fail first in Burmese, Khmer, Nastaliq and capitals in Vietnamese: `min-height` and padding.

## Test strings

`scripts/font-coverage.js` holds these. Two lines each, in a heading, a button and a table cell.

| | string |
|---|---|
| vi | ẤẦẨẪẬ ỖỘ ẲẴẶ Ữ Ự – Nguyễn Hữu Phước, Đặng Thuỵ · 1.250.000 ₫ |
| pl · cs · ro · tr | Zażółć gęślą jaźń ĄĘŁ · Příliš žluťoučký kůň ĎŤŇ · Știință și viață Țară · İstanbul ılık ığdır ŞĞ ₺ |
| ru · uk · bg · sr · kk | Съешь ещё булок ₽ · Ґанок, їжак, єдність ₴ · Щъркел, вълк, жаба · Љубав, ђак, џеп, *бгдпт* · Әңгіме қазақ ғұмыр ₸ |
| el | Ξεσκεπάζω ΰ ΐ Ϊ |
| ar · fa · ur | مرحبًا بالعالم، ٠١٢٣٤٥٦٧٨٩ ؟ · پژوهشگاه چگونگی گزارش می‌نویسیم ۴۵۶ · پیچھے چھوٹے ٹکڑے ڈھونڈیں ہے۔ ۴۵۶۷ |
| he | שלום עולם ךםןףץ ₪ |
| th · lo | ผู้ใหญ่ ปู่ ที่นี่ น้ำ กตัญญู ฿ · ຢູ່ທີ່ນີ້ ຜູ້ໃຫຍ່ ນ້ຳ ₭ |
| km · my | ព្រះរាជាណាចក្រកម្ពុជា ស្ត្រី ខ្ញុំ ៛ · မြန်မာဘာသာ ကျွန်ုပ် မင်္ဂလာ |
| hi · bn · ta | क्षत्रिय द्वितीय हिन्दी ज़रूरत ₹ · বাংলা ক্ষুদ্র দ্বিতীয় শ্রী ৳ · தமிழ் ஸ்ரீ கூட்டு |
| te · kn · ml | తెలుగు స్త్రీ క్ష్మ · ಕನ್ನಡ ಸ್ತ್ರೀ · മലയാളം സ്ത്രീ ൻർൽ |
| gu · pa · si | ગુજરાતી ક્ષેત્ર શ્રી · ਪੰਜਾਬੀ ਸ੍ਰੀ ਕ੍ਰਿਪਾ · සිංහල ශ්‍රී ක්ෂේත්‍ර |
| zh-Hans · zh-Hant · HK | 直骨令 国说这们 “你好”…… · 直骨令 國說這們 「你好」 · 嘅咗喺冇佢哋 |
| ja · ko | 直骨令 読売 あいうアイウ「、。」 · 한글 뷁 쀍 직 ₩ |

The strings are for letters and marks, not sentences to publish. They were written by a model and not read by native speakers of each language.
