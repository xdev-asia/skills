# Messages: lengths, templates, rules

Checked 2026-12-25. Not legal advice. How each source was read: [sources](sources.md).

## SMS

| | one part | each part when split |
|---|---|---|
| plain (GSM-7) | 160 | 153 |
| any other letter (UCS-2) | 70 | 67 |

- Of the Vietnamese letters with marks only **à è é ì ò ù É** are in the plain table. One á, đ or … moves the whole message to 70. So do “curly quotes”, a long dash and a no-break space, as in money copied from the app. € ^ { } [ ] ~ | \ count as two.
- An SMS costs by part. Ask the provider how it counts, whether accented templates need their own registration, and whether links and phone numbers may stand in the body: one provider's page for Vietnam forbids both. Templates and sender names are registered first, so a changed word can mean a new approval.
- Plain or accented: plain for time, place, code. For money that may be lost, a cancelled visit or a warning, send the accented text by app, Zalo or email too, or pay for the second part.

Words that change without marks. Read aloud each word that has a second reading in this message:

| without marks | may be read | use |
|---|---|---|
| dung tra lai | đừng trả lại · đúng, trả lại | KHONG thanh toan lan nua |
| chua thanh toan | not paid yet · do not pay yet | order: KHONG thanh toan luc nay · fact: chua nhan duoc tien |
| dung trong 5 phut | dùng · đúng · đừng | het han sau 5 phut |
| dung den | đừng đến · đúng đến | KHONG den |
| da huy / da hen | clear in context | keep |
| hoan lich, hoan tien | hoãn · hoàn | doi lich · tra lai tien coc |
| khong thu tien | thu · thử | mien phi |
| muon | muốn · muộn · mượn | den tre |
| khong tien, neu tien | không tiện · không tiền | khong den duoc |

## Codes to sign in

- iPhone fills the code from a last line `@example.com #123456`; the Android SMS Retriever wants the whole message within 140 bytes with the app's 11-character hash. With either, that line counts in the length.
- Say what the code is for and how long it works. Banks in Vietnam may not send links in SMS or email unless the customer asked (Circular 50/2024, Art. 17.3, read as a news summary that marks the circular as partly expired without saying which part).

## Zalo templates

Title 9–65 characters; 1–4 blocks of 9–400; table of 2–8 rows (name 3–35, content 3–90); 1–3 buttons of 5–30 without variables. Full tone marks, one language, no abbreviations or icons, no "anh/chị"; links and phone numbers in buttons only; a personal variable, and for transactions a code. Any promotion makes the whole template promotional. The OTP template has a fixed line and a copy button. Check the page before sending: these limits change.

## Push

No official number of visible letters was found for iPhone or Android; collapsed Android text is one line. Put the fact in the first words and look at it on a real phone. Android `VISIBILITY_PRIVATE` still shows the title, so the title must be safe; `setPublicVersion()` gives another text.

## Email

No mail client documents a subject length. One tester saw about 33 letters of the subject on a Pixel 7 and 48 on an iPhone 14: put what happened and the day in the first 33. "Ideal length for opening" is folklore. Give the text a preview line of its own, or the client shows the first words of the body.

## Rules in Vietnam that change the text

| | |
|---|---|
| advertising by SMS or email (Decree 91/2020) | consent first; [QC] or [AD] at the very start; how to refuse, at the end; at most 3 SMS and 3 emails a day to one person; SMS 7:00–22:00 |
| a replacement decree | a draft proposes 1 January 2027; not seen signed. **Look it up before relying on this table** |
| health data (Law 91/2025/QH15, Decree 356/2025) | health is sensitive data; consent to process it, apart from the exceptions |

No text was found that names appointment reminders. [Inference] A reminder of a visit the person booked, with nothing on offer, does not look like advertising; one offer in it makes it so. An invitation to rate is unclear: ask whoever answers for the law, and leave it out of the reminder.
