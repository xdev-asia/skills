// Paste in the browser console (or run through your browser tool) on each size, theme and state. Returns what it found; reads only.
// It cannot judge meaning, order, wording or pictures, and text over an image or gradient is listed as "unmeasured".
(() => {
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgba = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const lum = (c) => { const [r, g, b] = c.map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const over = (top, under) => under.map((v, i) => v * (1 - top[3]) + top[i] * top[3]);
  const seen = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && !e.closest('[aria-hidden="true"], [inert]'); };
  const dark = matchMedia('(prefers-color-scheme: dark)').matches && /dark/.test(getComputedStyle(document.documentElement).colorScheme);
  const blank = dark ? [18, 18, 18] : [255, 255, 255];                                   // the browser's own page colour, when nothing is painted
  const ground = (e) => {
    const layers = []; let image = false;
    for (let x = e; x; x = x.parentElement) { const s = getComputedStyle(x); if (s.backgroundImage !== 'none') image = true; const c = rgba(s.backgroundColor); if (c[3] > 0) { layers.push(c); if (c[3] > 0.99) break; } }
    return { image, colour: layers.reverse().reduce((u, l) => over(l, u), blank) };
  };
  const say = (e) => (e.getAttribute('aria-label') || e.labels?.[0]?.innerText || e.innerText || e.placeholder || e.alt || e.id || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
  const lowContrast = new Set(), unmeasured = new Set(), clipped = new Set(), sizes = {}, weights = {};
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const text = walk.currentNode.data.trim(), e = walk.currentNode.parentElement;
    if (!text || e.closest('script, style, noscript, :disabled, [aria-disabled="true"]') || !seen(e)) continue;
    const s = getComputedStyle(e), px = parseFloat(s.fontSize), g = ground(e);
    sizes[px] = (sizes[px] || 0) + 1; weights[s.fontWeight] = (weights[s.fontWeight] || 0) + 1;
    if (g.image) unmeasured.add(text.slice(0, 30));
    else { const r = ratio(over(rgba(s.color), g.colour), g.colour), need = px >= 24 || (px >= 18.66 && s.fontWeight >= 700) ? 3 : 4.5; if (r < need) lowContrast.add(`${text.slice(0, 30)} ${r.toFixed(2)}`); }
    if (/hidden|clip/.test(s.overflow) && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1)) clipped.add(text.slice(0, 30));
  }
  const controls = [...document.querySelectorAll('button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button], [role=tab], [role=switch], [role=checkbox], [role=radio]')].filter(seen);
  const box = (e) => { const r = (e.matches('input[type=checkbox], input[type=radio]') && e.closest('label') || e).getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; };
  const under = (n) => controls.filter((e) => !(e.matches('a') && getComputedStyle(e).display === 'inline') && Math.min(...box(e)) < n).map((e) => `${say(e)} ${box(e).join('×')}`);
  const named = (e) => e.getAttribute('aria-label')?.trim() || e.getAttribute('aria-labelledby') || e.labels?.length || (!e.matches('input, select, textarea') && (e.innerText?.trim() || e.querySelector('img[alt]:not([alt=""]), svg title'))) || e.title;
  const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(seen).map((h) => +h.tagName[1]);
  const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const words = (document.querySelector('main, [role=main]') || document.body).innerText.trim().split(/\s+/).filter(Boolean).length;
  const viewport = document.querySelector('meta[name=viewport]')?.content || '';
  return {
    words, looksEmpty: words < 5,                                 // an empty screen passes every other check: look at the picture
    pageColour: hex(ground(document.body).colour),               // the value for <meta name="theme-color"> in this theme
    lowContrast: [...lowContrast], unmeasured: [...unmeasured],
    under24: under(24), under44: under(44),                      // 24 is WCAG 2.2 AA (with exceptions); 44 is the touch goal
    noName: controls.filter((e) => !named(e)).map((e) => e.outerHTML.slice(0, 80)),
    noAlt: [...document.querySelectorAll('img:not([alt])')].map((e) => e.src.slice(-40)),
    fakeControls: [...document.querySelectorAll('[onclick]:not(button, a[href], input, select, textarea, summary, label, [role])')].map((e) => e.outerHTML.slice(0, 80)),   // inline handlers only; listeners added in script are not seen
    sidewaysScroll: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
    clipped: [...clipped], fontSizes: sizes, fontWeights: weights,
    smallInputs: controls.filter((e) => e.matches('input:not([type=checkbox]):not([type=radio]), select, textarea') && parseFloat(getComputedStyle(e).fontSize) < 16).map(say),
    headingOrder: headings.join(' '), headingSkips: headings.some((h, i) => i && h > headings[i - 1] + 1),
    lang: document.documentElement.lang || 'MISSING', title: document.title, zoomBlocked: /user-scalable\s*=\s*(no|0)/.test(viewport) || parseFloat(viewport.match(/maximum-scale\s*=\s*([\d.]+)/)?.[1] ?? 9) < 2,
  };
})();
