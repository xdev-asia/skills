---
name: vietnamese-ux-writing
description: Use when writing, translating, repairing or reviewing Vietnamese text in a product, such as buttons, labels, errors, confirmations, empty states, payment and booking states, onboarding, SMS, Zalo messages, push notifications and emails. Also when someone says the Vietnamese reads like Google Translate, mixes "bạn" and "quý khách", sounds rude or cold, blames the user, or is too long for one SMS; when choosing how to address readers, huỷ or hủy, date, money or phone formats; and when an English string file needs a Vietnamese one.
metadata:
  author: xdev-asia
  version: "1.0.0"
  baseline-date: "2026-12-25"
---

# Vietnamese UX writing

Correct Vietnamese is the easy half. What usually goes missing: whether the money has gone, who the message is about, a way out that works, and a word that cannot be read two ways. Write from the situation, not from the English sentence. Answer in the user's language; texts are Vietnamese.

## 1. Fix six things first

Write them at the top of the notes, or copy [assets/voice.md](assets/voice.md) into the project when the texts will grow, then keep to them in every text.

| | choose | default |
|---|---|---|
| reader | how you address them | see below |
| person concerned | is the reader also the patient, passenger, receiver? | if not always: full name of that person, never "của bạn" |
| yourself | "phòng khám", "cửa hàng", `{app}` | not "chúng tôi" in one text and "hệ thống" in the next |
| tone marks | huỷ, xoá, hoà or hủy, xóa, hòa | the one the product has most of; a new product: hủy, xóa, as Firefox, Android and GNOME mostly do. Both are in use, mixing is the fault. This page happens to write huỷ ([language](references/language.md)) |
| one word per thing | đơn hàng, lịch khám, tiền cọc | a list with the words not to use |
| facts | limits, times, refund rules, who can help | from the brief; what is not there goes on the list "cần xác nhận" and is not written as a promise |

**Address.** One for each audience: the shop's staff and the shop's buyers may differ, one screen or one person's messages may not.

| situation | address |
|---|---|
| ages unknown or up to 80, someone acts for a parent or child, health, public service, bad news about money | no pronoun: say the thing and the step. "Lịch khám của Nguyễn Hữu Phước", "Nhập số điện thoại để nhận mã" |
| a tool or app for people of working age, a friendly brand | "bạn", only where the sentence needs it |
| formal letters, contracts, banks or shops that already say it | "quý khách" |
| a person writes to a person, and knows whom | "anh Phước", "chị Lan": given name, chosen by the reader or known, never guessed from the name |

Leaving the pronoun out turns curt when the sentence is only an order. Mend it with the reason and the next step first; [Inference] "ạ", "nhé" or an exclamation mark alone does not mend it. "Vui lòng" is right for a favour (wait, come early, send a paper again), not in front of every step.

## 2. What each text must say

| moment | parts, in this order | example |
|---|---|---|
| field error | what to enter, with an example or the limit | Nhập số di động 10 chữ số, ví dụ 0901 234 567. |
| wrong password or code | what did not match (not which of the two), tries left or the time it opens again | Mã chưa đúng. Còn 2 lần thử. · Có thể đăng nhập lại từ 14:30. |
| the system failed | what did not happen · what is safe · what to do now, and who to call if it blocks | Chưa lưu được đơn hàng. Nội dung vừa nhập vẫn còn trên máy này. Thử lại, hoặc gọi {hotline}. |
| payment refused | **money: taken or not** · what is kept · next step | Chưa thanh toán được, thẻ không bị trừ tiền. Đơn hàng vẫn được giữ đến 15:00. |
| failed, and nobody knows if it was charged | the same, without the promise | Chưa thanh toán được. Kiểm tra tài khoản trước: đã bị trừ tiền thì đừng thanh toán lần nữa, gọi {hotline}; chưa bị trừ thì thử lại. |
| payment unknown | it is not known · money may have gone · do not pay a second time · who checks, until when, what then | Ngân hàng chưa trả lời, tiền có thể đã bị trừ. Đừng thanh toán lần nữa. Cửa hàng sẽ báo kết quả trước 15:00. |
| money going back | how much · sent, not "đã hoàn" before it has arrived · where to · latest day, then who to call | Đã chuyển trả 200.000 đ tiền cọc về thẻ đuôi 1234. Chậm nhất 20/1 sẽ nhận được. |
| you cancel something they paid for | what is cancelled · **what happens to the money** · how to book again · sorry | Phòng khám phải huỷ lịch 9:30 thứ Sáu, 15/1. Tiền cọc 200.000 đ sẽ được trả lại. Gọi {hotline} để chọn giờ khác. Phòng khám xin lỗi vì sự bất tiện này. |
| signed out in the middle, or offline | what was not sent · whether what was typed is kept · the step | Cần đăng nhập lại. Đơn chưa được gửi, phần đã điền vẫn còn. · Điện thoại đang mất mạng. Bật Wi-Fi hoặc dữ liệu di động rồi tải lại. |
| confirm | title names the thing · body says what is lost and who is told · two verbs | Huỷ đơn DH-1042? · Đơn đã huỷ không mở lại được, khách nhận tin nhắn báo huỷ. · Huỷ đơn / Giữ đơn |
| can be undone | no question: do it, say it, offer "Hoàn tác" | Đã chuyển đơn DH-1042 vào thùng rác. Hoàn tác |
| empty | nothing yet, or nothing found, or no right to see: three texts · the step that fills it | Chưa có đơn hàng nào. Đơn mới sẽ hiện ở đây. · Không có đơn nào khớp “giao gấp”. Xoá bộ lọc |
| done | what is done, and what comes next if something does | Đã gửi lời mời đến lan@example.com. |
| waiting | what is being done; after 10 s that it is slow | Đang tải ảnh lên… |
| no permission | what is closed · who opens it | Trang này dành cho chủ cửa hàng. Nhờ chủ cửa hàng cấp quyền. |
| something ends | the day · what still works · what stops | Hết dùng thử ngày 15/1. Sau đó vẫn xem được đơn cũ, không tạo được đơn mới. |

- **The examples show the shape, not your rules.** "Sẽ được trả lại", "vẫn còn", "chậm nhất" are promises: write them only when the brief gives them, or put them on the list.
- **You do not know? Say so, and ask for it.** "Không bị trừ tiền" only when the gateway says so. If the brief does not tell what is safe, write the text with a variable or a second key, and list the question.
- **New keys and variables** need a developer. Keep the old key good enough to use without them, add the better one beside it, and list which condition shows which.
- **One key per cause.** "Chưa thực hiện được" for everything is the generic error again. Ask for the causes; until then name the action that failed.
- **Do not blame.** "Mã chưa đúng", not "Bạn đã nhập sai". "Chưa" while there is still something to do, "không" when it is final. "Bị" only for real harm.
- **Sorry** once, when the fault is yours, with the remedy. Bad news comes first, the apology after it.
- **Buttons** are a verb and its object, the same words as the title. In a dialog that cancels something, no button is just "Huỷ". A question before something that can be undone: correct its text, and say that it could go.

## 3. Words that can be read two ways

Read every text about money, cancelling and time as someone who sees only that text.

| written | also means | write |
|---|---|---|
| đừng trả lại (tiền cọc) | do not give it back | đừng thanh toán lần nữa |
| Huỷ (button in a dialog that cancels an order) | close the dialog | Huỷ đơn / Giữ đơn |
| đặt lại | reset, or book again | đặt lại mật khẩu · đặt lịch khác |
| nhập đơn | type in, or import | tải đơn từ file Excel lên |
| ngày mai, hôm nay, hôm qua | wrong when read later | thứ Sáu, 15/1; "ngày mai" may stand beside it |
| 12 giờ, 7 giờ | noon or midnight, morning or evening | 12:00 trưa, 19:00 |
| mã | code to sign in, of an order, a voucher | mã đăng nhập, mã đơn |
| đã xử lý | received, or finished | say which |
| khoá | lock, key or course | khoá đăng nhập, khoá học |

English habits to undo: các + number ("các 5 đơn"), "(s)", "được … bởi", "một cách", "của bạn" after every noun, "hành động này không thể hoàn tác", "đệ trình", "làm tươi", "thành công!", Title Case.

## 4. Formats

| | in the app | in an SMS without tone marks |
|---|---|---|
| time | 14:30 | 14:30 |
| date | thứ Sáu, 15/1/2027 · 15 tháng 1, 2027; the year may go when it is near | T6 15/01 |
| relative | vừa xong, 5 phút trước, hôm qua; the full date on hover and after a week | never alone |
| money | 1.250.000 đ, no-break space, no decimals | 1.250.000d |
| number, percent | 1.234,5 · 25,6% | same |
| short number | 1,2 triệu · 3,5 tỷ | same |
| phone | 0901 234 567; accept spaces, dots and +84 when typing | 0901234567 |
| count | 5 đơn hàng, never "các 5" or "(s)"; Vietnamese has one plural form | |

`Intl` with `vi` prints `1.250.000 ₫` and starts days with a capital ("Thứ Sáu"): choose đ or ₫ once, and write thứ, tháng small inside a sentence. Sentence case everywhere. Sort names with `Intl.Collator("vi")`. Search: NFC first, then fold the marks and đ to d, so "huy" finds huỷ and hủy.

## 5. Messages outside the app

Anyone near the phone can read an SMS, a push title and body, and an email's subject and preview. There: that something happened, when, where, and the booking code. **Not there**: the name of the person, specialty, test, result, diagnosis, debt, doctor, a full account number (last 4 digits), nor a branch or sender name that gives them away (use the group's name or the street). The name goes in the email body or behind sign-in.

| | shape | example |
|---|---|---|
| SMS | **without tone marks, also in the values** (`{clinic_sms}`), one part of 160 letters; one single á or đ makes the limit 70. No person's name | `{clinic_sms}: Lich kham {code} 9:30 T6 15/01 tai {branch_sms}. Doi lich goi {hotline}.` |
| push | title = what happened, on its own; body = when and where, or what to do. Android can show the title when the rest is hidden | Lịch khám đổi giờ · Giờ mới 14:00 thứ Sáu, 15/1. Giờ cũ 9:30. |
| email | subject = what happened and when · preview = what the subject does not say · body = the fact first, a list with the person's name, one step, who to call | Lịch khám đổi sang 14:00 thứ Sáu, 15/1 · Giờ cũ 9:30. Không tiện thì gọi để chọn giờ khác. |
| test result | nothing but that there is news | Có tin mới về lần khám {code}. Đăng nhập để xem. |
| OTP | code first, what it is for, minutes, not to give it away | `{code} la ma dang nhap {clinic_sms}, het han sau 5 phut. Khong dua ma nay cho ai.` |
| Zalo template | full tone marks, no anh/chị, links and numbers in buttons only | |

- **An SMS without tone marks is another text.** Write it for that and read each word again: `dung tra lai` is đừng trả lại, đúng, trả lại; `KHONG thanh toan lan nua` is one thing only. "Không", not "chưa", for an order: `chua thanh toan` says it is unpaid.
- Accented SMS only when the owner accepts the cost; then 70 letters, and 67 for each part.
- **Count with the longest real values**, not the names of the variables, and make the texts that go over shorter: first the greeting, then the repeated name, never the deadline.
- The same event says the same thing in every channel, in the same words.
- A message about a visit or payment carries no offer, and an invitation to rate or buy is another kind: consent, hours, label, a way out. Rules, lengths and templates: [messages](references/messages.md).

## 6. Variables

Try each text with the longest name, an empty value, 0 and a number over 999. `{minutes}` = 0 is "vừa xong". Never build a sentence from pieces in code; one key, one whole sentence. Keep the variables of the source file. A hint with an example must not be the only label.

## 7. Check

```bash
node scripts/vi-check.mjs vi.new.json --source vi.json --sms sms --len code=8,clinic_sms=12
```

`--source` is the file you began from, in any language. It lists mixed or misplaced tone marks and pronouns, generic errors, empty buttons, wrong formats, missing variables, and counts SMS parts. It does not judge meaning. Then read by hand:

1. Every text about money: is it taken, not taken, unknown or on its way back?
2. Every button without its title: does it still say what it does?
3. Every SMS as it is sent, without tone marks: any second meaning?
4. The set aloud, as a person at the counter would say it to the oldest reader: one step at a time, "bấm nút Gửi lại" rather than a name for an icon, no English word they do not say themselves.
5. Spelling, word by word: the script knows only a few faults.

## 8. Report

Give the six choices of section 1, the texts, and **"cần xác nhận"**: each sentence that states a rule, a time or a promise that the brief did not give. In a review, name the texts that are missing too (payment unknown, offline, no right to see), and change only what you can give a reason for. Say which checks were not run, and that no reader has tried the texts.
