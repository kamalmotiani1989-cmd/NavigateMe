// A first drawing in the manner of the second picture Kamal sent on 19 Dec (a flat cartoon with bold outlines): one
// person, drawn by code from a handful of choices (skin, hair colour, jacket colours, background). A proof of how close
// the app's own drawing can get; nothing here is in the app.
(function(root){
  const shade = (hex, k) => "#" + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k))).toString(16).padStart(2, "0")).join("");
  const OL = "#2B1B12";
  const mir = d => d.replace(/([MLCQ])([^MLCQZ]*)/g, (m, cmd, nums) => cmd + nums.trim().split(/\s+/).map((v, i) => i % 2 === 0 ? (240 - parseFloat(v)).toString() : v).join(" ") + " ");
  function cartoon(c){
    const k = c.key || "c" + Math.random().toString(36).slice(2, 7), skin = c.skin || "#D49A6A", sk2 = shade(skin, .84), hair = c.hair || "#2A211C", top = c.top || "#2E9C95", trim = c.trim || "#F08A3C", tee = c.tee || "#9AA0A6";
    const [g1, g2, g3] = c.bg || ["#F6C453", "#CFDFA0", "#8FD6C4"];
    const HEAD = "M77 104 C77 74 95 58 120 58 C145 58 163 74 163 104 L163 122 C163 150 144 170 120 170 C96 170 77 150 77 122 Z";
    const eyeW = "M87 109.5 C93 97.5 111 97.5 117 109.5 C111 119 93 119 87 109.5 Z", lidL = "M86 109 C93 96.5 111 96.5 118 109", browL = "M84 87 C92 77 108 77 117 84 L116 90.5 C107 85.5 95 85.5 87 93 Z";
    const eye = (cx, flip) => `<path d="${flip ? mir(eyeW) : eyeW}" fill="#FFFFFF" stroke="${OL}" stroke-width="1.4"/>
      <circle cx="${cx}" cy="108.8" r="8" fill="#3A2418"/><circle cx="${cx}" cy="108.8" r="4.2" fill="#120C09"/><circle cx="${cx + 3}" cy="105.8" r="2.6" fill="#FFFFFF"/><circle cx="${cx - 3}" cy="112.2" r="1.2" fill="#FFFFFF"/>
      <path d="${flip ? mir(lidL) : lidL}" stroke="${OL}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
    const jackL = "M18 258 C20 216 42 200 78 192 L100 184 L112 214 L102 258 Z", collL = "M100 184 L84 191 L103 220 L112 214 Z", stripeL = "M38 212 C50 203 65 198 80 195 L84 207 C70 210 56 215 45 224 Z";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="${c.label || "Avatar"}">
<defs><clipPath id="cc-${k}"><circle cx="120" cy="120" r="120"/></clipPath><clipPath id="ch-${k}"><path d="${HEAD}"/></clipPath>
  <linearGradient id="bg-${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g1}"/><stop offset=".55" stop-color="${g2}"/><stop offset="1" stop-color="${g3}"/></linearGradient></defs>
<g clip-path="url(#cc-${k})">
  <rect width="240" height="240" fill="url(#bg-${k})"/>
  <path d="M150 250 L262 104 L262 150 L186 250 Z M20 92 L62 50 L66 54 L24 96 Z M196 170 L222 144 L225 147 L199 173 Z" fill="#FFFFFF" opacity=".22"/>
  <g transform="translate(0 -8)">
  <path d="M96 186 Q120 204 144 186 L150 256 L90 256 Z" fill="${tee}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M99 189 Q120 205 141 189" stroke="${shade(tee, .8)}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="${jackL}" fill="${top}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="${mir(jackL)}" fill="${top}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
  <path d="${stripeL}" fill="${trim}"/><path d="${mir(stripeL)}" fill="${trim}"/>
  <path d="${collL}" fill="${shade(top, 1.14)}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="${mir(collL)}" fill="${shade(top, 1.14)}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M110 216 L101 256 M130 216 L139 256" stroke="#D9DDE1" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M103 158 L103 190 Q120 201 137 190 L137 158 Z" fill="${sk2}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M104 166 Q120 180 136 166 L136 160 L104 160 Z" fill="${shade(skin, .72)}" opacity=".7"/>
  <ellipse cx="75" cy="118" rx="10" ry="15" fill="${skin}" stroke="${OL}" stroke-width="3"/><ellipse cx="165" cy="118" rx="10" ry="15" fill="${skin}" stroke="${OL}" stroke-width="3"/>
  <path d="M71 111 q7 5 3 15 M169 111 q-7 5 -3 15" stroke="${shade(skin, .68)}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="${HEAD}" fill="${skin}"/>
  <g clip-path="url(#ch-${k})"><path d="M146 50 C154 92 152 134 134 174 L172 174 L172 50 Z" fill="${sk2}" opacity=".5"/><ellipse cx="96" cy="128" rx="9" ry="6" fill="#E0623E" opacity=".16"/><ellipse cx="144" cy="128" rx="9" ry="6" fill="#E0623E" opacity=".16"/></g>
  ${c.beard === false ? "" : `<path d="M77 112 C78 150 96 174 120 174 C144 174 162 150 163 112 C159 128 152 138 144 142 C138 134 130 131 120 131 C110 131 102 134 96 142 C88 138 81 128 77 112 Z" fill="${hair}"/>`}
  <path d="${HEAD}" fill="none" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M101 141 C110 146 130 146 139 141 C138 156 129 163 120 163 C111 163 102 156 101 141 Z" fill="#5B1A18" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M104 143.5 C112 147.5 128 147.5 136 143.5 C135.5 148 134 150.5 132.5 152 C124 154.5 116 154.5 107.5 152 C106 150.5 104.5 148 104 143.5 Z" fill="#FFFFFF"/><path d="M110 157.5 C114 153.5 126 153.5 130 157.5 C127 161.5 113 161.5 110 157.5 Z" fill="#E8776B"/>
  <path d="M119 118 C117 125 114 129 115.5 132.5 C118 136.5 124.5 136.5 127.5 133" stroke="${shade(skin, .62)}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${eye(102.5, false)}${eye(137.5, true)}
  <path d="${browL}" fill="${hair}"/><path d="${mir(browL)}" fill="${hair}"/>
  <path d="M77 114 C71 96 69 74 80 56 C90 38 112 29 134 31 C152 27 171 36 177 52 C185 61 183 79 175 93 C172 101 168 108 164 114 C164 99 160 86 152 76 C138 80 112 78 96 68 C88 78 83 94 80 109 Z" fill="${hair}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M96 68 C108 55 130 48 157 52 M106 60 C118 50 140 44 164 47 M152 76 C160 68 169 63 177 61" stroke="${shade(hair, 1.9)}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".5"/>
  <path d="M92 54 C106 42 126 37 146 39" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".12"/>
  </g>
</g></svg>`;
  }
  root.FMCartoon = cartoon; if(typeof module !== "undefined") module.exports = cartoon;
})(typeof window !== "undefined" ? window : globalThis);
