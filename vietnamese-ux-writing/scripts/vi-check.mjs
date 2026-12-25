#!/usr/bin/env node
// node vi-check.mjs <strings.json | any text file> [--sms key-pattern] [--source en.json] [--len name=22,phone=10]
// Reads Vietnamese interface texts and lists what a person should look at. It cannot judge meaning, tone or truth. Changes nothing.
import { readFileSync } from "node:fs";
const args = process.argv.slice(2), opt = (n) => { const i = args.indexOf(`--${n}`); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const smsKey = new RegExp(opt("sms") ?? "sms", "i"), sourceFile = opt("source"), lens = Object.fromEntries((opt("len") ?? "").split(",").filter(Boolean).map((p) => p.split("=")).map(([k, v]) => [k, +v]));
if (!args[0]) { console.error("usage: node vi-check.mjs <file> [--sms pattern] [--source file] [--len name=22,phone=10]"); process.exit(2); }
const flat = (v, k = "") => typeof v === "string" ? [[k, v]] : v && typeof v === "object" ? Object.entries(v).flatMap(([q, w]) => flat(w, k ? `${k}.${q}` : q)) : [];
const load = (f) => { const t = readFileSync(f, "utf8").replace(/^\uFEFF/, ""); try { return flat(JSON.parse(t)); } catch (e) { if (/\.(json|arb)$/i.test(f)) { console.error(`${f}: ${e.message}`); process.exit(2); } return t.split(/\r?\n/).map((l, i) => [`line ${i + 1}`, l]).filter(([, l]) => l.trim()); } };
const rows = load(args[0]), found = new Map(), add = (level, what, key, bit) => { const id = `${level}|${what}`; (found.get(id) ?? found.set(id, []).get(id)).push(bit ? `${key}: ${bit}` : key); };
// variables: {x}, {{x}}, ${x}, %s, and whole ICU blocks {n, plural, one {…} other {…}}
const vars = (s) => { const out = []; for (let i = 0; i < s.length; i++) { if (s[i] === "{") { let d = 0, j = i; do { if (s[j] === "{") d++; else if (s[j] === "}") d--; j++; } while (d && j < s.length); if (!d) { out.push((s[i - 1] === "$" ? "$" : "") + s.slice(i, j)); i = j - 1; } } else { const m = /^%(?:\d+\$)?[@sd]/.exec(s.slice(i)); if (m) { out.push(m[0]); i += m[0].length - 1; } } } return out; }, name = (v) => v.replace(/^[${\s]+/, "").split(/[,}\s]/)[0], icu = (v) => /,\s*(plural|select|selectordinal)\s*,/.test(v);
const E = "(?![\\p{L}])", old = new RegExp(`\\p{L}*(?:[òóỏõọ][ae]|(?<![qQ])[ùúủũụ]y)${E}`, "giu"), neu = new RegExp(`\\p{L}*(?:(?<!\\p{L})|[^\\P{L}uaiyeoqUAIYEOQ])(?:o[àáảãạèéẻẽẹ]|(?<![qQ])u[ỳýỷỹỵ])${E}`, "giu");
const PRON = { "bạn": /(?<!\p{L})bạn(?!\p{L}| bè| đời| hàng)/iu, "quý khách": /quý khách/iu, "anh/chị": /(?<!\p{L})anh ?(?:\/|, ?|hoặc )? ?chị(?!\p{L})/iu, "ông/bà": /(?<!\p{L})ông ?(?:\/|, ?|hoặc )? ?bà(?!\p{L})/iu, "người dùng": /(?<!\p{L})người dùng(?!\p{L})/iu };
const tone = { cũ: new Map(), mới: new Map() }, pron = {};
// GSM 03.38, basic table and extension: the only letters that leave a message at 160
const GSM = new Set("@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà"), EXT = new Set("^{}\\[~]|€");
const sms = [];
for (const [key, raw] of rows) {
  const s = raw.normalize("NFC"), bare = vars(s).reduce((t, v) => t.replace(v, "0"), s);
  if (raw !== s) add("fix", "not in NFC: search, length and SMS counting go wrong", key);
  for (const m of bare.match(old) ?? []) tone.cũ.set(m.toLowerCase(), key);
  for (const m of bare.match(neu) ?? []) tone.mới.set(m.toLowerCase(), key);
  for (const [p, re] of Object.entries(PRON)) if (re.test(bare)) (pron[p] ??= []).push(key);
  const slip = bare.match(/\p{L}*(?:[òóỏõọ][ae]|(?<![qQ])[ùúủũụ]y)\p{L}+/giu); if (slip) add("fix", "tone mark on the wrong letter (tòan → toàn, hùynh → huỳnh)", key, slip.join(" "));
  if (/(?<!\p{L})\(các\)|\(s\)|\(những\)/iu.test(bare)) add("fix", "a plural in brackets: Vietnamese nouns do not change, write {n} đơn hàng", key);
  if (/!/.test(bare)) add("look", "exclamation mark", key);
  if (/^(oops|ối|úi)(?!\p{L})/iu.test(bare.trim())) add("fix", "a joke in an error", key);
  if (/(đã |có )?(xảy ra|có) (một )?(lỗi|sự cố)(?! \p{Ll})|có lỗi xảy ra|lỗi không xác định/iu.test(bare)) add("fix", "says only that something went wrong: say what did not happen, what is safe, what to do", key);
  if (/không hợp lệ|không đúng định dạng|sai định dạng|trường (này )?(là )?bắt buộc|vượt quá giới hạn/iu.test(bare)) add("fix", "names the rule, not the way out: say what to enter, with an example or the limit", key);
  if (/bạn có chắc|có chắc chắn|bạn có muốn/iu.test(bare)) add("fix", "asks if the person is sure: name the thing and what will happen", key);
  if (/^(ok|okay|có|không|đồng ý|xác nhận|submit|đệ trình)$/iu.test(bare.trim())) add("fix", "a button that does not say what it does", key, s);
  if (/(thành công|thất bại)/iu.test(bare)) add("look", "\"thành công\" or \"thất bại\": say what is done or not done (Đã lưu, Chưa lưu được)", key);
  if (/\p{L}[^.?!]*(?:đã |sẽ |đang )?được [^.?!]* bởi (?!vì)/iu.test(bare)) add("fix", "\"được … bởi\" is English order: put the one who acts first", key);
  if (/(?<!\p{L})(hành động này|thao tác này)/iu.test(bare)) add("look", "\"hành động này\": name the action", key);
  if (/bấm (vào )?đây|nhấn (vào )?đây|tại đây/iu.test(bare)) add("look", "\"bấm vào đây\": let the link name where it goes", key);
  if (/\.\.\./.test(s)) add("fix", "three dots: use … (in an SMS keep three dots)", smsKey.test(key) ? "" : key);
  if (/\p{L} +[,.;:!?](?![.\p{L}\d])/u.test(s)) add("fix", "a space before a punctuation mark", key);
  if (/MM\/DD|(?<!\d)(0?[1-9]|1[0-2])\/(1[3-9]|2\d|3[01])\/\d{4}|\bYYYY\b/.test(s)) add("fix", "date order or letters of another language: ngày/tháng/năm", key);
  if (/(?<!\d ?)(?<!\p{L})(VND|₫|đ|\$)\s?\d/iu.test(bare) || /(?<!\d)[1-9]\d{0,2}(,\d{3})+(?!\d)\s?(đ|₫|VND|đồng)/iu.test(bare) || /(?<!\d)[1-9]\d{0,2}(,\d{3}){2,}(?!\d)/.test(bare)) add("look", "money: the unit comes after the number, thousands with a dot (200.000 đ)", key);
  if (/\b\d{1,2}(:\d{2})? ?(AM|PM|SA|CH)\b/.test(s)) add("look", "12-hour clock: write 14:30, or 2 giờ chiều in a sentence", key);
  if (/ERR_|(?<!\p{L})(null|undefined|exception|timeout|HTTP ?\d+)\b/iu.test(s)) add("look", "a technical code: keep it out of the sentence, small, for support", key);
  if (/(?<!\p{L})(file|link|email|click|user|admin|update|upload|download|order|booking|slot|feedback|check)(?!\p{L})/iu.test(bare)) add("look", "English word: keep it only if your readers say it", key, bare.match(/(?<!\p{L})(file|link|email|click|user|admin|update|upload|download|order|booking|slot|feedback|check)(?!\p{L})/iu)[0]);
  const w = bare.match(/\p{L}+/gu) ?? []; if (w.length > 2 && w.every((x) => /^\p{Lu}/u.test(x)) && !w.every((x) => x === x.toUpperCase())) add("look", "Every Word Capitalised: sentence case, unless it is a name", key, s);
  if (smsKey.test(key) && !/push|email/i.test(key)) {
    const got = vars(s), text = got.reduce((t, v) => t.replace(v, "x".repeat(lens[name(v)] ?? 0)), s), bad = [...new Set([...text].filter((c) => !GSM.has(c) && !EXT.has(c)))], n = bad.length ? text.length : [...text].reduce((a, c) => a + (EXT.has(c) ? 2 : 1), 0), [one, more] = bad.length ? [70, 67] : [160, 153];
    const two = !bad.length && text.match(/(?<!\p{L})(dung (?:tra|den|chuyen|thanh)|hoan(?! (?:tat|thanh|toan))|muon|khong thu|(?:khong|neu) tien|chua thanh toan)(?!\p{L})/iu); if (two) add("look", "without tone marks this reads two ways (đừng/đúng, hoãn/hoàn, muốn/muộn, tiện/tiền, chưa trả/đừng trả)", key, two[0]);
    if (bad.length) add("look", "an SMS with letters outside the plain table: 70 letters for one part, 160 without them", key, bad.slice(0, 6).map((x) => /\s/.test(x) ? "no-break space" : x).join(" "));
    if (got.some(icu)) add("look", "an SMS with a plural block: the count is of the raw text, count each form by hand", key);
    const who = got.map(name).filter((v) => /patient|customer|student|full_?name|user_?name|^name$|nguoi/i.test(v) && !/clinic|branch|shop|app|code|id$/i.test(v)); if (who.length) add("look", "a person's name in an SMS: others can read it", key, who.join(" "));
    sms.push({ key, letters: n, parts: n <= one ? 1 : Math.ceil(n / more), "room left": n <= one ? one - n : Math.ceil(n / more) * more - n, coding: bad.length ? `accented (${bad.slice(0, 6).join("")})` : "plain", "length not counted": got.map(name).filter((v) => !(v in lens)).join(" ") });
  }
}
if (tone.cũ.size && tone.mới.size) add("fix", "two ways of placing the tone mark (hủy, xóa and huỷ, xoá): choose one", `${[...tone.cũ.keys()].slice(0, 6).join(" ")} | ${[...tone.mới.keys()].slice(0, 6).join(" ")}`);
if (Object.keys(pron).length > 1) add("look", "more than one way to address or name the reader", Object.entries(pron).map(([p, k]) => `${p} ×${k.length} (${k.slice(0, 3).join(", ")})`).join("; "));
const yours = rows.filter(([, s]) => /của (bạn|quý khách|anh|chị)(?!\p{L})/iu.test(s)); if (yours.length) add("look", "\"của bạn\", \"của quý khách\": wrong when the reader acts for someone else, often not needed", yours.map(([k]) => k).slice(0, 8).join(", "));
const polite = rows.filter(([, s]) => /vui lòng|xin (hãy|mời)/iu.test(s)); if (polite.length > rows.length / 20 && polite.length > 2) add("look", `"vui lòng" in ${polite.length} of ${rows.length} texts: keep it for a real favour`, polite.slice(0, 6).map(([k]) => k).join(", "));
if (sourceFile) { const src = new Map(load(sourceFile)), here = new Map(rows); for (const [k, s] of src) { if (!here.has(k)) add("fix", "in the source, not here", k); else { const a = vars(s).map(name).sort().join(), b = vars(here.get(k)).map(name).sort().join(); if (a !== b) add("fix", "variables differ from the source", k, `${a || "none"} → ${b || "none"}`); } } for (const k of here.keys()) if (!src.has(k)) add("look", "here, not in the source", k); }
for (const lv of ["fix", "look"]) for (const [id, keys] of found) { const [l, what] = id.split("|"), real = keys.filter(Boolean); if (l === lv && real.length) console.log(`${lv.padEnd(4)} ×${String(real.length).padEnd(3)} ${what}\n          ${real.slice(0, 8).join("\n          ")}${real.length > 8 ? `\n          … ${real.length - 8} more` : ""}`); }
if (sms.length) console.table(sms);
console.log(`${rows.length} texts read. Not judged: meaning, tone, truth, whether the way out works.`);
