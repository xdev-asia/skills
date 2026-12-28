// Photographs an HTML phone prototype and lists what makes it read as a web page. Needs Node 22+ and Chrome; installs nothing, only reads the page.
// node scripts/phone-check.mjs "page.html?os=ios" --os ios [--frame ".phone"] [--also "text=2" --also "screen=add"] [--out shots]
// For a built app take screenshots from the simulator or a phone instead, and use the list in SKILL.md section 7.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2), opt = { also: [] };
let page; for (let i = 0; i < args.length; i++) { const k = args[i]; if (k === "--also") opt.also.push(args[++i]); else if (k.startsWith("--")) opt[k.slice(2)] = args[++i]; else page = k; }
if (!page) { console.error("Give a page: node scripts/phone-check.mjs page.html --os ios"); process.exit(2); }
const os = opt.os === "android" ? "android" : "ios", out = opt.out || "shots", [, file, tail] = page.match(/^([^?#]*)(.*)$/), url = existsSync(file) ? pathToFileURL(resolve(file)).href + tail : page;
const with_ = q => { const u = new URL(url); if (q.startsWith("#")) u.hash = q; else for (const [k, v] of new URLSearchParams(q)) u.searchParams.set(k, v); return u.href; };
const [w, h] = os === "ios" ? [393, 852] : [412, 892];
const jobs = [["light", url, w, h, 0], ["dark", url, w, h, 1], ...(opt.frame ? [] : [["small", url, 360, 640, 0]]), ...opt.also.map(q => [q.replace(/\W+/g, "-"), with_(q), w, h, 0])];

function audit(frame, target) {
  const roots = frame ? [...document.querySelectorAll(frame)] : [document.body];
  return roots.map(root => {
    const R = frame ? root.getBoundingClientRect() : { left: 0, top: 0, right: innerWidth, bottom: innerHeight, width: innerWidth, height: innerHeight };
    const css = e => getComputedStyle(e), box = e => e.getBoundingClientRect(), problems = [];
    const shown = e => { const r = box(e), s = css(e); return r.width > 2 && r.height > 2 && s.visibility !== "hidden" && +s.opacity > .05 && !e.closest("[inert],[aria-hidden=true]"); };
    const all = [...root.querySelectorAll("*")].filter(e => !e.closest("svg *") && shown(e)), name = e => (e.getAttribute("aria-label") || e.innerText || e.labels?.[0]?.innerText || e.className || e.tagName).toString().trim().replace(/\s+/g, " ").slice(0, 32);
    const own = e => [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()), texts = all.filter(own), say = (list, what) => list.length && problems.push(`${list.length} ${what}: ${[...new Set(list.map(name))].slice(0, 5).join(" | ")}`);
    const controls = all.filter(e => e.matches("a[href],button,[role=button],[role=tab],[role=switch],input:not([type=hidden]),select,textarea,summary"));
    const run = e => /^(P|LI)$/.test(e.parentElement?.tagName) && [...e.parentElement.childNodes].some(n => n.nodeType === 3 && n.data.trim().length > 12);
    say(controls.filter(e => /underline/.test(css(e).textDecorationLine) && !run(e)), "underlined text actions (a phone uses a button, a row or a toolbar item)");
    say(controls.filter(e => { const r = box(e.closest("label") || e); return !run(e) && !e.matches("[role=switch]") && Math.min(r.width, r.height) < target - .5; }), `controls smaller than ${target}`);
    say(controls.filter(e => !name(e) || (!e.innerText?.trim() && !e.getAttribute("aria-label") && !e.labels?.length && !e.title && !e.getAttribute("aria-labelledby"))), "controls without a name");
    say(all.filter(e => { const s = css(e), r = box(e); return !e.matches("input,select,textarea") && r.width > 100 && r.height > 36 && ["Top", "Right", "Bottom", "Left"].every(k => parseFloat(s[`border${k}Width`]) > 0 && !/, 0\)$|\/ 0\)$/.test(s[`border${k}Color`])); }), "outlined boxes (group with a filled surface and lines between rows)");
    say(texts.filter(e => parseFloat(css(e).fontSize) < 11), "texts under 11");
    say(all.filter(e => e.matches("input:not([type=checkbox]):not([type=radio]):not([type=range]),textarea,select") && parseFloat(css(e).fontSize) < 16), "fields under 16 px (Safari on iPhone zooms in)");
    const sideways = e => { for (let p = e.parentElement; p && p !== root.parentElement; p = p.parentElement) if (/auto|scroll/.test(css(p).overflowX) && p.scrollWidth > p.clientWidth + 1 && p.scrollHeight <= p.clientHeight + 2 && p !== root) return true; return false; };
    say(texts.filter(e => { const range = document.createRange(); range.selectNodeContents(e); const r = range.getBoundingClientRect(); return (r.right > R.right + 1 || r.left < R.left - 1) && !sideways(e); }), "texts cut by the side of the screen");
    const vivid = c => { const m = c.match(/[\d.]+/g)?.map(Number); return m && (m[3] ?? 1) > .5 && Math.max(...m.slice(0, 3)) - Math.min(...m.slice(0, 3)) > 40; };
    const wide = controls.filter(e => box(e).width > R.width * .6 && box(e).height < 90 && vivid(css(e).backgroundColor)); if (wide.length > 1) say(wide, "wide coloured buttons on one screen");
    // scroll every list to its end: can the last thing in it still be read?
    const scrollers = [root, ...all].filter(e => /auto|scroll/.test(css(e).overflowY) && e.scrollHeight > e.clientHeight + 2); if (!frame && document.scrollingElement.scrollHeight > innerHeight + 2) scrollers.push(document.scrollingElement);
    const holder = e => { for (let p = e.parentElement; p; p = p.parentElement) if (scrollers.includes(p)) return p; return null; };
    if (!all.some(e => e.matches("[role=dialog],[role=alertdialog],[role=menu],dialog[open]"))) for (const s of scrollers) { if (frame) root.scrollIntoView({ block: "center", behavior: "instant" }); const was = s.scrollTop; s.scrollTo({ top: 1e6, behavior: "instant" }); const inside = texts.filter(e => holder(e) === s && !["fixed", "sticky"].includes(css(e).position) && !e.closest("nav,[role=tablist],[role=dialog],[role=status],[role=alert]")), last = inside.sort((a, b) => box(b).bottom - box(a).bottom)[0];
      if (last) { const r = box(last), hit = document.elementFromPoint((r.left + r.right) / 2, Math.min(r.bottom - 2, innerHeight - 1)); if (hit && !hit.closest("[role=status],[role=alert]") && !last.contains(hit) && !hit.contains(last)) problems.push(`end of the list stays under "${name(hit)}": ${name(last)}`); } s.scrollTop = was; }
    const sizes = texts.map(e => Math.round(parseFloat(css(e).fontSize))), count = {}; for (const n of sizes) count[n] = (count[n] || 0) + 1;
    const bars = all.filter(e => ["fixed", "absolute", "sticky"].includes(css(e).position) && box(e).width > R.width * .5 && box(e).height < 130);
    const ground = e => { for (; e; e = e.parentElement) if (!/, 0\)$|transparent/.test(css(e).backgroundColor)) return css(e).backgroundColor; return "none"; };
    const inBar = e => box(e).top < R.top + 112 || bars.some(b => b.contains(e)); // bars and their titles keep their size
    const grown = {}; for (const e of texts) if (!e.closest("nav,[role=tablist],[role=navigation],header") && !inBar(e) && !/^\d{1,2}:\d\d$|%$/.test(name(e))) grown[name(e)] = parseFloat(css(e).fontSize);
    return { grown, ground: ground(root), screen: root.getAttribute?.("aria-label") || root.id || "page", largestText: Math.max(0, ...sizes), textSizes: count, topBar: bars.some(e => box(e).top < R.top + 80), bottomBar: bars.some(e => box(e).bottom > R.bottom - 40), problems };
  });
}

const profile = mkdtempSync(join(tmpdir(), "phone-check-")), bin = process.env.CHROME || ["google-chrome", "chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(b => b.startsWith("/") ? existsSync(b) : (process.env.PATH || "").split(":").some(p => existsSync(join(p, b))));
if (!bin) { console.error("Chrome was not found; set CHROME to its path."); process.exit(2); }
const chrome = spawn(bin, ["--headless=new", "--remote-debugging-port=0", "--allow-file-access-from-files", "--hide-scrollbars", "--no-first-run", `--user-data-dir=${profile}`, "about:blank"]);
try {
  const ws = new WebSocket(await new Promise((ok, no) => { let s = ""; chrome.stderr.on("data", d => { const m = (s += d).match(/ws:\/\/\S+/); if (m) ok(m[0]); }); chrome.on("exit", () => no(new Error("Chrome closed before it was ready"))); }));
  await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); wait.get(d.id)?.(d); };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => { wait.set(++id, d => d.error ? no(new Error(`${method}: ${d.error.message}`)) : ok(d.result)); ws.send(JSON.stringify({ id, method, params, sessionId })); });
  mkdirSync(out, { recursive: true });
  const results = await Promise.all(jobs.map(async ([name, href, jw, jh, dark]) => {
    const { targetId } = await send("Target.createTarget", { url: "about:blank" }), { sessionId: s } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Emulation.setDeviceMetricsOverride", { width: opt.frame ? 1360 : jw, height: opt.frame ? 960 : jh, deviceScaleFactor: 2, mobile: !opt.frame }, s);
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }] }, s);
    await send("Page.navigate", { url: href }, s); await new Promise(r => setTimeout(r, +(opt.wait || 1200)));
    const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: !!opt.frame }, s); writeFileSync(join(out, `${os}-${name}.png`), Buffer.from(shot.data, "base64"));
    const r = await send("Runtime.evaluate", { expression: `(${audit})(${JSON.stringify(opt.frame || "")}, ${os === "ios" ? 44 : 48})`, returnByValue: true }, s);
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description);
    await send("Target.closeTarget", { targetId }); return [name, r.result.value];
  }));
  for (const [name, screens] of results) for (const x of screens) { if (name === "dark" && !opt.frame && x.ground === results[0][1][0]?.ground) x.problems.push("dark setting changes nothing");
    if (/^text-/.test(name)) { const before = results[0][1][screens.indexOf(x)]?.grown || {}, stuck = Object.keys(x.grown).filter(t => before[t] < 24 && x.grown[t] < before[t] * 1.25); if (stuck.length) x.problems.push(`${stuck.length} texts did not grow with the text setting: ${stuck.slice(0, 5).join(" | ")}`); }
    console.log(`\n${name} · ${x.screen} · largest text ${x.largestText}, sizes ${JSON.stringify(x.textSizes)}, top bar ${x.topBar ? "yes" : "NO"}, bottom bar ${x.bottomBar ? "yes" : "NO"}`); console.log(x.problems.length ? x.problems.map(p => "  - " + p).join("\n") : "  nothing found"); }
  console.log(`\nPictures: ${resolve(out)}. The list is a start: look at the pictures.`); ws.close();
} finally { chrome.kill(); await new Promise(r => setTimeout(r, 300)); rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); }
