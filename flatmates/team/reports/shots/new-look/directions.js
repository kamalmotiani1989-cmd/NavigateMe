// Three directions for a new look, each a set of overrides laid over today's build (pictures only; nothing is built).
// Every direction keeps the logo, the layouts, every word, the rings' green and amber, and meets: words 4.5 to 1 or
// better (white on a main button included), box edges 3 to 1, taps of 44.
const calm = `
:root{
  --bg:#F5FAF8; --app-bg:#F5FAF8; --wash:#F5FAF8; --surface:#FFFFFF; --surface-2:#EAF3F0; --line:#D6E4E0; --line-2:#BFD2CD; --hair:#D6E4E0; --cream:#FFF4EC;
  --text:#12302D; --ink:#0F3B37; --ink-2:#0A2927; --ink-soft:#2F4F4B; --text-2:#3A5653; --text-3:#4A6562;
  --brand:#0F3B37; --brand-2:#0A2927; --accent:#0F3B37; --ink-chip:#1D4F4A; --on-ink-2:#CFE3DF;
  --orange:#0F766E; --orange-2:#0C625B; --orange-text:#0B5F58; --orange-deep:#094D47; --orange-40:#0B5F58;
  --orange-soft:#E6F3F0; --accent-soft:#E6F3F0; --brand-soft:#E6F3F0; --orange-tint:#D3EAE5; --hi:#D3EAE5;
  --orange-line:#A9D3CB; --orange-pale:#7CC0B5; --orange-glow:rgba(15,118,110,.24); --orange-lt:#8FD6CB;
  --mark:#0F766E; --dot:#0F766E; --coral:#0F766E; --olive:#0F766E; --red-51:#C2410C; --teal:#0B5F58;
  --p-blue-a:#E1F1EE; --p-blue-b:#CDE7E1; --p-mint-a:#E1F1EE; --p-mint-b:#CDE7E1; --p-apricot-a:#FBEEDD; --p-apricot-b:#F6E1C6;
  --p-pink-a:#FBEEDD; --p-pink-b:#F6E1C6; --p-yellow-a:#E4EEF6; --p-yellow-b:#D2E3F0;
  --on-band:#12302D; --on-band-2:#3A5653; --search:#FFFFFF; --search-line:#6B8C87; --link:#0B5F8A; --edge:#6B8C87;
  --teal-95:#E6F3F0; --teal-91:#D3EAE5; --teal-89:#D3EAE5; --teal-83:#A9D3CB; --teal-69:#7CC0B5; --teal-84:#7CC0B5; --purple-97:#E6F3F0; --purple-89:#A9D3CB; --pink-35:#094D47;
  --orange-94:#E6F3F0; --orange-95b:#E6F3F0; --orange-95c:#E6F3F0; --orange-95d:#E6F3F0; --grey-96:#EAF3F0; --grey-97:#F1F7F5; --teal-97:#F1F7F5; --teal-96:#F1F7F5; --teal-94:#EAF3F0; --blue-98:#F1F7F5; --blue-93:#D6E4E0; --unlit:#F1F7F5;
  --shadow:0 14px 36px rgba(15,59,55,.10); --card-shadow:0 8px 22px rgba(15,59,55,.07); --card-shadow-hi:0 2px 4px rgba(15,59,55,.05), 0 14px 30px rgba(15,59,55,.12);
  --dark-card:linear-gradient(#0F3B37, #0F3B37); --brown:#0F3B37;
  --dark-hero:radial-gradient(62% 56% at 14% 18%, #1F6660 0, transparent 72%), radial-gradient(58% 60% at 92% 30%, #174F4A 0, transparent 72%), radial-gradient(80% 62% at 55% 108%, #2A7A72 0, transparent 70%);
}
:is(h1, h2) .kw.kw, h1 em, h1 b, h1 strong{color:#C2410C !important}
.w-copy h1 em{color:var(--ink) !important}
.ink-sheet :is(h1, h2, h3) .kw.kw{color:#FDBA74 !important}
.app-head.scrolled{background:rgba(245,250,248,.95) !important}
.ph-in, .d-row #fSort, #view-welcome :is(input[type=text], input[type=tel], input[type=number], select), #view-onboard :is(input[type=text], input[type=tel], input[type=number], select, textarea){box-shadow:inset 0 0 0 1.5px var(--edge) !important}
#view-welcome .ph-in input, #view-onboard .ph-in input{box-shadow:none !important}
`;
const bold = `
:root{
  --bg:#FFFFFF; --app-bg:#FFFFFF; --wash:#FFFFFF; --surface:#FFFFFF; --surface-2:#F2F2EF; --line:#D9D9D4; --line-2:#B9B9B2; --hair:#14151A; --cream:#FFF1E8;
  --text:#14151A; --ink:#14151A; --ink-2:#000000; --ink-soft:#33353D; --text-2:#3D3F47; --text-3:#565861;
  --brand:#14151A; --brand-2:#000000; --accent:#14151A; --ink-chip:#2A2C34; --on-ink-2:#D9D9D4;
  --orange:#C2410C; --orange-2:#A6370A; --orange-text:#B23B0B; --orange-deep:#8F2F08; --orange-40:#B23B0B;
  --orange-soft:#FFF1E8; --accent-soft:#FFF1E8; --brand-soft:#FFF1E8; --orange-tint:#FFE2CF; --hi:#FFD23F;
  --orange-line:#F7B58D; --orange-pale:#F2935C; --orange-glow:rgba(0,0,0,0); --orange-lt:#FDBA74;
  --mark:#C2410C; --dot:#C2410C; --coral:#C2410C; --olive:#C2410C; --red-51:#C2410C; --teal:#B23B0B;
  --p-blue-a:#BFD4FF; --p-blue-b:#BFD4FF; --p-mint-a:#B9F0D4; --p-mint-b:#B9F0D4; --p-apricot-a:#FFD23F; --p-apricot-b:#FFD23F;
  --p-pink-a:#FFC2D4; --p-pink-b:#FFC2D4; --p-yellow-a:#FFE58A; --p-yellow-b:#FFE58A;
  --on-band:#14151A; --on-band-2:#2A2C34; --search:#FFFFFF; --search-line:#14151A; --link:#1D3FBF; --edge:#14151A;
  --shadow:none; --card-shadow:none; --card-shadow-hi:none; --r-card:16px;
  --dark-card:linear-gradient(#14151A, #14151A); --brown:#14151A; --dark-hero:linear-gradient(#14151A, #14151A);
  --serif:"Urbanist",system-ui,sans-serif;
}
:is(h1, h2):not(.section-h){font-family:"Urbanist",system-ui,sans-serif !important; font-weight:800 !important; letter-spacing:-.03em !important}
.card, .mine-card, .empty, .d-search, .nav, .req, .pt-card, .fs-card, .mk-card{box-shadow:0 0 0 2px #14151A !important}
.btn-primary, .btn-accent{background:#14151A !important; color:#fff !important; box-shadow:none !important}
.btn-ghost{box-shadow:inset 0 0 0 2px #14151A !important}
.home-band{background:var(--band) !important}
.nav{background:#fff !important; backdrop-filter:none !important; -webkit-backdrop-filter:none !important}
.tab[aria-current="true"]{background:#FFD23F !important; color:#14151A !important}
.app-head.scrolled{background:#fff !important}
h1 *, h2 *, b, .kw-keep, .price-pill, .ink-h, .hp-title b{font-family:"Urbanist",system-ui,sans-serif !important; font-weight:800 !important; letter-spacing:-.03em !important}
.ph-in, .d-row #fSort, #view-welcome :is(input[type=text], input[type=tel], input[type=number], select), #view-onboard :is(input[type=text], input[type=tel], input[type=number], select, textarea){box-shadow:inset 0 0 0 2px var(--edge) !important}
#view-welcome .ph-in input, #view-onboard .ph-in input{box-shadow:none !important}
.w-copy h1 em{font-weight:800 !important}
`;
const minimalA = `
:root{
  --bg:#FFFFFF; --app-bg:#FFFFFF; --wash:#FFFFFF; --surface:#FFFFFF; --surface-2:#F5F5F4; --line:#E7E5E4; --line-2:#DEDCD9; --hair:#E7E5E4; --cream:#F5F5F4;
  --text:#1C1917; --ink:#1C1917; --ink-2:#0C0A09; --ink-soft:#44403C; --text-2:#57534E; --text-3:#57534E;
  --brand:#1C1917; --brand-2:#0C0A09; --accent:#1C1917; --ink-chip:#292524; --on-ink-2:#D6D3D1;
  --orange:#C2410C; --orange-2:#A6370A; --orange-text:#B23B0B; --orange-deep:#8F2F08; --orange-40:#B23B0B;
  --orange-soft:#EEEDEB; --accent-soft:#EEEDEB; --brand-soft:#EEEDEB; --orange-tint:#EEEDEB; --hi:#EEEDEB;
  --orange-line:#DEDCD9; --orange-pale:#F2935C; --orange-glow:rgba(194,65,12,.18); --orange-lt:#FDBA74;
  --mark:#C2410C; --dot:#C2410C; --coral:#C2410C; --olive:#C2410C; --red-51:#C2410C; --teal:#B23B0B;
  --p-blue-a:#F5F5F4; --p-blue-b:#EFEEEC; --p-mint-a:#F5F5F4; --p-mint-b:#EFEEEC; --p-apricot-a:#F5F5F4; --p-apricot-b:#EFEEEC;
  --p-pink-a:#F5F5F4; --p-pink-b:#EFEEEC; --p-yellow-a:#F5F5F4; --p-yellow-b:#EFEEEC;
  --on-band:#1C1917; --on-band-2:#57534E; --search:#FFFFFF; --search-line:#8A8581; --link:#1C1917; --edge:#8A8581;
  --teal-95:#EEEDEB; --teal-91:#EEEDEB; --teal-89:#EEEDEB; --teal-83:#DEDCD9; --purple-97:#EEEDEB; --purple-89:#DEDCD9; --pink-35:#8F2F08;
  --orange-94:#EEEDEB; --orange-95b:#EEEDEB; --orange-95c:#EEEDEB; --orange-95d:#EEEDEB; --grey-96:#F5F5F4; --teal-94:#F5F5F4;
  --shadow:0 10px 28px rgba(28,25,23,.07); --card-shadow:0 3px 12px rgba(28,25,23,.05); --card-shadow-hi:0 1px 3px rgba(28,25,23,.04), 0 10px 24px rgba(28,25,23,.08);
  --dark-card:linear-gradient(#1C1917, #1C1917); --brown:#1C1917;
  --dark-hero:radial-gradient(62% 56% at 14% 18%, #44403C 0, transparent 72%), radial-gradient(58% 60% at 92% 30%, #292524 0, transparent 72%), radial-gradient(80% 62% at 55% 108%, #57534E 0, transparent 70%);
}
.app-head.scrolled{background:rgba(255,255,255,.88) !important}
.nav{background:rgba(255,255,255,.78) !important}
.ph-in, .d-row #fSort, #view-welcome :is(input[type=text], input[type=tel], input[type=number], select), #view-onboard :is(input[type=text], input[type=tel], input[type=number], select, textarea){box-shadow:inset 0 0 0 1.5px var(--edge) !important}
#view-welcome .ph-in input, #view-onboard .ph-in input{box-shadow:none !important}
`;
module.exports = { today: '', calm, bold, minimalA };
