// Small faults found by two outside tools, and kept fixed here (Kamal, 17 Dec, of five add-ons he named: "make the app
// and website better by using them"). Two of the five could be used on a plain page: Hallmark's design checker, run
// over the app, the first page and the blog, and the unslop writing lists, run over every word a visitor reads.
// Most of what the checker objects to is the look Kamal chose himself (white pages, pill buttons, the key word in
// orange, a short first page) and is left alone; the writing lists found the words already clean. What was real is
// held below. Demo mode, port 8765.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const O = process.argv[2], ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m), errs = [], U = 'http://localhost:8765/';
const vibe = { sleep:2, clean:1, food:1, cook:1, smoke:0, drinks:1, guests:1, noise:0, social:1, sharing:1, work:0, pets:1, gen:'z' };
const now = Date.now();
const owner = { user:{ adultAt:'2026-11-01T00:00:00.000Z', phone:'9822222222', name:'Rohit', role:'owner', gender:'male' }, account:'9822222222', onboarded:{ owner:true }, attrClaimed:true, giftSeen:true, vibe,
  homeDraft: Object.assign({ residents:1 }, vibe), myListings:[], requests:[], demoIncoming:{}, notified:{}, waitNudged: now, avatarAsked:true };
const seeker = { user:{ adultAt:'2026-11-01T00:00:00.000Z', phone:'9811111111', name:'Neha', role:'seeker', gender:'female', occupation:{ type:'working', what:'Designer' } },
  account:'9811111111', onboarded:{ seeker:true }, giftSeen:true, attrClaimed:true, vibeCardSeen:true, vibe, prefs:{ city:'Bengaluru', areas:[], look:'room' },
  notified:{}, demoInvites:'done', demoTribeAt:'done', credits:5, giftGiven:true, profilePromoHidden: now + 9e9, avatarAsked:true };
const open = async (b, state, url, w) => {
  const ctx = await b.newContext({ viewport:{ width: w || 390, height:844 }, serviceWorkers:'block' });
  if(state) await ctx.addInitScript(s => { try{ if(!localStorage.getItem('fm_state')){ localStorage.setItem('fm_state', JSON.stringify(s)); localStorage.setItem('fm_state:' + s.account, JSON.stringify(s)); } }catch(e){} }, state);
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(U + url); await p.waitForTimeout(1700); return { ctx, p }; };
// how far apart two colours are, as "r, g, b" strings: 1 (the same) to 21 (black on white)
const ratioJs = `(a, c) => { const lum = s => { const v = (s.match(/[\\d.]+/g) || []).slice(0, 3).map(x => { x = +x / 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const x = lum(a), y = lum(c); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }`;

(async () => {
  const b = await chromium.launch();

  // ------------------------------------------------------------ 1. the app, as written
  const html = fs.readFileSync(path.join(__dirname, '..', '..', 'index.html'), 'utf8');
  const body = html.slice(html.indexOf('<body'), html.indexOf('<script', html.indexOf('<body')));
  const svgs = body.match(/<svg\b[^>]*>/g) || [], bare = svgs.filter(t => !/aria-hidden|aria-label|role="img"/.test(t));
  ok(svgs.length > 40 && !bare.length, 'every drawing in the page as written is either named or hidden from a screen reader (' + svgs.length + ' drawings, ' + bare.length + ' with neither)');
  ok(/#dlgListing \.hero-pic\{height:min\(62vh, 520px\); height:min\(62svh, 520px\);/.test(html),
    'a home\'s picture is sized by the screen as it is when the page opens (svh, with vh for older phones), so a browser\'s own bar does not make it taller than meant');

  // ------------------------------------------------------------ 2. the posting form: headings step one level at a time
  let { ctx, p } = await open(b, owner, '#post');
  await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const heads = await p.evaluate(() => { const v = document.getElementById('view-post'), hs = [...v.querySelectorAll('h1, h2, h3, h4')].map(h => ({ level: +h.tagName[1], text: h.textContent.trim() }));
    const jumps = hs.filter((h, i) => i && h.level > hs[i - 1].level + 1).map(h => h.text), yh = [...v.querySelectorAll('h2')].find(h => /Your household/.test(h.textContent)), cs = yh && getComputedStyle(yh);
    return { first: hs[0], jumps, yh: cs && { size: cs.fontSize, caps: cs.textTransform, weight: cs.fontWeight, family: cs.fontFamily.slice(0, 8), below: cs.marginBottom } }; });
  ok(heads.first.level === 1 && !heads.jumps.length, 'the posting form\'s headings go down one level at a time, for anyone moving through the page by its headings: ' + JSON.stringify(heads.jumps));
  ok(heads.yh && heads.yh.size === '12.5px' && heads.yh.caps === 'uppercase' && heads.yh.weight === '700' && heads.yh.family === 'Urbanist' && heads.yh.below === '10px',
    '"Your household" is the second-level heading it should be and looks exactly as it did: ' + JSON.stringify(heads.yh));
  const off = await p.evaluate(() => { const probe = (sel, tag, attrs) => { const host = document.createElement('div'); host.className = sel.host; const e = document.createElement(tag); Object.assign(e, attrs); e.disabled = true; host.appendChild(e);
      document.body.appendChild(host); const cs = getComputedStyle(e), o = { cursor: cs.cursor, opacity: cs.opacity }; host.remove(); return o; };
    return { cost: probe({ host: 'exp-row' }, 'input', { type: 'number' }), undo: probe({ host: 'av-hist' }, 'button', {}), tab: probe({ host: 'av-tabs' }, 'button', {}) }; });
  ok(['cost', 'undo', 'tab'].every(k => off[k].cursor === 'not-allowed' && +off[k].opacity < 1), 'a control that is switched off says so in more than its fade (a monthly cost, Undo in the avatar studio, a studio tab): ' + JSON.stringify(off));
  const nums = await p.evaluate(() => ['.fs-sum-stats .stat b', '.giftbox .num', '.plan-price > b', '.stats.six .stat b'].map(sel => { const parts = sel.split(/\s*>\s*|\s+/), root = document.createElement('div'); let at = root;
      parts.forEach((part, i) => { const m = /^([a-z]+)?((?:\.[\w-]+)*)$/.exec(part), e = document.createElement(m[1] || 'div'); e.className = m[2].split('.').filter(Boolean).join(' '); at.appendChild(e); at = e; });
      document.body.appendChild(root); const v = getComputedStyle(at).fontVariantNumeric; root.remove(); return v; }));
  ok(nums.every(v => /tabular-nums/.test(v)), 'figures that sit in a row (a pass\'s price, the gift\'s count, the counts on My flat and in a group) keep one width each, so they do not shift as they change: ' + nums.join(' | '));
  await ctx.close();

  // ------------------------------------------------------------ 3. the blog: an article on a computer and on a phone
  ({ ctx, p } = await open(b, null, 'blog/split-rent-fairly/', 1440));
  const art = await p.evaluate(ratio => { const r = eval(ratio), body = document.querySelector('.a-body'), ps = [...body.querySelectorAll(':scope > p')].filter(e => e.textContent.length > 200);
    // characters on a full line: the paragraph's letters over its lines, the last line counted as half
    const chars = ps.map(e => { const lines = Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)); return Math.round(e.textContent.length / Math.max(1, lines - .5)); });
    const txt = [...document.querySelectorAll('.a-head h1, .a-head .sub, .a-body > p, .a-body > ul li, .a-body h2, .a-body h3')].map(e => e.textContent).join(' ');
    const field = document.querySelector('.t-f input, .t-f select'), tick = document.querySelector('.a-check input'), edge = e => (getComputedStyle(e).boxShadow.match(/rgba?\([^)]+\)/) || [''])[0];
    return { longest: Math.max(...chars), paras: ps.length, wide: Math.round(body.getBoundingClientRect().width), straight: (txt.match(/["']/g) || []).length, curly: (txt.match(/[\u2018\u2019\u201C\u201D]/g) || []).length,
      h: [...document.querySelectorAll('h1, .a-body h2')].map(e => getComputedStyle(e).textWrap || getComputedStyle(e).textWrapMode + ' ' + getComputedStyle(e).textWrapStyle).filter((v, i, a) => a.indexOf(v) === i).join('|'),
      field: field ? +r(edge(field), 'rgb(255, 255, 255)').toFixed(2) : null, tick: tick ? +r(edge(tick), 'rgb(255, 255, 255)').toFixed(2) : null, small: [...document.querySelectorAll('.btn-sm')].filter(e => e.offsetParent).map(e => Math.round(e.getBoundingClientRect().height)),
      clip: getComputedStyle(document.documentElement).overflowX + ' ' + getComputedStyle(document.body).overflowX, title: document.title }; }, ratioJs);
  ok(art.paras >= 4 && art.longest <= 84 && art.wide >= 680, 'an article on a wide screen: a line of reading text holds about 75 characters (it ran past 100) while tables and tools keep the full column: longest ' + art.longest + ' characters, column ' + art.wide + ' wide');
  ok(art.curly >= 15 && !art.straight, 'the words a reader sees are set with typographic quotes and apostrophes (' + art.curly + ' of them), with no typewriter ones left: ' + art.straight);
  ok(/balance/.test(art.h), 'headings are balanced, so none ends on one stranded word: ' + art.h);
  ok((art.field === null || art.field >= 3) && (art.tick === null || art.tick >= 3) && (art.field !== null || art.tick !== null),
    'the edge of a field or a tick box can be seen: at least 3 to 1 against white (it was under 1.5): field ' + art.field + ', tick box ' + art.tick);
  ok(art.small.length > 0 && art.small.every(h => h >= 44), 'a small button is at least 44 high, a thumb\'s width: ' + art.small.join());
  ok(art.clip === 'clip clip' && /^[^\u2018\u2019\u201C\u201D]*$/.test(art.title), 'nothing can push the page sideways, and the page\'s own title (for search engines and tabs) is left as typed');
  const copy = await p.evaluate(() => [...document.querySelectorAll('pre, textarea, code')].map(e => e.textContent).join(' '));
  ok(!/[\u2018\u2019\u201C\u201D]/.test(copy), 'words made to be copied and sent (a message, a list of house rules) stay as typed');
  await p.screenshot({ path: O + '/p38-article-1440.png' });
  await ctx.close();
  ({ ctx, p } = await open(b, null, 'blog/', 375));
  const idx = await p.evaluate(ratio => { const r = eval(ratio), s = document.querySelector('.b-search'), edge = s && (getComputedStyle(s).boxShadow.match(/rgba?\([^)]+\)/) || [''])[0];
    return { search: edge ? +r(edge, 'rgb(255, 255, 255)').toFixed(2) : null, chips: [...document.querySelectorAll('.b-chips button')].map(e => Math.round(e.getBoundingClientRect().height)),
      side: document.documentElement.scrollWidth - document.documentElement.clientWidth, straight: ([...document.querySelectorAll('h1, h2, h3, .sub, p')].map(e => e.textContent).join(' ').match(/["']/g) || []).length }; }, ratioJs);
  ok(idx.search >= 3 && idx.chips.length >= 5 && idx.chips.every(h => h >= 44) && idx.side === 0 && !idx.straight,
    'the blog\'s front page on a phone: the search box has an edge that can be seen, each topic is 44 high, nothing scrolls sideways, and its words carry typographic quotes: ' + JSON.stringify(idx));
  await ctx.close();

  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await b.close();
})();
