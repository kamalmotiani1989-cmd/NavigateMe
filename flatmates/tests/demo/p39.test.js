// The visible pass of 17 Dec 2026 (Kamal: "use all these and make the app beautifull and live", then "not only fixing
// make it wondefull using all this"). Two design tools from his list measured fifteen screens at phone size; what they
// found is put right in the look and colours he chose, and held here: boxes with an edge you can see, taps of 44px,
// empty screens with our drawn people, a home with no photos on one of the app's pastels, headings in order, and the
// two lines of the posting form that said "unlock". The sign-in screen and the onboarding questions are not touched:
// the first checks hold that. Demo mode, port 8765.
// Since the look of 19 Dec 2026 (clean white) the colours here are that look's: the edge of a box is its grey, the
// boxes of the sign-in screen and of the questions take it too (colour only; their sizes and taps are still held
// below), Discover's search bar is white with that edge, and the five pastels of a home with no photos are one soft grey.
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
  const ctx = await b.newContext({ viewport:{ width: w || 390, height:844 }, isMobile:true, hasTouch:true, serviceWorkers:'block', reducedMotion:'reduce' });
  if(state) await ctx.addInitScript(s => { try{ if(!localStorage.getItem('fm_state')){ localStorage.setItem('fm_state', JSON.stringify(s)); localStorage.setItem('fm_state:' + s.account, JSON.stringify(s)); } }catch(e){} }, state);
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(U + url); await p.waitForTimeout(1700); return { ctx, p }; };
// helpers that run in the page: how far apart two colours are (1 to 21), the first solid colour behind an element,
// and the colour of an element's own edge (a border, or an inset or ring shadow)
const inPage = `
  const lum = s => { const v = (s.match(/[\\d.]+/g) || []).slice(0, 3).map(x => { x = +x / 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const ratio = (a, c) => { const x = lum(a), y = lum(c); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const solid = c => { const m = c.match(/[\\d.]+/g) || []; return m.length < 4 || +m[3] > .9; };
  const behind = e => { for(let n = e; n; n = n.parentElement){ const c = getComputedStyle(n).backgroundColor; if(solid(c) && c !== 'rgba(0, 0, 0, 0)') return c; } return 'rgb(255, 255, 255)'; };
  const edgeOf = e => { const cs = getComputedStyle(e); if(parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none') return cs.borderTopColor; const m = cs.boxShadow.match(/rgba?\\([^)]+\\)/); return m ? m[0] : null; };
  const seen = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && e.offsetParent !== null; };
  const edgeRatio = e => { const box = e.closest('.ps-box') || e, c = edgeOf(box); return c ? +ratio(c, behind(box.parentElement)).toFixed(2) : 1; };
  const skips = () => { let last = 0; const out = []; for(const h of [...document.querySelectorAll('h1,h2,h3,h4')].filter(seen)){ const l = +h.tagName[1]; if(last && l > last + 1) out.push('h' + last + ' then h' + l + ' "' + h.textContent.trim().slice(0, 24) + '"'); last = l; } return out; };
`;
const FIELDS = 'input[type=text], input[type=tel], input[type=number], input[type=date], input[type=time], input[type=search], select, textarea';

(async () => {
  const b = await chromium.launch();
  let ctx, p;

  // ------------------------------------------------------------ 1. as written
  const html = fs.readFileSync(path.join(__dirname, '..', '..', 'index.html'), 'utf8');
  const blk = html.slice(html.indexOf('/* ===== The visible pass, 17 Dec 2026'), html.indexOf('/* ===== end of the visible pass ===== */'));
  ok(blk.length > 2000 && (blk.match(/:not\(:where\(#view-welcome, #view-onboard\) \*\)/g) || []).length >= 12 && !/#view-welcome [^*]|#view-onboard [^*]|\.ph-in|\.lg-/.test(blk),
    'the pass is one block at the end of the stylesheet, and every rule in it that could reach a box, a small button or a text link leaves the sign-in screen and the onboarding questions out');
  ok(!/class="empty-ic"/.test(html) && (html.match(/\$\{emptyArt\("/g) || []).length === 9, 'nine empty screens draw two of our people with the screen\'s icon; the bare icon disc is gone');
  ok(!/who unlock|unlock your listing/.test(html) && html.includes('People see them only when you both say yes.') && html.includes('<h3>Private: shown only when you both say yes</h3>'),
    'the posting form no longer says "unlock": both lines say "when you both say yes"');
  ok((html.match(/<a class="logo" aria-label="FindMeFlatMate, home"/g) || []).length === 5 && !/<a class="logo" href/.test(html) && /<textarea id="reqMsg"[^>]*aria-label="/.test(html),
    'the logo link has a name on every screen that has one, and the message box of a request has a label');

  // ------------------------------------------------------------ 2. sign-in and onboarding: as they were
  ({ ctx, p } = await open(b, null, ''));
  await p.click('#lgHave'); await p.waitForTimeout(600); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.waitForTimeout(200);   // at rest, not while typing
  const si = await p.evaluate(inPage + `(() => { const box = document.querySelector('.ph-in'), have = document.querySelector('#lgHave'), app = [...document.querySelectorAll('#view-welcome .btn-sm')].filter(seen)[0];
    return { edge: edgeOf(box), boxSeen: seen(box), haveAfter: getComputedStyle(have, '::after').content, havePos: getComputedStyle(have).position, small: app ? Math.round(app.getBoundingClientRect().height) : null }; })()`);
  ok(si.boxSeen && si.edge === 'rgb(138, 133, 129)' && si.haveAfter === 'none' && si.havePos === 'static' && (si.small === null || si.small === 38),
    'the sign-in screen keeps its sizes and its taps: the number box has the look\'s clear edge (its colour only, since 19 Dec; a pale one until then), "I already have an account" no added tap area, the small button its 38px: ' + JSON.stringify(si));
  await ctx.close();
  ({ ctx, p } = await open(b, Object.assign({}, seeker, { onboarded:{}, vibe:null, vibeCardSeen:false }), ''));
  const ob = await p.evaluate(inPage + `(() => { const v = document.querySelector('#view-onboard'); if(!v || v.hidden) return { shown:false };
    const small = [...v.querySelectorAll('.btn-sm, .seg button')].filter(seen).map(e => Math.round(e.getBoundingClientRect().height)), links = [...v.querySelectorAll('.linkbtn')].filter(seen).map(e => getComputedStyle(e, '::after').content);
    return { shown:true, small, links, fields: [...v.querySelectorAll('${FIELDS}')].filter(seen).map(e => edgeOf(e)) }; })()`);
  ok(ob.shown && ob.links.every(c => c === 'none') && ob.fields.every(c => c !== 'rgb(135, 141, 150)'),
    'the onboarding questions keep what they had: no added tap areas, no new edges: ' + JSON.stringify(ob));
  await ctx.close();

  // ------------------------------------------------------------ 3. boxes you can see
  ({ ctx, p } = await open(b, owner, '#post'));
  const post = await p.evaluate(inPage + `(() => { const step = n => [...document.querySelectorAll('#view-post fieldset.ps')].find(f => f.dataset.step === String(n));
    const all = [...document.querySelectorAll('#view-post fieldset.ps')]; const out = { intro: document.querySelector('#postIntro').textContent.trim(), boxes: [], priv: '' };
    for(const f of all){ const was = f.hidden; f.hidden = false; for(const e of [...f.querySelectorAll('${FIELDS}')].filter(x => seen(x) && !x.disabled)) out.boxes.push([e.id || e.name || e.tagName, edgeRatio(e)]);
      const h = f.querySelector('.private h3'); if(h) out.priv = h.textContent.trim(); f.hidden = was; }
    return out; })()`);
  const faint = post.boxes.filter(x => x[1] < 3);
  ok(post.boxes.length >= 12 && !faint.length, 'every box on the posting form has an edge of 3 to 1 or more against what is behind it (' + post.boxes.length + ' boxes; under 3: ' + JSON.stringify(faint) + ')');
  ok(post.intro === 'Your phone number and exact address stay private. People see them only when you both say yes.' && post.priv === 'Private: shown only when you both say yes',
    'the posting form says who sees the private details in the app\'s own words: "' + post.intro + '" / "' + post.priv + '"');
  await ctx.close();

  ({ ctx, p } = await open(b, seeker, '#discover'));
  const dis = await p.evaluate(inPage + `(() => { const bar = document.querySelector('.d-search'), sort = document.querySelector('#fSort'), filt = [...document.querySelectorAll('.d-row .btn')].filter(seen)[0];
    const heart = [...document.querySelectorAll('.card .heart')].filter(seen)[0]; heart.scrollIntoView({ block:'center' }); const r = heart.getBoundingClientRect();
    const hit = (x, y) => { const e = document.elementFromPoint(x, y); return !!(e && (e === heart || heart.contains(e))); };
    const np = [...document.querySelectorAll('.card .nophoto')].filter(seen)[0], nps = np && getComputedStyle(np);
    return { bar: edgeOf(bar), barBg: getComputedStyle(bar).backgroundColor, sort: edgeOf(sort), filt: filt ? edgeOf(filt) : null, look: [...document.querySelectorAll('.ds-look button')].map(e => Math.round(e.getBoundingClientRect().height)),
      heart: Math.round(r.width), around: [hit(r.left - 3, r.top + r.height / 2), hit(r.right + 3, r.top + r.height / 2), hit(r.left + r.width / 2, r.top - 3), hit(r.left + r.width / 2, r.bottom + 3)],
      tints: [...new Set([...document.querySelectorAll('.card .nophoto')].map(e => e.dataset.tint))].sort(), npBg: nps ? nps.backgroundImage.slice(0, 15) : '', npText: np ? np.textContent.trim() : '', npIcon: np ? !!np.querySelector('.np-ic svg') : false,
      npWords: np ? +ratio(nps.color, getComputedStyle(document.documentElement).getPropertyValue('--p-apricot-b').trim().replace(/^#(..)(..)(..)$/, (m, a, c, d) => 'rgb(' + parseInt(a, 16) + ',' + parseInt(c, 16) + ',' + parseInt(d, 16) + ')')).toFixed(2) : 0,
      tab: [...document.querySelectorAll('.nav .tab')].filter(seen).map(e => getComputedStyle(e).fontSize), skips: skips(), logo: document.querySelector('.app-head a.logo, a.logo').getAttribute('aria-label') }; })()`);
  ok(dis.bar === 'rgb(138, 133, 129)' && dis.barBg === 'rgb(255, 255, 255)' && dis.look.length === 4 && dis.look.every(h => h >= 44),
    'Discover: the search bar is white with the look\'s clear edge (the pale blue-grey of 22 Nov until 19 Dec), and each of the four choices is 44 tall: ' + JSON.stringify({ bar: dis.bar, look: dis.look }));
  ok(dis.sort === dis.filt && dis.sort === 'rgb(231, 229, 228)', 'the sort choice keeps the edge of the buttons it sits between (' + dis.sort + ' / ' + dis.filt + ')');
  ok(dis.heart === 36 && dis.around.every(Boolean), 'the heart on a card looks as it did (36px) and takes a tap 3px outside it on every side: ' + JSON.stringify(dis.around));
  ok(dis.npText === 'No photos yet' && dis.npIcon && /gradient/.test(dis.npBg) && dis.tints.length >= 2 && dis.tints.every(t => /^[0-4]$/.test(t)) && dis.npWords >= 4.5,
    'a home with no photos still says "No photos yet", on a soft grey tile with a drawing (one of five pastels until 19 Dec; a tile still carries its number, here ' + dis.tints.join(', ') + '), and its words are ' + dis.npWords + ' to 1 on the tile\'s deepest shade');
  ok(dis.tab.length === 5 && dis.tab.every(s => s === '11.5px') && dis.logo === 'FindMeFlatMate, home' && !dis.skips.length, 'the bottom bar\'s labels keep their 11.5px, the logo link has a name, and Discover skips no heading level: ' + JSON.stringify(dis.skips));
  // the same home gets the same number every time (its pastel, until 19 Dec)
  const again = await p.evaluate(() => { const l = { id: 'abc-123', kind: 'flat' }, m = { id: 'abc-123', kind: 'room' }; return [noPhoto(l), noPhoto(l), noPhoto(m)].map(h => (/data-tint="(\d)"/.exec(h) || [])[1] + (/M3 19v-7/.test(h) ? ' bed' : ' other')); });
  ok(again[0] === again[1] && again[0].endsWith('other') && again[2].endsWith('bed') && again[0][0] === again[2][0], 'a home always gets the same number, and the drawing follows what is on offer (a bed for a room): ' + again.join(' | '));
  await ctx.close();

  // ------------------------------------------------------------ 4. empty screens and headings
  const empties = [];
  for(const [hash, who] of [['requests', seeker], ['saved', seeker], ['messages', seeker], ['splits', seeker], ['mine', owner]]){
    ({ ctx, p } = await open(b, who, '#' + hash));
    empties.push(Object.assign({ hash }, await p.evaluate(inPage + `(() => { const e = [...document.querySelectorAll('.empty')].filter(seen)[0]; if(!e) return { none:true }; const h = e.querySelector('h2.eh'), a = e.querySelector('.empty-art'), cs = h && getComputedStyle(h);
      return { people: a ? a.querySelectorAll('span > svg').length : 0, icon: a ? a.querySelectorAll('b > svg').length : 0, hidden: a ? a.getAttribute('aria-hidden') : null, art: a ? Math.round(a.getBoundingClientRect().height) : 0,
        h: h ? [h.tagName, cs.fontWeight, cs.fontSize, cs.fontFamily.split(',')[0].replace(/"/g, ''), cs.letterSpacing] : null, skips: skips() }; })()`)));
    await ctx.close();
  }
  const withArt = empties.filter(e => e.hash !== 'mine');
  ok(withArt.every(e => e.people === 2 && e.icon === 1 && e.hidden === 'true' && e.art >= 60 && e.art <= 80), 'Requests, Saved, Messages and Flatsplits, when empty, show two of our drawn people with the screen\'s icon between them: ' + JSON.stringify(withArt.map(e => [e.hash, e.people, e.icon, e.art])));
  ok(empties.every(e => e.h && e.h[0] === 'H2' && e.h[1] === '700' && e.h[3] === 'Urbanist' && parseFloat(e.h[4]) < 0 && !e.skips.length),
    'on those screens and on My flat the heading is a second-level one, looks as it did (Urbanist, bold), and no level is skipped: ' + JSON.stringify(empties.map(e => [e.hash, e.h, e.skips])));

  ({ ctx, p } = await open(b, seeker, '#market'));
  const mk = await p.evaluate(inPage + `(() => { const c = document.querySelector('#mkCount'), cs = getComputedStyle(c);
    return { tag: c.tagName, seen: seen(c), text: c.textContent, look: [cs.fontWeight, cs.fontSize, cs.textTransform, cs.fontFamily.split(',')[0].replace(/"/g, '')], boxes: ['#mkQ', '#mkCity', '#mkSort'].map(s => edgeRatio(document.querySelector(s))), skips: skips() }; })()`);
  ok(mk.tag === 'H2' && mk.seen && /items? in /.test(mk.text) && mk.look.join() === '700,12.5px,uppercase,Urbanist' && mk.boxes.every(r => r >= 3) && !mk.skips.length,
    'FlatMart: the count above the list is a second-level heading that looks as it did, the search box and both choices have an edge of 3 to 1 or more, and no heading level is skipped: ' + JSON.stringify(mk));
  await p.fill('#mkQ', 'zzzz-nothing'); await p.waitForTimeout(700);
  const mk0 = await p.evaluate(inPage + `({ count: document.querySelector('#mkCount').hidden, h: (document.querySelector('#mkCards .empty h2.eh') || {}).textContent || '', skips: skips() })`);
  ok(mk0.count && /Nothing matches/.test(mk0.h) && !mk0.skips.length, 'when a search finds nothing the empty count is not left as an empty heading, and the screen still skips no level: ' + JSON.stringify(mk0));
  await ctx.close();

  // ------------------------------------------------------------ 5. taps
  ({ ctx, p } = await open(b, seeker, '#tribe'));
  const tr = await p.evaluate(inPage + `(() => { const small = [...document.querySelectorAll('.btn-sm')].filter(seen).map(e => Math.round(e.getBoundingClientRect().height));
    const more = [...document.querySelectorAll('.pk-more')].filter(seen)[0]; let moreHit = null; if(more){ more.scrollIntoView({ block:'center' }); const r = more.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.bottom + 9); moreHit = [Math.round(r.height), e === more]; }
    return { n: small.length, min: Math.min.apply(null, small), moreHit }; })()`);
  ok(tr.n >= 4 && tr.min >= 44 && (!tr.moreHit || tr.moreHit[1]), 'Tribe: every small button is 44 tall or more (' + tr.n + ' of them, the shortest ' + tr.min + '), and "More" takes a tap 9px under its words: ' + JSON.stringify(tr.moreHit));
  await ctx.close();

  ({ ctx, p } = await open(b, owner, '#mine', 320));
  const nar = await p.evaluate(inPage + `(() => { const tabs = [...document.querySelectorAll('.nav .tab')].filter(seen); return { n: tabs.length, cut: tabs.filter(t => { const s = t.querySelector('span'); return s && s.scrollWidth > s.clientWidth + .5; }).length,
    side: document.documentElement.scrollWidth - document.documentElement.clientWidth }; })()`);
  ok(nar.n === 6 && !nar.cut && nar.side <= 0, 'on the smallest phone (320 wide) a lister\'s six labels still fit the bottom bar (the reason their size was left alone), and nothing scrolls sideways: ' + JSON.stringify(nar));
  await ctx.close();

  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await b.close();
})();
