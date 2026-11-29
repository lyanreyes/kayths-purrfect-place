// ============================================================
//  Kayth's Purrfect Place — art for the avatar, clothes, hair
//  Everything is drawn on a 200 x 300 avatar canvas so the
//  pieces stack. Colors are parameters so anything can be dyed.
// ============================================================

const INK = '#4A3B45';

// ---------- palettes ----------
const COLORS = [
  ['Blush pink', '#F7A8C0'], ['Sage', '#A9C5A0'], ['Baby blue', '#A8D4EE'], ['Butter', '#FBE59A'],
  ['Cream', '#FFF4E2'], ['Black', '#2B2328'], ['White', '#FFFFFF'], ['Lavender', '#CDB8F0'],
  ['Cherry', '#D9455F'], ['Mocha', '#A57B5B'], ['Denim', '#7FA3D6'], ['Hot pink', '#F2629A'],
  ['Mint', '#BFEAD8'], ['Charcoal', '#55525C'], ['Peach', '#FFC9A8'], ['Navy', '#2C3A63'],
  ['Gold', '#E3C46E'], ['Silver', '#C9CCD1'], ['Wine', '#8E2F45'], ['Olive', '#8A9A5B'],
];
const PATTERNS = ['dots', 'stripes', 'gingham', 'hearts', 'plaid', 'floral'];
const PATTERN_NAMES = { dots: 'Polka', stripes: 'Striped', gingham: 'Gingham', hearts: 'Heart', plaid: 'Plaid', floral: 'Floral' };

const HAIR_COLORS = ['#8E4226', '#2A1E1C', '#4B2E22', '#6B3F2A', '#A0522D', '#B86B3C', '#C99A5B', '#E3C27A',
  '#7B5A4A', '#B33A3A', '#7A2E3A', '#C77B8B', '#F2A6C0', '#C6A8E8', '#9BC4A0', '#9CC7E8', '#F5E6A8', '#EDEDED', '#5A5A66', '#3B2F4A'];
const LIP_COLORS = ['#E7798F', '#D9455F', '#B8324F', '#F29BAE', '#E88A7A', '#C46A5A', '#A8566A', '#F5B3C0', '#8E2F45', '#FF7F7F'];
const BLUSH_COLORS = ['#F9A3B8', '#FF8FA3', '#F7B39A', '#E89AB5', '#FFB4A2', '#D98FA0'];
const SHADOW_COLORS = ['', '#E9B3C6', '#C9B3EE', '#F2C9A0', '#B5D6C4', '#A8C6E8', '#E3C46E', '#C08A7A', '#D9455F'];
const SKIN_TONES = ['#FBE1CF', '#F6D2B8', '#F1C6A6', '#E9BE9C', '#DDA982', '#C98E66', '#A8704E', '#7D4F36'];

// ---------- extra defs: dye-able pattern overlays ----------
const EXTRA_DEFS = `
<g id="scyla" style="--catc:#8A8588">
  <path d="M140,172 Q190,160 172,108" fill="none" stroke="#4A3B45" stroke-width="16" stroke-linecap="round"/>
  <path d="M140,172 Q190,160 172,108" fill="none" stroke="#8A8588" stroke-width="10" stroke-linecap="round"/>
  <path d="M150,170 l8,-3 M163,160 l8,-2 M170,146 l8,0 M172,130 l7,1" stroke="#545053" stroke-width="3.5" stroke-linecap="round"/>
  <use href="#cat-notail"/>
  <g clip-path="url(#catclip)" fill="none" stroke="#545053" stroke-width="5.5" stroke-linecap="round">
    <path d="M90,54 L93,68 M100,50 V68 M110,54 L107,68"/>
    <path d="M56,84 Q64,86 68,92 M144,84 Q136,86 132,92 M58,98 L68,100 M142,98 L132,100"/>
    <path d="M56,132 Q66,148 58,170 M70,120 Q82,146 72,178 M130,120 Q118,146 128,178 M144,132 Q134,148 142,170 M86,114 Q100,122 114,114"/>
  </g>
  <ellipse cx="100" cy="106" rx="15" ry="9" fill="#B5B0B3" opacity=".8"/>
  <use href="#cat-outline"/><use href="#cat-bits"/>
</g>
<g id="ruka" style="--catc:#DCD6CF">
  <path d="M140,172 Q190,160 172,108" fill="none" stroke="#4A3B45" stroke-width="18" stroke-linecap="round"/>
  <path d="M140,172 Q190,160 172,108" fill="none" stroke="#DCD6CF" stroke-width="12" stroke-linecap="round"/>
  <path d="M152,168 l8,-4 M164,157 l9,-2 M170,142 l9,0 M172,126 l8,1" stroke="#4E4A4C" stroke-width="4" stroke-linecap="round"/>
  <path d="M172,112 l2,-6" stroke="#4E4A4C" stroke-width="10" stroke-linecap="round"/>
  <use href="#cat-notail"/>
  <g clip-path="url(#catclip)">
    <g fill="none" stroke="#4E4A4C" stroke-width="5" stroke-linecap="round">
      <path d="M88,54 L92,70 M100,50 V70 M112,54 L108,70 M78,62 Q84,66 84,74 M122,62 Q116,66 116,74"/>
      <path d="M56,88 Q64,90 70,96 M144,88 Q136,90 130,96"/>
      <path d="M60,128 Q74,138 66,160 Q60,172 70,184 M140,128 Q126,138 134,160 Q140,172 130,184 M78,120 Q76,140 84,150 M122,120 Q124,140 116,150"/>
    </g>
    <ellipse cx="100" cy="152" rx="24" ry="30" fill="#FFFFFF"/>
    <ellipse cx="100" cy="106" rx="17" ry="11" fill="#FFFFFF"/>
  </g>
  <use href="#cat-outline"/><use href="#cat-bits"/>
  <ellipse cx="80" cy="187" rx="9" ry="5" fill="#fff"/><ellipse cx="120" cy="187" rx="9" ry="5" fill="#fff"/>
</g>

<pattern id="pt-dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.8" fill="#fff" opacity=".75"/></pattern>
<pattern id="pt-stripes" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="3.5" height="8" fill="#fff" opacity=".45"/></pattern>
<pattern id="pt-gingham" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="10" fill="#fff" opacity=".35"/><rect width="10" height="5" fill="#fff" opacity=".35"/></pattern>
<pattern id="pt-hearts" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M8,12 L4.2,8.2 A2.3,2.3 0 0 1 8,5.4 A2.3,2.3 0 0 1 11.8,8.2Z" fill="#fff" opacity=".75"/></pattern>
<pattern id="pt-plaid" width="14" height="14" patternUnits="userSpaceOnUse"><rect y="5" width="14" height="3" fill="${INK}" opacity=".18"/><rect x="5" width="3" height="14" fill="${INK}" opacity=".18"/><rect y="11" width="14" height="1.2" fill="#fff" opacity=".55"/></pattern>
<pattern id="pt-floral" width="18" height="18" patternUnits="userSpaceOnUse"><g fill="#fff" opacity=".8"><circle cx="5" cy="5" r="2"/><circle cx="8" cy="5" r="2"/><circle cx="6.5" cy="2.5" r="2"/><circle cx="6.5" cy="7.5" r="2"/></g><circle cx="6.5" cy="5" r="1.2" fill="#FBE59A"/><circle cx="14" cy="14" r="1.5" fill="#fff" opacity=".6"/></pattern>
<pattern id="pt-mono" width="20" height="20" patternUnits="userSpaceOnUse"><text x="3" y="9" font-size="7" fill="#F3D9A4" opacity=".9">✦</text><text x="12" y="18" font-size="6" fill="#F3D9A4" opacity=".9">🐾</text></pattern>
`;

// ---------- drawing helpers ----------
const P = (d, f, p) => `<path d="${d}" fill="${f}" class="ol"/>` + (p ? `<path d="${d}" fill="url(#pt-${p})"/>` : '');
const R = (x, y, w, h, rx, f, p) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" class="ol"/>` +
  (p ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#pt-${p})"/>` : '');
const LN = (d, o = .4, w = 2, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const ST = (d, c, w = 4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 2.5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const C = (cx, cy, r, f) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" class="ol"/>`;
const mirror = s => `<g transform="translate(200,0) scale(-1,1)">${s}</g>`;
const both = s => s + `<g transform="translate(38,0)">${s}</g>`;   // left foot -> both feet
const pair = s => s + mirror(s);   // side-view shoe, left foot points left, right foot points right
const HB = 'M98,254 Q101,266 96,270 L72,277 Q58,281 55,276 Q55,269 66,265 L84,257 Q90,252 98,254Z';
const HEEL = { stiletto: 'M90,268 L97,268 L95.5,287 L93.5,287Z', kitten: 'M90,268 L97,268 L96,279 L92.5,279Z', block: 'M87,267 H98 V285 H88Z' };

function shade(hex, amt) { // amt <0 darker, >0 lighter
  let h = hex.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const n = parseInt(h, 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
  return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
}
const isDark = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11) < 110; };

// ---------- TOPS ----------
function drawTop(o, c, c2, p) {
  let s = '';
  const tp = o.neck === 'off' ? 110 : (['straps', 'halter', 'sweet'].includes(o.neck) ? 106 : 98);
  if (o.sl === 'short') s += R(34, 100, 28, 32, 10, c, p) + R(138, 100, 28, 32, 10, c, p);
  if (o.sl === 'long') s += R(34, 100, 28, 80, 11, c, p) + R(138, 100, 28, 80, 11, c, p);
  if (o.sl === 'puff') s += R(29, 99, 35, 31, 14, c, p) + R(136, 99, 35, 31, 14, c, p);
  if (o.sl === 'offpuff') s += R(33, 112, 29, 21, 9, c, p) + R(138, 112, 29, 21, 9, c, p);
  if (o.neck === 'straps') s += ST('M70,110 L72,94 M130,110 L128,94', c, 3);
  if (o.neck === 'halter') s += ST('M72,110 L96,90 M128,110 L104,90', c, 4);
  const L = o.len;
  if (o.neck === 'sweet') s += P(`M60,112 Q70,102 80,108 Q90,113 100,106 Q110,113 120,108 Q130,102 140,112 V${L - 8} Q140,${L} 132,${L} H68 Q60,${L} 60,${L - 8}Z`, c, p);
  else s += R(60, tp, 80, L - tp, 12, c, p);
  if (o.neck === 'crew') s += LN('M88,100 Q100,112 112,100', .5);
  if (o.neck === 'vee') s += P('M88,99 L100,120 L112,99Z', 'var(--skin)');
  if (o.neck === 'square') s += `<rect x="83" y="99" width="34" height="10" fill="var(--skin)"/>` + LN('M83,109 H117', .6);
  if (o.neck === 'collar') s += P('M82,99 L100,115 L118,99 L112,92 L100,105 L88,92Z', c2);
  if (o.neck === 'off') s += LN('M64,118 Q72,122 80,118 Q88,122 96,118 Q104,122 112,118 Q120,122 128,118 Q134,121 136,118', .35);
  return s;
}
const T = (id, name, price, o, c1, c2, extra = () => '', patOK = true) => ({
  id, cat: 'top', name, price, c1, c2, patOK,
  draw: (c, c2_, p) => drawTop(o, c, c2_, p) + extra(c, c2_, p),
});

// ---------- BOTTOMS ----------
const pleats = (y1, y2, xs) => LN(xs.map(([a, b]) => `M${a},${y1} L${b},${y2}`).join(' '), .35);
const BOTTOMS = [
  { id: 'b-pleated', name: 'Pleated Mini Skirt', price: 220, c1: '#A9C5A0', c2: '#FFFFFF', draw: (c, c2, p) => P('M62,156 L138,156 L152,208 L48,208Z', c, p) + pleats(158, 206, [[80, 74], [100, 100], [120, 126]]) },
  { id: 'b-tennis', name: 'Tennis Skirt', price: 240, c1: '#FFFFFF', c2: '#F7A8C0', draw: (c, c2, p) => P('M62,156 L138,156 L148,196 L52,196Z', c, p) + `<path d="M53,189 H147" stroke="${c2}" stroke-width="4"/>` + pleats(158, 195, [[76, 70], [90, 88], [110, 112], [124, 130]]) },
  { id: 'b-aline', name: 'Button A-Line Skirt', price: 260, c1: '#A57B5B', c2: '#FFF4E2', draw: (c, c2, p) => P('M62,156 H138 L146,206 Q100,212 54,206Z', c, p) + C(100, 168, 2.6, c2) + C(100, 180, 2.6, c2) + C(100, 192, 2.6, c2) },
  { id: 'b-midi', name: 'Flowy Midi Skirt', price: 320, c1: '#F7A8C0', c2: '#FFFFFF', draw: (c, c2, p) => P('M62,156 H138 L154,244 Q100,252 46,244Z', c, p) + LN('M80,160 Q76,200 70,244 M120,160 Q124,200 130,244', .25) },
  { id: 'b-maxi', name: 'Maxi Skirt', price: 360, c1: '#FFF4E2', c2: '#A9C5A0', draw: (c, c2, p) => P('M62,156 H138 L158,268 Q100,276 42,268Z', c, p) + `<rect x="60" y="154" width="80" height="8" rx="3" fill="${c2}" class="ol"/>` },
  { id: 'b-satin', name: 'Satin Slip Skirt', price: 380, c1: '#CDB8F0', c2: '#FFFFFF', patOK: false, draw: (c, c2, p) => P('M62,156 H138 L150,240 Q100,248 50,240Z', c, p) + LN('M84,164 Q80,200 78,236 M108,164 Q112,190 110,220', .5, 3, '#fff') },
  { id: 'b-bubble', name: 'Bubble Skirt', price: 300, c1: '#F2629A', c2: '#FFFFFF', draw: (c, c2, p) => P('M62,156 H138 Q162,182 146,204 Q100,214 54,204 Q38,182 62,156Z', c, p) + LN('M60,200 Q100,208 140,200 M76,160 L72,170 M100,160 V170 M124,160 L128,170', .35) },
  { id: 'b-jeans', name: 'Wide-Leg Jeans', price: 420, c1: '#7FA3D6', c2: '#E3C46E', patOK: false, draw: (c, c2, p) => P('M62,156 H138 L142,268 H104 L100,192 L96,268 H58Z', c, p) + LN('M62,164 H138', .4) + LN('M70,174 Q78,180 86,174 M114,174 Q122,180 130,174', .5) + C(100, 161, 2.2, c2) },
  { id: 'b-flare', name: 'Low-Rise Flares', price: 400, c1: '#2C3A63', c2: '#E3C46E', draw: (c, c2, p) => P('M62,156 H138 L136,236 L148,268 H106 L102,236 L100,192 L98,236 L94,268 H52 L64,236Z', c, p) + LN('M62,164 H138', .4) },
  { id: 'b-cargo', name: 'Cargo Pants', price: 380, c1: '#8A9A5B', c2: '#55525C', draw: (c, c2, p) => P('M62,156 H138 V268 H104 V194 H96 V268 H62Z', c, p) + R(64, 206, 18, 22, 3, c2) + R(118, 206, 18, 22, 3, c2) + LN('M62,164 H138', .4) },
  { id: 'b-shorts', name: 'Denim Shorts', price: 200, c1: '#A8D4EE', c2: '#FFFFFF', patOK: false, draw: (c, c2, p) => P('M62,156 H138 L142,198 H104 L100,182 L96,198 H58Z', c, p) + LN('M60,192 L96,192 M104,192 L140,192', .5, 2, '#fff') + LN('M62,164 H138', .4) },
  { id: 'b-joggers', name: 'Cozy Joggers', price: 260, c1: '#C9CCD1', c2: '#F7A8C0', draw: (c, c2, p) => P('M62,156 H138 L136,262 H104 L100,192 L96,262 H64Z', c, p) + R(62, 154, 76, 9, 3, c2) + R(64, 254, 32, 10, 4, c2) + R(104, 254, 32, 10, 4, c2) },
];

// ---------- DRESSES (replace top + bottom) ----------
const DRESSES = [
  { id: 'd-babydoll', name: 'Ribbon Babydoll Dress', price: 520, c1: '#F7A8C0', c2: '#FFFFFF', draw: (c, c2, p) => P('M64,100 L136,100 L138,150 L158,232 L42,232 L62,150Z', c, p) + LN('M62,150 L138,150', .5) + P('M90,146 L100,152 L110,146 L110,158 L100,152 L90,158Z', c2) + ST('M70,100 L70,90 M130,100 L130,90', c, 3) },
  { id: 'd-slip', name: 'Satin Slip Dress', price: 560, c1: '#2B2328', c2: '#FFFFFF', patOK: false, draw: (c, c2, p) => ST('M70,108 L72,94 M130,108 L128,94', c, 3) + P('M64,106 Q100,112 136,106 L142,236 Q100,242 58,236Z', c, p) + LN('M86,116 Q82,170 80,230 M110,120 Q114,160 112,200', .45, 3, '#fff') },
  { id: 'd-sundress', name: 'Square-Neck Sundress', price: 480, c1: '#FBE59A', c2: '#A9C5A0', draw: (c, c2, p) => ST('M70,106 L72,94 M130,106 L128,94', c, 3) + P('M62,104 H138 L140,150 L156,222 Q100,230 44,222 L60,150Z', c, p) + R(60, 145, 80, 9, 3, c2) },
  { id: 'd-floral', name: 'Puff-Sleeve Midi', price: 600, c1: '#FFF4E2', c2: '#F7A8C0', pat: 'floral', draw: (c, c2, p) => R(29, 99, 35, 31, 14, c, p) + R(136, 99, 35, 31, 14, c, p) + P('M60,98 H140 L140,150 L156,246 Q100,254 44,246 L60,150Z', c, p) + LN('M88,100 Q100,112 112,100', .5) + `<rect x="60" y="146" width="80" height="6" fill="${c2}"/>` },
  { id: 'd-gown', name: 'Off-Shoulder Ball Gown', price: 950, c1: '#F7A8C0', c2: '#FFFFFF', draw: (c, c2, p) => R(33, 112, 29, 21, 9, c, p) + R(138, 112, 29, 21, 9, c, p) + P('M60,110 H140 L138,160 L174,272 Q100,286 26,272 L62,160Z', c, p) + LN('M62,160 H138', .45) + `<g fill="${c2}" opacity=".9"><circle cx="70" cy="220" r="1.8"/><circle cx="96" cy="196" r="1.8"/><circle cx="124" cy="232" r="1.8"/><circle cx="140" cy="200" r="1.8"/><circle cx="84" cy="252" r="1.8"/></g>` },
  { id: 'd-bodycon', name: 'Mini Bodycon Dress', price: 420, c1: '#D9455F', c2: '#FFFFFF', draw: (c, c2, p) => ST('M70,106 L72,94 M130,106 L128,94', c, 3) + P('M62,104 H138 L136,204 Q100,210 64,204Z', c, p) },
  { id: 'd-milkmaid', name: 'Milkmaid Mini Dress', price: 540, c1: '#A8D4EE', c2: '#FFFFFF', pat: 'gingham', draw: (c, c2, p) => R(29, 99, 35, 31, 14, c, p) + R(136, 99, 35, 31, 14, c, p) + P('M60,98 H140 V152 L152,214 Q100,222 48,214 L60,152Z', c, p) + `<rect x="83" y="99" width="34" height="10" fill="var(--skin)"/>` + LN('M92,112 L108,122 M108,112 L92,122 M92,124 L108,134 M108,124 L92,134', .9, 2.5, c2) },
  { id: 'd-tennis', name: 'Polo Tennis Dress', price: 460, c1: '#FFFFFF', c2: '#A9C5A0', draw: (c, c2, p) => R(34, 100, 28, 30, 10, c, p) + R(138, 100, 28, 30, 10, c, p) + P('M60,98 H140 V150 L150,206 Q100,212 50,206 L60,150Z', c, p) + P('M82,99 L100,115 L118,99 L112,92 L100,105 L88,92Z', c2) + pleats(152, 204, [[76, 70], [100, 100], [124, 130]]) },
  { id: 'd-terno', name: 'Filipiniana Terno', price: 880, c1: '#FFF4E2', c2: '#F7A8C0', draw: (c, c2, p) => P('M60,98 H140 L140,150 L158,268 Q100,278 42,268 L60,150Z', c, p) + `<path d="M36,92 Q44,76 66,98 L62,120 Q42,118 36,92Z" fill="${c2}" opacity=".85" class="ol"/>` + mirror(`<path d="M36,92 Q44,76 66,98 L62,120 Q42,118 36,92Z" fill="${c2}" opacity=".85" class="ol"/>`) + LN('M60,150 H140', .45) + LN('M88,100 Q100,110 112,100', .5) },
  { id: 'd-pinafore', name: 'Pinafore over Tee', price: 440, c1: '#7FA3D6', c2: '#FFFFFF', patOK: false, draw: (c, c2, p) => R(34, 100, 28, 30, 10, c2) + R(138, 100, 28, 30, 10, c2) + R(60, 98, 80, 60, 12, c2) + P('M70,112 H130 L136,150 L150,212 Q100,218 50,212 L64,150Z', c, p) + ST('M72,112 L74,98 M128,112 L126,98', c, 4) + R(88, 124, 24, 16, 3, c) },
  { id: 'd-pj', name: 'Cozy Pajama Set', price: 300, c1: '#F7A8C0', c2: '#FFFFFF', pat: 'hearts', pj: true, draw: (c, c2, p) => P('M62,160 H138 L136,264 H104 L100,192 L96,264 H64Z', c, p) + R(34, 100, 28, 80, 11, c, p) + R(138, 100, 28, 80, 11, c, p) + R(60, 98, 80, 80, 12, c, p) + P('M82,99 L100,115 L118,99 L112,92 L100,105 L88,92Z', c2) + C(100, 128, 2.4, c2) + C(100, 142, 2.4, c2) + C(100, 156, 2.4, c2) },
  { id: 'd-nightgown', name: 'Ruffle Nightgown', price: 280, c1: '#FFF4E2', c2: '#CDB8F0', pj: true, draw: (c, c2, p) => R(29, 99, 35, 31, 14, c, p) + R(136, 99, 35, 31, 14, c, p) + P('M60,98 H140 L150,240 Q100,248 50,240Z', c, p) + LN('M52,232 Q60,240 68,232 Q76,240 84,232 Q92,240 100,232 Q108,240 116,232 Q124,240 132,232 Q140,240 148,232', .9, 3, c2) + LN('M88,100 Q100,112 112,100', .5) },
];

// ---------- SHOES (drawn for the left foot, mirrored by translate) ----------
const vamp = 'M66,258 Q82,252 98,258 L95,270 Q82,284 69,270Z';
const foot = `<rect x="66" y="258" width="32" height="20" rx="8" fill="var(--skin)" class="ol"/>`;
const SHOES = [
  { id: 's-sneakers', name: 'Chunky Sneakers', price: 380, c1: '#FFFFFF', c2: '#F7A8C0', draw: (c, c2, p) => both(R(62, 260, 38, 20, 9, c, p) + `<rect x="64" y="273" width="34" height="5" rx="2" fill="${c2}"/>` + LN('M74,264 H88 M74,268 H88', .5)) },
  { id: 's-maryjane', name: 'Mary Jane Doll Shoes', price: 420, c1: '#2B2328', c2: '#E3C46E', patOK: false, draw: (c, c2, p) => both(P('M62,264 Q62,256 72,256 H92 Q100,256 100,266 V278 H62Z', c, p) + `<path d="M66,258 Q80,250 96,258" fill="none" stroke="${c}" stroke-width="4"/>` + `<circle cx="88" cy="256" r="2.5" fill="${c2}"/>` + LN('M68,268 Q72,262 78,262', .5, 2, '#fff')) },
  { id: 's-zoomcat', name: 'Zoomcat Ballet', price: 650, c1: '#F7A8C0', c2: '#FFFFFF', patOK: false, draw: (c, c2, p) => both(P('M60,262 Q60,254 72,254 Q92,254 100,268 V276 H60Z', c, p) + `<path d="M66,268 Q80,258 94,266" fill="none" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>` + R(60, 275, 40, 5, 2, c2) + LN('M74,256 Q80,252 86,256', .8, 1.6)) },
  { id: 's-flats', name: 'Bow Ballet Flats', price: 300, c1: '#FFF4E2', c2: '#F7A8C0', draw: (c, c2, p) => both(P('M64,262 Q64,256 72,256 H90 Q98,256 98,264 L98,276 Q81,282 64,276Z', c, p) + P('M76,256 L82,260 L88,256 L88,264 L82,260 L76,264Z', c2)) },
  { id: 's-loafers', name: 'Penny Loafers', price: 480, c1: '#5A3E2B', c2: '#E3C46E', patOK: false, draw: (c, c2, p) => both(P('M62,262 Q62,254 74,254 H90 Q100,254 100,264 V278 H62Z', c, p) + R(68, 260, 26, 6, 2, shade(c, -.25)) + `<circle cx="81" cy="263" r="2" fill="${c2}"/>`) },
  { id: 's-stiletto', name: 'Pointed Stilettos', price: 720, c1: '#D9455F', c2: '#2B2328', draw: (c, c2, p) => pair(P(HEEL.stiletto, c2) + P(HB, c, p)) },
  { id: 's-kitten', name: 'Kitten Heels', price: 560, c1: '#FFF4E2', c2: '#E3C46E', draw: (c, c2, p) => pair(P(HEEL.kitten, c2) + P(HB, c, p) + LN('M66,266 L84,259', .9, 2, c2)) },
  { id: 's-block', name: 'Block Heels', price: 540, c1: '#A57B5B', c2: '#2B2328', draw: (c, c2, p) => pair(P(HEEL.block, c2) + P(HB, c, p) + ST('M84,252 Q92,250 98,252', c, 2.5)) },
  { id: 's-strappy', name: 'Strappy Sandal Heels', price: 620, c1: '#E3C46E', c2: '#E3C46E', patOK: false, draw: (c, c2, p) => pair(P(HEEL.stiletto, c2) + P(HB, 'var(--skin)') + ST('M70,268 L80,260 M62,272 L74,266 M86,256 Q92,250 98,254', c, 2.5) + LN('M57,278 L96,270', 1, 3, c)) },
  { id: 's-platform', name: 'Y2K Platforms', price: 680, c1: '#F2629A', c2: '#FFFFFF', draw: (c, c2, p) => pair(P('M54,274 L98,266 L98,286 L56,286Z', c2) + P('M98,250 Q100,262 96,266 L72,272 Q58,276 54,272 Q54,264 66,260 L84,252 Q90,248 98,250Z', c, p)) },
  { id: 's-slingback', name: 'Slingback Pumps', price: 640, c1: '#2B2328', c2: '#FFF4E2', draw: (c, c2, p) => pair(P(HEEL.kitten, c) + P('M80,258 Q86,254 92,256', 'none') + ST('M90,256 Q98,258 98,266', c, 2.5) + P('M84,258 L72,276 Q58,281 55,276 Q55,269 66,265Z', c2, p) + P('M66,265 L58,277 Q56,276 55,276 Q55,269 66,265Z', c)) },
  { id: 's-bowheel', name: 'Satin Bow Heels', price: 760, c1: '#F7A8C0', c2: '#FFFFFF', draw: (c, c2, p) => pair(P(HEEL.stiletto, c) + P(HB, c, p) + P('M60,264 L66,268 L72,264 L72,272 L66,268 L60,272Z', c2)) },
  { id: 's-clear', name: 'Glass Slipper Heels', price: 900, c1: '#DDF1FF', c2: '#FFFFFF', patOK: false, draw: (c, c2, p) => pair(P(HB, 'var(--skin)') + `<path d="${HEEL.stiletto}" fill="${c}" class="ol" opacity=".8"/><path d="${HB}" fill="${c}" opacity=".65" class="ol"/>` + `<text x="70" y="268" font-size="7">✨</text>`) },
  { id: 's-wedges', name: 'Espadrille Wedges', price: 520, c1: '#FFF4E2', c2: '#E2C79A', draw: (c, c2, p) => pair(P('M56,278 L98,268 L98,286 L62,286Z', c2) + LN('M64,282 L98,276', .35) + P(HB, c, p)) },
  { id: 's-kneeboots', name: 'Knee-High Boots', price: 880, vb: '54 200 94 86', c1: '#2B2328', c2: '#A57B5B', draw: (c, c2, p) => both(R(62, 270, 8, 12, 2, c2) + P('M64,206 H98 V268 Q98,280 84,280 H66 Q60,280 62,270Z', c, p) + LN('M64,214 H98', .4, 2, '#fff')) },
  { id: 's-ankleboots', name: 'Ankle Boots', price: 620, vb: '54 232 94 54', c1: '#A57B5B', c2: '#2B2328', draw: (c, c2, p) => both(R(62, 270, 9, 12, 2, c2) + P('M64,240 H98 V268 Q98,280 84,280 H66 Q60,280 62,270Z', c, p)) },
  { id: 's-slides', name: 'Puffy Slides', price: 220, c1: '#BFEAD8', c2: '#FFFFFF', draw: (c, c2, p) => both(R(62, 274, 38, 6, 3, c2) + foot + R(63, 258, 36, 10, 5, c, p)) },
];

// ---------- BAGS (held on her left / viewer's right) ----------
const BAGS = [
  { id: 'g-mini', name: 'Mini Top-Handle Purse', price: 280, c1: '#F7A8C0', c2: '#FFFFFF', draw: (c, c2, p) => LN('M150,176 Q164,140 178,176', 1, 3) + R(144, 174, 40, 32, 9, c, p) + R(158, 184, 12, 9, 3, c2) },
  { id: 'g-baguette', name: 'Shoulder Baguette', price: 340, c1: '#2B2328', c2: '#E3C46E', draw: (c, c2, p) => ST('M128,102 L148,150', c, 3) + R(140, 144, 46, 22, 10, c, p) + R(156, 151, 14, 7, 3, c2) },
  { id: 'g-tote', name: 'Canvas Tote', price: 220, c1: '#FFF4E2', c2: '#F7A8C0', draw: (c, c2, p) => LN('M148,172 Q162,140 176,172', 1, 3) + P('M140,170 H184 L180,216 H144Z', c, p) + `<text x="162" y="198" font-size="9" text-anchor="middle" fill="${c2}" font-weight="700">♡</text>` },
  { id: 'g-crossbody', name: 'Mini Crossbody', price: 300, c1: '#A9C5A0', c2: '#E3C46E', draw: (c, c2, p) => ST('M76,102 L150,176', c2, 2) + R(140, 170, 36, 28, 8, c, p) + R(150, 170, 16, 10, 3, shade(c, -.15)) },
  { id: 'g-bucket', name: 'Drawstring Bucket Bag', price: 320, c1: '#A57B5B', c2: '#FFF4E2', draw: (c, c2, p) => LN('M150,176 Q162,146 174,176', 1, 3) + P('M144,176 H182 L178,216 Q163,222 148,216Z', c, p) + LN('M146,182 Q163,188 180,182', .9, 2, c2) },
  { id: 'g-heart', name: 'Heart Chain Bag', price: 360, c1: '#D9455F', c2: '#E3C46E', draw: (c, c2, p) => `<path d="M140,176 Q162,130 184,176" fill="none" stroke="${c2}" stroke-width="2.5" stroke-dasharray="3 2"/>` + P('M162,214 L144,194 A10,10 0 0 1 162,180 A10,10 0 0 1 180,194Z', c, p) },
  // ---- luxe (parody brands, original logos) ----
  { id: 'g-chatnoir', name: 'Quilted Chain Flap', brand: 'Chat Noir', luxe: true, price: 25000, c1: '#2B2328', c2: '#E3C46E', patOK: false, draw: (c, c2) => `<path d="M140,172 Q162,128 186,172" fill="none" stroke="${c2}" stroke-width="3" stroke-dasharray="4 2"/>` + R(138, 168, 50, 36, 6, c) + LN('M138,180 L160,204 M150,168 L186,204 M170,168 L188,186 M188,180 L166,204 M176,168 L140,204 M156,168 L138,186', .25, 1.2, '#fff') + P('M138,174 Q138,168 144,168 H182 Q188,168 188,174 V184 Q163,190 138,184Z', c) + `<ellipse cx="163" cy="186" rx="6" ry="5" fill="${c2}" class="ol"/><circle cx="163" cy="187" r="1.6" fill="${c}"/>` },
  { id: 'g-pawtton', name: 'Monogram Tote', brand: 'Louis Pawtton', luxe: true, price: 18000, c1: '#A9774A', c2: '#7A4E2E', patOK: false, draw: (c, c2) => LN('M150,172 Q164,146 178,172', 1, 4, c2) + P('M140,170 H188 L184,216 H144Z', c) + `<path d="M140,170 H188 L184,216 H144Z" fill="url(#pt-mono)"/>` + `<rect x="140" y="170" width="48" height="5" fill="${c2}"/>` },
  { id: 'g-purrkin', name: 'The Purrkin', brand: 'Hermeow', luxe: true, price: 50000, c1: '#E2A65A', c2: '#E3C46E', patOK: false, draw: (c, c2) => LN('M152,176 Q164,152 176,176', 1, 4, shade(c, -.2)) + P('M138,176 H190 L194,216 H134Z', c) + P('M140,176 H188 L184,194 Q164,198 144,194Z', shade(c, -.08)) + R(159, 190, 10, 10, 2, c2) },
  { id: 'g-guesspaw', name: 'Logo Crossbody', brand: 'Guesspaw', luxe: true, price: 12000, c1: '#F2D6C9', c2: '#C9A24A', patOK: false, draw: (c, c2) => ST('M76,102 L150,176', c2, 2) + R(138, 168, 44, 32, 8, c) + `<path d="M154,178 H168 L161,190Z" fill="${c2}" class="ol"/><text x="161" y="186" font-size="5" text-anchor="middle">🐾</text>` },
  { id: 'g-purrada', name: 'Nylon Shoulder Bag', brand: 'Purrada', luxe: true, price: 15000, c1: '#2B2328', c2: '#C9CCD1', patOK: false, draw: (c, c2) => ST('M128,102 L150,150', c, 3) + R(140, 146, 48, 26, 12, c) + `<path d="M158,152 H172 L165,162Z" fill="${c2}" class="ol"/>` },
  { id: 'g-kaythparis', name: 'Signature Saddle Bag', brand: 'Kayth Paris', luxe: true, price: 10000, c1: '#F7A8C0', c2: '#FFFFFF', patOK: false, draw: (c, c2) => ST('M128,102 L146,160', c, 3) + P('M140,166 Q140,160 148,160 H180 Q190,160 188,172 Q184,206 164,206 Q142,206 140,184Z', c) + P('M148,160 H180 Q188,160 186,170 Q178,184 164,184 Q148,184 142,172 Q140,160 148,160Z', shade(c, .35)) + `<text x="164" y="176" font-size="8" font-weight="700" text-anchor="middle" fill="${c2}">KP</text>` },
];

// ---------- ACCESSORIES ----------
const HEAD = [
  { id: 'h-bow', name: 'Big Satin Bow', price: 120, c1: '#F7A8C0', c2: '#FFFFFF', draw: (c, c2, p) => P('M120,28 Q104,12 100,26 Q104,38 120,32Z', c, p) + P('M124,28 Q140,12 144,26 Q140,38 124,32Z', c, p) + C(122, 30, 5, shade(c, -.1)) + P('M120,34 L114,52 L119,50 M124,34 L130,52 L125,50', c) },
  { id: 'h-claw', name: 'Claw Clip', price: 90, c1: '#A57B5B', c2: '#FFFFFF', draw: (c, c2, p) => `<g transform="rotate(-20 138 30)">` + R(126, 22, 26, 14, 5, c, p) + LN('M130,36 V44 M136,36 V44 M142,36 V44 M148,36 V44', 1, 3, c) + `</g>` },
  { id: 'h-headband', name: 'Padded Headband', price: 110, c1: '#A9C5A0', c2: '#FFFFFF', draw: (c, c2, p) => `<path d="M56,50 Q100,0 144,50" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M56,50 Q100,0 144,50" fill="none" stroke="${c}" stroke-width="9.5" stroke-linecap="round"/>` + (p ? `<path d="M56,50 Q100,0 144,50" fill="none" stroke="url(#pt-${p})" stroke-width="9.5"/>` : '') },
  { id: 'h-beanie', name: 'Knit Beanie', price: 160, c1: '#FFF4E2', c2: '#F7A8C0', draw: (c, c2, p) => P('M54,50 Q54,6 100,6 Q146,6 146,50Z', c, p) + R(52, 40, 96, 14, 6, c2) + C(100, 4, 9, c2) + LN('M70,14 V40 M86,9 V40 M100,8 V40 M114,9 V40 M130,14 V40', .25) },
  { id: 'h-bucket', name: 'Bucket Hat', price: 180, c1: '#A8D4EE', c2: '#FFFFFF', draw: (c, c2, p) => P('M60,40 Q62,8 100,8 Q138,8 140,40Z', c, p) + P('M40,46 Q100,26 160,46 Q162,54 150,54 Q100,42 50,54 Q38,54 40,46Z', c, p) + LN('M62,36 Q100,28 138,36', .9, 3, c2) },
  { id: 'h-beret', name: 'French Beret', price: 150, c1: '#D9455F', c2: '#2B2328', draw: (c, c2, p) => P('M54,32 Q66,4 112,6 Q152,10 148,32 Q120,40 54,32Z', c, p) + LN('M108,6 L112,0', 1, 3, c2) },
  { id: 'h-flower', name: 'Flower Hair Clip', price: 80, c1: '#FFFFFF', c2: '#FBE59A', draw: (c, c2) => `<g transform="translate(128,34)">${C(0, -7, 5.5, c)}${C(6.6, -2, 5.5, c)}${C(4, 6, 5.5, c)}${C(-4, 6, 5.5, c)}${C(-6.6, -2, 5.5, c)}${C(0, 0, 4, c2)}</g>` },
  { id: 'h-butterfly', name: 'Butterfly Clips', price: 70, c1: '#CDB8F0', c2: '#A8D4EE', draw: (c, c2) => [[68, 40, c], [82, 30, c2], [122, 30, c], [134, 40, c2]].map(([x, y, f]) => `<g transform="translate(${x},${y})">${P('M0,0 Q-8,-8 -8,0 Q-8,6 0,1 Q8,6 8,0 Q8,-8 0,0Z', f)}</g>`).join('') },
  { id: 'h-scarf', name: 'Hair Scarf', price: 130, c1: '#F7A8C0', c2: '#FFFFFF', pat: 'dots', draw: (c, c2, p) => `<path d="M56,46 Q100,6 144,46" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M56,46 Q100,6 144,46" fill="none" stroke="${c}" stroke-width="11.5" stroke-linecap="round"/>` + (p ? `<path d="M56,46 Q100,6 144,46" fill="none" stroke="url(#pt-${p})" stroke-width="11.5"/>` : '') + P('M142,42 L158,36 L154,48Z M142,44 L154,58 L146,58Z', c, p) },
  { id: 'h-tiara', name: 'Princess Tiara', price: 260, c1: '#E3C46E', c2: '#F7A8C0', draw: (c, c2) => P('M74,26 L80,12 L90,22 L100,6 L110,22 L120,12 L126,26 Q100,20 74,26Z', c) + C(100, 14, 3, c2) },
];
const NECK = [
  { id: 'n-pendant', name: 'Gold Pendant', price: 140, c1: '#E3C46E', c2: '#FFFFFF', draw: (c, c2) => `<path d="M88,100 Q100,112 112,100" fill="none" stroke="${c}" stroke-width="1.8"/><circle cx="100" cy="107" r="3" fill="${c2}" stroke="${c}" stroke-width="1.5"/>` },
  { id: 'n-pearls', name: 'Pearl Necklace', price: 220, c1: '#FFFFFF', c2: '#E3C46E', draw: c => [86, 90, 94, 98, 102, 106, 110, 114].map((x, i) => `<circle cx="${x}" cy="${100 + Math.sin(i / 7 * Math.PI) * 7}" r="2.4" fill="${c}" stroke="${INK}" stroke-width="1"/>`).join('') },
  { id: 'n-choker', name: 'Ribbon Choker', price: 90, c1: '#2B2328', c2: '#F7A8C0', draw: (c, c2) => R(88, 92, 24, 5, 2, c) + C(100, 99, 3, c2) },
  { id: 'n-chains', name: 'Layered Chains', price: 160, c1: '#E3C46E', c2: '#E3C46E', draw: c => `<g fill="none" stroke="${c}" stroke-width="1.6"><path d="M88,100 Q100,110 112,100"/><path d="M86,100 Q100,118 114,100"/></g><circle cx="100" cy="114" r="2" fill="${c}"/>` },
  { id: 'n-scarf', name: 'Silk Neck Scarf', price: 150, c1: '#A8D4EE', c2: '#FFFFFF', pat: 'dots', draw: (c, c2, p) => P('M84,94 Q100,104 116,94 L118,102 Q100,112 82,102Z', c, p) + P('M108,104 L120,122 L112,124 L104,106Z', c, p) },
];
const FACE = [
  { id: 'f-heart', name: 'Heart Sunnies', price: 150, c1: '#F2629A', c2: '#2B2328', draw: (c, c2) => [84, 116].map(x => `<path transform="translate(${x},64)" d="M0,9 L-10,-1 A5.4,5.4 0 0 1 0,-6 A5.4,5.4 0 0 1 10,-1Z" fill="${c}" opacity=".85" class="ol"/>`).join('') + LN('M94,60 H106', 1, 2.5) },
  { id: 'f-round', name: 'Round Glasses', price: 120, c1: '#A57B5B', c2: '#FFFFFF', draw: c => `<g fill="none" stroke="${c}" stroke-width="2.4"><circle cx="84" cy="63" r="10"/><circle cx="116" cy="63" r="10"/><path d="M94,62 H106"/></g>` },
  { id: 'f-cateye', name: 'Cat-Eye Sunglasses', price: 180, c1: '#2B2328', c2: '#E3C46E', draw: (c, c2) => P('M72,58 Q84,54 96,58 Q96,72 84,72 Q72,72 70,62Z', c) + mirror(P('M72,58 Q84,54 96,58 Q96,72 84,72 Q72,72 70,62Z', c)) + LN('M96,60 H104', 1, 2.5) + `<circle cx="71" cy="58" r="1.6" fill="${c2}"/><circle cx="129" cy="58" r="1.6" fill="${c2}"/>` },
];

// ---------- assemble all bases ----------
const TOPS = [
  T('t-babytee', 'Baby Tee', 180, { sl: 'short', neck: 'crew', len: 152 }, '#F7A8C0', '#FFFFFF', (c, c2) => `<text x="100" y="140" text-anchor="middle" font-size="16" fill="${c2}">♡</text>`),
  T('t-tee', 'Everyday Tee', 150, { sl: 'short', neck: 'crew', len: 172 }, '#FFFFFF', '#F7A8C0'),
  T('t-offshoulder', 'Off-Shoulder Top', 260, { sl: 'offpuff', neck: 'off', len: 160 }, '#FBE59A', '#FFFFFF'),
  T('t-tank', 'Square-Neck Tank', 160, { sl: 'none', neck: 'straps', len: 160 }, '#A9C5A0', '#FFFFFF'),
  T('t-cami', 'Lace Cami', 200, { sl: 'none', neck: 'straps', len: 156 }, '#FFF4E2', '#FFFFFF', (c, c2) => LN('M62,110 Q66,106 70,110 Q74,106 78,110 Q82,106 86,110 Q90,106 94,110 Q98,106 102,110 Q106,106 110,110 Q114,106 118,110 Q122,106 126,110 Q130,106 134,110 Q138,106 140,110', .9, 2.4, c2)),
  T('t-ribbon', 'Ribbon Blouse', 300, { sl: 'puff', neck: 'crew', len: 168 }, '#FFFFFF', '#F7A8C0', (c, c2) => P('M90,112 L100,118 L110,112 L110,124 L100,118 L90,124Z', c2) + P('M98,118 L94,134 L98,132Z M102,118 L106,134 L102,132Z', c2)),
  T('t-milkmaid', 'Milkmaid Blouse', 320, { sl: 'puff', neck: 'square', len: 162 }, '#FFFFFF', '#A9C5A0', (c, c2) => LN('M92,114 L108,124 M108,114 L92,124 M92,126 L108,136 M108,126 L92,136', .9, 2.5, c2)),
  T('t-corset', 'Corset Top', 340, { sl: 'none', neck: 'sweet', len: 162 }, '#F7A8C0', '#FFFFFF', (c, c2) => LN('M76,112 V160 M124,112 V160', .3) + LN('M94,116 L106,124 M106,116 L94,124 M94,128 L106,136 M106,128 L94,136 M94,140 L106,148 M106,140 L94,148', .95, 2, c2)),
  T('t-cardigan', 'Button Cardigan', 340, { sl: 'long', neck: 'vee', len: 172 }, '#CDB8F0', '#FFFFFF', (c, c2) => C(100, 130, 2.6, c2) + C(100, 144, 2.6, c2) + C(100, 158, 2.6, c2) + LN('M36,172 H60 M140,172 H164', .35)),
  T('t-hoodie', 'Oversized Hoodie', 380, { sl: 'long', neck: 'crew', len: 186 }, '#C9CCD1', '#F7A8C0', (c, c2) => P('M70,102 Q100,88 130,102 Q122,110 100,112 Q78,110 70,102Z', shade(c, -.08)) + LN('M94,110 V128 M106,110 V128', 1, 2, c2) + P('M78,156 H122 L118,176 H82Z', shade(c, -.06))),
  T('t-sweater', 'Cable Knit Sweater', 360, { sl: 'long', neck: 'crew', len: 176 }, '#FFF4E2', '#FFFFFF', () => LN('M84,112 Q88,124 84,136 Q80,148 84,160 M100,112 Q104,124 100,136 Q96,148 100,160 M116,112 Q120,124 116,136 Q112,148 116,160', .3)),
  T('t-polo', 'Cropped Polo', 240, { sl: 'short', neck: 'collar', len: 156 }, '#A8D4EE', '#FFFFFF', (c, c2) => C(100, 118, 1.8, c2) + C(100, 126, 1.8, c2)),
  T('t-halter', 'Halter Top', 220, { sl: 'none', neck: 'halter', len: 154 }, '#D9455F', '#FFFFFF'),
  T('t-zip', 'Sporty Zip-Up', 320, { sl: 'long', neck: 'crew', len: 170 }, '#2C3A63', '#FFFFFF', (c, c2) => LN('M100,102 V168', .9, 2, '#fff') + `<path d="M40,104 V176 M44,104 V176 M156,104 V176 M160,104 V176" stroke="${c2}" stroke-width="2"/>`),
  T('t-blazer', 'Cropped Blazer', 460, { sl: 'long', neck: 'vee', len: 176 }, '#2B2328', '#E3C46E', (c, c2) => P('M88,99 L100,124 L92,124 L80,104Z', shade(c, .15)) + mirror(P('M88,99 L100,124 L92,124 L80,104Z', shade(c, .15))) + C(100, 140, 2.6, c2) + C(100, 154, 2.6, c2)),
  T('t-knit', 'Cropped Knit', 260, { sl: 'long', neck: 'crew', len: 150 }, '#A9C5A0', '#FFFFFF', () => LN('M64,144 H136 M36,172 H60 M140,172 H164', .3)),
];

// ---------- PHONES & CASES (held in her hand, viewer's left) ----------
const phone = (c, c2, p, extra = '', w = 28, h = 42, rx = 7) => `<g transform="rotate(-6 34 166)">` + R(34 - w / 2, 142, w, h, rx, c, p) +
  `<rect x="${37 - w / 2}" y="145" width="9" height="16" rx="4.5" fill="#F4F6F1" stroke="#4A3B45" stroke-width="1.4"/>` +
  `<circle cx="${41.5 - w / 2}" cy="149.2" r="2.6" fill="#fff" stroke="#4A3B45" stroke-width=".8"/><circle cx="${41.5 - w / 2}" cy="149.2" r="1.5" fill="#1E1B22"/>` +
  `<circle cx="${41.5 - w / 2}" cy="156.6" r="2.6" fill="#fff" stroke="#4A3B45" stroke-width=".8"/><circle cx="${41.5 - w / 2}" cy="156.6" r="1.5" fill="#1E1B22"/>` +
  `<circle cx="${48 - w / 2}" cy="148.5" r="1" fill="#FFE9A8"/>` + extra + `<ellipse cx="${33 + w / 2}" cy="168" rx="4" ry="5.5" fill="var(--skin)" class="ol" stroke-width="1.8"/></g>`;
const PHONES = [
  { id: 'p-imeow17', name: 'iMeow 17', brand: 'iMeow', price: 4500, c1: '#BCCDB0', c2: '#E3EEDD', patOK: false, draw: (c, c2, p) => phone(c, c2, p) },
  { id: 'p-case-heart', name: 'Heart Phone Case', price: 180, c1: '#F7A8C0', c2: '#FFFFFF', pat: 'hearts', draw: (c, c2, p) => phone(c, c2, p || 'hearts') },
  { id: 'p-case-bow', name: 'Ribbon Charm Case', price: 220, c1: '#FFF4E2', c2: '#F7A8C0', draw: (c, c2, p) => phone(c, '#fff', p, P('M27,176 L33,180 L39,176 L39,184 L33,180 L27,184Z', c2)) },
  { id: 'p-case-puffy', name: 'Puffy Pillow Case', price: 240, c1: '#CDB8F0', c2: '#FFFFFF', draw: (c, c2, p) => phone(c, c2, p, LN('M24,160 H42 M24,170 H42', .25), 26, 42, 10) },
  { id: 'p-case-strap', name: 'Beaded Strap Case', price: 260, c1: '#A9C5A0', c2: '#F7A8C0', draw: (c, c2, p) => phone(c, '#fff', p, `<path d="M42,180 Q52,196 40,206" fill="none" stroke="${c2}" stroke-width="3" stroke-dasharray="1 4" stroke-linecap="round"/>`) },
  { id: 'p-case-glitter', name: 'Clear Glitter Case', price: 200, c1: '#E8F4FF', c2: '#FBE59A', patOK: false, draw: (c, c2) => phone(c, '#fff', '', `<g fill="${c2}"><circle cx="30" cy="168" r="1.4"/><circle cx="37" cy="174" r="1.2"/><circle cx="28" cy="179" r="1.1"/><circle cx="38" cy="162" r="1"/></g>`) },
  { id: 'p-case-cherry', name: 'Cherry Charm Case', price: 210, c1: '#FFFFFF', c2: '#D9455F', pat: 'gingham', draw: (c, c2, p) => phone(c, '#fff', p || 'gingham', `<circle cx="30" cy="190" r="3" fill="${c2}" class="ol" stroke-width="1.5"/><circle cx="36" cy="191" r="3" fill="${c2}" class="ol" stroke-width="1.5"/>`) },
  { id: 'p-case-photo', name: 'Clear Photo Case', price: 250, c1: '#E8F4FF', c2: '#FFFFFF', patOK: false, photoCase: true,
    draw: c => phone('#BCCDB0', '#E3EEDD', '', `<rect x="20" y="142" width="28" height="42" rx="7" fill="${c}" fill-opacity=".3" stroke="#4A3B45" stroke-width="2"/>`),
    drawPhoto: (c, c2, inner) => `<g transform="rotate(-6 34 166)"><rect x="20" y="142" width="28" height="42" rx="7" fill="#BCCDB0" class="ol"/><svg x="22" y="160" width="24" height="22" viewBox="0 0 300 360">${inner}</svg><rect x="20" y="142" width="28" height="42" rx="7" fill="${c}" fill-opacity=".25" stroke="#4A3B45" stroke-width="2.5"/><rect x="23" y="145" width="9" height="15" rx="4.5" fill="#F4F6F1" stroke="#4A3B45" stroke-width="1.4"/><circle cx="27.5" cy="149" r="1.6" fill="#1E1B22"/><circle cx="27.5" cy="156" r="1.6" fill="#1E1B22"/><ellipse cx="47" cy="168" rx="4" ry="5.5" fill="var(--skin)" class="ol" stroke-width="1.8"/></g>` },
  { id: 'p-case-paw', name: 'Kitty Paw Grip Case', price: 230, c1: '#F2CFA2', c2: '#F7A8C0', draw: (c, c2, p) => phone(c, '#fff', p, `<circle cx="33" cy="172" r="5" fill="${c2}" class="ol" stroke-width="1.5"/>`) },
];

// ---------- HOME DECOR (drawn around 0,0 = bottom-center of a room spot) ----------
const tulip = (x, y, c) => `<path d="M${x - 6},${y} Q${x - 7},${y - 12} ${x - 3},${y - 14} L${x},${y - 9} L${x + 3},${y - 14} Q${x + 7},${y - 12} ${x + 6},${y} Q${x},${y + 4} ${x - 6},${y}Z" fill="${c}" class="ol" stroke-width="2"/>`;
const sunfl = (x, y) => `<g transform="translate(${x},${y})">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="0" cy="-8" rx="4" ry="6" fill="#FBD44A" class="ol" stroke-width="1.5" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#7A4E2E" class="ol" stroke-width="1.5"/></g>`;
const rose = (x, y, c) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}" class="ol" stroke-width="2"/><path d="M${x - 3},${y} Q${x},${y - 4} ${x + 3},${y} Q${x},${y + 3} ${x - 1},${y}" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".5"/>`;
const daisy = (x, y) => `<g transform="translate(${x},${y})">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="0" cy="-6" rx="2.6" ry="5" fill="#fff" class="ol" stroke-width="1.2" transform="rotate(${a})"/>`).join('')}<circle r="3.5" fill="#FBD44A"/></g>`;
const stems = LN('M-6,-28 L-2,-8 M0,-34 L0,-8 M7,-28 L2,-8', 1, 2.5, '#6E9A62');
const wrap = c2 => P('M-16,-26 L16,-26 L5,0 L-5,0Z', c2) + LN('M-6,-10 L6,-10', .9, 3, '#F7A8C0');
const bouquet = (f) => (c, c2) => stems + f(c) + wrap(c2);
const DECOR = [
  { id: 'x-macbook', spot: 'desk', name: 'MeowBook Neo', brand: 'iMeow', price: 9000, c1: '#B9CBB0', c2: '#FFFFFF', patOK: false, draw: c => P('M-30,-46 H30 Q33,-46 33,-43 V-8 H-33 V-43 Q-33,-46 -30,-46Z', c) + `<text x="0" y="-21" font-size="12" text-anchor="middle">🐾</text>` + P('M-40,-8 H40 L36,0 H-36Z', shade(c, -.08)) },
  { id: 'x-ipad', spot: 'desk', name: 'iMeow Pad', brand: 'iMeow', price: 5500, c1: '#FBE59A', c2: '#F7A8C0', patOK: false, draw: (c, c2) => P('M-6,-12 H6 L11,0 H-11Z', shade(c, -.15)) + R(-24, -48, 48, 36, 5, c) + `<rect x="-20" y="-44" width="40" height="28" rx="2" fill="${c2}" opacity=".85"/><text x="0" y="-26" font-size="10" text-anchor="middle">🐱</text>` },
  { id: 'x-mug-cat', spot: 'desk', name: 'Kitty Ear Mug', price: 160, c1: '#FFF4E2', c2: '#F7A8C0', draw: (c, c2, p) => `<path d="M13,-20 Q25,-18 22,-8 Q20,-4 13,-6" fill="none" stroke="${INK}" stroke-width="3"/>` + P('M-12,-26 Q-12,-32 -8,-34 L-4,-26Z M12,-26 Q12,-32 8,-34 L4,-26Z', c) + R(-13, -27, 26, 27, 6, c, p) + `<circle cx="-5" cy="-15" r="1.6" fill="${INK}"/><circle cx="5" cy="-15" r="1.6" fill="${INK}"/><ellipse cx="-8" cy="-10" rx="3" ry="1.8" fill="${c2}"/><ellipse cx="8" cy="-10" rx="3" ry="1.8" fill="${c2}"/>` },
  { id: 'x-mug-straw', spot: 'desk', name: 'Strawberry Mug', price: 170, c1: '#E9566E', c2: '#8FBF7A', draw: (c, c2, p) => `<path d="M13,-20 Q25,-18 22,-8 Q20,-4 13,-6" fill="none" stroke="${INK}" stroke-width="3"/>` + P('M-13,-26 H13 V-8 Q13,0 5,0 H-5 Q-13,0 -13,-8Z', c, p) + `<g fill="#FFE9A8"><circle cx="-6" cy="-18" r="1.2"/><circle cx="3" cy="-14" r="1.2"/><circle cx="-2" cy="-7" r="1.2"/><circle cx="7" cy="-20" r="1.2"/></g>` + P('M-10,-26 Q-4,-34 0,-26 Q4,-34 10,-26Z', c2) },
  { id: 'x-mug-boba', spot: 'desk', name: 'Glass Boba Mug', price: 190, c1: '#D9B48F', c2: '#FFFFFF', patOK: false, draw: c => `<rect x="-12" y="-36" width="24" height="36" rx="5" fill="#E8F4FF" opacity=".7" class="ol"/><rect x="-10" y="-26" width="20" height="24" rx="3" fill="${c}"/><g fill="${INK}"><circle cx="-5" cy="-6" r="2.3"/><circle cx="1" cy="-5" r="2.3"/><circle cx="6" cy="-7" r="2.3"/></g><rect x="2" y="-46" width="4" height="22" rx="1.5" fill="#F7A8C0" class="ol" stroke-width="1.5"/>` },
  { id: 'x-bowl-bunny', spot: 'desk', name: 'Bunny Ear Bowl', price: 150, c1: '#FFFFFF', c2: '#F7A8C0', draw: (c, c2, p) => `<ellipse cx="-8" cy="-24" rx="4" ry="9" fill="${c}" class="ol" stroke-width="2"/><ellipse cx="8" cy="-24" rx="4" ry="9" fill="${c}" class="ol" stroke-width="2"/>` + P('M-24,-16 H24 Q22,0 0,0 Q-22,0 -24,-16Z', c, p) + `<circle cx="-5" cy="-9" r="1.5" fill="${INK}"/><circle cx="5" cy="-9" r="1.5" fill="${INK}"/><ellipse cx="0" cy="-6" rx="2" ry="1.4" fill="${c2}"/>` },
  { id: 'x-bowl-ramen', spot: 'desk', name: 'Cloud Ramen Bowl', price: 160, c1: '#A8D4EE', c2: '#FFFFFF', draw: (c, c2, p) => LN('M6,-30 L14,-14 M10,-31 L17,-15', 1, 2, '#8a6a4a') + P('M-24,-16 H24 Q22,0 0,0 Q-22,0 -24,-16Z', c, p) + `<path d="M-14,-10 Q-8,-14 -2,-10 Q4,-14 10,-10" fill="none" stroke="${c2}" stroke-width="2"/>` },
  { id: 'x-plate-set', spot: 'desk', name: 'Scalloped Plate Set', price: 140, c1: '#F7A8C0', c2: '#FFFFFF', draw: (c, c2, p) => `<ellipse cx="0" cy="-5" rx="26" ry="6" fill="${c}" class="ol"/><ellipse cx="0" cy="-11" rx="22" ry="5" fill="${c2}" class="ol"/><ellipse cx="0" cy="-16" rx="18" ry="4.5" fill="${c}" class="ol"/>` },
  { id: 'x-candle', spot: 'desk', name: 'Bubble Candle', price: 120, c1: '#CDB8F0', c2: '#FBE59A', draw: (c, c2) => [-8, 0, 8].map((x, i) => `<circle cx="${x}" cy="${-8 - (i === 1 ? 10 : 0)}" r="8" fill="${c}" class="ol" stroke-width="2"/>`).join('') + `<path d="M0,-28 Q-3,-34 0,-38 Q3,-34 0,-28Z" fill="${c2}" class="ol" stroke-width="1.5"/>` },
  { id: 'x-tulips', spot: 'sill', name: 'Tulip Bouquet', price: 220, c1: '#F7A8C0', c2: '#FFF4E2', draw: bouquet(c => tulip(-7, -28, c) + tulip(0, -34, shade(c, -.1)) + tulip(7, -28, c)) },
  { id: 'x-sunflowers', spot: 'sill', name: 'Sunflower Bouquet', price: 240, c1: '#FBD44A', c2: '#E2C79A', patOK: false, draw: bouquet(() => sunfl(-7, -30) + sunfl(7, -32) + sunfl(0, -40)) },
  { id: 'x-roses', spot: 'sill', name: 'Rose Bouquet', price: 280, c1: '#D9455F', c2: '#FFFFFF', draw: bouquet(c => rose(-7, -30, c) + rose(7, -31, c) + rose(0, -38, shade(c, .15))) },
  { id: 'x-daisies', spot: 'sill', name: 'Daisy Bouquet', price: 180, c1: '#FFFFFF', c2: '#A8D4EE', draw: bouquet(() => daisy(-7, -30) + daisy(7, -31) + daisy(0, -39)) },
  { id: 'x-mixed', spot: 'sill', name: 'Pastel Mixed Bouquet', price: 300, c1: '#CDB8F0', c2: '#FFF4E2', draw: bouquet(c => tulip(-8, -28, c) + daisy(7, -31) + rose(0, -38, '#F7A8C0')) },
  { id: 'x-plushie', spot: 'floor', name: 'Giant Teddy Plushie', price: 650, c1: '#E2C79A', c2: '#F7A8C0', draw: (c, c2) => C(-16, -66, 9, c) + C(16, -66, 9, c) + `<ellipse cx="0" cy="-22" rx="26" ry="24" fill="${c}" class="ol"/>` + C(0, -56, 20, c) + `<ellipse cx="0" cy="-50" rx="8" ry="6" fill="${shade(c, .4)}"/><circle cx="-7" cy="-60" r="2" fill="${INK}"/><circle cx="7" cy="-60" r="2" fill="${INK}"/>` + P('M-8,-38 L0,-34 L8,-38 L8,-30 L0,-34 L-8,-30Z', c2) },
  { id: 'x-cat-tree', spot: 'floor', name: 'Mini Cat Tree', price: 520, c1: '#E2C79A', c2: '#F7A8C0', draw: (c, c2) => R(-4, -70, 8, 70, 3, '#D9B98F') + LN('M-4,-60 H4 M-4,-50 H4 M-4,-40 H4 M-4,-30 H4 M-4,-20 H4', .4) + R(-22, -76, 44, 8, 4, c2) + R(-26, -4, 52, 6, 3, c) },
  { id: 'x-floorlamp', spot: 'floor', name: 'Mushroom Lamp', price: 380, c1: '#F7A8C0', c2: '#FFFFFF', draw: (c, c2) => R(-3, -40, 6, 40, 3, c2) + P('M-20,-40 Q0,-64 20,-40Z', c) + `<g fill="${c2}"><circle cx="-8" cy="-46" r="2.5"/><circle cx="5" cy="-50" r="2"/><circle cx="10" cy="-43" r="1.8"/></g>` },
  { id: 'x-rug-round', spot: 'rug', name: 'Round Fluffy Rug', price: 300, c1: '#F7A8C0', c2: '#FFFFFF', draw: (c, c2, p) => `<ellipse cx="0" cy="0" rx="150" ry="34" fill="${c}" opacity=".75"/>` + (p ? `<ellipse cx="0" cy="0" rx="150" ry="34" fill="url(#pt-${p})"/>` : '') + `<ellipse cx="0" cy="0" rx="130" ry="26" fill="none" stroke="${c2}" stroke-width="3" stroke-dasharray="6 6" opacity=".7"/>` },
  { id: 'x-rug-check', spot: 'rug', name: 'Checkered Rug', price: 320, c1: '#A9C5A0', c2: '#FFFFFF', pat: 'gingham', draw: (c, c2, p) => `<rect x="-140" y="-30" width="280" height="60" rx="18" fill="${c}" opacity=".85"/><rect x="-140" y="-30" width="280" height="60" rx="18" fill="url(#pt-${p || 'gingham'})"/>` },
  { id: 'x-rug-heart', spot: 'rug', name: 'Heart Rug', price: 280, c1: '#F2629A', c2: '#FFFFFF', draw: (c) => `<path d="M0,30 L-70,-6 A26,22 0 0 1 0,-22 A26,22 0 0 1 70,-6Z" fill="${c}" opacity=".7" transform="scale(1.4 .9)"/>` },
  { id: 'x-frame', spot: 'wall', name: 'Couple Photo Frame', price: 200, c1: '#FFFFFF', c2: '#F7A8C0', patOK: false, draw: (c, c2) => R(-30, -24, 60, 46, 4, c2) + `<rect x="-24" y="-18" width="48" height="34" fill="#FDE7EE"/><circle cx="-8" cy="-2" r="7" fill="#8E4226"/><circle cx="-8" cy="1" r="5" fill="#F1C6A6"/><circle cx="8" cy="-3" r="7" fill="#211C1F"/><circle cx="8" cy="1" r="5" fill="#E9BE9C"/><text x="0" y="14" font-size="8" text-anchor="middle">💕</text>` },
  { id: 'x-poster', spot: 'wall', name: 'Retro Heart Poster', price: 150, c1: '#FBE59A', c2: '#D9455F', draw: (c, c2, p) => R(-24, -30, 48, 58, 3, c, p) + `<path d="M0,10 L-12,-2 A6.5,6.5 0 0 1 0,-12 A6.5,6.5 0 0 1 12,-2Z" fill="${c2}"/><text x="0" y="22" font-size="6" text-anchor="middle" font-weight="700">LOVE</text>` },
  { id: 'x-lights', spot: 'wall', name: 'Fairy Lights Garland', price: 180, c1: '#FBE59A', c2: '#F7A8C0', patOK: false, draw: (c, c2) => `<path d="M-40,-20 Q-20,-4 0,-18 Q20,-4 40,-20" fill="none" stroke="#6E9A62" stroke-width="1.5"/>` + [-34, -22, -10, 2, 14, 26, 36].map((x, i) => `<circle cx="${x}" cy="${-14 + (i % 2) * 4}" r="3.5" fill="${i % 2 ? c2 : c}" class="ol" stroke-width="1.2"/>`).join('') },
  { id: 'x-mirror', spot: 'wall', name: 'Wavy Mirror', price: 260, c1: '#A9C5A0', c2: '#FFFFFF', draw: (c) => P('M0,-32 Q14,-32 18,-20 Q26,-8 18,4 Q14,20 0,20 Q-14,20 -18,4 Q-26,-8 -18,-20 Q-14,-32 0,-32Z', c) + `<ellipse cx="0" cy="-6" rx="13" ry="18" fill="#E3F1FB"/><path d="M-6,-16 L4,-22 M-8,-8 L6,-16" stroke="#fff" stroke-width="2"/>` },
];

// ---------- BEAUTY: detailed skincare + makeup products ----------
// kind = which routine step / glam swatch it unlocks
const btl = (c, c2) => R(-10, -40, 20, 40, 6, c) + R(-5, -48, 10, 9, 2, c2);
const pump = (c, c2) => R(-11, -38, 22, 38, 7, c) + R(-3, -46, 6, 8, 1, c2) + R(-3, -50, 12, 4, 2, c2);
const tube = (c, c2) => P('M-11,-42 H11 L8,-6 H-8Z', c) + R(-7, -6, 14, 7, 2, c2);
const jar = (c, c2) => R(-16, -20, 32, 20, 6, c) + R(-17, -28, 34, 9, 4, c2);
const drop = (c, c2) => R(-9, -30, 18, 30, 5, c) + R(-5, -42, 10, 12, 3, c2) + C(0, -46, 5, c2);
const compact = (c, c2) => `<ellipse cx="0" cy="-6" rx="18" ry="7" fill="${c2}" class="ol"/><ellipse cx="0" cy="-12" rx="18" ry="7" fill="${c}" class="ol"/>`;
const wand = (c, c2) => R(-5, -48, 10, 34, 4, c2) + R(-6, -16, 12, 16, 4, c);
const bullet = (c, c2) => P('M-5,-40 L5,-46 V-26 H-5Z', c) + R(-7, -26, 14, 8, 2, '#E3C46E') + R(-7, -18, 14, 18, 3, c2);
const pal = (c, c2) => R(-20, -22, 40, 22, 4, c2) + [-12, -4, 4, 12].map((x, i) => `<rect x="${x - 3.5}" y="-17" width="7" height="12" rx="2" fill="${shade(c, (i - 1.5) * .18)}"/>`).join('');
const pen = (c, c2) => `<g transform="rotate(-20)">${R(-3, -50, 6, 46, 3, c2)}${P('M-3,-4 H3 L0,4Z', c)}</g>`;
const mask = (c, c2) => R(-16, -36, 32, 36, 4, c) + `<circle cx="-6" cy="-22" r="3" fill="${INK}"/><circle cx="6" cy="-22" r="3" fill="${INK}"/><ellipse cx="0" cy="-14" rx="3" ry="2" fill="${c2}"/>`;
const spray = (c, c2) => R(-9, -36, 18, 36, 6, c) + R(-4, -44, 8, 8, 2, c2) + LN('M6,-44 l6,-3 M6,-41 l7,0', .6);
const stick = (c, c2) => R(-7, -38, 14, 38, 5, c) + R(-7, -44, 14, 8, 4, c2);
const B = (id, name, kind, price, c1, c2, shape, brand) => ({ id, name, kind, price, c1, c2, brand, patOK: false, beauty: true, draw: (c, c2_) => shape(c, c2_) });
const BEAUTY = [
  // skincare
  B('k-cleanser', 'Bubble Foam Cleanser', 'cleanser', 280, '#F7A8C0', '#FFFFFF', tube, 'Kitty Glow'),
  B('k-micellar', 'Micellar Cleansing Water', 'cleanser', 300, '#E3F1FB', '#A8D4EE', btl, 'Sage & Petal'),
  B('k-balm', 'Melting Cleansing Balm', 'cleanser', 420, '#FBE59A', '#FFFFFF', jar, 'Meowji'),
  B('k-toner', 'Sakura Hydrating Toner', 'toner', 320, '#FDE0EA', '#F7A8C0', btl, 'Kitty Glow'),
  B('k-exfol', 'Gentle Exfoliating Toner', 'toner', 380, '#E3EEDD', '#A9C5A0', btl, 'Sage & Petal'),
  B('k-essence', 'Rice Water Essence', 'serum', 450, '#FFF4E2', '#E3C46E', btl, 'Meowji'),
  B('k-serum', 'Glass-Skin Glow Serum', 'serum', 520, '#F7C6D9', '#E3C46E', drop, 'Pawsitive'),
  B('k-vitc', 'Vitamin C Bright Serum', 'serum', 560, '#FFD98A', '#FFFFFF', drop, 'Kitty Glow'),
  B('k-eye', 'Cooling Eye Cream', 'eye', 480, '#E3F1FB', '#C9CCD1', tube, 'Pawsitive'),
  B('k-moist', 'Cloud Moisturizer', 'moist', 450, '#FFFFFF', '#F7A8C0', jar, 'Kitty Glow'),
  B('k-gel', 'Aloe Gel Cream', 'moist', 380, '#D9EDE2', '#A9C5A0', jar, 'Sage & Petal'),
  B('k-spf', 'SPF 50+ Sun Milk', 'spf', 420, '#FFF4CF', '#F2A65A', tube, 'Sunny Paws'),
  B('k-sunstick', 'SPF 50 Sun Stick', 'spf', 380, '#FFE6D8', '#FBE59A', stick, 'Sunny Paws'),
  B('k-sleep', 'Overnight Sleeping Mask', 'night', 480, '#CDB8F0', '#FFFFFF', jar, 'Meowji'),
  B('k-sheet', 'Panda Sheet Mask', 'mask', 90, '#FFFFFF', '#F7A8C0', mask, 'Pawsitive'),
  B('k-lipbalm', 'Strawberry Lip Balm', 'lipbalm', 150, '#F7A8C0', '#FFFFFF', stick, 'Kitty Glow'),
  B('k-patch', 'Pimple Patches (Stars)', 'patch', 120, '#FBE59A', '#FFFFFF', compact, 'Sunny Paws'),
  B('k-hairoil', 'Camellia Hair Oil', 'hairoil', 420, '#F2CFA2', '#E3C46E', drop, 'Sage & Petal'),
  B('k-hairmist', 'Silky Hair Mist', 'hairoil', 350, '#FDE7EE', '#FFFFFF', spray, 'Meowji'),
  B('k-lotion', 'Vanilla Body Lotion', 'body', 300, '#FFF4E2', '#A57B5B', pump, 'Kitty Glow'),
  B('k-handcream', 'Peach Hand Cream', 'body', 180, '#FFC9A8', '#FFFFFF', tube, 'Pawsitive'),
  // makeup (each shade adds a new swatch in the Glam Station)
  B('m-cushion', 'Glow Cushion Foundation', 'base', 650, '#F4D2B6', '#F7A8C0', compact, 'Kitty Glow'),
  B('m-concealer', 'Soft-Blur Concealer', 'base', 380, '#F1C6A6', '#FFFFFF', wand, 'Meowji'),
  B('m-powder', 'Setting Powder', 'base', 420, '#FBEDE0', '#2B2328', compact, 'Pawsitive'),
  B('m-blush', 'Cheek Blush', 'blush', 380, '#F9A3B8', '#FFFFFF', compact, 'Kitty Glow'),
  B('m-tint', 'Cheek & Lip Tint', 'lip', 320, '#E7798F', '#FFFFFF', wand, 'Meowji'),
  B('m-gloss', 'Jelly Lip Gloss', 'lip', 300, '#F29BAE', '#FFFFFF', wand, 'Pawsitive'),
  B('m-lipstick', 'Velvet Lipstick', 'lip', 420, '#D9455F', '#2B2328', bullet, 'Chat Noir Beauté'),
  B('m-palette', 'Mini Eyeshadow Palette', 'shadow', 520, '#E9B3C6', '#FFF4E2', pal, 'Kitty Glow'),
  B('m-liner', 'Waterproof Eyeliner', 'liner', 280, '#2B2328', '#F7A8C0', pen, 'Meowji'),
  B('m-mascara', 'Curl-Lock Mascara', 'liner', 320, '#2B2328', '#A9C5A0', wand, 'Pawsitive'),
  B('m-brow', 'Brow Pencil', 'brow', 250, '#6B3F2A', '#FFFFFF', pen, 'Sage & Petal'),
  B('m-highlight', 'Dewy Highlighter', 'glow', 450, '#FFF4CF', '#F7A8C0', compact, 'Kitty Glow'),
  B('m-spray', 'Setting Spray', 'base', 380, '#E3F1FB', '#FFFFFF', spray, 'Meowji'),
  B('m-blender', 'Beauty Blender Sponge', 'tool', 150, '#F2629A', '#FFFFFF', (c) => `<ellipse cx="0" cy="-16" rx="12" ry="16" fill="${c}" class="ol"/>`, 'Pawsitive'),
];
const SKIN_KINDS = { cleanser: 'Cleanser', toner: 'Toner', serum: 'Serum / Essence', eye: 'Eye cream', moist: 'Moisturizer', spf: 'Sunscreen', night: 'Sleeping mask', mask: 'Sheet mask', lipbalm: 'Lip balm', patch: 'Pimple patch', hairoil: 'Hair oil', body: 'Body care' };

// ---------- SNACKS & TREATS (eaten from the pantry) ----------
const SNACKS = [
  { id: 'n-gummybear', name: 'Rainbow Gummy Bears', e: '🍬', price: 60, line: 'chewy & cute!' },
  { id: 'n-peachring', name: 'Peach Ring Gummies', e: '🍑', price: 60, line: 'sweet & sour~' },
  { id: 'n-sourworm', name: 'Sour Gummy Worms', e: '🪱', price: 65, line: 'SOUR!! 😖 ...again pls' },
  { id: 'n-cola', name: 'Cola Bottle Gummies', e: '🥤', price: 60, line: 'fizzy gummy goodness' },
  { id: 'n-grapegummy', name: 'Grape Jelly Gummies', e: '🍇', price: 70, line: 'so squishy!' },
  { id: 'n-bawang', name: 'Bawang Bae Cheese Corn', e: '🌽', price: 40, line: 'crunchy cheesy garlic 🧀' },
  { id: 'n-bawang2', name: 'Bawang Bae Garlic Corn', e: '🧄', price: 40, line: 'garlicky crunch!' },
  { id: 'n-gum', name: 'Double Minty Gum', e: '🌿', price: 30, line: 'fresh breath! Lyan approves 😘' },
  { id: 'n-gum2', name: 'Double Minty Spearmint', e: '🍃', price: 30, line: 'minty fresh ✨' },
  { id: 'n-chicken', name: 'Jollypaws Crispy Joy', e: '🍗', price: 120, line: 'crispylicious!' },
  { id: 'n-spag', name: 'Jollypaws Sweet Spaghetti', e: '🍝', price: 90, line: 'sweet & cheesy!' },
  { id: 'n-fries', name: "Meowdonald's Fries", e: '🍟', price: 70, line: 'salty perfection' },
  { id: 'n-sundae', name: "Meowdonald's Sundae", e: '🍦', price: 50, line: 'brain freeze 🥶' },
  { id: 'n-boba', name: 'KoKo Pearl Milk Tea', e: '🧋', price: 110, line: 'extra pearls 💕' },
  { id: 'n-trafo', name: 'Trafo Pasta (truffle)', e: '🍝', price: 260, line: 'HER FAVE ✨✨' },
  { id: 'n-longganisa', name: 'Longganisa Breakfast', e: '🍳', price: 110, line: 'sarap!' },
  { id: 'n-mochi', name: 'Strawberry Mochi', e: '🍡', price: 80, line: 'mochi mochi~' },
  { id: 'n-ube', name: 'Ube Ice Cream', e: '🍨', price: 90, line: 'purple yum 💜' },
  { id: 'n-chocopie', name: 'Choco Pie', e: '🍫', price: 45, line: 'classic!' },
  { id: 'n-coffee', name: 'Iced Spanish Latte', e: '☕', price: 140, line: 'caffeine boost ⚡' },
  { id: 'n-strawberry', name: 'Fresh Strawberries', e: '🍓', price: 100, line: 'juicy!' },
];

const BASES = [...TOPS,
  ...BOTTOMS.map(b => ({ ...b, cat: 'bottom' })),
  ...DRESSES.map(b => ({ ...b, cat: 'dress' })),
  ...SHOES.map(b => ({ ...b, cat: 'shoes' })),
  ...BAGS.map(b => ({ ...b, cat: 'bag' })),
  ...HEAD.map(b => ({ ...b, cat: 'head' })),
  ...NECK.map(b => ({ ...b, cat: 'neck' })),
  ...FACE.map(b => ({ ...b, cat: 'face' })),
  ...PHONES.map(b => ({ ...b, cat: 'phone' })),
  ...DECOR.map(b => ({ ...b, cat: 'decor' })),
  ...BEAUTY.map(b => ({ ...b, cat: 'beauty' })),
].map(b => ({ patOK: true, ...b }));
const BASE = Object.fromEntries(BASES.map(b => [b.id, b]));

const CATS = [
  ['top', 'Tops', '👚'], ['bottom', 'Bottoms', '👖'], ['dress', 'Dresses', '👗'], ['shoes', 'Shoes', '👠'],
  ['bag', 'Bags', '👜'], ['head', 'Hair acc', '🎀'], ['neck', 'Jewelry', '📿'], ['face', 'Eyewear', '🕶️'], ['phone', 'Phone', '📱'],
];
const SHOP_CATS = [...CATS, ['beauty', 'Beauty', '🧴'], ['decor', 'Home', '🏠'], ['snack', 'Snacks', '🍬']];
// viewBox used for item thumbnails
const VB = { top: '24 86 152 104', bottom: '36 148 128 132', dress: '22 82 156 204', shoes: '48 222 104 68', bag: '126 118 74 104', head: '34 -6 132 70', neck: '72 86 56 42', face: '62 46 76 34', phone: '10 136 50 56', beauty: '-30 -56 60 60' };
const DECOR_VB = { desk: '-44 -62 88 66', sill: '-30 -52 60 56', floor: '-40 -86 80 90', rug: '-155 -40 310 80', wall: '-42 -36 84 64' };
const GHOST = { head: 1, neck: 1, face: 1, shoes: 1 };

// ---------- catalog: every base in several colorways & prints ----------
// The whole store holds exactly 627 things (her number 💕): CATALOG + SNACKS.
const ITEM_TOTAL = 627;
function hashStr(s) { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
const CATALOG = [];
const SHADES = { lip: LIP_COLORS, blush: BLUSH_COLORS, shadow: ['#E9B3C6', '#C9B3EE', '#F2C9A0', '#B5D6C4', '#A8C6E8', '#E3C46E', '#C08A7A', '#D9455F'], base: SKIN_TONES, brow: ['#6B3F2A', '#2A1E1C', '#8E4226', '#A57B5B'], glow: ['#FFF4CF', '#F7D6E0', '#E8DFFF'] };
function variants(b) {
  if (b.luxe) return 3;
  if (b.id === 'x-macbook' || b.id === 'x-ipad' || b.id === 'p-imeow17') return 4;
  if (b.beauty) return SHADES[b.kind] ? 5 : 2;
  return 6;
}
function addVariant(b, k) {
  const h = hashStr(b.id);
  let c1 = b.c1, c2 = b.c2, pat = b.pat || '';
  if (k > 0) {
    const pool = b.beauty && SHADES[b.kind] ? SHADES[b.kind].map(c => ['Shade', c]) : COLORS;
    c1 = pool[(h + k * 7) % pool.length][1];
    if (c1.toLowerCase() === b.c1.toLowerCase()) c1 = pool[(h + k * 7 + 3) % pool.length][1];
    pat = (b.patOK && !b.beauty && (k % 6 === 3 || k % 6 === 5)) ? PATTERNS[(h + k) % PATTERNS.length] : (k === 1 ? (b.pat || '') : '');
  }
  let cname = (COLORS.find(x => x[1].toLowerCase() === c1.toLowerCase()) || ['Signature'])[0];
  if (b.beauty) cname = k ? ['', 'Rosy', 'Peachy', 'Berry', 'Mauve', 'Coral', 'Honey', 'Cocoa'][k % 8] : 'Signature';
  const price = Math.round(b.price * (pat ? 1.15 : 1) * (k ? 1 + (k % 3) * .05 : 1) / 10) * 10;
  CATALOG.push({ id: b.id + '#' + k, b: b.id, c1, c2, p: pat, price, name: `${pat ? PATTERN_NAMES[pat] + ' ' : ''}${b.name}`, color: cname });
}
BASES.forEach(b => { for (let k = 0; k < variants(b); k++) addVariant(b, k); });
// top up / trim so the shop has exactly ITEM_TOTAL items
(() => {
  const target = ITEM_TOTAL - SNACKS.length;
  const pool = BASES.filter(b => !b.luxe && !b.beauty && b.cat !== 'decor' && b.cat !== 'phone');
  let i = 0, k = 6;
  while (CATALOG.length < target) { addVariant(pool[i % pool.length], k); i++; if (i % pool.length === 0) k++; }
  while (CATALOG.length > target) { const j = CATALOG.map(c => c.id.endsWith('#5')).lastIndexOf(true); CATALOG.splice(j >= 0 ? j : CATALOG.length - 1, 1); }
})();

// ---------- HAIR STYLES ----------
// each returns { back, front } drawn with color h
const HAIR = {
  sleek: { name: 'Sleek Side Part', back: h => P('M50,60 Q46,22 100,22 Q154,22 150,60 L154,172 Q152,180 142,178 L58,178 Q48,180 46,172Z', h),
    front: h => P('M100,16 Q150,16 148,64 L150,166 Q148,178 140,188 Q134,178 130,166 L132,78 Q130,48 108,36 L88,27 Q70,38 68,74 L70,166 Q66,178 60,188 Q52,178 50,166 L52,64 Q50,16 100,16Z', h) +
      LN('M51,138 Q58,146 66,140 Q68,136 70,134 M149,138 Q142,146 134,140 Q132,136 130,134', .5) +
      P('M88,20 Q62,26 57,66 Q53,96 60,112 Q64,120 72,118 Q64,96 68,74 Q70,40 88,27Z', h) + P('M88,20 Q140,18 144,68 Q148,96 140,112 Q136,120 128,118 Q136,96 132,78 Q130,48 108,36 L88,27Z', h) +
      LN('M88,17 L88,27', .7) + LN('M96,22 Q124,22 136,44 M58,124 V160 M142,124 V160', .3, 2.6, '#fff') },
  middle: { name: 'Long Middle Part', back: h => P('M50,60 Q46,22 100,22 Q154,22 150,60 L154,176 H46Z', h),
    front: h => P('M100,18 Q150,16 148,64 L150,172 Q148,180 138,180 L130,172 L132,74 Q128,40 100,26 Q72,40 68,74 L70,172 L62,180 Q52,180 50,172 L52,64 Q50,16 100,18Z', h) + LN('M100,18 V26', .6) + LN('M60,90 V160 M140,90 V160', .3, 2.6, '#fff') },
  curtain: { name: 'Curtain Bangs', back: h => P('M50,60 Q46,22 100,22 Q154,22 150,60 L154,170 H46Z', h),
    front: h => P('M100,16 Q150,16 148,64 L150,168 L132,170 L132,76 Q130,52 112,44 Q104,48 100,38 Q96,48 88,44 Q70,52 68,76 L68,170 L50,168 L52,64 Q50,16 100,16Z', h) + LN('M64,40 Q80,26 96,24', .3, 2.6, '#fff') },
  bangs: { name: 'Full Bangs', back: h => P('M50,60 Q46,22 100,22 Q154,22 150,60 L154,170 H46Z', h),
    front: h => P('M54,66 Q50,14 100,14 Q150,14 146,66 L150,170 L132,172 L134,70 Q134,56 126,54 Q118,48 110,54 Q100,48 90,54 Q82,48 74,54 Q66,56 66,70 L68,172 L50,170Z', h) + LN('M70,28 Q86,20 100,20', .3, 2.6, '#fff') },
  bob: { name: 'Blunt Bob', back: h => P('M48,60 Q46,20 100,20 Q154,20 152,60 L154,110 Q140,118 100,116 Q60,118 46,110Z', h),
    front: h => P('M100,16 Q150,16 148,60 L152,108 Q146,116 136,112 L134,70 Q126,40 100,30 Q74,40 66,70 L64,112 Q54,116 48,108 L52,60 Q50,16 100,16Z', h) + LN('M100,16 V30', .5) },
  wolf: { name: 'Wolf Cut', back: h => P('M48,60 Q46,20 100,20 Q154,20 152,60 L156,140 Q144,132 140,148 Q128,138 120,150 L80,150 Q72,138 60,148 Q56,132 44,140Z', h),
    front: h => P('M100,14 Q152,14 150,62 L154,128 Q144,120 138,132 L134,70 Q128,48 110,42 Q104,48 100,40 Q96,48 90,42 Q72,48 66,70 L62,132 Q56,120 46,128 L50,62 Q48,14 100,14Z', h) },
  waves: { name: 'Mermaid Waves', back: h => P('M50,60 Q46,22 100,22 Q154,22 150,60 Q162,90 150,120 Q162,150 150,182 Q100,192 50,182 Q38,150 50,120 Q38,90 50,60Z', h),
    front: h => P('M100,16 Q150,16 148,62 Q158,90 146,116 Q158,146 144,178 L130,170 Q140,146 132,118 Q140,92 132,72 Q128,40 100,28 Q72,40 68,72 Q60,92 68,118 Q60,146 70,170 L56,178 Q42,146 54,116 Q42,90 52,62 Q50,16 100,16Z', h) + LN('M100,16 V28', .5) },
  pony: { name: 'High Ponytail', back: h => P('M126,18 Q172,22 166,80 Q162,124 150,146 Q140,112 146,80 Q148,48 124,34Z', h),
    front: h => P('M56,64 Q50,16 100,16 Q150,16 144,64 Q140,40 100,34 Q60,40 56,64Z', h) + C(130, 24, 7, shade(h, -.25)) + LN('M70,30 Q86,20 100,20', .3, 2.6, '#fff') },
  buns: { name: 'Space Buns', back: () => '',
    front: h => C(60, 22, 18, h) + C(140, 22, 18, h) + LN('M52,16 Q60,10 68,16 M132,16 Q140,10 148,16', .35) + P('M56,62 Q50,16 100,16 Q150,16 144,62 Q136,38 100,30 Q64,38 56,62Z', h) + LN('M100,16 V30', .5) },
  halfup: { name: 'Half-Up Half-Down', back: h => P('M50,60 Q46,22 100,22 Q154,22 150,60 L154,170 H46Z', h),
    front: h => C(100, 10, 12, h) + P('M100,18 Q150,16 148,64 L150,170 L132,172 L132,74 Q128,40 100,30 Q72,40 68,74 L68,172 L50,170 L52,64 Q50,16 100,18Z', h) + LN('M80,22 Q100,14 120,22', .4) },
  braids: { name: 'Pigtail Braids', back: () => '',
    front: h => [52, 148].map(x => [0, 1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="${x}" cy="${78 + i * 14}" rx="10" ry="8.5" fill="${h}" class="ol"/>`).join('') + `<circle cx="${x}" cy="${78 + 7 * 14 - 4}" r="5" fill="#F7A8C0" class="ol"/>`).join('') +
      P('M56,64 Q50,16 100,16 Q150,16 144,64 Q138,40 100,30 Q62,40 56,64Z', h) + LN('M100,16 V30', .5) },
};
const HAIR_IDS = Object.keys(HAIR);

// ---------- avatar ----------
function body(skin) {
  return `<g fill="${skin}" class="ol">
    <rect x="36" y="102" width="24" height="78" rx="11"/><rect x="140" y="102" width="24" height="78" rx="11"/>
    <rect x="66" y="178" width="32" height="90" rx="8"/><rect x="102" y="178" width="32" height="90" rx="8"/>
    <rect x="62" y="100" width="76" height="86" rx="12"/></g>
    <rect x="90" y="90" width="20" height="16" fill="${skin}"/>
    <rect x="58" y="22" width="84" height="78" rx="24" fill="${skin}" class="ol"/>`;
}
function face(L, ex = 'smile') {
  const br = shade(L.hairColor, -.3);
  let s = '';
  if (L.shadow) s += `<ellipse cx="84" cy="55" rx="10" ry="6" fill="${L.shadow}" opacity=".85"/><ellipse cx="116" cy="55" rx="10" ry="6" fill="${L.shadow}" opacity=".85"/>`;
  s += `<path d="M77,50 Q84,46 91,50 M109,50 Q116,46 123,50" fill="none" stroke="${br}" stroke-width="2.6" stroke-linecap="round"/>`;
  const open = x => `<ellipse cx="${x}" cy="63" rx="6" ry="8" fill="#3A2E39"/><circle cx="${x + 2}" cy="60" r="2.3" fill="#fff"/><circle cx="${x - 2}" cy="66" r="1.1" fill="#fff"/>`;
  const shut = x => `<path d="M${x - 7},64 Q${x},56 ${x + 7},64" fill="none" stroke="#3A2E39" stroke-width="3" stroke-linecap="round"/>`;
  s += (ex === 'happy' ? shut(84) : open(84)) + (ex === 'happy' || ex === 'wink' ? shut(116) : open(116));
  if (L.liner) s += `<path d="M90,58 L97,53 L91,62Z M110,58 L103,53 L109,62Z" fill="#2B2328"/>`;
  s += `<ellipse cx="74" cy="78" rx="8" ry="4.5" fill="${L.blush}" opacity="${L.blushAmt}"/><ellipse cx="126" cy="78" rx="8" ry="4.5" fill="${L.blush}" opacity="${L.blushAmt}"/>`;
  if (ex === 'kiss') s += `<ellipse cx="100" cy="83" rx="3.6" ry="3.2" fill="${L.lip}"/><text x="110" y="84" font-size="9">💋</text>`;
  else if (ex === 'grin') s += `<path d="M91,79 Q100,92 109,79Z" fill="#fff" stroke="${L.lip}" stroke-width="2.4" stroke-linejoin="round"/>`;
  else s += `<path d="M93,80 Q100,89 107,80 Q100,83 93,80Z" fill="${L.lip}"/>`;
  if (ex === 'blep') s += `<path d="M98,84 Q98,92 102,92 Q106,92 106,84Z" fill="#F27E95" stroke="#3A2E39" stroke-width="1.4"/>`;
  return s;
}
const BASIC_TOP = `<rect x="62" y="106" width="76" height="52" rx="10" fill="#FFF4E2" class="ol"/>`;
const BASIC_BOTTOM = `<path d="M62,156 H138 L140,190 H104 L100,178 L96,190 H60Z" fill="#FFF4E2" class="ol"/>`;

function itemSVG(it) {
  if (!it) return ''; const b = BASE[it.b]; if (!b) return '';
  if (b.photoCase && it.photo && window.photoInner) { const inner = window.photoInner(it.photo); if (inner) return b.drawPhoto(it.c1, it.c2, inner); }
  return b.draw(it.c1, it.c2, it.p);
}

// eq: { top, bottom, dress, shoes, bag, head, neck, face } -> owned item objects
function avatarInner(eq, L, opt = {}) {
  let hc = L.hairColor;
  const wet = opt.wet;
  if (wet) hc = shade(hc, -(0.45 * (opt.wetAmt ?? 1)));
  const hs = HAIR[L.hair] || HAIR.sleek;
  let s = hs.back(hc) + body(L.skin);
  s += itemSVG(eq.shoes);
  if (eq.dress) s += itemSVG(eq.dress);
  else { s += eq.bottom ? itemSVG(eq.bottom) : BASIC_BOTTOM; s += eq.top ? itemSVG(eq.top) : BASIC_TOP; }
  s += itemSVG(eq.neck) + itemSVG(eq.bag) + face(L, opt.expr) + itemSVG(eq.face) + hs.front(hc) + itemSVG(eq.head) + itemSVG(eq.phone);
  if (opt.glow) s += `<g opacity=".95"><text x="58" y="50" font-size="11">✨</text><text x="134" y="92" font-size="9">✨</text></g><ellipse cx="76" cy="72" rx="5" ry="2.5" fill="#fff" opacity=".55"/><ellipse cx="124" cy="72" rx="5" ry="2.5" fill="#fff" opacity=".55"/>`;
  if (opt.prop) s += `<text x="${{peace:150,heart:84,wave:164,flower:150}[opt.prop]}" y="${{peace:78,heart:188,wave:112,flower:180}[opt.prop]}" font-size="30">${{peace:'✌️',heart:'🫶',wave:'👋',flower:'💐'}[opt.prop]}</text>`;
  if (wet && (opt.wetAmt ?? 1) > .15) s += `<g fill="#8EC9F0" class="ol" stroke-width="1.5"><path d="M58,128 q-4,7 0,9 q4,-2 0,-9Z"/><path d="M142,150 q-4,7 0,9 q4,-2 0,-9Z"/><path d="M66,170 q-4,7 0,9 q4,-2 0,-9Z"/></g>`;
  return s;
}
function avatarSVG(eq, L, opt = {}) {
  return `<svg viewBox="${opt.vb || '0 -10 200 300'}" class="${opt.cls || 'av'}" style="--skin:${L.skin}">${avatarInner(eq, L, opt)}</svg>`;
}
function thumbSVG(it, skin = '#F1C6A6') {
  const b = BASE[it.b];
  const ghost = GHOST[b.cat] ? `<g opacity=".16">${body('#C9B8B0')}</g>` : '';
  return `<svg viewBox="${b.vb || (b.cat === 'decor' ? DECOR_VB[b.spot] : VB[b.cat])}" style="--skin:${skin}">${ghost}${b.draw(it.c1, it.c2, it.p)}</svg>`;
}
