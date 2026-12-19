// The look of 19 Dec 2026: clean white (Kamal, of three directions drawn over the real screens: "Portrait and look 3").
// A white page and white cards, one soft grey for every band, tile and quiet panel that was a pastel, the wordmark's
// near-black, the logo's own orange on main buttons (white words on it at 5.2 to 1), near-black underlined words to
// tap, a grey edge you can see on every box you type in. Colour only: the layouts, the words, the steps of the login
// and the questions are as they were. p31 holds the tokens and that no older colour still shows; p26 and p27 the
// bands; p39 the taps. This suite holds what the look itself decided:
//   1 the layer is the last one in the stylesheet and changes nothing but colour, shadow and underline;
//   2 the palette and what it must read at;
//   3 the first page and the sign-in screen: colour only, the ring round the box you type in still there;
//   4 the questions: their box takes the edge, and its ring;
//   5 cards have a hairline; the tiles and discs that were pastels are the soft grey;
//   6 the words you tap are underlined, My flat's tiles are not;
//   7 the bars: a plain white top bar with a hairline and no blur (a frosted one cost a sixth more work to scroll),
//     the bottom bar's frost as it was;
//   8 every main button on every screen is the logo's orange.
// Demo mode, port 8765.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const O = process.argv[2], ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m), errs = [], U = process.env.FM_URL || 'http://localhost:8765/';
const vibe = { sleep:2, clean:1, food:1, cook:1, smoke:0, drinks:1, guests:1, noise:0, social:1, sharing:1, work:0, pets:1, gen:'z' };
const now = Date.now();
const owner = { user:{ adultAt:'2026-11-01T00:00:00.000Z', phone:'9822222222', name:'Rohit', role:'owner', gender:'male' }, account:'9822222222', onboarded:{ owner:true }, attrClaimed:true, giftSeen:true, vibe,
  homeDraft: Object.assign({ residents:1 }, vibe), myListings:[], requests:[], demoIncoming:{}, notified:{}, waitNudged: now, avatarAsked:true };
const seeker = { user:{ adultAt:'2026-11-01T00:00:00.000Z', phone:'9811111111', name:'Neha', role:'seeker', gender:'female', occupation:{ type:'working', what:'Designer' } },
  account:'9811111111', onboarded:{ seeker:true }, giftSeen:true, attrClaimed:true, vibeCardSeen:true, vibe, prefs:{ city:'Bengaluru', areas:[], look:'room' },
  notified:{}, demoInvites:'done', demoTribeAt:'done', credits:5, giftGiven:true, profilePromoHidden: now + 9e9, avatarAsked:true };
const fresh = { user:{ adultAt:'2026-11-01T00:00:00.000Z', phone:'9811111111', name:'Neha', role:'seeker', gender:'female' }, account:'9811111111', onboarded:{}, giftSeen:true, attrClaimed:true };
const open = async (b, state, url, w) => {
  const ctx = await b.newContext({ viewport:{ width: w || 390, height:844 }, isMobile:true, hasTouch:true, serviceWorkers:'block', reducedMotion:'reduce' });
  if(state) await ctx.addInitScript(s => { try{ if(!localStorage.getItem('fm_state')){ localStorage.setItem('fm_state', JSON.stringify(s)); localStorage.setItem('fm_state:' + s.account, JSON.stringify(s)); } }catch(e){} }, state);
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(U + url); await p.waitForTimeout(1700); return { ctx, p }; };
const go = async (p, hash) => { await p.goto(U + '#' + hash); await p.waitForTimeout(1200); await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await p.waitForTimeout(250); };
// helpers that run in the page: how far apart two colours are (1 to 21), the first solid colour behind an element,
// and the colour of an element's own edge (a border, or an inset or ring shadow)
const inPage = `
  const lum = s => { const v = (s.match(/[\\d.]+/g) || []).slice(0, 3).map(x => { x = +x / 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const ratio = (a, c) => { const x = lum(a), y = lum(c); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const solid = c => { const m = c.match(/[\\d.]+/g) || []; return m.length < 4 || +m[3] > .9; };
  const behind = e => { for(let n = e; n; n = n.parentElement){ const c = getComputedStyle(n).backgroundColor; if(solid(c) && c !== 'rgba(0, 0, 0, 0)') return c; } return 'rgb(255, 255, 255)'; };
  const edgeOf = e => { const cs = getComputedStyle(e); if(parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none') return cs.borderTopColor; const m = cs.boxShadow.match(/rgba?\\([^)]+\\)/); return m ? m[0] : null; };
  const seen = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && e.offsetParent !== null; };
  const tok = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const rgbOf = h => 'rgb(' + [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(', ') + ')';
`;
const GREY = 'rgb(245, 245, 244)', FOOT = 'rgb(239, 238, 236)', TINT = 'rgb(238, 237, 235)', INK = 'rgb(28, 25, 23)', ORANGE = 'rgb(194, 65, 12)', EDGE = 'rgb(138, 133, 129)', HAIR = 'rgb(231, 229, 228)';

(async () => {
  const b = await chromium.launch();
  let ctx, p;

  // ------------------------------------------------------------ 1. as written
  const html = fs.readFileSync(path.join(__dirname, '..', '..', 'index.html'), 'utf8');
  const from = html.indexOf('The look of 19 Dec 2026: clean white'), to = html.indexOf('/* ===== end of the look of 19 Dec 2026 ===== */');
  const layer = html.slice(from, to).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^[\s\S]*?\*\//, '');   // the layer without its notes
  const root = (layer.match(/:root\{\n([\s\S]*?)\n\}/) || [])[1] || '', rules = layer.replace(/:root\{\n[\s\S]*?\n\}/, '');
  const props = [...new Set([...rules.matchAll(/\{([^{}]*)\}/g)].flatMap(m => m[1].split(';').map(d => d.split(':')[0].trim()).filter(Boolean)))].sort();
  ok(from > html.indexOf('/* ===== end of the visible pass ===== */') && html.indexOf('/* ===== end of the look of 19 Dec 2026 ===== */\n</style>') === to && root.length > 1500 && root.split(';').map(d => d.trim()).filter(Boolean).every(d => d.startsWith('--')),
    'the look is one layer, the last thing in the stylesheet, and its first block sets named colours only');
  ok(props.length >= 3 && props.every(x => ['background', 'box-shadow', 'text-decoration', 'text-underline-offset'].includes(x)) && !/!important/.test(layer),
    'the rules after it change nothing but a background, an edge or shadow, and an underline (no size, no place, no words, nothing forced): ' + props.join(', '));
  ok(/theme: \{ color: "#C2410C" \}/.test(html) && (html.match(/(strokeColor|color): "#C2410C", (strokeWeight|weight): 2/g) || []).length === 2 && !/theme: \{ color: "#E2461B"|strokeColor: "#E2461B"|radius: r, color: "#E2461B"/.test(html)
    && /const CARD = \{ brown: "#1C1917"/.test(html) && /orange: "#C2410C", lt: "#FDBA74"/.test(html),
    'the colours the script writes by hand follow: the payment sheet, the circle on the Parties map and the pictures people share are in the logo\'s orange and the near-black');

  // ------------------------------------------------------------ 2. the palette, and what it must read at
  ({ ctx, p } = await open(b, null, ''));
  const pal = await p.evaluate(inPage + `(() => { const P = ['blue', 'mint', 'apricot', 'pink', 'yellow'], r = (a, c) => +ratio(rgbOf(tok(a)), rgbOf(tok(c))).toFixed(2), W = '--surface';
    return { tops: [...new Set(P.map(n => tok('--p-' + n + '-a')))].join(), feet: [...new Set(P.map(n => tok('--p-' + n + '-b')))].join(), quiet: tok('--surface-2') + ' ' + tok('--cream'), tint: tok('--orange-soft') + ' ' + tok('--hi'),
      page: tok('--bg') + ' ' + tok('--surface'), ink: tok('--ink') + ' ' + tok('--text') + ' ' + tok('--link'), grey: tok('--text-2') + ' ' + tok('--text-3'), orange: tok('--orange') + ' ' + tok('--dot'), edge: tok('--edge') + ' ' + tok('--search-line'), search: tok('--search'),
      hair: tok('--hair'), card: tok('--card-shadow'),
      btn: +ratio('rgb(255, 255, 255)', rgbOf(tok('--orange'))).toFixed(2), small: [r('--orange-text', W), r('--orange-text', '--surface-2'), r('--orange-text', '--hi')], hint: [r('--text-3', W), r('--text-3', '--surface-2'), r('--text-3', '--hi')],
      box: [r('--edge', W), r('--edge', '--surface-2')], lt: r('--orange-lt', '--ink'), quietOnInk: r('--on-ink-2', '--ink'), key: [r('--orange', '--p-blue-a'), r('--orange', '--p-blue-b')] }; })()`);
  ok(pal.page === '#FFFFFF #FFFFFF' && pal.tops === '#F5F5F4' && pal.feet === '#EFEEEC' && pal.quiet === '#F5F5F4 #F5F5F4' && pal.tint === '#EEEDEB #EEEDEB' && pal.hair === '#E7E5E4',
    'white for the page and the cards; one soft grey for the quiet panels and for all five bands and tiles that were pastels, a shade deeper at the foot; what is picked softly a step deeper: ' + JSON.stringify({ tops: pal.tops, feet: pal.feet, tint: pal.tint }));
  ok(pal.ink === '#1C1917 #1C1917 #1C1917' && pal.grey === '#57534E #57534E' && pal.orange === '#C2410C #C2410C' && pal.edge === '#8A8581 #8A8581' && pal.search === '#FFFFFF',
    'the wordmark\'s near-black for words and for the words you tap, its grey for secondary words and hints, the logo\'s own orange, and one grey edge for boxes and for Discover\'s white search bar');
  ok(pal.btn >= 5.1 && pal.small.every(x => x >= 4.5) && pal.hint.every(x => x >= 4.5) && pal.box.every(x => x >= 3) && pal.lt >= 4.5 && pal.quietOnInk >= 4.5 && pal.key.every(x => x >= 3),
    'what it reads at: white on a main button ' + pal.btn + ' to 1 (4.1 on the orange-red of 22 Nov); small orange words ' + pal.small.join(', ') + ' on white, the soft grey and the tint; hints ' + pal.hint.join(', ') + '; a box\'s edge ' + pal.box.join(', ')
      + ' on white and on the grey; on the dark sheet the light orange ' + pal.lt + ' and the quiet words ' + pal.quietOnInk + '; the big key word ' + pal.key.join(', ') + ' on a band\'s top and foot');
  ok(/^0 0 0 1px (var\(--hair\)|#E7E5E4), 0 3px 12px rgba\(28, ?25, ?23, ?\.05\)$/.test(pal.card), 'a card\'s shadow carries the hairline, then a light shadow: ' + pal.card);

  // ------------------------------------------------------------ 3. the first page and the sign-in screen: colour only
  const first = await p.evaluate(inPage + `(() => { const cs = e => getComputedStyle(e), have = $('lgHave'), goBtn = document.querySelector('#loginForm .btn-primary');
    return { roles: [...new Set([...document.querySelectorAll('.w-card .role')].map(e => cs(e).backgroundColor))].join(), have: cs(have).color + ' ' + cs(have).textDecorationLine, go: cs(goBtn).backgroundColor + ' ' + cs(goBtn).color,
      band: cs(document.querySelector('.w-band')).backgroundColor, strip: document.querySelector('meta[name="theme-color"]').content.toUpperCase(), kw: cs(document.querySelector('.w-copy h1 .kw')).color }; })()`);
  ok(first.roles === GREY && first.have === INK + ' none' && first.go === ORANGE + ' rgb(255, 255, 255)' && first.band === GREY && first.strip === '#F5F5F4' && first.kw === ORANGE,
    'the first page: the headline on the soft grey band with its key word in the orange, the strip above the page in the band\'s grey, three grey choices, Continue in the logo\'s orange, and "I already have an account" near-black and plain, as it was drawn: ' + JSON.stringify(first));
  await p.click('#lgHave'); await p.waitForTimeout(600); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.waitForTimeout(200);
  const pill = () => p.evaluate(() => getComputedStyle(document.querySelector('.ph-in')).boxShadow);
  const si = await p.evaluate(inPage + `(() => { const box = document.querySelector('.ph-in'), r = box.getBoundingClientRect(), inp = box.querySelector('input'), sms = document.querySelector('.lg-sms'), wa = document.querySelector('#loginForm .btn-wa');
    return { edge: edgeOf(box), ratio: +ratio(edgeOf(box), behind(box.parentElement)).toFixed(2), width: getComputedStyle(box).boxShadow.replace(/rgba?\\([^)]+\\)/, '').trim(), h: Math.round(r.height), inner: getComputedStyle(inp).boxShadow,
      sms: sms ? getComputedStyle(sms).color + ' ' + getComputedStyle(sms).textDecorationLine : '', wa: wa ? getComputedStyle(wa).backgroundColor : '' }; })()`);
  await p.focus('.ph-in input'); await p.waitForTimeout(200); const ring = await pill();
  await p.evaluate(() => document.activeElement.blur()); await p.waitForTimeout(200); const rest = await pill();
  ok(si.edge === EDGE && si.ratio >= 3 && si.width === '0px 0px 0px 1.5px inset' && si.inner === 'none' && si.h === 55 && si.sms === INK + ' underline' && si.wa === 'rgb(23, 135, 65)',
    'the sign-in screen: the number box has the look\'s edge (' + si.ratio + ' to 1; the same 1.5px line it had, in a colour you can see) and the height it had (55px), no second edge inside it, the SMS link underlined as it was, WhatsApp its own green: ' + JSON.stringify(si));
  ok(/^rgb\(194, 65, 12\) 0px 0px 0px 2px$/.test(ring) && rest.startsWith(EDGE), 'and the box you are typing in still gets its orange ring, then goes back to its edge: ' + ring + ' / ' + rest);
  await p.screenshot({ path: O + '/p41-sign-in.png' });
  await ctx.close();

  // ------------------------------------------------------------ 4. the questions: the box takes the edge, and its ring
  ({ ctx, p } = await open(b, fresh, ''));
  let box = null;
  for(let i = 0; i < 16 && !box; i++){
    box = await p.evaluate(inPage + `(() => { const e = [...document.querySelectorAll('#view-onboard input[type=text], #view-onboard input[type=tel], #view-onboard input[type=number], #view-onboard textarea')].filter(seen)[0]; if(!e) return null;
      e.blur(); const cs = getComputedStyle(e); return { id: e.id, edge: edgeOf(e), ratio: +ratio(edgeOf(e), behind(e.parentElement)).toFixed(2), shadow: cs.boxShadow }; })()`);
    if(!box){ await p.evaluate(() => { const o = document.querySelector('#obStage .opt[data-i]'), g = document.querySelector('#obGo'); if(o) o.click(); else if(g) g.click(); }); await p.waitForTimeout(550); } }
  const opts = await p.evaluate(() => ({ view: !$('view-onboard').hidden }));
  let obRing = '';
  if(box){ obRing = await p.evaluate(inPage + `(async () => { const e = [...document.querySelectorAll('#view-onboard input[type=text], #view-onboard input[type=tel], #view-onboard input[type=number], #view-onboard textarea')].filter(seen)[0];
    e.focus(); await new Promise(r => setTimeout(r, 200)); return getComputedStyle(e).boxShadow; })()`); }
  ok(opts.view && box && box.edge === EDGE && box.ratio >= 3 && /1\.5px inset$/.test(box.shadow) && /^rgb\(194, 65, 12\) 0px 0px 0px 2px inset/.test(obRing),
    'the questions: the box you type in has the look\'s edge (' + (box && box.ratio) + ' to 1, the same 1.5px line) and the orange ring while you type: ' + JSON.stringify(box) + ' / ' + obRing);
  await p.screenshot({ path: O + '/p41-question.png' });
  await ctx.close();

  // ------------------------------------------------------------ 5. cards, and the tiles and discs that were pastels
  ({ ctx, p } = await open(b, seeker, '#discover'));
  const dis = await p.evaluate(inPage + `(() => { const cs = e => getComputedStyle(e), card = document.querySelector('#cards .card'), np = [...document.querySelectorAll('.card .nophoto')].filter(seen)[0], bar = document.querySelector('.d-search');
    return { card: cs(card).backgroundColor + ' | ' + cs(card).boxShadow, np: np ? [...new Set(cs(np).backgroundImage.match(/rgba?\\([^)]+\\)/g) || [])].join(' ') : '', npWords: np ? cs(np).color : '', tints: [...new Set([...document.querySelectorAll('.card .nophoto')].map(e => e.dataset.tint))].length,
      bar: cs(bar).backgroundColor + ' ' + edgeOf(bar), sort: edgeOf($('fSort')) }; })()`);
  ok(dis.card.startsWith('rgb(255, 255, 255) | ' + HAIR + ' 0px 0px 0px 1px, rgba(28, 25, 23, 0.05) 0px 3px 12px'), 'a home\'s card is white with a hairline and a light shadow (the shadow alone could not hold a white card on a white page): ' + dis.card);
  ok(dis.np === GREY + ' ' + FOOT && dis.tints >= 2 && dis.npWords === INK, 'a home with no photos sits on the soft grey tile, whatever its number (' + dis.tints + ' numbers on this screen; five pastels until 19 Dec), with near-black words: ' + dis.np);
  ok(dis.bar === 'rgb(255, 255, 255) ' + EDGE && dis.sort === HAIR, 'Discover: the search bar is white with the edge; the sort choice keeps the pale edge of the buttons beside it: ' + dis.bar + ' / ' + dis.sort);
  await go(p, 'saved');
  const emp = await p.evaluate(inPage + `(() => { const a = document.querySelector('#view-saved .empty-art'); if(!a || !seen(a)) return null; const d = a.querySelector('b'), cs = getComputedStyle(d);
    return { people: a.querySelectorAll('span svg').length, disc: cs.backgroundColor, icon: cs.color, edge: edgeOf(d) }; })()`);
  ok(emp && emp.people === 2 && emp.disc === 'rgb(255, 255, 255)' && emp.icon === 'rgb(178, 59, 11)' && emp.edge === HAIR, 'an empty screen: two of our people, the screen\'s icon between them in the orange on a white disc with a hairline: ' + JSON.stringify(emp));
  // a party's cover: drawn here for many parties until each of its four kinds has come up
  const covers = await p.evaluate(() => { const box = document.createElement('div'); box.style.cssText = 'position:fixed; left:0; top:0; width:240px; height:130px'; document.body.appendChild(box); const seenKinds = {};
    for(let i = 0; i < 60 && Object.keys(seenKinds).length < 4; i++){ box.innerHTML = pnCoverHtml({ occasion: 'House party', code: 'T' + i, title: 'A party' }); const e = box.querySelector('.pc'); seenKinds[(e.className.match(/t\d/) || ['?'])[0]] = getComputedStyle(e).backgroundColor; }
    box.remove(); return seenKinds; });
  ok(Object.keys(covers).sort().join() === 't0,t1,t2,t3' && Object.values(covers).every(c => c === GREY), 'a party\'s cover is a soft grey panel, whichever of its four kinds it is (four pastels until 19 Dec): ' + JSON.stringify(covers));
  await ctx.close();
  ({ ctx, p } = await open(b, owner, '#mine'));
  await p.waitForFunction(() => document.querySelectorAll('#extrasM .extras a').length === 2, null, { timeout: 8000 }).catch(() => {});
  const tiles = await p.evaluate(() => [...document.querySelectorAll('#extrasM .extras a')].map(a => { const c = getComputedStyle(a); return { img: c.backgroundImage, line: c.textDecorationLine, words: getComputedStyle(a.querySelector('b')).textDecorationLine + ' ' + getComputedStyle(a.querySelector('b')).color }; }));
  ok(tiles.length === 2 && tiles.every(t => t.img.includes(GREY) && t.img.includes(FOOT) && t.line === 'none' && t.words === 'none ' + INK),
    'My flat: the two shortcuts are soft grey tiles, lighter at the top, their words near-black and not underlined (blue and pink from 22 Nov to 19 Dec): ' + JSON.stringify(tiles.map(t => t.words)));
  await p.screenshot({ path: O + '/p41-my-flat.png' });
  await ctx.close();

  // ------------------------------------------------------------ 6. the words you tap are underlined
  ({ ctx, p } = await open(b, seeker, '#splits'));
  const links = [];
  const collect = async name => { for(const x of await p.evaluate(() => [...document.querySelectorAll('.linkbtn, a:not([class])')].filter(e => e.offsetParent && e.textContent.trim() && !e.closest('.extras')).map(e => { const c = getComputedStyle(e); return e.textContent.trim().slice(0, 24) + ' | ' + c.color + ' | ' + c.textDecorationLine; }))) links.push(name + ': ' + x); };
  await collect('splits'); await p.evaluate(() => { const l = [...document.querySelectorAll('.linkbtn, button')].find(x => /Or try it with a sample flat/.test(x.textContent)); if(l) l.click(); }); await p.waitForTimeout(1400); await collect('group');
  for(const h of ['tribe', 'market', 'requests', 'account']){ await go(p, h); await collect(h); }
  const plain = links.filter(x => !x.endsWith('| ' + INK + ' | underline'));
  ok(links.length >= 8 && !plain.length && ['History', 'Export', 'Members', 'Report or block'].every(w => links.some(x => x.includes(': ' + w + ' |'))),
    'the words you tap that are not buttons are near-black and underlined on every screen walked (' + links.length + ' of them: History, Export, Members, Report or block, More ...); they were blue: ' + plain.slice(0, 4).join(' ; '));
  await ctx.close();

  // ------------------------------------------------------------ 7. the bars
  ({ ctx, p } = await open(b, seeker, '#discover'));
  const head = () => p.evaluate(() => { const h = document.querySelector('.app-head'), c = getComputedStyle(h), n = getComputedStyle(document.querySelector('.nav'));
    return { cls: h.className.replace('app-head', '').trim(), bg: c.backgroundColor, shadow: c.boxShadow, blur: c.backdropFilter, before: getComputedStyle(h, '::before').backdropFilter, nav: n.backgroundColor + ' ' + n.backdropFilter,
      strip: document.querySelector('meta[name="theme-color"]').content.toUpperCase() }; });
  const top = await head(); await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(500); const down = await head();
  ok(/on-band/.test(top.cls) && top.bg === GREY && top.shadow === 'none' && top.strip === '#F5F5F4', 'at the top the bar is part of the band, with no line of its own, and the strip above the page is the band\'s grey: ' + JSON.stringify({ bg: top.bg, strip: top.strip }));
  ok(/scrolled/.test(down.cls) && !/on-band/.test(down.cls) && down.bg === 'rgba(255, 255, 255, 0.96)' && down.shadow === HAIR + ' 0px 1px 0px 0px' && down.blur === 'none' && (down.before === 'none' || down.before === '') && down.strip === '#FFFFFF',
    'once you scroll the top bar is the white page with a hairline under it and no blur anywhere on it (a frosted one cost about a sixth more work to scroll), and the strip is white: ' + JSON.stringify({ bg: down.bg, shadow: down.shadow, blur: down.blur }));
  ok(down.nav === 'rgba(255, 255, 255, 0.9) saturate(1.6) blur(14px)', 'the bottom bar keeps the frost it had (as in build 234): ' + down.nav);
  await p.screenshot({ path: O + '/p41-scrolled.png' });

  // ------------------------------------------------------------ 8. every main button on every screen
  const btns = new Set(); let count = 0;
  const main = async () => { for(const x of await p.evaluate(() => [...document.querySelectorAll('.btn-primary, .btn-accent')].filter(e => e.offsetParent && !e.disabled && !e.classList.contains('m-sent')).map(e => getComputedStyle(e).backgroundColor + ' ' + getComputedStyle(e).color))){ btns.add(x); count++; } };
  for(const h of ['discover', 'tribe', 'parties', 'splits', 'market', 'saved', 'requests', 'messages', 'account']){ await go(p, h); await main(); }
  await go(p, 'discover'); await p.evaluate(async () => { await openListing(document.querySelector('#cards .card').dataset.id); }); await p.waitForTimeout(900); await main();
  await ctx.close();
  ({ ctx, p } = await open(b, owner, '#mine'));
  for(const h of ['mine', 'post', 'escape', 'requests']){ await go(p, h); await main(); }
  ok(count >= 10 && btns.size === 1 && [...btns][0] === ORANGE + ' rgb(255, 255, 255)', 'every main button on eighteen screens (' + count + ' of them) is the logo\'s orange with white words: ' + [...btns].join(' ; '));
  await ctx.close();

  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await b.close();
})();
