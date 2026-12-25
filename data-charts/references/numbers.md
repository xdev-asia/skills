# Numbers, dates and sentences

Output below was run in Node 24.24, ICU 78.3. Other versions can differ: run it in yours.

| `vi-VN` | Output |
|---|---|
| plain | `1.250.000` · `37,5` · `-1.234,5` (swap `-` for `−` in charts) |
| percent, `signDisplay:"exceptZero"` | `+4,2%` · `0%` |
| compact, short | `1,3 N` · `1,3 Tr` · `1,3 T` · `1,3 NT` |
| compact, long | `1,3 nghìn` · `1,3 triệu` · `1,3 tỷ` · `1,3 nghìn tỷ` |
| compact, long, 2 decimals | `1,25 triệu` |
| VND, compact long | `1,3 T ₫`: the long form is ignored for currency |
| date | `6/12/2026` · month and year long `tháng 12 năm 2026` · weekdays `T2` … `CN` |

- Short `T` is tỷ (10⁹) in Vietnamese and trillion (10¹²) in English. Use the long form and add "đồng" yourself, or scale the values and put "tỷ đồng" in the subtitle.
- The default rounds 1.250.000 to "1,3 triệu". Set the decimals.
- One unit per chart, chosen from the largest value; small values may then need one more decimal. Never mix triệu and tỷ on one axis.
- `Number("1.250.000")` is `NaN` and `parseFloat("37,5")` is `37`. Keep raw numbers in the data and format at the end.
- Percent change against percentage points: from 40% to 44% is "tăng 4 điểm phần trăm", not "tăng 4%".

## Time
- A UTC day is not a business day: 18:00 UTC on 6 December is 7 December in Ho Chi Minh City. Group in one named zone and print it when readers are in several.
- Weeks start on Monday in Vietnam (`getWeekInfo().firstDay` is 1).
- Compare like with like: 9 days of December with the first 9 days of November, and say if one had a holiday. Tết moves between January and February: compare both months together.

## The sentence
`say()` in [../assets/example.html](../assets/example.html) has a branch per case. Rules it follows: under 1% is "gần như bằng"; no percentage from zero or a negative; the last **finished** period leads; the unfinished one is told apart; cause is never claimed. It covers one series: add reasons, limits and a check of parts against the total where your data has them. When the text is long or has several clauses, write templates per case, not one template with holes.
