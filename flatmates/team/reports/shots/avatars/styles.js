// Three new ways to draw the app's people, as prototypes for pictures (17 Dec 2026). Each is built from the app's own
// drawing module (base.js is a copy of it that hands out its inner parts): no picture files, nothing from outside,
// and the same choices as today, so an avatar somebody has already made still means what it meant.
//   depth:   today's shapes with one soft shadow across the whole person, one highlight, and a little light in the eyes
//   relaxed: depth, plus a relaxed stance (a hand on the hip, the head a little to one side) and small things to carry
//   sticker: today's flat colours inside a bold dark outline with a white edge, like a sticker
(function(root){
  const B = root.FMAvatarBase || require("./base.js");
  const INK = B._INK;
  const fix = c => Object.assign({ key: "k" + Math.random().toString(36).slice(2, 8), label: "Avatar", still: true }, c);

  // ---- shared pieces ----
  // light in the eyes: a small white dot on the plain and the lashed eyes (the other three already read as lively)
  const eyeLight = `<circle cx="106.8" cy="113.8" r="1.7" fill="#FFFFFF"/><circle cx="136.8" cy="113.8" r="1.7" fill="#FFFFFF"/>`;
  const livelyHead = (head, c) => (!c.eyes || c.eyes === "dot" || c.eyes === "lash") ? head.replace('</g>\n      <path d="M120 120', eyeLight + '</g>\n      <path d="M120 120') : head;
  // the neck is a little darker under the chin
  const neckShade = head => head.replace(/(<rect x="108" y="146" width="24" height="36" rx="10" fill="#[0-9A-Fa-f]{6}"\/>)/, '$1<path d="M108 152 h24 v10 q-12 9 -24 0 Z" fill="#000000" opacity=".13"/>');
  // one soft shadow down the person's left side (our right), and one highlight on the other shoulder and the hair,
  // both cut to the person's own outline (a mask made from the person, so it follows any hair, clothes or headwear)
  const light = (key, h) => `<mask id="m-${key}" style="mask-type:alpha"><use href="#who-${key}"/></mask>
  <g mask="url(#m-${key})" style="pointer-events:none">
    <path d="M136 40 C156 110 140 190 152 290 C157 350 148 400 152 ${h} L260 ${h} L260 40 Z" fill="#1C1917" opacity=".11"/>
    <path d="M60 60 C80 100 70 180 78 300 L40 300 L40 60 Z" fill="#FFFFFF" opacity=".16"/>
    <path d="M92 84 Q108 62 132 62" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".2" fill="none"/>
  </g>`;
  const floor = `<ellipse class="floor" cx="124" cy="425" rx="72" ry="10" fill="#1C1917" opacity=".08"/><ellipse cx="122" cy="424" rx="46" ry="6.5" fill="#1C1917" opacity=".12"/>`;
  const scene = c => `<g class="scene">${B._SCENES[c.bare || !B._SCENES[c.rhythm] ? "neutral" : c.rhythm]()}</g>`;
  const svgOpen = (c, box, cls) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" class="fm-av${cls}${c.still ? " still" : ""}" role="img" aria-label="${c.label || "Avatar"}">`;

  // the round face: head and shoulders on the flatmate type's scene, holding its prop, as the app builds it today.
  // o.head: a change to the head's markup; o.tilt: degrees to tip the head; o.after: what is laid over the person.
  function round(c, o = {}){
    const [gx, gy] = B._GRIP[c.prop] || [170, 196], prop = !c.bare && B._PROPS[c.prop];
    const p = B._person(c, { noRight: !!prop }), head = (o.head || (h => h))(p.head), tip = h => o.tilt ? `<g transform="rotate(${o.tilt} 120 168)">${h}</g>` : h;
    const who = `${tip(p.back)}${p.arms}${p.body}${tip(head + p.over)}${prop ? `<path d="M164 204 C172 214 ${gx - 4} ${gy + 8} ${gx} ${gy}" stroke="${p.sleeveColour}" stroke-width="18" fill="none" stroke-linecap="round"/>` : ""}`;
    return { who, prop: prop ? B._PROPS[c.prop] + `<circle class="hand" cx="${gx}" cy="${gy}" r="10" fill="${p.skin}"/>` : "" };
  }

  // ---- 1. depth ----
  function depthFigure(c0){
    const c = fix(c0), p = B._person(c, { legs: true });
    return `${svgOpen(c, c.box || "0 0 240 440", " fm-fig")}${floor}
  <g class="who" id="who-${c.key}">${p.back}${p.legs}${p.arms}${p.body}${neckShade(livelyHead(p.head, c))}${p.over}</g>${light(c.key, 440)}</svg>`;
  }
  function depthAvatar(c0){
    const c = fix(c0), r = round(c, { head: h => neckShade(livelyHead(h, c)) });
    return `${svgOpen(c, "0 0 240 240", "")}<defs><clipPath id="clip-${c.key}"><circle cx="120" cy="120" r="120"/></clipPath></defs>
<g clip-path="url(#clip-${c.key})">${scene(c)}<g class="who" id="who-${c.key}">${r.who}</g>${light(c.key, 240)}${r.prop}</g></svg>`;
  }

  // ---- 2. relaxed ----
  // arms for the relaxed stance: ours-left hangs a little away from the body, ours-right rests its hand on the hip
  function relaxedArms(c, p){
    const t = B._TOPS[c.outfit] ? B._TOPS[c.outfit]({ c: p.top, skin: p.skin, sk2: p.sk2 }) : { sleeves: "short" };
    const sl = p.sleeveColour, cuff = t.cuff || B._line(p.top), kind = t.sleeves;
    const L = "M73 200 C60 226 53 256 56 286", LS = "M73 200 C68 212 64 224 62 234", lh = [56, 296];
    const R = "M167 200 C188 212 198 238 189 254 C182 266 172 274 161 281", RS = "M167 200 C178 206 186 216 190 228", rh = [158, 283];
    const one = (arm, sleeve, [hx, hy], side) => {
      const hand = `<circle cx="${hx}" cy="${hy}" r="10.5" fill="${p.skin}"/>`;
      if(kind === "long") return `<path d="${arm}" stroke="${sl}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${hand}<circle cx="${side === "l" ? hx + .6 : hx + 4}" cy="${side === "l" ? hy - 9 : hy - 5}" r="3" fill="${cuff}"/>`;
      if(kind === "short") return `<path d="${arm}" stroke="${p.skin}" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${hand}<path d="${sleeve}" stroke="${sl}" stroke-width="23" fill="none" stroke-linecap="round"/>`;
      return `<path d="${arm}" stroke="${p.skin}" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${hand}`;
    };
    return { left: `<g class="arm-l">${one(L, LS, lh, "l")}</g>`, right: `<g class="arm-r">${one(R, RS, rh, "r")}</g>`, lh, kind };
  }
  // small things to carry or wear. Each is a few shapes; a person has none unless they choose one.
  const EXTRA = {
    tote: (col = "#EFE4D0") => ({ front: `<path d="M94 184 C80 214 70 244 66 270" stroke="${B._shade(col, .8)}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M44 268 h46 a5 5 0 0 1 5 5 l-3 50 a6 6 0 0 1 -6 6 h-38 a6 6 0 0 1 -6 -6 l-3 -50 a5 5 0 0 1 5 -5 Z" fill="${col}"/><path d="M52 284 h30" stroke="${B._shade(col, .82)}" stroke-width="3" stroke-linecap="round"/>` }),
    headphones: (col = "#2B2F36") => ({ neck: `<path d="M99 170 C97 196 143 196 141 170" stroke="${col}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="90" y="160" width="14" height="22" rx="6" fill="${col}"/><rect x="136" y="160" width="14" height="22" rx="6" fill="${col}"/>` }),
    watch: (col = "#2B2F36") => ({ wrist: ([hx, hy]) => `<path d="M${hx - 8.5} ${hy - 13} l17 2" stroke="${col}" stroke-width="6" stroke-linecap="round"/><circle cx="${hx + .5}" cy="${hy - 12}" r="4.2" fill="#F4F2EE" stroke="${col}" stroke-width="2"/>` })
  };
  function relaxedParts(c, legs){
    const p = B._person(c, legs ? { legs: true } : {}), a = relaxedArms(c, p), ex = (c.extra || []).map(([k, col]) => EXTRA[k] ? EXTRA[k](col) : {});
    const pick = k => ex.map(e => typeof e[k] === "function" ? e[k](a.lh) : e[k] || "").join("");
    const head = neckShade(livelyHead(p.head, c));
    // the top of the body leans a touch one way and the head tips back the other: nobody stands dead straight
    return { legs: p.legs, upper: `<g transform="rotate(-2 120 300)"><g transform="rotate(5 120 168)">${p.back}</g>${a.left}${pick("wrist")}${p.body}${pick("front")}${a.right}
      ${pick("neck")}<g transform="rotate(5 120 168)">${head}${p.over}</g></g>` };
  }
  function relaxedFigure(c0){
    const c = fix(c0), r = relaxedParts(c, true);
    return `${svgOpen(c, c.box || "0 0 240 440", " fm-fig")}${floor}
  <g class="who" id="who-${c.key}">${r.legs}${r.upper}</g>${light(c.key, 440)}</svg>`;
  }
  function relaxedAvatar(c0){
    const c = fix(c0), ex = (c.extra || []).map(([k, col]) => EXTRA[k] ? EXTRA[k](col) : {}), neck = ex.map(e => e.neck || "").join("");
    const r = round(c, { head: h => neckShade(livelyHead(h, c)), tilt: 5 });
    return `${svgOpen(c, "0 0 240 240", "")}<defs><clipPath id="clip-${c.key}"><circle cx="120" cy="120" r="120"/></clipPath></defs>
<g clip-path="url(#clip-${c.key})">${scene(c)}<g class="who" id="who-${c.key}">${r.who}${neck}</g>${light(c.key, 240)}${r.prop}</g></svg>`;
  }

  // ---- 3. sticker ----
  // a dark line round the whole person and a white edge round that, made from the person's own outline
  const outline = (key, white) => `<filter id="o-${key}" x="-12%" y="-6%" width="124%" height="112%" color-interpolation-filters="sRGB">
    ${white ? `<feMorphology in="SourceAlpha" operator="dilate" radius="8.5" result="w"/><feFlood flood-color="#FFFFFF"/><feComposite in2="w" operator="in" result="white"/>` : ""}
    <feMorphology in="SourceAlpha" operator="dilate" radius="3.4" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="ink"/>
    <feMerge>${white ? `<feMergeNode in="white"/>` : ""}<feMergeNode in="ink"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  function stickerFigure(c0){
    const c = fix(c0), p = B._person(c, { legs: true });
    return `${svgOpen(c, c.box || "-14 -8 268 456", " fm-fig")}<defs>${outline(c.key, true)}</defs>
  <ellipse class="floor" cx="120" cy="426" rx="70" ry="9" fill="#1C1917" opacity=".14"/>
  <g class="who" filter="url(#o-${c.key})">${p.back}${p.legs}${p.arms}${p.body}${livelyHead(p.head, c)}${p.over}</g></svg>`;
  }
  function stickerAvatar(c0){
    const c = fix(c0), r = round(c, { head: h => livelyHead(h, c) });
    return `${svgOpen(c, "0 0 240 240", "")}<defs><clipPath id="clip-${c.key}"><circle cx="120" cy="120" r="120"/></clipPath>${outline(c.key, false)}</defs>
<g clip-path="url(#clip-${c.key})">${scene(c)}<g class="who" filter="url(#o-${c.key})">${r.who}</g><g filter="url(#o-${c.key})">${r.prop}</g></g>
<circle cx="120" cy="120" r="117" fill="none" stroke="${INK}" stroke-width="6"/></svg>`;
  }

  // ---- 4. portrait ----
  // Kamal, 19 Dec, with a picture of polished head-and-shoulders portraits: "use these type of avtaars". Our own
  // drawing in that manner: a face with a jaw and soft shading, eyes with whites, an iris and an upper lid, a nose,
  // lips, hair and fabric that catch the light, and proper shoulders with a collar. Every choice is today's, drawn
  // again: the hair, headwear, beard and glasses shapes are the app's own, lit instead of flat.
  const up = (hex, k) => B._shade(hex, k);   // k over 1 lightens
  const mix = (a, b, t) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
  const FACE = "M82 106 C82 80 99 68 120 68 C141 68 158 80 158 106 C158 128 147 149 129 155 Q120 158 111 155 C93 149 82 128 82 106 Z";
  const IRIS = "#4A2F1E";
  const ramp = (id, key, hex, a = 1.45, b = .78) => `<linearGradient id="${id}-${key}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${up(hex, a)}"/><stop offset=".5" stop-color="${hex}"/><stop offset="1" stop-color="${up(hex, b)}"/></linearGradient>`;
  const pDefs = (key, skin, hair, cc, top) => `<radialGradient id="sk-${key}" cx=".4" cy=".34" r=".78"><stop offset="0" stop-color="${up(skin, 1.1)}"/><stop offset=".6" stop-color="${skin}"/><stop offset="1" stop-color="${up(skin, .83)}"/></radialGradient>
    ${ramp("hr", key, hair)}${cc ? ramp("cv", key, cc, 1.12, .84) : ""}<linearGradient id="tp-${key}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${up(top, 1.1)}"/><stop offset="1" stop-color="${up(top, .82)}"/></linearGradient>`;
  const eye = (cx, big) => { const rx = big ? 10.4 : 9.2, ry = big ? 9.4 : 8, ir = big ? 6.6 : 5.8;
    return `<ellipse cx="${cx}" cy="116" rx="${rx}" ry="${ry}" fill="#FFFFFF"/><circle cx="${cx}" cy="117" r="${ir}" fill="${IRIS}"/><circle cx="${cx}" cy="117" r="${(ir * .5).toFixed(2)}" fill="${INK}"/><circle cx="${cx + 2.2}" cy="114.4" r="1.9" fill="#FFFFFF"/>
      <path d="M${cx - rx - .4} 114.6 Q${cx} ${(116 - ry - 2.6).toFixed(1)} ${cx + rx + .4} 114.6" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`; };
  const lashes = `<path d="M95.2 114 l-4 -2.6 M96.8 110.6 l-2.8 -3.6 M144.8 114 l4 -2.6 M143.2 110.6 l2.8 -3.6" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`;
  const lid = (cx, skin) => `<path d="M${cx - 9.8} 115.4 Q${cx} 103.4 ${cx + 9.8} 115.4 Q${cx} 112.6 ${cx - 9.8} 115.4 Z" fill="${up(skin, .93)}"/><path d="M${cx - 9.8} 115.4 Q${cx} 112.6 ${cx + 9.8} 115.4" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const PEYES = { dot: () => eye(105) + eye(135), big: () => eye(105, true) + eye(135, true), lash: () => eye(105) + eye(135) + lashes, happy: () => B._EYES.happy,
    sleepy: skin => eye(105) + eye(135) + lid(105, skin) + lid(135, skin) };
  const nose = skin => `<path d="M121 117 C118.6 123 116 128 118 131 Q120.6 133.4 124 131.6" stroke="${up(skin, .7)}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="122.6" cy="124" rx="1.5" ry="4.2" fill="#FFFFFF" opacity=".22"/>`;
  const lipc = skin => mix(skin, "#B5473F", .5), lipl = skin => up(lipc(skin), .58);
  const PMOUTH = {
    smile: s => `<path d="M107.5 135.5 Q120 147.4 132.5 135.5 Q120 141 107.5 135.5 Z" fill="${lipc(s)}"/><path d="M107 135.4 Q120 141.2 133 135.4" stroke="${lipl(s)}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`,
    calm:  s => `<path d="M110 137.6 Q120 145 130 137.6 Q120 140.6 110 137.6 Z" fill="${lipc(s)}"/><path d="M109.6 137.5 Q120 140.8 130.4 137.5" stroke="${lipl(s)}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`,
    smirk: s => `<path d="M109.5 138.6 Q122.4 147 132.6 133.6 Q121.6 141.8 109.5 138.6 Z" fill="${lipc(s)}"/><path d="M109.2 138.6 Q121.6 142 132.9 133.3" stroke="${lipl(s)}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`
  };
  // The head, put together as the app's module does it, with the lit versions of each part.
  function pHead(c, key, standing){
    const skin = B.SKIN[c.skin] || c.skin || "#D6CBC3", sk2 = up(skin, .86), hair = c.hairColour || INK;
    const cov = c.cover ? B._COVER[c.cover.kind] : null, cc = c.cover && c.cover.colour, wrap = !!(cov && cov.wrap), h = B._HAIR[c.hair] || B._HAIR.short;
    const lit = (str, hex, id) => hex ? str.split(`fill="${hex}"`).join(`fill="url(#${id}-${key})"`) : str;
    const hairBack = lit(h.back(hair), hair, "hr"), hairFront = lit(h.front(hair), hair, "hr"), hairOver = h.over ? lit(h.over(hair), hair, "hr") : "";
    const browC = c.cover && !(cov && cov.hair) ? INK : hair === "#E4DFDA" || hair === "#9C9590" ? up(hair, .7) : hair;
    const beard = B._BEARD[c.beard] ? lit(B._BEARD[c.beard](c.beardColour || hair), c.beardColour || hair, "hr") : "";
    const hasHair = !cov && !["none", "bald", "buzz"].includes(c.hair || "short");
    const gloss = hasHair ? `<path d="M98 82 Q110 66 132 66" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".15" fill="none"/><path d="M106 85 Q115 75 128 74" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".11" fill="none"/>`
      : cov ? `<path d="M94 74 Q108 59 134 60" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".16" fill="none"/>` : "";
    const face = `<path d="${FACE}"${wrap ? ' transform="translate(120 112) scale(.895 .955) translate(-120 -112)"' : ""} fill="url(#sk-${key})"/>`;
    const head = `${wrap ? lit(cov.drape(cc, standing), cc, "cv") : `<rect x="107" y="144" width="26" height="40" rx="10" fill="${sk2}"/><path d="M107 151 h26 v11 q-13 10 -26 0 Z" fill="#000000" opacity=".15"/>
      <ellipse cx="82" cy="118" rx="8" ry="11" fill="${sk2}"/><ellipse cx="158" cy="118" rx="8" ry="11" fill="${sk2}"/>${B._EARRING[c.earrings] || ""}`}
      ${face}
      <g class="face"><g transform="translate(0 -4.5)">${(B._BROWS[c.brows] || B._BROWS.soft)(browC)}</g><g class="eyes">${(PEYES[c.eyes] || PEYES.dot)(skin)}</g>${nose(skin)}
        <circle cx="95" cy="132" r="8" fill="#E0623E" opacity=".17"/><circle cx="145" cy="132" r="8" fill="#E0623E" opacity=".17"/>
        ${PMOUTH[c.mouth || "smile"] ? PMOUTH[c.mouth || "smile"](skin) : B._MOUTH[c.mouth]}</g>
      ${beard}${cov ? lit(cov.front(cc), cc, "cv") : hairFront}${gloss}${c.glasses === true ? B._GLASSES.round : B._GLASSES[c.glasses] || ""}`;
    return { skin, sk2, hair, cc, wrap, back: cov ? (wrap ? "" : (cov.hair && h.back ? hairBack : "")) + lit(cov.back(cc), cc, "cv") : hairBack, head, over: !cov && hairOver ? hairOver : "" };
  }
  // Head and shoulders: wider, sloping shoulders, and each of the nine tops drawn with its own neckline.
  const BUSTP = "M30 246 C30 222 45 208 70 200 L103 187 Q120 201 137 187 L170 200 C195 208 210 222 210 246 Z";
  const PBUST = (() => {
    const base = (a, more = "", back = "") => ({ back, front: `<path d="${BUSTP}" fill="url(#tp-${a.key})"/><path d="M103 187 Q120 201 137 187 L133 180 L107 180 Z" fill="${a.sk2}"/>${more}
      <path d="M50 214 C64 205 78 201 94 196" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".16" fill="none"/><ellipse cx="121" cy="197" rx="23" ry="6.5" fill="#000000" opacity=".1"/>` });
    const rib = (a, w) => `<path d="M103 187 Q120 201 137 187" stroke="${a.tl}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    const buttons = (a, ys) => ys.map(y => `<circle cx="120" cy="${y}" r="2.4" fill="${a.tl}"/>`).join("");
    return {
      tee:     a => base(a, rib(a, 4.5)),
      sweater: a => base(a, rib(a, 8) + `<path d="M108 191 v6 M114 195 v6 M120 197 v6 M126 195 v6 M132 191 v6" stroke="${up(a.top, .72)}" stroke-width="1.8" stroke-linecap="round"/>`),
      shirt:   a => base(a, `<path d="M120 204 V246" stroke="${a.tl}" stroke-width="2.4"/>${buttons(a, [218, 234])}
        <path d="M103 186 L120 205 L96 211 Z M137 186 L120 205 L144 211 Z" fill="${up(a.top, 1.06)}" stroke="${a.tl}" stroke-width="2.4" stroke-linejoin="round"/>`),
      kurta:   a => base(a, `<path d="M104 186 Q120 199.5 136 186 L134.5 194.5 Q120 207 105.5 194.5 Z" fill="${up(a.top, .88)}"/><path d="M120 205 V234" stroke="${a.tl}" stroke-width="2.4" stroke-linecap="round"/>${buttons(a, [212, 224])}`),
      hoodie:  a => base(a, rib(a, 6) + `<path d="M111 199 v20 M129 199 v20" stroke="#F4F2EE" stroke-width="3.2" stroke-linecap="round"/><circle cx="111" cy="221" r="2.6" fill="#F4F2EE"/><circle cx="129" cy="221" r="2.6" fill="#F4F2EE"/>`,
        `<path d="M86 198 C88 168 152 168 154 198 C142 210 98 210 86 198 Z" fill="${up(a.top, .86)}"/>`),
      jacket:  a => base(a, `<path d="M108 189 Q120 200 132 189 L131 246 L109 246 Z" fill="#F4F2EE"/><path d="M109 206 V246 M131 206 V246" stroke="${a.tl}" stroke-width="2.4"/>
        <path d="M103 186 L113 214 L95 207 Z M137 186 L127 214 L145 207 Z" fill="${up(a.top, 1.08)}" stroke="${a.tl}" stroke-width="2.4" stroke-linejoin="round"/>`),
      varsity: a => base(a, rib(a, 7) + `<path d="M120 201 V246" stroke="${a.tl}" stroke-width="2.4"/>${buttons(a, [214, 230])}`),
      blazer:  a => base(a, `<path d="M106 188 L120 234 L134 188 Q120 201 106 188 Z" fill="#F7F5F1"/>
        <path d="M103 186 L120 236 L103 222 L97 205 Z M137 186 L120 236 L137 222 L143 205 Z" fill="${up(a.top, 1.1)}" stroke="${a.tl}" stroke-width="2.4" stroke-linejoin="round"/>`),
      dress:   a => base(a, `<path d="M103 187 Q120 201 137 187 Q120 219 103 187 Z" fill="${a.skin}"/><path d="M103 187 Q120 219 137 187" stroke="${a.tl}" stroke-width="3" fill="none" stroke-linecap="round"/>`)
    };
  })();
  function portraitAvatar(c0){
    const c = fix(c0), key = c.key, H = pHead(c, key, false), top = c.top || "#86A6E0";
    const t = B._TOPS[c.outfit] ? B._TOPS[c.outfit]({ c: top, skin: H.skin, sk2: H.sk2 }) : {};
    const bust = (PBUST[c.outfit] || PBUST.tee)({ key, top, tl: B._line(top), skin: H.skin, sk2: H.sk2 });
    const [gx, gy] = B._GRIP[c.prop] || [170, 196], prop = !c.bare && B._PROPS[c.prop];
    return `${svgOpen(c, "0 0 240 240", "")}<defs><clipPath id="clip-${key}"><circle cx="120" cy="120" r="120"/></clipPath>${pDefs(key, H.skin, H.hair, H.cc, top)}</defs>
<g clip-path="url(#clip-${key})">${scene(c)}<g transform="translate(120 156) scale(1.15) translate(-120 -156)"><g class="who">${H.back}${bust.back}${bust.front}${H.head}${H.over}
  ${prop ? `<path d="M178 216 C182 222 ${gx - 4} ${gy + 8} ${gx} ${gy}" stroke="${t.sleeve || top}" stroke-width="18" fill="none" stroke-linecap="round"/>` : ""}</g>
  ${prop ? B._PROPS[c.prop] + `<circle class="hand" cx="${gx}" cy="${gy}" r="10" fill="${H.skin}"/>` : ""}</g></g></svg>`;
  }
  function portraitFigure(c0){
    const c = fix(c0), key = c.key, p = B._person(c, { legs: true }), H = pHead(c, key, true), top = p.top;
    const body = p.body.split(`fill="${top}"`).join(`fill="url(#tp-${key})"`);
    return `${svgOpen(c, c.box || "0 0 240 440", " fm-fig")}<defs>${pDefs(key, H.skin, H.hair, H.cc, top)}</defs>${floor}
  <g class="who" id="who-${key}">${H.back}${p.legs}${p.arms}${body}${H.head}${H.over}</g>${light(key, 440)}</svg>`;
  }

  const api = {
    today: { name: "Today", avatar: c => B.avatar(Object.assign(fix(c), { bare: c.bare })), figure: c => B.figure(fix(c)) },
    depth: { name: "Soft depth", avatar: depthAvatar, figure: depthFigure },
    relaxed: { name: "Relaxed", avatar: relaxedAvatar, figure: relaxedFigure },
    sticker: { name: "Sticker", avatar: stickerAvatar, figure: stickerFigure },
    portrait: { name: "Portrait", avatar: portraitAvatar, figure: portraitFigure }
  };
  root.FMAvatarStyles = api; if(typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
