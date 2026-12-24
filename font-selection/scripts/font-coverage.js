// Paste in the browser console (or run through your browser tool) on each language and theme of the page. Returns a promise: await it.
// To test languages that have no text on the page yet, set  window.fontCheck = ['vi', 'th']  first; their test strings are tried in the fonts of body and h1.
//
// How it knows: a 544-byte font made for this script (every character is one empty glyph, 29.3 em wide) is put after each family of the font-family list.
// If the text comes out that wide, the family did not draw it. That holds for web fonts, installed fonts and generic names.
// It adds that font and one hidden span for a moment and removes both. It may request web font files for characters the page shows and had not loaded yet.
//
// It cannot see: closed shadow roots, frames, canvas, pictures of text, ::before/::after, placeholder text; which installed font the browser picks once the
// whole list has failed, and whether that one shows empty boxes; whether two letters really collide (it adds the tallest and the deepest mark); regional
// letter shapes (Han, Bulgarian, Serbian) inside a font; Zawgyi text, which is made of valid code points. Results are for this browser and this machine:
// an installed font is not on every visitor's. Look at the page as well.
(async () => {
  const PROBE = 'AAEAAAAKAIAAAwAgT1MvMl4SypoAAACsAAAAYGNtYXAAIQBUAAABDAAAAChnbHlmAAAAAAAAATQAAAAEaGVhZKztvjQAAAE4AAAANmhoZWEHCnGvAAABcAAAACRobXR45OgAAAAAAZQAAAAIbG9jYQAAAAAAAAGcAAAABm1heHAAAwABAAABpAAAACBuYW1lAKoQqgAAAcQAAAA6cG9zdAADAAAAAAIAAAAAIAAEcnQBkAAFAAACigJYAAAASwKKAlgAAAFeADIA+gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABOT05FAEAAIP//AyD/OAAAAyAAyAAAAAAAAAAAAfQCvAAAACAAAQAAAAEAAwAKAAAADAANAAAAAAAcAAAAAAAAAAEAAAAgABD//wAAAAEAAAAAAAEAAAABAABJ73lnXw889QADA+gAAAAAAAAAAAAAAAAAAAAAAAAAAAPoA+gAAAAIAAIAAAAAAAAAAQAAAyD/OAAAcnQAAAAAA+gAAQAAAAAAAAAAAAAAAAAAAAJydAAAcnQAAAAAAAAAAAAAAAEAAAACAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAEADYAAwABBAkAAQAEAAAAAwABBAkAAgAEAAAAAwABBAkABAAEAAAAAwABBAkABgAEAAAAZgBjAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==';
  const TESTS = {
    vi: 'ẤẦẨẪẬ ỖỘ ẲẴẶ Ữ Ự Nguyễn Hữu Phước, Đặng Thuỵ 1.250.000 ₫', pl: 'Zażółć gęślą jaźń ĄĘŁ', cs: 'Příliš žluťoučký kůň ĎŤŇ', ro: 'Știință și viață Țară', tr: 'İstanbul ılık ığdır ŞĞ ₺',
    ru: 'Съешь ещё булок ₽', uk: 'Ґанок, їжак, єдність ₴', bg: 'Щъркел, вълк, жаба', sr: 'Љубав, ђак, џеп, бгдпт', kk: 'Әңгіме қазақ ғұмыр ₸', el: 'Ξεσκεπάζω ΰ ΐ Ϊ',
    ar: 'مرحبًا بالعالم، ٠١٢٣٤٥٦٧٨٩ ؟', fa: 'پژوهشگاه چگونگی گزارش می‌نویسیم ۴۵۶', ur: 'پیچھے چھوٹے ٹکڑے ڈھونڈیں ہے۔ ۴۵۶۷', he: 'שלום עולם ךםןףץ ₪', th: 'ผู้ใหญ่ ปู่ ที่นี่ น้ำ กตัญญู ฿', lo: 'ຢູ່ທີ່ນີ້ ຜູ້ໃຫຍ່ ນ້ຳ ₭',
    km: 'ព្រះរាជាណាចក្រកម្ពុជា ស្ត្រី ខ្ញុំ ៛', my: 'မြန်မာဘာသာ ကျွန်ုပ် မင်္ဂလာ', hi: 'क्षत्रिय द्वितीय हिन्दी ज़रूरत ₹', bn: 'বাংলা ক্ষুদ্র দ্বিতীয় শ্রী ৳', ta: 'தமிழ் ஸ்ரீ கூட்டு', te: 'తెలుగు స్త్రీ క్ష్మ', kn: 'ಕನ್ನಡ ಸ್ತ್ರೀ', ml: 'മലയാളം സ്ത്രീ ൻർൽ', gu: 'ગુજરાતી ક્ષેત્ર શ્રી', pa: 'ਪੰਜਾਬੀ ਸ੍ਰੀ ਕ੍ਰਿਪਾ', si: 'සිංහල ශ්‍රී ක්ෂේත්‍ර',
    'zh-Hans': '直骨令 国说这们 “你好”……', 'zh-Hant': '直骨令 國說這們 「你好」', 'zh-Hant-HK': '直骨令 國說 嘅咗喺冇佢哋', ja: '直骨令 読売 あいうアイウ「、。」', ko: '한글 뷁 쀍 직 ₩',
  };
  // script → languages that use it, tightest line height for text over several lines (convention, see references/languages.md), and what to leave alone
  const S = {
    Latin: { min: 1.4 }, Cyrillic: { min: 1.4, langs: 'ru uk be bg sr mk kk ky mn tg tt ba uz bs cnr ce os sah cv' }, Greek: { min: 1.4, langs: 'el grc' },
    Arabic: { min: 1.6, langs: 'ar fa ur ps sd ug ku ckb pa ks bal az arz ary prs ms', joined: 1 }, Hebrew: { min: 1.4, langs: 'he yi iw lad' }, Thai: { min: 1.6, langs: 'th pi', marks: 1 }, Lao: { min: 1.6, langs: 'lo', marks: 1 },
    Khmer: { min: 1.7, langs: 'km', marks: 1 }, Myanmar: { min: 1.7, langs: 'my shn mnw ksw kjp blk', marks: 1 }, Devanagari: { min: 1.6, langs: 'hi mr ne sa kok mai bho doi brx sd', marks: 1 }, Bengali: { min: 1.6, langs: 'bn as mni', marks: 1 },
    Tamil: { min: 1.6, langs: 'ta', marks: 1 }, Telugu: { min: 1.6, langs: 'te', marks: 1 }, Kannada: { min: 1.6, langs: 'kn', marks: 1 }, Malayalam: { min: 1.6, langs: 'ml', marks: 1 }, Gujarati: { min: 1.6, langs: 'gu', marks: 1 }, Gurmukhi: { min: 1.6, langs: 'pa', marks: 1 },
    Sinhala: { min: 1.6, langs: 'si', marks: 1 }, Oriya: { min: 1.6, langs: 'or', marks: 1 }, Kana: { min: 1.5, langs: 'ja', flat: 1 }, Hangul: { min: 1.5, langs: 'ko', flat: 1 }, Han: { min: 1.5, langs: 'zh ja ko yue lzh nan hak wuu', flat: 1 },
  };
  const RE = Object.fromEntries(Object.keys(S).map((k) => [k, k === 'Kana' ? /[\p{sc=Hiragana}\p{sc=Katakana}]/gu : new RegExp(`\\p{sc=${k}}`, 'gu')]));
  const VIET = /[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹđơư]/iu, URDU = /[ٹڈڑںےہ]/u, PERSIAN = /[پچژگ]/u;
  const GENERIC = /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-[a-z-]+|math|emoji|fangsong|-apple-system|BlinkMacSystemFont)$/;
  const SKIP = /^[\s\p{Cc}\p{Cf}\p{Cs}\p{Co}\p{Emoji_Presentation}]/u;

  const before = [...document.fonts].map((f) => ({ family: f.family.replace(/["']/g, ''), status: f.status, weight: f.weight, style: f.style, range: f.unicodeRange }));   // read first: the test loads fonts
  const probe = new FontFace('fc-probe', Uint8Array.from(atob(PROBE), (c) => c.charCodeAt(0)));
  await probe.load(); document.fonts.add(probe);
  const span = document.createElement('span'); span.setAttribute('aria-hidden', 'true'); span.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;left:0;top:0'; document.body.append(span);
  const cv = document.createElement('canvas').getContext('2d');
  const split = (list) => list.match(/"[^"]*"|'[^']*'|[^,]+/g).map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
  const css = (f) => (GENERIC.test(f) ? f : `"${f}"`);
  const clusters = (t) => [...new Intl.Segmenter('und', { granularity: 'grapheme' }).segment(t)].map((g) => g.segment.replace(/[\u200c\u200d]+$/, '') || g.segment);
  const web = new Set(before.map((f) => f.family));
  const inRange = (range, cp) => range.split(',').some((r) => { const [a, b] = r.trim().slice(2).split('-'); return cp >= parseInt(a.replace(/\?/g, '0'), 16) && cp <= parseInt((b || a).replace(/\?/g, 'F'), 16); });

  // which family of the list draws each character
  const cache = new Map();
  const drawnBy = async (style, weight, list, text) => {
    const out = new Map(), key = `${style} ${weight} `;
    let todo = [...new Set(clusters(text).filter((c) => !SKIP.test(c)))];
    for (const f of list) {
      if (!todo.length) break;
      const fresh = todo.filter((c) => !cache.has(key + f + '\n' + c));
      if (fresh.length) {
        if (web.has(f)) await document.fonts.load(`${key}100px ${css(f)}`, fresh.join('')).catch(() => {});
        cv.font = `${key}100px ${css(f)}, fc-probe`;
        for (const c of fresh) cache.set(key + f + '\n' + c, cv.measureText(c).width < 2900);
      }
      todo = todo.filter((c) => { const ok = cache.get(key + f + '\n' + c); if (ok) out.set(c, f); return !ok; });
    }
    for (const c of todo) out.set(c, null);
    return out;
  };

  const roots = [document.body]; const nodes = [];
  for (let i = 0; i < roots.length; i++) {
    const w = document.createTreeWalker(roots[i], NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    while (w.nextNode()) { const n = w.currentNode; if (n.shadowRoot) roots.push(n.shadowRoot); if (n.nodeType === 3 && n.data.trim()) nodes.push([n.parentElement || n.parentNode.host, n.data, n]); if (n.nodeType === 1 && n.matches('input:not([type=hidden], [type=password]), textarea') && n.value?.trim()) nodes.push([n, n.value]); }
  }
  const langOf = (e) => { for (let x = e; x; x = x.parentElement || x.getRootNode().host) { const l = x.getAttribute('lang'); if (l !== null) return l.trim(); } return ''; };
  const count = (t, re) => (t.match(re) || []).length;
  const scriptOf = (t) => { let best = null, n = 0; for (const k in RE) { const c = count(t, RE[k]); if (c > n) { best = k; n = c; } } return best === 'Han' && count(t, RE.Kana) ? 'Kana' : best; };
  const found = { notInAnyListedFont: {}, mixedInWord: {}, notInFirstFont: {}, lang: {}, tightLines: {}, marksTallerThanLine: {}, letterSpacing: {}, syntheticItalic: {}, syntheticBold: {}, slantedScript: {}, unevenFigures: {}, firstFontMissing: {}, capitalsWithMarks: {}, decomposed: {} };
  const add = (kind, what, sample) => { (found[kind][what] ??= new Set()).add(sample.trim().replace(/\s+/g, ' ').slice(0, 30)); };
  let runs = 0;

  for (const [e, raw, node] of nodes) {
    if (!e || e.closest('script, style, noscript, template') || e === span) continue;
    const s = getComputedStyle(e), r = e.getBoundingClientRect();
    if (s.visibility === 'hidden' || r.width < 2 || r.height < 2) continue;
    runs++;
    const lang = langOf(e), prime = lang.toLowerCase().split('-')[0];
    const whole = raw.normalize('NFC'), text = s.textTransform === 'uppercase' ? whole.toLocaleUpperCase(lang || undefined) : whole;   // coverage is tested on composed text
    const script = scriptOf(text), rule = S[script], list = split(s.fontFamily), px = parseFloat(s.fontSize), weight = s.fontWeight;
    const by = await drawnBy(s.fontStyle, weight, list, text), hasWeb = list.some((f) => web.has(f));

    // coverage. When a web font was asked for, landing on a generic name such as sans-serif or on the browser's own choice counts as lost;
    // landing on a named installed font does not. Without a web font in the list everything is listed under drawnByAnotherFont only.
    const lost = [...by].filter(([c, f]) => hasWeb && (f === null || GENERIC.test(f)) && !/^[\p{So}\p{Sm}]/u.test(c)).map(([c]) => c);
    if (lost.length) add('notInAnyListedFont', `${list.filter((f) => web.has(f)).join(' + ') || list[0]}: ${lost.slice(0, 24).join(' ')}`, text);
    const missed = [...by].filter(([c, f]) => f !== list[0] && !lost.includes(c));
    if (missed.length) add('notInFirstFont', `${script || 'symbols'}: ${list[0]} → ${[...new Set(missed.map(([, f]) => f || 'the browser’s choice'))].join(', ')}`, text);
    for (const w of text.match(/[\p{L}\p{M}]+/gu) || []) {
      if (['Kana', 'Han', 'Hangul'].includes(script)) { const h = [...w].filter((c) => /\p{sc=Han}/u.test(c)); const fs = new Set(h.map((c) => by.get(c) ?? 'the browser’s choice')); if (fs.size > 1) add('mixedInWord', `Han from ${[...fs].join(' + ')}`, w); continue; }
      const fs = new Set(clusters(w).filter((c) => by.has(c)).map((c) => by.get(c) ?? 'the browser’s choice')); if (fs.size > 1 && Object.keys(RE).filter((k) => w.match(RE[k])).length < 2) add('mixedInWord', [...fs].join(' + '), w);
    }
    if (!web.has(list[0]) && !GENERIC.test(list[0]) && [...by].every(([, f]) => f !== list[0])) add('firstFontMissing', `${list[0]}: no @font-face and not installed here, or without these characters`, text);

    if (whole !== raw && ['Latin', 'Greek', 'Cyrillic'].includes(script)) add('decomposed', 'letters and marks stored apart (NFD); with fonts cut by unicode-range some fall to another font: normalise to NFC', text);

    // language
    const letters = (text.match(/\p{L}/gu) || []).length;
    if (!lang) add('lang', 'no lang on the element or above it', text);
    else if (rule?.langs && letters > 1 && !rule.langs.split(' ').includes(prime) && !new RegExp(`-${{ Cyrillic: 'cyrl', Arabic: 'arab', Devanagari: 'deva', Han: 'han[st]?' }[script] || 'x{9}'}\\b`, 'i').test(lang)) add('lang', `lang="${lang}" but the text is ${script}`, text);
    else if (script === 'Latin' && prime !== 'vi' && (text.match(/\p{L}+/gu) || []).filter((w) => VIET.test(w)).length > 2) add('lang', `lang="${lang}" but the text looks Vietnamese`, text);
    else if (script === 'Latin' && S.Latin && Object.values(S).some((x) => x.langs?.split(' ').includes(prime)) && !/latn/i.test(lang) && !'sr uz az kk bs ku ms mn tt'.split(' ').includes(prime) && (text.match(/\p{L}{2,}/gu) || []).length > 5) add('lang', `lang="${lang}" but the text is Latin`, text);
    else if (script === 'Arabic' && prime === 'ar' && (URDU.test(text) || PERSIAN.test(text))) add('lang', `lang="${lang}" but it has ${URDU.test(text) ? 'Urdu' : 'Persian or Urdu'} letters`, text);
    else if (script === 'Han' && lang.toLowerCase() === 'zh') add('lang', 'lang="zh" does not say which forms: zh-Hans, zh-Hant or zh-Hant-HK', text);

    // line height
    cv.font = `${s.fontStyle} ${weight} ${px}px ${list.map(css).join(', ')}`;
    const m = cv.measureText(text.trim()), lh = s.lineHeight === 'normal' ? m.fontBoundingBoxAscent + m.fontBoundingBoxDescent : parseFloat(s.lineHeight), ratio = lh / px;
    const box = document.createRange(); let wraps = false;
    if (node) { box.selectNodeContents(node); const tops = [...box.getClientRects()].map((b) => b.bottom); wraps = Math.max(...tops) - Math.min(...tops) > lh * 0.6; }
    const ink = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / px, nast = script === 'Arabic' && list.some((f) => /nasta|gulzar/i.test(f));
    const min = nast ? 2 : px < 24 || !rule ? rule?.min : rule.flat ? 1.3 : rule.joined || rule.marks ? rule.min - 0.1 : prime === 'vi' || VIET.test(text) ? 1.3 : 1.2;
    if (wraps && rule && ratio < min - 0.02) add('tightLines', `${script}${nast ? ' Nastaliq' : ''} ${px}px at ${ratio.toFixed(2)}, start at ${min.toFixed(1)}`, text);
    const clips = /hidden|clip/.test(s.overflowY);
    if ((wraps || clips) && ink > ratio + 0.02) add('marksTallerThanLine', `${script} in ${list[0]}: marks need ${ink.toFixed(2)}, line is ${ratio.toFixed(2)}${clips ? ', and overflow is hidden' : ''}`, text);

    // spacing, slant, weight, capitals
    const ls = parseFloat(s.letterSpacing) || 0;
    if (ls && (rule?.joined || rule?.marks)) add('letterSpacing', `${script} ${s.letterSpacing}`, text);
    if (/italic|oblique/.test(s.fontStyle) && rule && !['Latin', 'Cyrillic', 'Greek'].includes(script)) add('slantedScript', script, text);
    const used = new Set([...by.values()].filter((f) => web.has(f)));
    for (const f of used) {
      const cps = [...by].filter(([, x]) => x === f).map(([c]) => c.codePointAt(0)), faces = before.filter((x) => x.family === f && cps.some((cp) => inRange(x.range, cp)));
      if (!faces.length) continue;
      if (/italic|oblique/.test(s.fontStyle) && !faces.some((x) => /italic|oblique/.test(x.style)) && !/none/.test(s.fontSynthesisStyle)) add('syntheticItalic', f, text);
      const heaviest = Math.max(...faces.map((x) => Math.max(...x.weight.replace('normal', 400).replace('bold', 700).split(' ').map(Number))));
      if (weight >= 600 && heaviest < 600 && !/none/.test(s.fontSynthesisWeight)) add('syntheticBold', `${f}: asked ${weight}, heaviest declared face ${heaviest}`, text);
    }
    if (VIET.test(whole) && prime === 'vi' && text === text.toLocaleUpperCase('vi') && letters > 6) add('capitalsWithMarks', 'Vietnamese in capitals', text);

    // figures that should line up
    const cell = e.closest('td, th, [role=cell], [role=gridcell]'), tab = /tabular/.test(s.fontVariantNumeric) || /tnum/.test(s.fontFeatureSettings);
    if (/\d/.test(text) && (tab || (cell && /\d/.test(cell.innerText) && !/\p{L}{3}/u.test(text)))) {
      for (const p of ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'fontVariantNumeric', 'fontFeatureSettings']) span.style[p] = s[p];
      const uneven = (kerning) => { span.style.fontKerning = kerning; const w = [...'0123456789'].map((d) => { span.textContent = d.repeat(20); return span.getBoundingClientRect().width; }); return Math.max(...w) - Math.min(...w) > px * 0.1; };
      // equal without kerning: the figures are fine and only pairs such as 11 are pulled together
      if (uneven(s.fontKerning)) add('unevenFigures', `${list[0]}: ${!uneven('none') ? 'pairs such as 11 are kerned: set font-kerning: none on the figures' : tab ? 'tabular-nums is set but the font has no such figures' : 'set font-variant-numeric: tabular-nums'}`, text);
      span.style.fontKerning = '';
    }
  }

  // languages with no text yet
  const strings = {};
  for (const l of [].concat(window.fontCheck || [])) for (const sel of ['body', 'h1']) {
    const e = document.querySelector(sel); if (!e || !TESTS[l]) { if (!TESTS[l]) strings[l] = 'no test string'; continue; }
    const s = getComputedStyle(e), list = split(s.fontFamily), by = await drawnBy(s.fontStyle, s.fontWeight, list, TESTS[l]);
    strings[`${l} in ${sel}`] = Object.fromEntries([...new Set(by.values())].map((f) => [f || 'NOT IN ANY LISTED FONT', [...by].filter(([, x]) => x === f).map(([c]) => c).join(' ')]));
  }
  span.remove(); document.fonts.delete(probe);

  const families = {}; const listed = new Set(nodes.flatMap(([e]) => (e ? split(getComputedStyle(e).fontFamily) : [])));
  for (const f of before) { const x = (families[f.family] ??= { faces: 0, loaded: 0, failed: 0, weights: new Set(), styles: new Set() }); x.faces++; if (f.status === 'loaded') x.loaded++; if (f.status === 'error') x.failed++; x.weights.add(f.weight); x.styles.add(f.style); }
  const flat = (o) => Object.entries(o).map(([k, v]) => `${k} · ${[...v].slice(0, 3).map((t) => `“${t}”`).join(' ')}${v.size > 3 ? ` +${v.size - 3}` : ''}`);
  return {
    runs, looksEmpty: runs < 3,                                    // an empty page passes every other check
    lang: document.documentElement.lang || 'MISSING',
    webFonts: Object.fromEntries(Object.entries(families).map(([k, x]) => [k, `${x.loaded} of ${x.faces} files loaded, weight ${[...x.weights].join(' ')}, ${[...x.styles].join(' ')}`])),
    failedToLoad: Object.keys(families).filter((k) => families[k].failed),
    declaredNotLoaded: Object.keys(families).filter((k) => !families[k].loaded && !families[k].failed).map((k) => `${k}${listed.has(k) ? ' (in a font-family list, no character needed it)' : ' (no text on this page asks for it)'}`),
    problems: Object.fromEntries(Object.entries(found).filter(([k, v]) => k !== 'notInFirstFont' && k !== 'lang' && Object.keys(v).length).map(([k, v]) => [k, flat(v)]).concat(Object.keys(found.lang).length ? [['lang', flat(found.lang)]] : [])),
    drawnByAnotherFont: flat(found.notInFirstFont),               // expected when the list pairs a Latin font with another script; check that it is the pair you chose
    ...(Object.keys(strings).length && { strings }),
  };
})();
