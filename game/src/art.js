// Flat SVG illustration for every object kind and scene backdrop.
// Each object is drawn centred on (0,0) inside a <g> the renderer places,
// so a lie (shift / grow / flip / recolour) is just a transform or a fill.

const ink = 'rgba(20,12,28,.35)';

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * f)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * f)));
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * f)));
  return `rgb(${r},${g},${b})`;
}

export function drawBackdrop(scene) {
  const [skyA, skyB] = scene.sky;
  let mid = '';
  const sil = 'rgba(10,8,24,.45)';
  if (scene.backdrop === 'wheel') {
    mid = `<g stroke="${sil}" stroke-width="5" fill="none"><circle cx="492" cy="150" r="86"/><circle cx="492" cy="150" r="10" fill="${sil}"/>${[0, 45, 90, 135].map((a) => `<line x1="${492 - 86 * Math.cos(a * Math.PI / 180)}" y1="${150 - 86 * Math.sin(a * Math.PI / 180)}" x2="${492 + 86 * Math.cos(a * Math.PI / 180)}" y2="${150 + 86 * Math.sin(a * Math.PI / 180)}"/>`).join('')}</g>${[0, 60, 120, 180, 240, 300].map((a) => `<rect x="${492 + 86 * Math.cos(a * Math.PI / 180) - 11}" y="${150 + 86 * Math.sin(a * Math.PI / 180) - 8}" width="22" height="17" rx="5" fill="${scene.accent}" opacity=".8"/>`).join('')}`;
  } else if (scene.backdrop === 'train' || scene.backdrop === 'bus') {
    mid = `<rect x="18" y="196" width="564" height="86" rx="14" fill="${sil}"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${42 + i * 62}" y="214" width="42" height="34" rx="6" fill="#ffe9b0" opacity="${i % 3 ? .85 : .35}"/>`).join('')}<rect x="18" y="258" width="564" height="9" fill="${scene.accent}" opacity=".8"/>`;
  } else if (scene.backdrop === 'sea') {
    mid = `<rect x="0" y="196" width="600" height="66" fill="rgba(20,80,110,.55)"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 52} ${216 + (i % 3) * 14} q13 -8 26 0 q13 8 26 0" stroke="#bfe8ff" stroke-width="3" fill="none" opacity=".7"/>`).join('')}<path d="M70 196 l26 -34 l4 34 z M104 196 l-4 -26 l22 26z" fill="${sil}"/><rect x="58" y="194" width="76" height="10" rx="5" fill="${sil}"/>`;
  } else if (scene.backdrop === 'hills' || scene.backdrop === 'park') {
    mid = `<path d="M0 262 Q140 176 300 238 T600 224 V300 H0Z" fill="rgba(16,52,38,.6)"/><path d="M0 292 Q200 226 400 272 T600 262 V330 H0Z" fill="rgba(12,40,30,.65)"/>${[70, 210, 470].map((x) => `<rect x="${x}" y="196" width="10" height="62" fill="${sil}"/><circle cx="${x + 5}" cy="178" r="42" fill="rgba(18,64,44,.75)"/><circle cx="${x - 26}" cy="198" r="28" fill="rgba(18,64,44,.75)"/><circle cx="${x + 36}" cy="198" r="28" fill="rgba(18,64,44,.75)"/>`).join('')}`;
  } else if (scene.backdrop === 'roofs') {
    mid = Array.from({ length: 8 }, (_, i) => { const h = 70 + ((i * 53) % 90); return `<rect x="${i * 76 - 6}" y="${292 - h}" width="66" height="${h}" fill="${sil}"/>${Array.from({ length: 6 }, (_, j) => `<rect x="${i * 76 + 6 + (j % 3) * 19}" y="${306 - h + Math.floor(j / 3) * 26}" width="11" height="14" fill="#ffe9b0" opacity="${(i + j) % 3 ? .9 : .25}"/>`).join('')}`; }).join('');
  } else if (scene.backdrop === 'shelves') {
    mid = `<rect x="14" y="188" width="572" height="112" fill="rgba(24,16,12,.5)"/>${[238, 292].map((y) => `<rect x="14" y="${y}" width="572" height="8" fill="rgba(0,0,0,.4)"/>`).join('')}`;
  } else { // stalls
    mid = [26, 216, 406].map((x, i) => `<path d="M${x} 236 L${x + 84} 196 L${x + 168} 236 Z" fill="${i % 2 ? scene.accent : '#ef476f'}" opacity=".75"/><rect x="${x + 8}" y="236" width="152" height="58" fill="${sil}"/>`).join('');
  }
  return `
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${skyA}"/><stop offset="1" stop-color="${skyB}"/>
  </linearGradient></defs>
  <rect width="600" height="460" fill="url(#sky)"/>
  ${mid}
  <rect y="348" width="600" height="112" fill="${scene.ground}"/>
  <rect y="348" width="600" height="6" fill="${scene.accent}" opacity=".55"/>
  <path d="M0 84 Q300 138 600 84" stroke="rgba(0,0,0,.5)" stroke-width="3" fill="none"/>
  ${[262, 322].map((y) => `<rect x="18" y="${y + 26}" width="564" height="9" rx="4" fill="rgba(0,0,0,.38)"/><rect x="18" y="${y + 26}" width="564" height="3" rx="2" fill="${scene.accent}" opacity=".5"/>`).join('')}`;
}

export function drawItem(it) {
  const c = it.c, d = shade(c.startsWith('#') ? c : '#888888', 0.72), l = shade(c.startsWith('#') ? c : '#888888', 1.22);
  switch (it.kind) {
    case 'star': return `<path d="M0 -9 L2.6 -2.6 L9 -2.6 L4 1.6 L5.8 8 L0 4.4 L-5.8 8 L-4 1.6 L-9 -2.6 L-2.6 -2.6Z" fill="${c}"/>`;
    case 'moon': return `<path d="M14 -20 A23 23 0 1 0 14 20 A18 18 0 1 1 14 -20Z" fill="${c}"/><circle cx="-8" cy="-6" r="3" fill="rgba(0,0,0,.12)"/>`;
    case 'lantern': return `<line x1="0" y1="-26" x2="0" y2="-15" stroke="${ink}" stroke-width="3"/><ellipse rx="16" ry="19" fill="${c}"/><ellipse rx="8" ry="19" fill="${l}" opacity=".65"/><rect x="-7" y="-21" width="14" height="6" rx="2" fill="#3a2c1e"/><rect x="-7" y="15" width="14" height="6" rx="2" fill="#3a2c1e"/><line x1="0" y1="21" x2="0" y2="30" stroke="${c}" stroke-width="3"/>`;
    case 'bulb': return `<line x1="0" y1="-24" x2="0" y2="-12" stroke="${ink}" stroke-width="3"/><circle cy="2" r="14" fill="${c}"/><circle cx="-5" cy="-3" r="5" fill="#fff" opacity=".75"/><rect x="-5" y="-16" width="10" height="7" rx="2" fill="#3a2c1e"/>`;
    case 'lamp': return `<line x1="0" y1="-26" x2="0" y2="-14" stroke="${ink}" stroke-width="3"/><path d="M-18 4 L0 -16 L18 4Z" fill="${d}"/><circle cy="9" r="9" fill="${c}"/><circle cy="9" r="15" fill="${c}" opacity=".25"/>`;
    case 'flag': return `<line x1="-14" y1="-24" x2="-14" y2="24" stroke="#e8e0cc" stroke-width="3"/><path d="M-14 -24 Q4 -30 20 -20 Q4 -12 -14 -16Z" fill="${c}"/><circle cx="2" cy="-20" r="3.4" fill="#fff" opacity=".85"/>`;
    case 'kite': return `<path d="M0 -24 L17 0 L0 28 L-17 0Z" fill="${c}"/><path d="M0 -24 L17 0 L0 0Z" fill="${l}"/><path d="M0 28 q-8 12 3 20" stroke="#e8e0cc" stroke-width="2.4" fill="none"/><path d="M-4 40 l9 3 l-7 6z" fill="${it.c2}"/>`;
    case 'sign': {
      const w = Math.max(92, it.text.length * 12.6);
      return `<rect x="${-w / 2}" y="-21" width="${w}" height="42" rx="9" fill="${c}" stroke="${ink}" stroke-width="2.4"/><rect x="${-w / 2 + 5}" y="-16" width="${w - 10}" height="32" rx="6" fill="none" stroke="rgba(30,18,40,.35)" stroke-width="1.6"/><text text-anchor="middle" dy="6" font-family="Georgia,serif" font-weight="bold" font-size="${it.text.length > 14 ? 14.5 : 17}" fill="#2a1c33">${it.text}</text>`;
    }
    case 'jar': return `<rect x="-14" y="-18" width="28" height="40" rx="7" fill="${c}"/><rect x="-14" y="-4" width="28" height="13" fill="#fff8e7" opacity=".9"/><circle cx="0" cy="2" r="4.4" fill="${d}"/><rect x="-11" y="-25" width="22" height="8" rx="3" fill="${d}"/>`;
    case 'fruit': return `<path d="M-24 6 Q0 30 24 6 L19 22 Q0 30 -19 22Z" fill="#8a5a33"/>${[[-13, -2], [0, -9], [13, -2], [-6, 5], [7, 5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9.5" fill="${c}"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#fff" opacity=".5"/>`).join('')}<path d="M0 -18 q6 -8 13 -6 q-3 8 -13 6" fill="#2e9e5b"/>`;
    case 'cup': return `<path d="M-13 -14 h26 l-4 34 h-18Z" fill="${c}"/><path d="M-13 -14 h26 l-1.4 11 h-23Z" fill="#fff8e7"/><line x1="6" y1="-26" x2="11" y2="-12" stroke="${it.c2}" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="6" r="5" fill="#fff" opacity=".8"/>`;
    case 'bottle': return `<path d="M-6 -26 h12 v10 q9 5 9 16 v16 q0 7 -7 7 h-16 q-7 0 -7 -7 v-16 q0 -11 9 -16Z" fill="${c}"/><rect x="-15" y="-2" width="30" height="15" fill="#fff8e7" opacity=".92"/><circle cx="0" cy="5" r="4.6" fill="${d}"/><rect x="-7" y="-31" width="14" height="6" rx="2" fill="${d}"/>`;
    case 'cake': return `<rect x="-22" y="-2" width="44" height="22" rx="5" fill="${c}"/><rect x="-22" y="-2" width="44" height="8" fill="#fff3f8"/><rect x="-15" y="-18" width="30" height="17" rx="5" fill="${l}"/><circle cx="0" cy="-23" r="6" fill="#d90429"/><path d="M0 -28 q5 -6 10 -5" stroke="#2e9e5b" stroke-width="2.6" fill="none"/>`;
    case 'toy': return `<circle cy="2" r="17" fill="${c}"/><path d="M-17 2 a17 17 0 0 1 34 0Z" fill="${it.c2}"/><circle cx="-6" cy="-6" r="4" fill="#fff" opacity=".65"/><path d="M-14 14 q14 9 28 0" stroke="${ink}" stroke-width="2.4" fill="none"/>`;
    case 'kettle': return `<path d="M-17 20 q-4 -30 17 -30 q21 0 17 30Z" fill="${c}"/><path d="M15 -4 l17 -12 l3 7 l-15 11Z" fill="${d}"/><path d="M-14 -8 q-14 4 -10 18" stroke="${d}" stroke-width="5" fill="none"/><rect x="-8" y="-19" width="16" height="7" rx="3" fill="${d}"/>`;
    case 'book': return `<rect x="-15" y="-22" width="30" height="44" rx="3" fill="${c}"/><rect x="-15" y="-22" width="7" height="44" fill="${d}"/><rect x="-3" y="-14" width="13" height="4" fill="#fff8e7"/><rect x="-3" y="-6" width="13" height="4" fill="#fff8e7" opacity=".7"/><circle cx="4" cy="9" r="5.4" fill="#fff8e7"/>`;
    case 'bag': return `<path d="M-17 -8 h34 l4 30 h-42Z" fill="${c}"/><path d="M-9 -8 a9 12 0 0 1 18 0" stroke="${d}" stroke-width="4.6" fill="none"/><rect x="-17" y="4" width="34" height="6" fill="${it.c2}"/>`;
    case 'clock': return `<circle r="21" fill="#fff8e7" stroke="${c}" stroke-width="6"/><line x1="0" y1="0" x2="0" y2="-13" stroke="#2a1c33" stroke-width="3.4" stroke-linecap="round"/><line x1="0" y1="0" x2="10" y2="5" stroke="#2a1c33" stroke-width="3.4" stroke-linecap="round"/><circle r="3" fill="#d90429"/>`;
    case 'plant': return `<path d="M-14 8 h28 l-5 18 h-18Z" fill="#b5651d"/><path d="M0 8 q-16 -22 -24 -20 q4 18 20 22 M0 8 q0 -28 8 -34 q8 16 -4 34 M0 8 q16 -20 24 -18 q-4 16 -20 20" fill="${c}"/>`;
    case 'crate': return `<rect x="-23" y="-16" width="46" height="36" rx="3" fill="#9a6a3f"/><rect x="-23" y="-16" width="46" height="36" rx="3" fill="none" stroke="${ink}" stroke-width="2.2"/><line x1="-23" y1="-4" x2="23" y2="-4" stroke="${ink}" stroke-width="2.4"/><line x1="-23" y1="8" x2="23" y2="8" stroke="${ink}" stroke-width="2.4"/><circle cx="0" cy="2" r="6" fill="${c}"/>`;
    case 'fish': return `<path d="M-26 0 Q-6 -17 16 -4 Q24 0 16 4 Q-6 17 -26 0Z" fill="${c}"/><path d="M16 -4 L30 -14 L27 0 L30 14 L16 4Z" fill="${d}"/><circle cx="-15" cy="-3" r="3.4" fill="#14202e"/><path d="M-4 -11 q6 11 0 22" stroke="${ink}" stroke-width="2.2" fill="none"/>`;
    case 'bucket': return `<path d="M-17 -12 h34 l-5 34 h-24Z" fill="${c}"/><path d="M-15 -12 a15 13 0 0 1 30 0" stroke="${d}" stroke-width="4" fill="none"/><rect x="-16" y="-1" width="32" height="6" fill="${it.c2}"/>`;
    case 'rope': return `<circle r="19" fill="none" stroke="${c}" stroke-width="7"/><circle r="10" fill="none" stroke="${d}" stroke-width="6"/><path d="M14 14 q14 8 20 2" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    case 'balloon': return `<ellipse cy="-8" rx="16" ry="20" fill="${c}"/><ellipse cx="-6" cy="-16" rx="5" ry="9" fill="#fff" opacity=".55"/><path d="M0 12 l-4 7 h8Z" fill="${d}"/><path d="M0 19 q-7 10 2 20" stroke="#e8e0cc" stroke-width="2.2" fill="none"/>`;
    case 'basket': return `<path d="M-23 -4 h46 l-7 26 h-32Z" fill="#a9743f"/><path d="M-23 -4 h46 M-19 8 h38" stroke="${ink}" stroke-width="2.6"/><path d="M-14 -4 a14 15 0 0 1 28 0" stroke="#8a5a33" stroke-width="4.4" fill="none"/>${[[-11, -9], [2, -13], [13, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join('')}`;
    case 'wheel': return `<circle r="22" fill="#22242c"/><circle r="13" fill="none" stroke="${c}" stroke-width="5"/><circle r="4.4" fill="#cfd6e4"/>${[0, 60, 120].map((a) => `<line x1="${-13 * Math.cos(a * Math.PI / 180)}" y1="${-13 * Math.sin(a * Math.PI / 180)}" x2="${13 * Math.cos(a * Math.PI / 180)}" y2="${13 * Math.sin(a * Math.PI / 180)}" stroke="#cfd6e4" stroke-width="3.4"/>`).join('')}`;
    case 'tool': return `<path d="M-6 -24 a11 11 0 1 0 12 15 L24 10 a6 6 0 0 1 -9 9 L-3 1 a11 11 0 0 1 -3 -25Z" fill="${c}"/><circle cx="17" cy="12" r="3" fill="${ink}"/>`;
    case 'globe': return `<circle cy="-4" r="19" fill="#4cc9f0"/><path d="M-14 -12 q10 -7 17 1 q-8 7 -17 -1 M-4 6 q12 -5 16 4 q-9 8 -18 1Z" fill="#2e9e5b"/><path d="M-16 22 h32 M0 15 v7" stroke="${c}" stroke-width="4.4" stroke-linecap="round"/>`;
    case 'umbrella': return `<path d="M-30 4 A31 31 0 0 1 30 4 Q20 -4 10 4 Q0 -4 -10 4 Q-20 -4 -30 4Z" fill="${c}"/><path d="M0 -27 L10 4 Q0 -4 -10 4Z" fill="${it.c2}"/><line x1="0" y1="4" x2="0" y2="28" stroke="#5b4636" stroke-width="4"/>`;
    case 'hat': return `<ellipse cy="8" rx="27" ry="8" fill="${c}"/><path d="M-15 8 a15 15 0 0 1 30 0Z" fill="${l}"/><rect x="-15" y="1" width="30" height="6" fill="${it.c2}"/>`;
    case 'cat': return `<ellipse cy="12" rx="19" ry="13" fill="${c}"/><circle cx="-13" cy="-4" r="12" fill="${c}"/><path d="M-22 -13 l-2 -10 l10 6 M-6 -15 l3 -10 l7 9" fill="${c}"/><circle cx="-17" cy="-5" r="2.2" fill="#14202e"/><circle cx="-9" cy="-5" r="2.2" fill="#14202e"/><path d="M17 14 q17 -3 13 -20" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="-20" y="4" width="15" height="5" rx="2.4" fill="${it.c2}"/>`;
    case 'person': return `<circle cy="-30" r="11" fill="#f2c29b"/><path d="M-11 -33 a11 11 0 0 1 22 0 l0 -3 a11 8 0 0 0 -22 0Z" fill="#2b2118"/><path d="M-13 -18 q13 -7 26 0 l4 30 h-34Z" fill="${c}"/><rect x="-13" y="12" width="10" height="24" rx="4" fill="#31456b"/><rect x="3" y="12" width="10" height="24" rx="4" fill="#31456b"/><path d="M-15 -14 q-12 12 -8 26 M15 -14 q12 12 8 26" stroke="${d}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="19" cy="14" r="6" fill="${it.c2}"/>`;
    default: return `<circle r="16" fill="${c}"/>`;
  }
}
