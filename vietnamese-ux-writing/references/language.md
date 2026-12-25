# Language facts

Read or measured on 2026-12-25. How each source was read: [sources](sources.md).

## Tone marks and i/y

| form | who uses it |
|---|---|
| hoà, thuỷ, khoẻ, kĩ, lí | school books: Decision 1989/QĐ-BGDĐT (2018), which covers curricula and textbooks only |
| hủy, hòa, kỹ, lý | the text of the annexes of Decree 30/2020 (they state no rule on it) and of Microsoft's Vietnamese guide |

Counted in shipped files (hủy, hóa, khóa, tùy against huỷ, hoá, khoá, tuỳ): Firefox 114 to 31 in three files, Android core 289 to 41, GNOME Shell 45 to 1. All three mix. [Inference] Outside school books neither form is wrong; a product that mixes them looks careless, and a search for one misses the other unless it folds the marks. Names of people and places keep the owner's spelling.

"Quý" and "quả" are not cases of this: after q the u belongs to the consonant.

## Capitals

Small: thứ Hai, tháng Năm, tháng 5. Capital: names, each syllable of a person's name, the first letter of a feature's name ("Hiện Khởi động nhanh"). No Title Case: "Chọn tất cả". CLDR prints "Thứ Hai" and "Chủ Nhật" inside dates as well; choose one way for the day of the week when it stands in a sentence.

## Addressing the reader

Microsoft's guide says "bạn" or leave it out, and no ông, bà, anh, chị for readers in general. "Quý khách" is in none of the language guides read (Zalo's template rules allow it) and in none of the three products counted; Vietnamese banks and shops do use it. No study was found that tested bạn, quý khách or anh/chị in an interface. [Inference] The default without a pronoun in SKILL.md is a judgement for readers of unknown age, not a finding.

One small study (Lachner 2018, 14 Vietnamese and 14 German users, thinking aloud) found that about 9 of the 14 Vietnamese found the friendlier and fuller error text familiar or better; tone and information changed together. So: do not copy the English advice to cut every "please" and "sorry". Say more, plainly.

## Punctuation

No space before . , : ; ! ?, one after. Quotes “…”. No comma before và, hoặc. One character for … A no-break space between a number and its unit. Ranges 20–30. One-word labels, buttons and titles have no full stop; whole sentences do.

## Characters

- Save NFC. "Nguyễn Thuỷ" is 11 units in NFC and 14 in NFD, and the two are not equal in code. NFC does not turn hoà into hòa.
- Fold for search: `s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").replace(/Đ/g, "D")`.
- Order: a ă â b c d đ e ê … o ô ơ … u ư; `Intl.Collator("vi")`. The plain sort puts Ánh and Đạt after everything.
- Plural: `Intl.PluralRules("vi")` has only `other`. One text for all numbers, plus one for 0 when it says something else.

## Names

Family, middle, given: Nguyễn Hữu Phước is "anh Phước", not "anh Nguyễn". One field "Họ và tên". Do not cut a name in the middle; shorten by dropping middle names. A name does not tell age or sex.
