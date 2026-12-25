# Changelog

## 1.0.0 — 2026-12-25

- First version: six decisions before writing, what each text says and in which order, words with two readings, formats, messages outside the app, variables, a string checker with an SMS counter, a decision sheet in Vietnamese, sources and evals.
- Written from what went wrong without it. Two smaller models each repaired a file of 47 strings and wrote ten clinic messages, one run each. They already wrote plain Vietnamese. What was left: "hủy" and "huỷ" in one set, "của quý khách" where a child books for a parent, a generic error kept as it was, form errors that say only "chưa đúng", accented SMS in two parts each, "KHONG chuyen lai" and "xin dung den" that read two ways without tone marks, "vui lòng" in 12 texts of one set, and "đừng trả lại" for "do not pay again". A strong model had done 220 strings well before, but had to guess address, whose booking it was, and what may stand on a lock screen.
- Done again with the skill, then once more after corrections, with a new subject (school fees) in the second round. The small model's ten SMS went from two parts each to one, without names; form errors said what to enter; failed, unknown and refunded money were told apart. A file that was already good was left alone except for one typing error. Examples, not a measurement.
- Corrected after those runs: a model phrase that read as "not paid yet", an example that told people to try again although the money might be gone, SMS form and names made firm, rows for refunds, cancelling, sign-out and offline, two audiences in one product, new keys. A separate reading found false alarms in the script, now removed.
- Not done: a reading by Vietnamese users of any age, a check by a lawyer, sending through a real SMS or Zalo provider, the evals.
