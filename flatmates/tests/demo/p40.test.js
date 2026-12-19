// Portrait avatars (Kamal, 19 Dec 2026, with a picture of polished head-and-shoulders portraits: "use these type of
// avtaars", then his pick: "Portrait and look 3"). The app's own drawing module draws every person in that manner: a
// face with a jaw and soft light, eyes with whites, an iris and an upper lid, a nose and lips, hair and cloth that
// catch the light, and a body redrawn to carry the head. Held here: every choice of today still draws; a saved avatar
// still means what it meant; each person's gradients are their own; nobody stares; long hair ends in a point; the face
// is larger in the circle and still reads at the size of a chat row; no masks and no filters; the studio and the blog
// draw the same people. Demo mode, port 8765.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const O = process.argv[2], ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m), errs = [], U = 'http://localhost:8765/';
const vibe = { sleep:2, clean:1, food:1, cook:1, smoke:0, drinks:1, guests:1, noise:0, social:1, sharing:1, work:0, pets:1, gen:'z' };
const now = Date.now();
const seeker = { user:{ adultAt:'2026-11-01T00:00:00.000Z', phone:'9811111111', name:'Neha', role:'seeker', gender:'female', occupation:{ type:'working', what:'Designer' } },
  account:'9811111111', onboarded:{ seeker:true }, giftSeen:true, attrClaimed:true, vibeCardSeen:true, vibe, prefs:{ city:'Bengaluru', areas:[], look:'room' },
  notified:{}, demoInvites:'done', demoTribeAt:'done', credits:5, giftGiven:true, profilePromoHidden: now + 9e9, avatarAsked:true,
  avatar:{ v:1, s:'s5', f:'smile', h:'curly', hc:'#1C1917', b:'full', t:'#EBD981', ty:'1-1' } };
const open = async (b, state, url) => {
  const ctx = await b.newContext({ viewport:{ width:390, height:844 }, isMobile:true, hasTouch:true, serviceWorkers:'block', reducedMotion:'reduce' });
  if(state) await ctx.addInitScript(s => { try{ if(!localStorage.getItem('fm_state')){ localStorage.setItem('fm_state', JSON.stringify(s)); localStorage.setItem('fm_state:' + s.account, JSON.stringify(s)); } }catch(e){} }, state);
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(U + url); await p.waitForTimeout(1700); return { ctx, p }; };

(async () => {
  const b = await chromium.launch();
  let ctx, p;

  // ------------------------------------------------------------ 1. as written
  const html = fs.readFileSync(path.join(__dirname, '..', '..', 'index.html'), 'utf8');
  const mod = html.slice(html.indexOf('(function(root){\n  const INK = "#1C1917";'), html.indexOf('})(this);', html.indexOf('(function(root){\n  const INK = "#1C1917";')));
  ok(mod.length > 40000 && /const FACE = "M82 106 /.test(mod) && /const IRIS = "#4A2F1E"/.test(mod) && /const SH_L = /.test(mod) && !/<mask|<filter|<use /.test(mod),
    'the drawing module has the face\'s outline, one iris colour for everyone and the new shoulders, and draws with no mask, no filter and no second copy of a person');
  ok(/eye colour is not a choice, and nothing is guessed/.test(mod), 'the module says why every iris is the same dark brown: eye colour is not a choice, and nothing is guessed');

  ({ ctx, p } = await open(b, seeker, '#account'));

  // ------------------------------------------------------------ 2. every choice of today still draws
  const all = await p.evaluate(() => {
    const base = { v: 2, s: 's3', h2: 'short', hc2: '#3A2A20', o: 'tee', tc: '#86A6E0', p: 'jeans', pc: '#4F6FA5' }, bad = []; let n = 0;
    const tryOne = (a, what) => { n++; let r = '', f = ''; try { r = avSvg(a, { label: '' }); f = avFig(a, { label: '' }); } catch (e) { bad.push(what + ': ' + e.message); return; }
      if (/undefined|NaN|null/.test(r + f) || !/<svg/.test(r) || !/<svg/.test(f)) bad.push(what); };
    for (const s of AV_SKINS) for (const [h] of AV_HAIRS) tryOne(Object.assign({}, base, { s, h2: h }), 'hair ' + h + ' on ' + s);
    for (const [c] of AV_HAIR_COLOURS) for (const h of ['long', 'curly', 'side']) tryOne(Object.assign({}, base, { h2: h, hc2: c, b2: 'full' }), 'colour ' + c + ' ' + h);
    for (const [e] of AV_EYES) for (const [br] of AV_BROWS) for (const [m] of AV_MOUTHS) tryOne(Object.assign({}, base, { e, br, m }), 'face ' + e + ' ' + br + ' ' + m);
    for (const [k] of AV_BEARDS) for (const [g] of AV_GLASSES) tryOne(Object.assign({}, base, { b2: k, gl: g, bc: '#E4DFDA' }), 'beard ' + k + ' glasses ' + g);
    for (const [k] of AV_COVERS) for (const [c] of AV_COLOURS) for (const h of ['short', 'long']) tryOne(Object.assign({}, base, { c2: k, cc: c, h2: h }), 'headwear ' + k + ' ' + c);
    for (const [k] of AV_EARRINGS) tryOne(Object.assign({}, base, { ea: k, h2: 'bun' }), 'earrings ' + k);
    for (const [t] of AV_TOPS) for (const [c] of AV_TOP_COLOURS) tryOne(Object.assign({}, base, { o: t, tc: c }), 'top ' + t + ' ' + c);
    for (const [k] of AV_BOTTOMS) for (const [c] of AV_BOTTOM_COLOURS) for (const [sh] of AV_SHOES) tryOne(Object.assign({}, base, { p: k, pc: c, sh }), 'bottoms ' + k + ' ' + c + ' ' + sh);
    AV_LOOKS.forEach((l, i) => tryOne(Object.assign({ v: 2 }, l), 'look ' + (i + 1))); AV_OUTFITS.forEach(o => tryOne(Object.assign({}, base, o), 'outfit ' + o.n));
    tryOne(Object.assign(avUn({}), AV_PLAIN), 'the plain figure before anything is picked');
    return { n, bad: bad.slice(0, 6), lists: [AV_HAIRS.length, AV_HAIR_COLOURS.length, AV_EYES.length, AV_BROWS.length, AV_MOUTHS.length, AV_SKINS.length, AV_BEARDS.length, AV_GLASSES.length, AV_COVERS.length, AV_EARRINGS.length, AV_LOOKS.length, AV_OUTFITS.length] };
  });
  ok(all.n > 700 && !all.bad.length, 'every choice draws, as the round face and as the whole person (' + all.n + ' people tried; failed: ' + JSON.stringify(all.bad) + ')');
  ok(all.lists.join() === '15,8,5,4,5,6,6,5,6,3,12,12', 'the choices are the ones the studio had: 15 hairs, 8 hair colours, 5 eyes, 4 brows, 5 mouths, 6 skins, 6 beards, 5 glasses, 6 headwear, 3 earrings, 12 looks, 12 outfits (' + all.lists.join() + ')');

  // ------------------------------------------------------------ 3. a saved avatar still means what it meant; gradients are a person's own
  const saved = await p.evaluate(() => {
    const old = { v: 1, s: 's4', f: 'grin', h: 'none', c: 'hijab', cc: '#C3C9F6', t: '#C3E0D6', ty: '0-3' }, neu = { v: 2, s: 's2', m: 'smirk', e: 'lash', br: 'thick', h2: 'braid', hc2: '#8E3B1F', gl: 'round', ea: 'hoops', o: 'kurta', tc: '#D9A441', p: 'wide', pc: '#F4F2EE', sh: 'sandals', shc: '#7A5540' };
    const a = avSvg(old, { label: '' }), f = avFig(neu, { label: '' }), u = avUn(old);
    const ids = s => [...s.matchAll(/Gradient id="([^"]+)"/g)].map(m => m[1]), used = s => [...new Set([...s.matchAll(/url\(#([^)]+)\)/g)].map(m => m[1]))];
    const a2 = avSvg(old, { label: '' }), raw1 = FMAvatar.avatar({ skin: 's3' }), raw2 = FMAvatar.avatar({ skin: 's3' });
    return { oldKeeps: u.c2 === 'hijab' && u.cc === '#C3C9F6' && u.m === 'grin' && u.h2 === 'bald' && u.tc === '#C3E0D6',
      oldDraws: a.includes('stop-color="' + FMAvatar.SKIN.s4 + '"') && a.includes('stop-color="#C3C9F6"') && /class="prop"/.test(a),
      newDraws: f.includes('stop-color="' + FMAvatar.SKIN.s2 + '"') && f.includes('stop-color="#8E3B1F"') && f.includes('stop-color="#efb448"') && f.includes('#E2B93B'),   // #efb448: the mustard top, lit from above
      defined: used(a).every(id => ids(a).includes(id) || id.startsWith('clip-')) && used(f).every(id => ids(f).includes(id)), own: !ids(a).some(id => ids(a2).includes(id)), keyless: !ids(raw1).some(id => ids(raw2).includes(id)),
      nGrad: [ids(a).length, ids(f).length] };
  });
  ok(saved.oldKeeps && saved.oldDraws && saved.newDraws, 'an avatar saved the old way and one saved the new way both draw with their own skin, hair, headwear and top colours, hoops and prop: ' + JSON.stringify([saved.oldKeeps, saved.oldDraws, saved.newDraws]));
  ok(saved.defined && saved.own && saved.keyless && saved.nGrad[0] <= 5 && saved.nGrad[1] <= 5, 'every gradient a person uses is defined in that person\'s own picture, no two people share one (even drawn without a key), and a person has five at most: ' + JSON.stringify(saved));

  // ------------------------------------------------------------ 4. the face, the eyes, the hair, the body (measured in the page)
  const drawn = await p.evaluate(() => {
    const host = document.createElement('div'); host.style.cssText = 'position:absolute; left:0; top:0; width:240px; z-index:99999; background:#fff'; document.body.appendChild(host);
    const put = (svg, px) => { const d = document.createElement('div'); d.innerHTML = svg.replace('<svg ', `<svg width="${px}" height="${px * (/fm-fig/.test(svg) ? 440 / 240 : 1)}" `); host.appendChild(d); return d.firstElementChild; };
    const base = { v: 2, s: 's3', h2: 'short', hc2: '#3A2A20', o: 'tee', tc: '#86A6E0', p: 'jeans', pc: '#4F6FA5' }, out = { eyes: {} };
    for (const [e] of AV_EYES) { const g = put(avSvg(Object.assign({}, base, { e }), { bare: true, label: '' }), 240).querySelector('.eyes'), iris = g.querySelector('circle[fill="#4A2F1E"]');
      if (!iris) { out.eyes[e] = { open: false, shapes: g.children.length }; continue; }
      const lid = [...g.querySelectorAll('path[stroke]')][0], mid = lid.getPointAtLength(lid.getTotalLength() / 2).y, top = +iris.getAttribute('cy') - +iris.getAttribute('r');
      out.eyes[e] = { open: true, whites: g.querySelectorAll('ellipse[fill="#FFFFFF"]').length, lights: g.querySelectorAll('circle[fill="#FFFFFF"]').length, lidOverIris: +(mid - top).toFixed(2) }; }
    const face = put(avSvg(base, { bare: true, label: '' }), 240).querySelector('path[fill^="url(#sk-"]').getBoundingClientRect(); out.faceAt240 = Math.round(face.width);
    const small = put(avSvg(base, { bare: true, label: '' }), 36), white = small.querySelector('.eyes ellipse').getBoundingClientRect(); out.whiteAt36 = +white.width.toFixed(2);
    const fig = put(avFig(base, { label: '' }), 240), torso = fig.querySelector('path[fill^="url(#tp-"]').getBBox(), hands = [...fig.querySelectorAll('[class^="arm-"] circle')].map(c => +c.getAttribute('cx'));
    out.shoulders = Math.round(torso.width); out.hands = hands; out.legs = !!fig.querySelector('path[fill^="url(#bt-"]');
    const long = avFig(Object.assign({}, base, { h2: 'long' }), { label: '' }), curly = avSvg(Object.assign({}, base, { h2: 'curly' }), { label: '' }), short = avSvg(base, { label: '' }), bald = avSvg(Object.assign({}, base, { h2: 'bald' }), { label: '' });
    out.locks = /M79 112 C71 142 70 178 80 208/.test(long) && /M161 112 C169 142 170 178 160 208/.test(long); out.shine = { curly: /stroke-width="2.6" stroke-linecap="round" opacity=".16"/.test(curly) && !/M98 82 Q110 66 132 66/.test(curly), short: /M98 82 Q110 66 132 66/.test(short), bald: !/M98 82 Q110 66 132 66/.test(bald) };
    const live = avSvg(base, { live: true, label: '' }), still = avSvg(base, { label: '' });
    out.motion = { live: ['class="who"', 'class="eyes"', 'class="wave"', 'class="arm-l"'].every(k => live.includes(k)), stillNoWave: !still.includes('class="wave"') && /fm-av still/.test(still), calm: /prefers-reduced-motion:reduce/.test(FMAvatar.CSS) };
    out.size = still.length; out.heavy = /<mask|<filter|<use /.test(still + long);
    host.remove(); return out;
  });
  const E = drawn.eyes;
  ok(['dot', 'big', 'lash', 'sleepy'].every(k => E[k].open && E[k].whites === 2 && E[k].lights === 2) && !E.happy.open, 'four of the five eyes are open, each with a white, an iris and a light in it; the smiling eyes stay two curves: ' + JSON.stringify(E));
  ok(E.dot.lidOverIris >= 0 && E.big.lidOverIris >= 0 && E.big.lidOverIris <= 1.2 && E.sleepy.lidOverIris > E.dot.lidOverIris + 2, 'nobody stares: on the classic and the bright eyes the upper lid just meets the top of the iris (' + E.dot.lidOverIris + ' and ' + E.big.lidOverIris + ' under it), and the relaxed eyes are half closed (' + E.sleepy.lidOverIris + ')');
  ok(drawn.faceAt240 >= 85 && drawn.whiteAt36 >= 2.5, 'the face is larger in the circle (' + drawn.faceAt240 + ' of 240 across; it was 76), and at the size of a chat row an eye\'s white is still ' + drawn.whiteAt36 + 'px wide');
  ok(drawn.shoulders >= 104 && drawn.hands.join() === '56,184' && drawn.legs, 'the body carries the head: the shoulders are ' + drawn.shoulders + ' wide (they were 88), the hands hang at ' + drawn.hands.join(' and ') + ', and the legs are lit like the top');
  ok(drawn.locks && drawn.shine.curly && drawn.shine.short && drawn.shine.bald, 'long hair falls in two locks that end in a point; the light on hair follows its kind (small lights on curls, a band on short hair, none on a bald head): ' + JSON.stringify(drawn.shine));
  ok(drawn.motion.live && drawn.motion.stillNoWave && drawn.motion.calm && !drawn.heavy && drawn.size < 7600, 'a person who moves keeps the parts that move (breathing, the blink, the wave); a still one is drawn without the waving arm; "reduce motion" still stops it all; one round face is ' + drawn.size + ' characters with no mask or filter');

  // ------------------------------------------------------------ 5. the studio, the screens and the blog draw the same people
  await p.click('#accAvEdit'); await p.waitForTimeout(1500);
  const studio = await p.evaluate(() => { const d = document.querySelector('#dlgAvatar'); return { open: !!(d && d.open), stage: !!document.querySelector('#avStage svg path[fill^="url(#sk-"]'), tiles: document.querySelectorAll('#dlgAvatar .av-tile svg, #dlgAvatar [role=radio] svg').length,
    tabs: document.querySelectorAll('#dlgAvatar .av-tabs button').length }; });
  ok(studio.open && studio.stage && studio.tiles >= 6 && studio.tabs === 11, 'the studio opens on the new drawing, with its eleven tabs and its small pictures of each choice: ' + JSON.stringify(studio));
  await ctx.close();

  ({ ctx, p } = await open(b, null, ''));
  const first = await p.evaluate(() => ({ people: document.querySelectorAll('#view-welcome svg.fm-av path[fill^="url(#sk-"]').length }));
  ok(first.people >= 3, 'the people on the first page are drawn the new way (' + first.people + ' faces)');
  await ctx.close();
  const blog = fs.readFileSync(path.join(__dirname, '..', '..', 'blog', 'index.html'), 'utf8');
  ok(/M82 106 C82 80 99 68 120 68/.test(blog) && /Gradient id="sk-b\d+"/.test(blog), 'the blog\'s covers carry the same faces: it draws from the same module, and its pages were built again');

  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await b.close();
})();
