// Motion (Kamal, 6 Dec 2026: "Can we build some motion in the app. Can u show me some examples", then, of the eight he
// was shown moving, "Do all"). Demo mode, port 8765, 390 wide. One block of checks for each of the eight:
// 1 the vibe score counts up · 2 a card opens into the home's page · 3 the bottom bar glides · 4 the list re-sorts
// itself · 5 the Send request button shows it went · 6 the number unlocks on a yes · 7 a Flatsplits balance runs to
// its new amount · 8 party pins drop onto the map. Then the same app with "reduce motion" on, where none of it runs,
// and the page's own text: nothing starts by itself outside the "no preference" block, and no words were added.
// What is real stays real throughout: the ring's number, the phone number and the balance are never rewritten while
// they move; the moving figures are drawn over them from an attribute.
// Kept light (Kamal, 6 Dec, of build 231: "App seeming heavy due to mtion can you please check"): a home's page opens
// at once and complete, with only its picture travelling; a card you scroll to simply shows its score; the pills'
// places are read in the next frame, not in the middle of a redraw. The checks below hold that too.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const O = process.argv[2], ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m), errs = [], U = 'http://localhost:8765/';
const vibe = { sleep:2, clean:1, food:1, cook:1, smoke:0, drinks:1, guests:1, noise:0, social:1, sharing:1, work:0, pets:1, gen:'z' };
const now = Date.now(), iso = ms => new Date(ms).toISOString();
const seeker = { user:{ adultAt:'2026-11-01T00:00:00.000Z', phone:'9811111111', name:'Neha', role:'seeker', gender:'female', occupation:{ type:'working', what:'Designer' } },
  account:'9811111111', onboarded:{ seeker:true }, giftSeen:true, attrClaimed:true, vibeCardSeen:true, vibe, prefs:{ city:'Bengaluru', areas:[], look:'room' },
  notified:{}, demoInvites:'done', demoTribeAt:'done', credits:5, giftGiven:true, profilePromoHidden: now + 9e9, avatarAsked:true };
const listing = { id:'mine-p37', kind:'room', title:'Sunny room near the metro', city:'Bengaluru', locality:'HSR Layout', bhk:2, rent:15000, deposit:30000,
  available_from:'2026-12-20', gender:'any', furnishing:'semi', bachelors:true, amenities:['Wi-Fi'], description:'Short.', photos:[],
  household: Object.assign({ residents:1, flatmates:[{ type:'working', what:'Designer at an agency', age:'25–30' }] }, vibe), costs:{ wifi:300 }, owner_phone:'9822222222',
  status:'active', created_at: iso(now - 5 * 864e5), unlock_count:1, private:{ contact_name:'Rohit', contact_phone:'9822222222', address:'B-304, Green Park, HSR Layout, Bengaluru' } };
const owner = { user:{ adultAt:'2026-11-01T00:00:00.000Z', phone:'9822222222', name:'Rohit', role:'owner', gender:'male' }, account:'9822222222', onboarded:{ owner:true }, attrClaimed:true, giftSeen:true, vibe,
  homeDraft: Object.assign({ residents:1 }, vibe), myListings:[listing], demoIncoming:{}, notified:{}, waitNudged: now, avatarAsked:true,
  requests:[{ id:'r37', listing_id:'mine-p37', listing_title:listing.title, seeker_phone:'9833333333', seeker:{ name:'Aditi', vibe, phone:'9833333333', occupation:{ type:'working', what:'Analyst' } },
    status:'approved', message:'', match_pct:80, created_at: iso(now - 864e5), decided_at: iso(now - 36e5), seen_owner:true, seen_seeker:true }] };
const mira = { user:{ adultAt:'2026-11-01T00:00:00.000Z', phone:'9822200033', name:'Mira', role:'seeker', gender:'female', occupation:{ type:'working', what:'Analyst' } }, account:'9822200033',
  onboarded:{ seeker:true }, giftSeen:true, attrClaimed:true, vibeCardSeen:true, vibe, prefs:{ city:'Pune', areas:['Baner'] }, profilePromoHidden: now + 9e9, partyRulesAt:'2026-11-01T00:00:00.000Z', partyRulesV:2,
  notified:{}, demoInvites:'done', demoTribeAt:'done', credits:5, giftGiven:true, avatarAsked:true, partyNear:{ on:true, pin:{ lat:18.559, lng:73.7868 }, label:'Baner' } };
const closeDlgs = p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
const open = async (b, state, hash, opts) => {
  const ctx = await b.newContext(Object.assign({ viewport:{ width:390, height:844 }, serviceWorkers:'block' }, opts || {}));
  await ctx.addInitScript(s => { try{ if(!localStorage.getItem('fm_state')){ localStorage.setItem('fm_state', JSON.stringify(s)); localStorage.setItem('fm_state:' + s.account, JSON.stringify(s)); } }catch(e){} }, state);
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept().catch(() => {}));
  // no map pictures or outside search in these checks: the marks and cards are ours
  await p.route(/googleapis\.com|gstatic\.com|google\.com|openstreetmap\.org|komoot\.io/, r => r.abort());
  await p.goto(U + '#' + hash); return { ctx, p }; };
// waits for something that is only true for a moment; false if it never was
const seen = (p, fn, arg, ms) => p.waitForFunction(fn, arg, { timeout: ms || 3000, polling: 30 }).then(() => true, () => false);
// the accepted home of the seeker: the same shape p12 uses
const accept = p => p.evaluate(async () => {
  state.requests.push({ id:'rv37', listing_id:'demo-2', listing_title:'x', seeker_phone:state.user.phone, seeker:{ name:'Neha', vibe:state.vibe, phone:state.user.phone }, status:'approved',
    message:'', match_pct:50, created_at:new Date().toISOString(), decided_at:new Date().toISOString(), seen_owner:true, seen_seeker:true });
  state.unlocked = [...new Set((state.unlocked || []).concat('demo-2'))]; save(); await openListing('demo-2'); });

(async () => {
  const b = await chromium.launch();
  let { ctx, p } = await open(b, seeker, 'discover');

  // ------------------------------------------------------------ 1. the vibe score counts up
  const ringNow = () => p.evaluate(() => [...document.querySelectorAll('#view-discover .lcard .ring-wrap')].slice(0, 3).map(w => ({ cls: w.className, m: w.dataset.m ?? null,
    text: w.querySelector('svg.ring text').textContent, label: w.querySelector('svg.ring').getAttribute('aria-label'), top: Math.round(w.getBoundingClientRect().top) })));
  const running = await seen(p, () => { const w = document.querySelector('#view-discover .lcard .ring-wrap.m-run'); return w && +w.dataset.m > 0 && +w.dataset.m < +w.querySelector('svg.ring text').textContent; });
  const r1 = await ringNow();
  ok(running && r1[0].text === r1[0].label.replace('% match', '') && +r1[0].text > 0,
    'the first card\'s ring counts up from nothing while its own number and its label stay the real score: ' + JSON.stringify(r1[0]));
  const lower = await p.evaluate(() => [...document.querySelectorAll('#view-discover .lcard .ring-wrap')].filter(w => w.getBoundingClientRect().top > innerHeight)
    .map(w => ({ cls: w.className, m: w.dataset.m ?? null, shown: getComputedStyle(w.querySelector('svg.ring text')).opacity, text: w.querySelector('svg.ring text').textContent })));
  ok(lower.length > 0 && lower.every(x => !/m-wait|m-run/.test(x.cls) && x.m === null && x.shown === '1' && +x.text >= 0),
    'the cards further down the page simply show their scores: nothing waits and nothing will run while the list is scrolled (' + lower.length + ' cards)');
  await p.waitForTimeout(1900); await closeDlgs(p);
  const r2 = await ringNow();
  ok(!/m-run|m-wait/.test(r2[0].cls) && r2[0].m === null && r2[0].text === r1[0].text, 'a second later it has stopped at the score, with nothing left behind: ' + JSON.stringify(r2[0]));
  const sweep = await p.evaluate(() => { const s = document.querySelector('#view-discover .lcard svg.ring'), v = s.querySelector('.val');
    return { c: s.style.getPropertyValue('--c'), dash: v.getAttribute('stroke-dasharray') }; });
  ok(sweep.c && sweep.c === sweep.dash, 'each ring carries its own length for the sweep: ' + JSON.stringify(sweep));
  await p.evaluate(() => document.querySelectorAll('#view-discover .lcard .ring-wrap')[1].scrollIntoView({ block: 'center' }));
  const second = await seen(p, () => { const w = document.querySelectorAll('#view-discover .lcard .ring-wrap')[1]; return /m-run|m-wait/.test(w.className); }, null, 900);
  ok(!second, 'scroll to the next card: its score is simply there');
  await p.waitForTimeout(300);
  await p.evaluate(() => { scrollTo(0, 0); return renderDiscover(); }); await p.waitForTimeout(500);
  const again = await p.evaluate(async () => { lastHtml.delete($('cardsA')); await renderDiscover(); return document.querySelector('#view-discover .lcard .ring-wrap').className; });
  await p.waitForTimeout(300);
  ok(!/m-wait|m-run/.test(again) && !/m-wait|m-run/.test((await ringNow())[0].cls), 'a card\'s ring does it once: drawn again, it is simply there (' + again.trim() + ')');

  // ------------------------------------------------------------ 3. the bottom bar glides
  const navNow = () => p.evaluate(() => { const n = $('nav'), cur = n.querySelector('.tab[aria-current="true"]'), s = n.style, pill = getComputedStyle(n, '::before');
    return { cls: n.className, view: cur.dataset.view, x: s.getPropertyValue('--pill-x'), w: s.getPropertyValue('--pill-w'), left: cur.offsetLeft + 'px', width: cur.offsetWidth + 'px', c: s.getPropertyValue('--pill-c'),
      tabBg: getComputedStyle(cur).backgroundColor, pill: pill.content, pillBg: pill.backgroundColor, pillMoves: pill.transitionProperty }; });
  const n1 = await navNow();
  ok(n1.cls === 'nav' && n1.pill === 'none' && n1.tabBg !== 'rgba(0, 0, 0, 0)', 'at rest the bar is as it always was: the tab you are on has its own background and there is no pill: ' + JSON.stringify({ cls: n1.cls, tabBg: n1.tabBg }));
  await p.click('#nav .tab[data-view="tribe"]');
  const glides = await seen(p, () => { const n = $('nav'), cur = n.querySelector('.tab[aria-current="true"]'); return cur.dataset.view === 'tribe' && n.classList.contains('m-glide')
    && n.style.getPropertyValue('--pill-x') === cur.offsetLeft + 'px' && getComputedStyle(cur).backgroundColor === 'rgba(0, 0, 0, 0)' && cur.classList.contains('m-hop') && getComputedStyle(cur.querySelector('svg')).animationName === 'mHop'; });
  const n2 = await navNow();
  ok(glides && n2.pill !== 'none' && n2.pillBg === n2.c && n2.c !== 'rgba(0, 0, 0, 0)' && /transform/.test(n2.pillMoves) && n2.w === n2.width,
    'tap another tab: a pill in that tab\'s colour is sent across to it by a transition, and its icon hops: ' + JSON.stringify({ x: n2.x, c: n2.c, moves: n2.pillMoves }));
  const head = await p.evaluate(() => getComputedStyle(document.querySelector('#appMain > section:not([hidden]) .home-band h1')).animationName);
  ok(head === 'mHead', 'the new screen\'s headline settles in: ' + head);
  await p.waitForTimeout(800);
  const n3 = await navNow();
  ok(n3.view === 'tribe' && n3.cls === 'nav' && n3.pill === 'none' && n3.tabBg === n2.c, 'when it has arrived the pill is gone and the tab wears that colour itself: ' + JSON.stringify({ cls: n3.cls, tabBg: n3.tabBg }));
  await p.click('#nav .tab[data-view="discover"]'); await p.waitForTimeout(1000);
  const n4 = await navNow();
  ok(n4.view === 'discover' && n4.cls === 'nav' && n4.tabBg === n1.tabBg, 'and back again');

  // ------------------------------------------------------------ 4. the list re-sorts itself
  await p.evaluate(() => scrollTo(0, 260)); await p.waitForTimeout(250);
  const before = await p.evaluate(() => { const cur = document.querySelector('#dsLook [aria-pressed="true"]');
    return { ids: [...document.querySelectorAll('#view-discover .card[data-id]')].map(c => c.dataset.id), cls: $('dsLook').className, pos: getComputedStyle($('dsLook')).position, bg: getComputedStyle(cur).backgroundColor }; });
  await p.click('#dsLook [data-look=""]');
  const moving = await seen(p, () => document.getAnimations().some(a => a.effect && a.effect.target && a.effect.target.matches && a.effect.target.matches('#view-discover .card')
    && /translate/.test(String((a.effect.getKeyframes()[0] || {}).transform))));
  const lk = await p.evaluate(() => { const box = $('dsLook'), cur = box.querySelector('[aria-pressed="true"]');
    return { cls: box.className, x: box.style.getPropertyValue('--pill-x'), left: cur.offsetLeft + 'px', bg: getComputedStyle(cur).backgroundColor, pill: getComputedStyle(box, '::before').backgroundColor, look: cur.dataset.look,
      ids: [...document.querySelectorAll('#view-discover .card[data-id]')].map(c => c.dataset.id) }; });
  ok(moving, 'change what you are looking for: the homes that stay slide from where they were');
  ok(before.cls === 'ds-look' && before.pos === 'static' && before.bg === 'rgb(36, 39, 44)' && /m-glide/.test(lk.cls) && lk.look === '' && lk.x === lk.left && lk.bg === 'rgba(0, 0, 0, 0)' && lk.pill === 'rgb(36, 39, 44)',
    'and the dark pill of "Looking for" glides to the choice: ' + JSON.stringify({ x: lk.x, pill: lk.pill }));
  await p.waitForTimeout(900);
  const rest = await p.evaluate(() => ({ anims: document.getAnimations().filter(a => a.effect && a.effect.target && a.effect.target.matches && a.effect.target.matches('#view-discover .card') && a.playState === 'running').length,
    moved: [...document.querySelectorAll('#view-discover .card[data-id]')].filter(c => getComputedStyle(c).transform !== 'none').length,
    look: $('dsLook').className, pos: getComputedStyle($('dsLook')).position, bg: getComputedStyle(document.querySelector('#dsLook [aria-pressed="true"]')).backgroundColor }));
  ok(!rest.anims && !rest.moved && lk.ids.length >= before.ids.length && rest.look === 'ds-look' && rest.pos === 'static' && rest.bg === 'rgb(36, 39, 44)',
    'under a second later every home is at rest in its place and the choice wears its own dark background: ' + JSON.stringify(rest));
  await p.click('#dsLook [data-look="room"]'); await p.waitForTimeout(900);

  // ------------------------------------------------------------ 2. a card opens into the home's page
  await p.evaluate(() => document.querySelector('#cardsA .card').scrollIntoView({ block: 'center' })); await p.waitForTimeout(300);
  const from = await p.evaluate(() => { const c = document.querySelector('#cardsA .card'), r = c.querySelector('.thumb').getBoundingClientRect(); return { id: c.dataset.id, top: Math.round(r.top), w: Math.round(r.width) }; });
  await p.click('#cardsA .card', { position:{ x: 60, y: 120 } });
  const grows = await seen(p, () => { const d = $('dlgListing'), h = document.querySelector('#lBody .hero-pic');
    return d.open && d.classList.contains('m-open') && h && h.getAnimations().some(a => /translate/.test(String((a.effect.getKeyframes()[0] || {}).transform))); });
  const start = await p.evaluate(() => { const d = $('dlgListing'), h = document.querySelector('#lBody .hero-pic'), a = h.getAnimations()[0], k = a ? a.effect.getKeyframes() : [];
    const rest = [...document.querySelectorAll('#lBody > :not(.hero-pic)')].filter(e => e.offsetParent);
    return { from: k[0] && k[0].transform, to: k[1] && k[1].transform, props: k[0] ? Object.keys(k[0]).filter(x => !/^(offset|easing|composite|computedOffset)$/.test(x)).join() : '', ms: a && a.effect.getTiming().duration,
      page: getComputedStyle(d).animationName + ' ' + getComputedStyle(d).backgroundColor, moving: document.getAnimations().filter(x => x.effect && x.effect.target && d.contains(x.effect.target) && x.effect.target !== h && !x.effect.target.closest('.ring-wrap')
        && (!x.animationName || /^m[A-Z]/.test(x.animationName))).length,   // the page's own older movements (the compatibility ring fills) are not ours
      rest: rest.length, shown: rest.every(e => getComputedStyle(e).opacity === '1' && getComputedStyle(e).animationName === 'none'), blur: getComputedStyle(d.querySelector('.mh-acts .x')).backdropFilter }; });
  ok(grows && /translate\(/.test(start.from) && /scale\(0\.\d+\)/.test(start.from) && start.to === 'none' && start.props === 'transform' && start.ms <= 340,
    'tap a card: the page\'s picture travels from where the card\'s picture was, moved by transform alone, in a third of a second: ' + JSON.stringify({ from: start.from, props: start.props, ms: start.ms }));
  ok(start.page === 'none rgb(255, 255, 255)' && start.rest > 3 && start.shown && !start.moving && start.blur === 'none',
    'and it is the only thing that moves: the page is there at once and complete, as before the motion, and the round buttons do not blur what moves under them: ' + JSON.stringify({ page: start.page, pieces: start.rest, shown: start.shown, moving: start.moving }));
  const big = await seen(p, () => { const w = document.querySelector('#lBody .hero-pic .ring-wrap'); return w && /m-run/.test(w.className); });
  ok(big, 'the big ring on the home\'s page counts up too');
  await p.waitForTimeout(1500);
  const done = await p.evaluate(() => { const d = $('dlgListing'), h = document.querySelector('#lBody .hero-pic'), w = h.querySelector('.ring-wrap');
    return { cls: d.className, origin: h.style.transformOrigin, anims: h.getAnimations().length, ring: w.className, text: w.querySelector('text').textContent, title: $('lTitle').textContent, id: currentId }; });
  const blurBack = await p.evaluate(() => getComputedStyle($('dlgListing').querySelector('.mh-acts .x')).backdropFilter);
  ok(done.cls === '' && !done.origin && !done.anims && !/m-run|m-wait/.test(done.ring) && done.id === from.id && /blur/.test(blurBack), 'when it has arrived nothing is left on the page: ' + JSON.stringify(done));
  await p.screenshot({ path: O + '/p37-home.png' });
  await p.evaluate(() => $('dlgListing').close());
  const lands = await seen(p, id => { const c = [...document.querySelectorAll('#view-discover .card[data-id]')].find(x => x.dataset.id === id);
    return c && c.querySelector('.thumb').getAnimations().length > 0; }, from.id, 1500);
  ok(lands, 'close the page: the card you came from settles, so you see where you were');
  await p.waitForTimeout(500);
  // each time the page opens the big ring counts; opened any other way than from a card it simply opens
  await p.evaluate(() => openListing('demo-1'));
  const plain = await seen(p, () => { const w = document.querySelector('#lBody .hero-pic .ring-wrap'); return $('dlgListing').open && w && /m-run/.test(w.className); });
  ok(plain && !(await p.evaluate(() => $('dlgListing').classList.contains('m-open'))), 'opened without a card (a link, a notification) the page just opens, and its ring still counts');
  await p.waitForTimeout(1300);

  // ------------------------------------------------------------ 5. the Send request button shows it went
  const b0 = await p.evaluate(() => { const bs = [...document.querySelectorAll('#lBody [data-action="request"]')]; return { n: bs.length, text: bs.map(x => x.textContent.trim()) }; });
  await p.click('#lBody .l-bar [data-action="request"]');
  const closing = await seen(p, () => { const x = document.querySelector('#lBody .l-bar [data-action="request"]'); return x && x.classList.contains('m-send') && x.querySelector('.m-spin') && x.getAttribute('aria-busy') === 'true'; });
  const mid = await p.evaluate(() => { const x = document.querySelector('#lBody .l-bar [data-action="request"]'), o = [...document.querySelectorAll('#lBody [data-action="request"]')].filter(y => y !== x);
    return { w: x.style.width, h: x.offsetHeight + 'px', label: x.getAttribute('aria-label'), others: o.map(y => y.classList.contains('m-off')) }; });
  ok(closing && mid.w === mid.h && mid.label === 'Send request' && mid.others.length === b0.n - 1 && mid.others.every(Boolean),
    'tap Send request: the button closes into a circle while it sends, still named for a screen reader, and the other Send request waits: ' + JSON.stringify(mid));
  const went = await seen(p, () => { const x = document.querySelector('#lBody .l-bar [data-action="request"]'); return x && x.classList.contains('m-sent') && /^Request sent$/.test(x.textContent.trim()) && x.querySelector('svg path'); });
  ok(went, 'then it draws a tick and says "Request sent"');
  await p.waitForTimeout(1500);
  const sent = await p.evaluate(() => ({ lock: (document.querySelector('#lBody .lock') || {}).className, h: (document.querySelector('#lBody .lock h3') || {}).textContent, left: document.querySelectorAll('#lBody [data-action="request"], #lBody .m-send').length,
    toast: [...document.querySelectorAll('.toast')].map(t => t.textContent).join('|'), state: (state.requests.find(r => r.listing_id === 'demo-1') || {}).status }));
  ok(sent.lock === 'lock wait' && sent.h === 'Request sent' && !sent.left && sent.state === 'pending', 'and the page shows its usual "Request sent", with the request really made: ' + JSON.stringify(sent));
  await closeDlgs(p);
  // someone who closes the page while the button still shows its tick is not brought back to it
  await p.evaluate(() => openListing('demo-4')); await p.waitForTimeout(1500);
  await p.click('#lBody .l-bar [data-action="request"]');
  await seen(p, () => !!document.querySelector('#lBody .m-sent')); await closeDlgs(p); await p.waitForTimeout(1300);
  const left = await p.evaluate(() => ({ open: $('dlgListing').open, state: (state.requests.find(r => r.listing_id === 'demo-4') || {}).status }));
  ok(!left.open && left.state === 'pending', 'close the page while the tick is showing: the request is made and the page stays closed: ' + JSON.stringify(left));
  // a request that cannot be sent puts the button back
  await p.evaluate(() => openListing('demo-3')); await p.waitForTimeout(1500);
  const back = await p.evaluate(async () => { const keep = api.sendRequest; api.sendRequest = async () => ({ error: 'closed' });
    const x = document.querySelector('#lBody .l-bar [data-action="request"]'), was = x.innerHTML; x.click(); await new Promise(r => setTimeout(r, 400)); api.sendRequest = keep;
    return { same: x.innerHTML === was, cls: x.className, w: x.style.width + x.style.height, busy: x.getAttribute('aria-busy'), off: document.querySelectorAll('#lBody .m-off').length, open: $('dlgListing').open }; });
  ok(back.same && !/m-send|m-sent/.test(back.cls) && !back.w && !back.busy && !back.off && back.open, 'if it cannot be sent, the button is put back as it was: ' + JSON.stringify(back));
  await closeDlgs(p);

  // ------------------------------------------------------------ 6. the number unlocks on a yes
  await accept(p); await p.waitForTimeout(1200);
  const y0 = await p.evaluate(() => { const l = document.querySelector('#lBody .lock.open'), a = l.querySelector('a[href^="tel:"]');
    return { key: l.dataset.mYes, avs: l.querySelectorAll('.yes-avs .av').length, initial: l.querySelector('.yes-avs .av:last-child').textContent, name: (l.querySelector('.kv b') || {}).textContent, text: a.textContent, href: a.getAttribute('href'),
      html: a.innerHTML, cell: Math.round(a.closest('.kv > div').getBoundingClientRect().height * 10) / 10,
      played: l.classList.contains('m-yes'), seenKey: (state.yesSeen || {})['l:demo-2'] || null, below: l.getBoundingClientRect().top > innerHeight }; });
  ok(y0.key === 'l:demo-2' && y0.avs === 2 && y0.initial === y0.name.trim()[0].toUpperCase() && y0.below && !y0.played && !y0.seenKey,
    'an accepted home: you and the owner\'s initial stand side by side over the number, and nothing plays while it is still below the screen: ' + JSON.stringify(y0));
  await p.evaluate(() => document.querySelector('#lBody .lock.open').scrollIntoView({ block: 'center' }));
  const turning = await seen(p, () => { const l = document.querySelector('#lBody .lock.open'); return l.classList.contains('m-yes') && l.querySelectorAll('a[href^="tel:"] .m-d').length > 0; });
  const y1 = await p.evaluate(() => { const l = document.querySelector('#lBody .lock.open'), a = l.querySelector('a[href^="tel:"]');
    return { text: a.textContent, href: a.getAttribute('href'), digits: a.querySelectorAll('.m-d').length, lock: l.querySelectorAll('.kv span .m-lock').length, lockShown: getComputedStyle(l.querySelector('.m-lock')).display,
      one: a.children.length === 1 && a.firstElementChild.localName === 'm-tel' && a.childNodes.length === 1,
      line: [a, a.querySelector('m-tel'), a.querySelector('m-num'), a.querySelector('.m-d')].map(e => getComputedStyle(e).textDecorationLine).join(), cell: Math.round(a.closest('.kv > div').getBoundingClientRect().height * 10) / 10,
      flip: getComputedStyle(a.querySelector('.m-d')).animationName, meet: getComputedStyle(l.querySelector('.yes-avs .av')).animationName, seenKey: state.yesSeen['l:demo-2'], kept: JSON.parse(localStorage.getItem('fm_state')).yesSeen['l:demo-2'] }; });
  ok(turning && y1.text === y0.text && y1.href === y0.href && y1.digits === y0.text.replace(/\D/g, '').length && y1.flip === 'mFlip' && y1.meet === 'mMeetA' && y1.one && y1.cell === y0.cell,
    'on screen for the first time: the two come together and the number turns over digit by digit; the number and its link are not changed: ' + JSON.stringify(y1));
  ok(y1.lock === 1 && y1.lockShown === 'inline-block' && y1.seenKey === 1 && y1.kept === 1, 'a small lock opens beside "Phone", and the moment is remembered on this device');
  ok(new Set(y1.line.split(',')).size === 1, 'the link\'s line runs under every piece of the number while it turns, as it does at rest: ' + y1.line);
  await p.screenshot({ path: O + '/p37-yes.png' });
  await p.waitForTimeout(3700);
  const y2 = await p.evaluate(() => { const l = document.querySelector('#lBody .lock.open'), a = l.querySelector('a[href^="tel:"]');
    return { cls: l.className, locks: l.querySelectorAll('.m-lock').length, bits: l.querySelectorAll('.m-d, m-tel, m-num').length, html: a.innerHTML, cell: Math.round(a.closest('.kv > div').getBoundingClientRect().height * 10) / 10 }; });
  ok(y2.cls === 'lock open' && !y2.locks && !y2.bits && y2.html === y0.html && y2.cell === y0.cell, 'a few seconds later the lock is gone and the link is put back exactly as it was: ' + JSON.stringify(y2));
  await closeDlgs(p); await p.evaluate(() => openListing('demo-2')); await p.waitForTimeout(1000);
  await p.evaluate(() => document.querySelector('#lBody .lock.open').scrollIntoView({ block: 'center' })); await p.waitForTimeout(800);
  const y3 = await p.evaluate(() => { const l = document.querySelector('#lBody .lock.open'); return l.classList.contains('m-yes') || l.querySelectorAll('.m-d, .m-lock').length; });
  ok(!y3, 'the next time the same home is opened nothing plays again');
  await closeDlgs(p); await ctx.close();
  // The owner's side: a request that was accepted, with the number on its Call button. That button lays its pieces out
  // in a row with gaps; as first built (#129) each digit became a piece of its own and stayed one, so the button grew
  // from 191 to 287 wide and folded onto two and three lines on narrower phones (King's review, 6 Dec). Now the number
  // stays one piece in a box of the width it had, and the link is put back when the moment ends: checked at 320, 360
  // and 390 wide, before, while it turns, and after.
  for(const w of [320, 360, 390]){
    ({ ctx, p } = await open(b, owner, 'requests', { viewport:{ width:w, height:844 } }));
    await p.waitForTimeout(1500); await closeDlgs(p);
    const call = () => p.evaluate(() => { const a = document.querySelector('#view-requests .req[data-m-yes="r:r37"] a[href^="tel:"]'), r = a.getBoundingClientRect(), wa = a.parentElement.querySelector('a[href*="wa.me"]');
      return { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, wa: wa ? Math.round(wa.getBoundingClientRect().top - r.top) : null, html: a.innerHTML, text: a.textContent.replace(/\s+/g, ' ').trim(), href: a.getAttribute('href'),
        digits: a.querySelectorAll('.m-d').length, pieces: a.childNodes.length, locks: a.closest('.req').querySelectorAll('.m-lock').length, played: (state.yesSeen || {})['r:r37'] || null }; });
    const c0 = await call();
    await p.evaluate(() => document.querySelector('#view-requests .req[data-m-yes="r:r37"] a[href^="tel:"]').scrollIntoView({ block: 'center' }));
    const own = await seen(p, () => { const r = document.querySelector('#view-requests .req[data-m-yes="r:r37"]'); return r && r.classList.contains('m-yes') && r.querySelectorAll('a[href^="tel:"] .m-d').length === 12; }, null, 6000);
    const c1 = await call(); await p.screenshot({ path: O + '/p37-call-' + w + '.png' });
    await p.waitForTimeout(3800);
    const c2 = await call();
    ok(!c0.played && own && c1.played === 1 && /9833333333$/.test(c1.text) && c1.text === c0.text && c1.href === 'tel:+919833333333' && c1.digits === 12 && c1.pieces === 1 && !c1.locks,
      w + ' wide, an owner\'s accepted request: the number on the Call button turns over as one piece of the button, once: ' + JSON.stringify({ text: c1.text, pieces: c1.pieces }));
    ok(c1.w === c0.w && c1.h === c0.h && c1.wa === c0.wa && c2.w === c0.w && c2.h === c0.h && c2.wa === c0.wa && c2.html === c0.html && !c2.digits,
      w + ' wide: the button is the same size before, while the number turns and after, WhatsApp stays where it was, and the link is put back exactly: '
        + JSON.stringify({ before: [c0.w, c0.h, c0.wa], during: [c1.w, c1.h, c1.wa], after: [c2.w, c2.h, c2.wa] }));
    await ctx.close();
  }

  // ------------------------------------------------------------ 7. a Flatsplits balance runs to its new amount
  ({ ctx, p } = await open(b, seeker, 'splits'));
  await p.waitForTimeout(1500); await closeDlgs(p);
  const g = await p.evaluate(async () => {
    const id = await api.splitCreate('Flat 7A', '🏠', [{ name: 'Riya', phone: '9811100001' }], 'flat');
    const d = await api.splitGet(id), me = d.me, riya = d.members.find(m => m.id !== me).id;
    await api.splitAdd(id, { kind: 'expense', title: 'Wi-Fi', category: 'other', amount: 250000, paid_by: riya, splits: { [me]: 125000, [riya]: 125000 }, spent_on: new Date().toISOString().slice(0, 10) });
    return { id, me, riya }; });
  await p.goto(U + '#splits/' + g.id); await p.waitForTimeout(1500);
  const f0 = await p.evaluate(() => { const e = document.querySelector('#fsGroup .fs-bal > b'); return { cls: e.className, text: e.textContent, m: e.dataset.m ?? null }; });
  ok(f0.text === '₹1,250' && !f0.cls && f0.m === null, 'a group opens with its balance simply there: ' + JSON.stringify(f0));
  await p.evaluate(async g => { await api.splitAdd(g.id, { kind: 'settle', title: 'Settle up', category: 'other', amount: 125000, paid_by: g.me, splits: { [g.riya]: 125000 }, spent_on: new Date().toISOString().slice(0, 10) });
    renderSplitGroup(g.id); }, g);
  const counting = await seen(p, () => { const e = document.querySelector('#fsGroup .fs-bal > b'), n = e && e.dataset.m ? +e.dataset.m.replace(/[^\d]/g, '') : -1; return e && e.classList.contains('m-count') && n > 0 && n < 1250; });
  const f1 = await p.evaluate(() => { const e = document.querySelector('#fsGroup .fs-bal > b'); return { text: e.textContent, over: getComputedStyle(e, '::after').content }; });
  ok(counting && f1.text === 'All settled up' && /₹/.test(f1.over), 'pay it off: the amount runs down from what you owed, drawn over the words that are already true: ' + JSON.stringify(f1));
  await p.waitForTimeout(1500);
  const f2 = await p.evaluate(() => { const e = document.querySelector('#fsGroup .fs-bal > b'); return { cls: e.className, m: e.dataset.m ?? null, text: e.textContent, tick: getComputedStyle(e, '::before').content, wipe: getComputedStyle(e, '::before').animationName }; });
  ok(f2.cls === 'm-tick' && f2.m === null && f2.text === 'All settled up' && /✓/.test(f2.tick) && f2.wipe === 'mWipe', 'at nothing, a tick is drawn before "All settled up": ' + JSON.stringify(f2));
  await p.screenshot({ path: O + '/p37-settled.png' });
  await ctx.close();

  // ------------------------------------------------------------ 8. party pins drop onto the map
  ({ ctx, p } = await open(b, mira, 'parties'));
  await p.waitForTimeout(1900); await closeDlgs(p); await p.evaluate(() => { Geo.google = false; });
  await p.click('[data-pn-view=map]');
  const drops = await seen(p, () => { const m = $('pnMapEl'); return m && m.classList.contains('m-drop') && m.querySelectorAll('.pn-pin').length > 0; }, null, 6000);
  const m1 = await p.evaluate(() => { const m = $('pnMapEl'), pins = [...m.querySelectorAll('.pn-pin')], me = pnData.me.pin;
    const far = k => { const [la, ln] = k.split(',').map(Number); return (la - me.lat) ** 2 + (ln - me.lng) ** 2; }, nearest = pins.map(x => x.dataset.pnPin).sort((x, y) => far(x) - far(y))[0];
    return { pins: pins.length, order: pins.map(x => x.style.getPropertyValue('--i')).join(), anim: getComputedStyle(pins[0]).animationName, near: [...m.querySelectorAll('.pn-pin.m-near')].map(x => x.dataset.pnPin), nearest,
      base: getComputedStyle(pins[0]).transform !== 'none', me: !!m.querySelector('.pn-me') && getComputedStyle(m.querySelector('.pn-me')).animationName }; });
  ok(drops && m1.pins >= 2 && m1.order === [...Array(m1.pins).keys()].join() && m1.anim === 'mPin' && m1.base && m1.me === 'none',
    'open the map: its pins drop in one after another (each keeps its own place on the map; "You" does not move): ' + JSON.stringify(m1));
  ok(m1.near.length === 1 && m1.near[0] === m1.nearest, 'the one nearest you is the one that pulses: ' + m1.near.join());
  await p.screenshot({ path: O + '/p37-map.png' });
  await p.click('#pnMapEl .pn-pin');
  const card = await seen(p, () => !$('pnMapCard').hidden && getComputedStyle($('pnMapCard')).animationName === 'mCard');
  ok(card, 'tap a pin: its card slides in');
  await p.waitForTimeout(3400);
  ok(await p.evaluate(() => !$('pnMapEl').classList.contains('m-drop')), 'a few seconds later the map is as it always was');
  await ctx.close();

  // ------------------------------------------------------------ 9. with "reduce motion" on, none of it runs
  ({ ctx, p } = await open(b, seeker, 'discover', { reducedMotion: 'reduce' }));
  await p.waitForTimeout(700);
  const c1 = await p.evaluate(() => ({ rings: document.querySelectorAll('.ring-wrap.m-wait, .ring-wrap.m-run, .ring-wrap[data-mr], .ring-wrap[data-m]').length, nav: $('nav').className, look: $('dsLook').className,
    navBg: getComputedStyle(document.querySelector('#nav [aria-current="true"]')).backgroundColor, lookBg: getComputedStyle(document.querySelector('#dsLook [aria-pressed="true"]')).backgroundColor,
    h1: getComputedStyle(document.querySelector('#view-discover .home-band h1')).animationName, text: document.querySelector('.lcard svg.ring text').textContent }));
  ok(!c1.rings && c1.nav === 'nav' && c1.look === 'ds-look' && c1.navBg !== 'rgba(0, 0, 0, 0)' && c1.lookBg === 'rgb(36, 39, 44)' && c1.h1 === 'none' && +c1.text > 0,
    'reduce motion: the scores are simply there, each tab and choice keeps its own background, the headline does not move: ' + JSON.stringify(c1));
  await p.waitForTimeout(1200); await closeDlgs(p);
  await p.click('#dsLook [data-look=""]'); await p.waitForTimeout(120);
  const c2 = await p.evaluate(() => document.getAnimations().filter(a => a.effect && a.effect.target && a.effect.target.matches && a.effect.target.matches('#view-discover .card') && !a.animationName).length);
  await p.click('#dsLook [data-look="room"]'); await p.waitForTimeout(500);
  await p.click('#cardsA .card', { position:{ x: 60, y: 120 } }); await p.waitForTimeout(200);
  const c3 = await p.evaluate(() => ({ open: $('dlgListing').open, cls: $('dlgListing').className, hero: document.querySelector('#lBody .hero-pic').getAnimations().length, ring: document.querySelector('#lBody .hero-pic .ring-wrap').className }));
  ok(!c2 && c3.open && c3.cls === '' && !c3.hero && c3.ring === 'ring-wrap', 'the list is redrawn in place and a home\'s page simply opens: ' + JSON.stringify(c3));
  await closeDlgs(p); await p.evaluate(() => openListing('demo-1')); await p.waitForTimeout(1300);
  await p.click('#lBody .l-bar [data-action="request"]'); await p.waitForTimeout(350);
  const c4 = await p.evaluate(() => ({ lock: (document.querySelector('#lBody .lock') || {}).className, btn: document.querySelectorAll('#lBody .m-send, #lBody .m-off').length }));
  ok(c4.lock === 'lock wait' && !c4.btn, 'a request is sent and shown at once, the button does not change shape: ' + JSON.stringify(c4));
  await closeDlgs(p); await accept(p); await p.waitForTimeout(1000);
  await p.evaluate(() => document.querySelector('#lBody .lock.open').scrollIntoView({ block: 'center' })); await p.waitForTimeout(700);
  const c5 = await p.evaluate(() => { const l = document.querySelector('#lBody .lock.open'); return { cls: l.className, bits: l.querySelectorAll('.m-d, .m-lock').length, seenKey: (state.yesSeen || {})['l:demo-2'] || null, avs: l.querySelectorAll('.yes-avs .av').length }; });
  ok(c5.cls === 'lock open' && !c5.bits && c5.seenKey === null && c5.avs === 2, 'an accepted number is simply shown (and its moment is kept for a day motion is back on): ' + JSON.stringify(c5));
  await closeDlgs(p); await ctx.close();
  ({ ctx, p } = await open(b, mira, 'parties', { reducedMotion: 'reduce' }));
  await p.waitForTimeout(1900); await closeDlgs(p); await p.evaluate(() => { Geo.google = false; });
  await p.click('[data-pn-view=map]'); await p.waitForTimeout(2600);
  const c6 = await p.evaluate(() => { const m = $('pnMapEl'); return { pins: m.querySelectorAll('.pn-pin').length, drop: m.classList.contains('m-drop'), anim: getComputedStyle(m.querySelector('.pn-pin')).animationName }; });
  await p.click('#pnMapEl .pn-pin'); await p.waitForTimeout(300);
  const c7 = await p.evaluate(() => getComputedStyle($('pnMapCard')).animationName);
  ok(c6.pins >= 2 && !c6.drop && c6.anim === 'none' && c7 === 'none', 'the map\'s pins are simply there and a pin\'s card simply shows: ' + JSON.stringify(c6));
  await ctx.close();

  // ------------------------------------------------------------ 10. the page as written
  const html = fs.readFileSync(path.join(__dirname, '..', '..', 'index.html'), 'utf8');
  const cssAt = html.indexOf('motion, 6 Dec 2026'), css = html.slice(cssAt, html.indexOf('</style>', cssAt));
  const mq = css.indexOf('@media (prefers-reduced-motion:no-preference){'), kf = css.indexOf('\n@keyframes');
  const outside = css.slice(0, mq).split('\n').filter(l => /animation\s*:|transition\s*:/.test(l));
  ok(cssAt > 0 && mq > 0 && kf > mq && !outside.length, 'in the stylesheet every rule of the eight that moves something sits inside the "no preference" block: ' + outside.length + ' outside');
  const jsAt = html.indexOf('const Motion = {'), js = html.slice(jsAt, html.indexOf('if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => Motion.start());', jsAt));
  const words = (js.match(/>[A-Z][a-z]+(?: [a-z]+)+</g) || []).concat(js.match(/toast\(/g) || []);
  ok(jsAt > 0 && js.length > 3000 && words.join() === '>Request sent<' && /calm\(\)/.test(js) && (js.match(/calm\(\)/g) || []).length >= 10,
    'the script adds no words (the button\'s "Request sent" is the page\'s own heading) and asks about reduce motion before each movement: ' + words.join());
  const home = js.slice(js.indexOf('  home(id, fresh){'), js.indexOf('  landed(){')), frame = home.indexOf('requestAnimationFrame(');
  const frames = (css.match(/@keyframes[^\n]*/g) || []).filter(k => !/^@keyframes mWipe/.test(k));
  ok(frames.length >= 12 && !frames.some(k => /clip-path|background|width|height|inset|top|left/.test(k)) && !/clipPath/.test(js) && frame > 0 && home.indexOf('getBoundingClientRect') > frame
      && !/offset(Left|Top|Width|Height)|getBoundingClientRect|getComputedStyle/.test(js.slice(js.indexOf('  nav(){'), js.indexOf('  pill(box, el, move){'))),
    'kept light, as written: nothing repaints a large area frame by frame (no edge or background is animated), and neither a home\'s page nor the bar is measured in the middle of a redraw');
  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await b.close();
})();
