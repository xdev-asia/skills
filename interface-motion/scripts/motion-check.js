/* motion-check.js: paste in the browser console. It reads and clicks nothing unless you call flip().
   motion.rules()                       what the style sheets declare
   motion.start(); ...use the page...; motion.stop()      what really moved, jumped, shifted or stalled
   await motion.flip(open, box, close)  opens, then closes at 30% and 70%, then five fast clicks; `close` defaults to `open`
   Selectors or elements. Run rules() and start/stop again with "reduce motion" emulated. */
(() => {
  const $ = (x) => typeof x === "string" ? document.querySelector(x) : x;
  const name = (e) => !e ? "?" : e.nodeType !== 1 ? "text" : e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + [...e.classList].slice(0, 2).map((c) => "." + c).join("");
  const LAYOUT = /^(width|height|top|left|right|bottom|margin|padding|inset|font-size|line-height|letter-spacing|border-.*width|flex|grid|gap|min-|max-)/;
  const ms = (s) => s.split(",").map((v) => parseFloat(v) * (/\dms\s*$/.test(v) ? 1 : 1000) || 0);
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frame = () => new Promise((r) => requestAnimationFrame(r));
  const wait = (t) => new Promise((r) => setTimeout(r, t));
  const moves = (props) => props.some((p) => LAYOUT.test(p) || /^(transform|translate|scale|rotate|all|offset)/.test(p));

  function rules() {
    const out = [], add = (level, what, who) => { const o = out.find((x) => x.what === what); o ? (o.n++, o.where.length < 5 && !o.where.includes(who) && o.where.push(who)) : out.push({ level, what, n: 1, where: [who] }); };
    for (const e of document.querySelectorAll("body, body *")) for (const pseudo of [null, "::before", "::after"]) {
      const s = getComputedStyle(e, pseudo); if (pseudo && (s.content === "none" || s.content === "normal")) continue;
      const who = name(e) + (pseudo || ""), p = s.transitionProperty.split(",").map((x) => x.trim()), d = ms(s.transitionDuration), w = ms(s.transitionDelay);
      p.forEach((prop, i) => {
        const t = d[i % d.length], late = w[i % w.length]; if (t <= 1 || prop === "none") return;      // 0.01 ms is a common way to switch motion off
        if (prop === "all") add("fix", "transition: all (moves properties nobody chose)", who);
        else if (LAYOUT.test(prop)) add("look", `transition on ${prop}: lays the page out on every frame`, who);
        if (t > 500) add("look", `transition of ${Math.round(t)} ms`, who);
        if (late > 200 && prop !== "visibility" && prop !== "display") add("look", `waits ${Math.round(late)} ms before it starts`, who);
        if (calm() && moves([prop])) add("look", `with reduced motion ${prop} still has a transition of ${Math.round(t)} ms: is the distance zero?`, who);
      });
      if (s.animationName !== "none") {
        const it = s.animationIterationCount, t = Math.max(...ms(s.animationDuration));
        if (/infinite/.test(it)) add("look", `endless animation ${s.animationName}: must be able to stop if it lasts over 5 s beside other content`, who);
        if (calm() && t > 1) add("look", `animation ${s.animationName} still runs with reduced motion`, who);
      }
    }
    return done(`declared${calm() ? ", reduced motion on" : ""}`, out);
  }

  const shown = (e) => e.checkVisibility ? e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : true;
  let rec = null;
  function start(root = document.body) {
    root = $(root); const seen = new Map(), anim = new Map(), shifts = [], stalls = []; let on = true, frames = 0;
    const obs = (type, fn) => { try { const o = new PerformanceObserver((l) => l.getEntries().forEach(fn)); o.observe({ type }); return o; } catch { return null; } };
    const o1 = obs("layout-shift", (e) => shifts.push({ value: e.value, input: e.hadRecentInput, who: (e.sources || []).map((s) => name(s.node)).slice(0, 3) }));
    const o2 = obs("long-animation-frame", (e) => stalls.push(Math.round(e.duration)));
    const props = (a) => { try { return [...new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k)))].filter((k) => !/^(offset|computedOffset|easing|composite)$/.test(k)); } catch { return []; } };
    (async () => { while (on) {
      const now = await frame(); frames++;
      const list = root.getAnimations ? root.getAnimations({ subtree: true }) : [];
      for (const a of list) if (!anim.has(a) && a.effect?.target) { const t = a.effect.getComputedTiming(); anim.set(a, { el: a.effect.target, who: name(a.effect.target) + (a.effect.pseudoElement || ""), kind: a.animationName ? "@keyframes " + a.animationName : a.transitionProperty ? "transition" : "script", props: a.transitionProperty ? [a.transitionProperty] : props(a), ms: t.endTime, loop: t.iterations === Infinity }); }
      for (const e of root.querySelectorAll("*")) {
        const r = e.getBoundingClientRect(); if (!r.width || !r.height) { seen.delete(e); continue; }
        const x = r.left + scrollX, y = r.top + scrollY, p = seen.get(e);
        if (p) { const d = Math.hypot(x - p.x, y - p.y); if (d > .5) { p.path += d; p.steps++; if (d > p.big && (d < 24 || shown(e))) p.big = d; } p.x = x; p.y = y; }
        else seen.set(e, { x, y, path: 0, steps: 0, big: 0 });
      }
    } })();
    rec = () => { on = false; o1?.disconnect(); o2?.disconnect(); return { seen, anim, shifts, stalls, frames }; };
    return "recording: use the page, then motion.stop()";
  }
  function stop() {
    if (!rec) return "nothing is recording"; const { seen, anim, shifts, stalls } = rec(); rec = null; const out = [];
    const jumped = [...seen].filter(([, p]) => p.big > 24 && p.big / p.path > .5).filter(([e], i, all) => !all.some(([f]) => f !== e && f.contains(e)));
    if (jumped.length) out.push({ level: "look", what: "moved more than half its way in one frame (a jump)", n: jumped.length, where: jumped.slice(0, 8).map(([e, p]) => `${name(e)} ${Math.round(p.big)} px`) });
    const owned = new Set([...anim.values()].map((a) => a.el)), inside = (e, set) => { for (let p = e; p; p = p.parentElement) if (set.has(p)) return true; return false; };
    const own = new Set([...seen].filter(([e, p]) => p.steps > 3 && p.path > 10 && !inside(e, owned)).map(([e]) => e)), top = [...own].filter((e) => !inside(e.parentElement, own));
    if (top.length) out.push({ level: calm() ? "look" : "seen", what: `moved step by step without an animation (placed by script, sticky, or pushed by a neighbour)${calm() ? " although reduced motion is on" : ""}`, n: top.length, where: top.slice(0, 6).map((e) => `${name(e)} ${Math.round(seen.get(e).path)} px`) });
    const sum = shifts.filter((s) => !s.input).reduce((a, s) => a + s.value, 0);
    if (sum > .01) out.push({ level: sum > .1 ? "fix" : "look", what: `layout moved without input, score ${sum.toFixed(3)} (clicks made by a script count as no input)`, n: shifts.length, where: [...new Set(shifts.flatMap((s) => s.who))].slice(0, 6) });
    if (stalls.length) out.push({ level: "look", what: `frames longer than 50 ms, longest ${Math.max(...stalls)} ms`, n: stalls.length, where: [] });
    const travelled = (a) => calm() && moves(a.props) && a.ms > 1 && (seen.get(a.el)?.path || 0) > 2;
    const g = new Map(); for (const a of anim.values()) { const k = [a.kind, a.props.join("+"), Math.round(a.ms)].join("|"); g.has(k) ? (g.get(k).n++, g.get(k).where.add(a.who)) : g.set(k, { ...a, n: 1, where: new Set([a.who]) }); }
    for (const a of g.values()) out.push({ level: travelled(a) ? "fix" : a.props.some((p) => LAYOUT.test(p.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()))) || a.loop || a.ms > 500 ? "look" : "seen", what: `${a.kind} ${a.props.join(", ")} ${a.loop ? "endless" : Math.round(a.ms) + " ms"}${travelled(a) ? " although reduced motion is on" : ""}`, n: a.n, where: [...a.where].slice(0, 4) });
    return done(`recorded${calm() ? ", reduced motion on" : ""}`, out);
  }

  const clock = () => document.timeline.currentTime ?? performance.now();      // the frame's own time, not the time of the call
  const look = (box) => { const e = $(box), t = clock(); if (!e || !e.isConnected) return { t, x: 0, y: 0, h: 0, o: 0, gone: true }; const r = e.getBoundingClientRect(), s = getComputedStyle(e), gone = !r.width || s.visibility === "hidden"; return { t, x: r.left, y: r.top, h: r.height, o: gone ? 0 : +s.opacity, gone }; };
  const dist = (a, b) => a.gone || b.gone ? 0 : Math.hypot(a.x - b.x, a.y - b.y), fade = (a, b) => Math.abs((a.gone ? 0 : a.o) - (b.gone ? 0 : b.o));
  /* follows the box until it rests; returns how long it moved, its fastest step (per ms) and the share covered by its first moving frame */
  async function follow(box, limit = 3000) {
    const t0 = performance.now(), f = [look(box)]; let quiet = 0, end = t0, v = 0, w = 0, first = 0;
    while (performance.now() - t0 < limit && quiet < 8) { await frame(); const n = look(box), p = f.at(-1), dt = Math.max(8, n.t - p.t), d = dist(n, p), o = fade(n, p); if (d + Math.abs(n.h - p.h) > .3 || o > .005) { quiet = 0; end = performance.now(); v = Math.max(v, d / dt); w = Math.max(w, o / dt); first ||= d; } else quiet++; f.push(n); }
    const on = f.filter((x) => !x.gone), way = on.length ? dist(on[0], on.at(-1)) : 0; return { ms: end - t0, v, w, share: way > 40 ? first / way : 0, last: f.at(-1) };
  }
  async function flip(open, box, close = open) {
    const press = (b) => { const e = $(b); if (!e) return false; e.click(); return true; };
    if (!press(open)) return "opener not found"; const a = await follow(box), shown = a.last; if (shown.gone) return "the box did not show after the click: check the selectors";
    if (!press(close)) return "closer not found"; const b = await follow(box), out = [], add = (level, what) => out.push({ level, what, n: 1, where: [] });
    add("seen", `opens in ${Math.round(a.ms)} ms, closes in ${Math.round(b.ms)} ms`);
    if (shown.x >= innerWidth || shown.y >= innerHeight || shown.y + shown.h <= 0) add("fix", "the box is outside the window when it is open");
    if (a.ms < 20) add(calm() ? "seen" : "look", "opens without any motion");
    if (b.ms < 20 && a.ms >= 20) add("look", "leaves without any motion (Firefox and Safari 27 always do this with a plain dialog or popover)");
    if (b.share > .3) add("look", `leaving covers ${Math.round(b.share * 100)}% of the way in its first frame: a softer start (--ease-move) reads as moving, not vanishing`);
    if (a.ms >= 20) for (const at of [.3, .7]) {
      press(open); await wait(a.ms * at); await frame(); const p = look(box);
      if (!press(close)) { add("fix", `at ${at * 100}% the closer cannot be reached`); await follow(box); continue; }
      let n; do { await frame(); n = look(box); } while (n.t <= p.t);
      const dt = Math.max(8, n.t - p.t), d = dist(n, p), o = fade(n, p);
      if (b.ms >= 20 && (d > 8 && d > dt * Math.max(a.v, b.v) * 1.6 || o > .2 && o > dt * Math.max(a.w, b.w) * 1.6)) add("fix", `closing at ${at * 100}% jumps ${Math.round(d)} px and ${Math.round(o * 100)}% opacity in ${Math.round(dt)} ms, faster than it ever moves by itself`);
      const e = await follow(box); if (!e.last.gone && e.last.o > .05 && dist(e.last, shown) < 2) { add("fix", `closing at ${at * 100}% was ignored`); press(close); await follow(box); }
    }
    if ($(open) === $(close)) { for (let i = 0; i < 5; i++) { press(open); await wait(60); } const e = await follow(box); if (e.last.gone) add("fix", "five fast clicks end closed; the last click asked for open"); else { press(open); await follow(box); } }
    add("seen", `after closing, the middle of the screen belongs to ${name(document.elementFromPoint(innerWidth / 2, innerHeight / 2))}, focus is on ${name(document.activeElement)}`);
    return done(`interrupted ${name($(open))}${calm() ? ", reduced motion on" : ""}`, out);
  }

  function done(title, out) { if (!out.length) out.push({ level: "seen", what: "nothing found; canvas, video and SVG drawing are not seen", n: 1, where: [] }); const rank = { fix: 0, look: 1, seen: 2 }; out.sort((a, b) => rank[a.level] - rank[b.level] || b.n - a.n); console.log(`%c${title}: ${out.filter((x) => x.level === "fix").length} to fix, ${out.filter((x) => x.level === "look").length} to look at`, "font-weight:700"); console.table(out.map((x) => ({ level: x.level, times: x.n, what: x.what, where: x.where.join("  ") }))); return out; }
  globalThis.motion = { rules, start, stop, flip }; return "motion.rules() · motion.start() / motion.stop() · await motion.flip(open, box, close)";
})();
