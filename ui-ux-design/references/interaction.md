# Interaction: forms, navigation, feedback, mobile, wording

Tags: [Std] WCAG 2.2 or law · [Evi] measured · [Plat] platform or design-system guideline · [Conv] convention or judgement.

## Forms

- Remove a question before styling it. Each field has a reason you can say aloud.
- A visible label above every field; the placeholder is never the label. Hint under the label, tied with `aria-describedby`. [Std][Plat]
- One column. Two short parts of one thing may share a line (day and month, ward and city). [Evi, short public form]
- `autocomplete`, the right `type` and `inputmode`; whole numbers are `type="text" inputmode="numeric"`. Field width hints at the answer. Paste always works. [Std][Plat]
- Mark the required fields, or only the optional ones when nearly all are required; one way for the whole product. Sources disagree. [Conv]
- Up to about 5 options: show them all as radios. About 6 to 26: a select. More: a searchable list. No preselected answer unless it is safe and nearly everyone's. [Conv]
- Do not ask twice in one process. [Std]

**When to validate.** Sources disagree: GOV.UK says on submit only; Baymard and a 22-person study favour checking on leaving the field. Default here [Conv]:

| moment | do |
|---|---|
| focus, first keys | nothing |
| leaving the field | check only strict formats and hidden rules (user name taken, tax number), and only if something was typed |
| typing after an error | clear it as soon as the value is right |
| submit | check all; keep every value; move focus to a summary, or to the first error when the form is short; the same words beside each field, `aria-invalid`, `aria-describedby` |
| server | always, and show its answer beside the field it concerns |

- Submit stays enabled. If a control must be off (sold out, not allowed), keep it reachable and say beside it why and what to do. While sending: `aria-disabled`, a label such as "Booking…", a second press ignored, and an idempotency key for money and bookings.
- Paid extras, marketing and consent start off, one control each. The full price and what renews are shown before the last button. [Conv; law in some places]
- Legal, financial and data-changing steps can be undone, checked or confirmed. [Std]
- Passwords: at least 15 characters when used alone, no composition rules, a show button, managers and paste allowed. [Std, NIST]

## Navigation and finding

- Show the main places when there is room; a menu behind an icon is used less and slows people down. On a phone: three to five labelled tabs, or a few links plus a menu. [Evi, 2016]
- The current place is marked by more than colour and has `aria-current`. Back does what the browser does; a filter, tab or open record lives in the URL.
- Link and button text says where it leads or what it does. Never a bare "More" or "Here".
- Long menus are fine when grouped and ordered in a way people know; cut for relevance, not to reach seven.
- Search is an open field. "No results" repeats the words and offers a way on.

## Feedback

- A press shows something within 0.1 s. Interaction to Next Paint at or under 200 ms, 75th percentile of real visits. [Plat]
- Messages about a thing sit beside the thing. A toast only confirms what is already visible on the page; it stays at least until read, and never holds the only copy of an error or an undo. Undo stays available on the page as well.
- `role="status"` for progress and success, `role="alert"` for errors that need action now; the region exists before the text arrives. [Std]
- Show the result at once (optimistic) only when it nearly always succeeds, is easy to reverse and failure is shown with the input kept. Not for payment, signature, approval or health records. [Conv]
- Dialog: `<dialog>` with `showModal()`, named by its heading, Esc closes, focus returns to the opener. [Std][Plat] A dialog asks one thing; a task with several fields is a page.
- Focus is never hidden under a fixed bar: `scroll-padding`. [Std]
- Motion shows where something came from or went. Ease out on entry, shorter on exit. Nothing loops. With reduced motion, a fade or nothing.

## Mobile

- The main action may sit in a bar at the bottom for comfort and habit, not because of a "thumb zone". The centre of the screen is hit most accurately; edges and corners need larger targets. [Evi]
- A bar at the bottom holds one main action and at most one other. It leaves the last item of the page readable.
- Every swipe, drag or long press has a visible button that does the same. [Std]
- Hover adds nothing that a tap cannot reach.
- Inputs at 16 px, or Safari on iOS zooms in (widely reported; no Apple page found). Never disable zoom.
- A sheet is for a short choice: a Close button as well as the handle, Back closes it, never two at once.
- Phone numbers call, addresses open the map, dates go to the calendar, codes can be copied.

## Wording

| for | write | not |
|---|---|---|
| button | Huỷ lịch khám · Lưu và tiếp tục · Save and continue | OK · Đồng ý · Submit |
| the way out | Giữ lịch này · Keep visit | Không · Cancel (beside "Cancel visit") |
| error in a field | Nhập số điện thoại 10 chữ số, ví dụ 0901 234 567 | Không hợp lệ · Invalid |
| system error | Chưa tải được lịch khám. Các lịch đã đặt vẫn còn nguyên. | Oops! · Lỗi 500 |
| empty | Bạn chưa có lịch khám nào | No data |
| date | Thứ Sáu, 15 tháng 1, 9:30 | 2027-01-15T09:30 |

- Claims such as "your booking is safe" only when the system knows it.
- Same word for the same thing on every screen, and the user's word, not the database's.
- Not eligible and out of service are pages or messages of their own, not field errors.
- English to other European languages: short labels can double or triple. No fixed widths, no text in pictures.
- No false urgency, invented numbers, quotes or ratings, and no shaming on "No". Refusing takes as many steps as accepting; leaving is as easy as joining.
