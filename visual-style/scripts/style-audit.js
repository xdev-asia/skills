// Paste in the browser console on the finished page. It only reads. Counts what the look is made of; it does not judge taste.
(() => {
  const shown = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && s.display !== "none"; };
  const all = [...document.body.querySelectorAll("*")].filter(e => !e.closest("svg *") && shown(e));
  const tally = f => { const m = new Map(); for (const e of all) for (const v of [].concat(f(e, getComputedStyle(e)) ?? [])) m.set(v, (m.get(v) || 0) + 1); return Object.fromEntries([...m].sort((a, b) => b[1] - a[1])); };
  const painted = s => s.backgroundColor !== "rgba(0, 0, 0, 0)" || s.backgroundImage !== "none" || s.boxShadow !== "none" || parseFloat(s.borderTopWidth) > 0;
  const outer = v => v !== "none" && v.split(/,(?![^(]*\))/).some(x => !/inset/.test(x));
  const corners = tally((e, s) => painted(s) || e.tagName === "IMG" ? s.borderTopLeftRadius : null);
  const shadows = tally((e, s) => outer(s.boxShadow) ? s.boxShadow : null);
  const edges = tally((e, s) => ["Top", "Right", "Bottom", "Left"].filter(k => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== "none" && !/, 0\)$|\/ 0\)$/.test(s[`border${k}Color`])).map(k => `${s[`border${k}Width`]} ${s[`border${k}Style`]}`)[0]);
  const fonts = tally((e, s) => [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) ? s.fontFamily.split(",")[0].replace(/"/g, "") : null);
  const sizes = tally((e, s) => [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) ? Math.round(parseFloat(s.fontSize)) : null);
  const imgs = [...document.images], gradients = all.filter(e => /gradient/.test(getComputedStyle(e).backgroundImage)).length;
  const problems = [];
  for (const i of imgs) {
    const n = i.currentSrc.split("/").pop().slice(0, 40), top = i.getBoundingClientRect().top + scrollY;
    if (!i.hasAttribute("alt")) problems.push(`picture without alt: ${n}`);
    if (!i.hasAttribute("width") || !i.hasAttribute("height")) problems.push(`picture without width and height: ${n}`);
    if (i.loading === "lazy" && top < innerHeight) problems.push(`first-screen picture loads lazily: ${n}`);
    if (i.naturalWidth && i.naturalWidth < i.clientWidth * .95) problems.push(`picture enlarged beyond its size: ${n}`);
  }
  for (const e of all) { const s = getComputedStyle(e), p = e.parentElement && getComputedStyle(e.parentElement); if (!p || !painted(s) || !painted(p)) continue;
    const ri = parseFloat(s.borderTopLeftRadius), ro = parseFloat(p.borderTopLeftRadius), a = e.getBoundingClientRect(), b = e.parentElement.getBoundingClientRect(), gap = Math.min(a.top - b.top, a.left - b.left);
    if (ro >= 8 && gap >= 0 && gap < 24 && Math.abs(a.left - b.left - (a.top - b.top)) < 4 && ri > ro - gap + 4 && ri < a.height / 2 - 1) problems.push(`inner corner ${ri} too round inside ${ro} with gap ${Math.round(gap)}: ${e.className || e.tagName}`); }
  const wide = e => e.offsetHeight > 120 && e.offsetWidth > innerWidth * .6;
  const blocks = n => [...n.children].filter(shown).filter(e => /^(SECTION|DIV|ARTICLE|HEADER|FOOTER|FORM|ASIDE|UL|FIGURE)$/.test(e.tagName) && wide(e));
  const sections = [...document.body.children].filter(shown).flatMap(function open(e) { if (!wide(e)) return []; const b = blocks(e); return e.tagName === "MAIN" || (e.tagName === "DIV" && b.length > 1) ? b.flatMap(open) : /^(SCRIPT|STYLE|SVG|DIALOG|NAV)$/i.test(e.tagName) ? [] : [e]; });
  const ground = e => { const s = getComputedStyle(e); return s.backgroundImage !== "none" ? s.backgroundImage.slice(0, 48) : s.backgroundColor === "rgba(0, 0, 0, 0)" ? "page" : s.backgroundColor; };
  const shape = e => { let n = e, kids; for (;;) { kids = [...n.children].filter(shown); if (kids.length === 1) n = kids[0]; else break; }
    const w = n.getBoundingClientRect().width || 1, rows = []; for (const k of kids) { const r = k.getBoundingClientRect(), row = rows.find(x => Math.min(x.b, r.bottom) - Math.max(x.y, r.top) > Math.min(x.b - x.y, r.height) / 2); (row ? row.c : (rows.push({ y: r.top, b: r.bottom, c: [] }), rows.at(-1).c)).push(Math.round(r.width / w * 6) / 6); }
    return rows.map(r => r.c.map(x => x.toFixed(2)).join("+")).join(" / "); };
  const shapes = sections.map(e => ({ section: (e.querySelector("h1,h2,h3")?.innerText || e.id || e.className || e.tagName).slice(0, 40), height: e.offsetHeight, ground: ground(e), layout: shape(e) }));
  shapes.forEach((s, i) => { if (i && s.layout === shapes[i - 1].layout) problems.push(`same layout as the section before: "${s.section}"`); });
  const heads = [...document.querySelectorAll("h1,h2,h3,p,strong,b,span,dd,td")].filter(shown).map(e => parseFloat(getComputedStyle(e).fontSize)).sort((a, b) => b - a);
  const inset = Object.keys(tally((e, s) => /inset/.test(s.boxShadow) ? s.boxShadow : null)).length;
  const out = { corners, shadows: { outer: Object.keys(shadows).length, inset }, edges, fonts, textSizes: sizes, gradients, pictures: { img: imgs.length, svgOver100px: [...document.querySelectorAll("svg")].filter(s => s.getBoundingClientRect().width > 100).length, photoSlots: (document.documentElement.innerHTML.match(/<!--\s*PHOTO/g) || []).length }, largestTextToBody: +(heads[0] / parseFloat(getComputedStyle(document.body).fontSize)).toFixed(1), problems };
  console.table(shapes); console.log(JSON.stringify(out, null, 1)); return { ...out, sections: shapes };
})();
