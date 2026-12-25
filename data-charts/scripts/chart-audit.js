// Paste in the browser console on a page with SVG charts. It only reads. Run it at 280 to 390 px, at full width, in both themes.
// Canvas charts cannot be read this way: it lists them so you look at them yourself.
(() => {
  const cv = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgb = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const [r, g, b, a] = cv.getImageData(0, 0, 1, 1).data; return [r, g, b, a / 255]; };
  const over = (f, b) => [0, 1, 2].map(i => f[i] * f[3] + b[i] * (1 - f[3])).concat(1);
  const lum = c => [.2126, .7152, .0722].reduce((s, k, i) => { const x = c[i] / 255; return s + k * (x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); }, 0);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const ground = e => { const st = []; for (let n = e; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c[3]) st.push(c); if (c[3] === 1) break; } return st.reverse().reduce((b, f) => over(f, b), [255, 255, 255, 1]); };
  const seen = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && +s.opacity > 0 && !e.closest("defs,clipPath,mask,symbol"); };
  const out = [], say = (kind, chart, detail) => out.push({ kind, chart, detail });
  const svgs = [...document.querySelectorAll("svg")].filter(s => seen(s) && s.getBoundingClientRect().width >= 80 && s.querySelectorAll("rect,path,polyline,line,circle").length > 0 && (s.querySelector("text") || s.closest("figure")));
  svgs.forEach((svg, n) => {
    let fig = svg.closest("figure") || svg; if (fig === svg) while (fig.parentElement && fig !== document.body && svgs.filter(o => fig.parentElement.contains(o)).length === 1 && fig.parentElement !== document.body) fig = fig.parentElement;
    const name = `${n + 1} ${(fig.querySelector("figcaption,h1,h2,h3,h4")?.innerText || svg.getAttribute("aria-label") || "").trim().split("\n")[0].slice(0, 40)}`, bg = ground(svg), frame = svg.getBoundingClientRect(), clip = getComputedStyle(svg).overflow !== "visible";
    const marks = [...svg.querySelectorAll("rect,circle,path,polygon,ellipse")].filter(seen).map(e => ({ e, r: e.getBoundingClientRect(), s: getComputedStyle(e) }));
    const texts = [...svg.querySelectorAll("text")].filter(t => t.textContent.trim() && seen(t)).map(e => ({ e, r: e.getBoundingClientRect(), t: e.textContent.trim(), s: getComputedStyle(e) }));
    const scale = frame.width / (svg.viewBox.baseVal?.width || frame.width) || 1;
    for (const x of texts) {
      const px = parseFloat(x.s.fontSize) * scale; if (px < 11.5) say("text smaller than 12 px", name, `"${x.t}" ${px.toFixed(1)}`);
      if (x.r.left < (clip ? frame.left : 0) - 1 || x.r.right > (clip ? frame.right : document.documentElement.clientWidth) + 1) say("text cut off at the side", name, `"${x.t}"`);
      if (/…$|\.\.\.$/.test(x.t)) say("text cut short", name, `"${x.t}"`);
      let under = bg, sure = true; const cx = x.r.left + x.r.width / 2, cy = x.r.top + x.r.height / 2;
      for (const m of marks) if (m.e.compareDocumentPosition(x.e) & 4 && m.r.left <= cx && m.r.right >= cx && m.r.top <= cy && m.r.bottom >= cy) { if (m.e.tagName !== "rect") { if (m.s.fill !== "none") sure = false; continue; } if (/url/.test(m.s.fill)) { sure = false; continue; } if (m.s.fill !== "none") { const c = rgb(m.s.fill); c[3] *= +m.s.fillOpacity * +m.s.opacity; under = over(c, under); } }
      const k = ratio(over(rgb(x.s.fill), under), under), big = px >= 24 || (px >= 18.66 && +x.s.fontWeight >= 700); if (k < (big ? 3 : 4.5)) say(sure ? "text contrast" : "text contrast, look yourself", name, `"${x.t}" ${k.toFixed(2)}`);
    }
    for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) { const a = texts[i].r, b = texts[j].r, w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (w > 1 && h > Math.min(a.height, b.height) * .3) say("texts overlap", name, `"${texts[i].t}" and "${texts[j].t}"`); }
    const fills = new Map(); for (const m of marks) if (m.r.width * m.r.height > 30 && m.s.fill !== "none" && !/url/.test(m.s.fill) && !(m.r.width > frame.width * .9 && m.r.height > frame.height * .5)) fills.set(m.s.fill, m.e); const lines = [...svg.querySelectorAll("polyline,path")].filter(e => seen(e) && getComputedStyle(e).fill === "none" && parseFloat(getComputedStyle(e).strokeWidth) >= 1.5); for (const l of lines) fills.set(getComputedStyle(l).stroke, l);
    const cols = [...fills.keys()].filter(c => !/url|none/.test(c)).map(c => [c, over(rgb(c), bg)]);
    for (const [c, v] of cols) if (ratio(v, bg) < 3 && ratio(v, bg) > 1.05) say("mark under 3:1 (fine for tracks, gap bands, and context whose values are printed)", name, `${c} ${ratio(v, bg).toFixed(2)}`);
    for (let i = 0; i < cols.length; i++) for (let j = i + 1; j < cols.length; j++) { const g = Math.abs(Math.cbrt(lum(cols[i][1])) - Math.cbrt(lum(cols[j][1]))); if (g < .05) say("two colours print as the same grey", name, `${cols[i][0]} and ${cols[j][0]}`); }
    if (cols.length > 7) say("more than 7 colours", name, String(cols.length));
    const role = svg.getAttribute("role"), hidden = svg.closest("[aria-hidden=true]"), label = svg.getAttribute("aria-label") || svg.getAttribute("aria-labelledby") || svg.querySelector(":scope > title"); if (!hidden && !label) say("no name for a screen reader", name, role || "no role");
    if (!fig.querySelector("table,details,[aria-controls],[aria-expanded],a[href*=csv]") && !document.querySelector(`[id="${svg.getAttribute("aria-details") || "-"}"]`)) say("no table or link to the numbers nearby", name, "");
    if (![...fig.querySelectorAll("figcaption,h1,h2,h3,h4,p")].some(e => seen(e) && e.innerText.trim())) say("no visible title", name, "");
  });
  const n = document.querySelectorAll("canvas").length; if (n) say("canvas charts: not readable here, look yourself", "page", String(n));
  const stale = document.body.innerText.match(/\b(NaN|undefined|null|Infinity|Invalid Date)\b/g); if (stale) say("broken value printed", "page", [...new Set(stale)].join(", "));
  const seenKeys = new Map(); for (const o of out) { const k = o.kind + "|" + o.chart; seenKeys.set(k, [...(seenKeys.get(k) || []), o.detail]); }
  const list = [...seenKeys].map(([k, d]) => ({ kind: k.split("|")[0], chart: k.split("|")[1], count: d.length, examples: d.slice(0, 4).join(" · ") }));
  console.log(`${svgs.length} charts`); console.table(list); return { charts: svgs.length, findings: list };
})();
