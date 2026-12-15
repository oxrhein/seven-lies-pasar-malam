// Twelve Indonesian night-market scenes. Each scene is data: a palette, a
// backdrop, two signs and the kinds of props that fill its shelves. The
// layout engine below turns that data into ~40 placed objects per panel;
// seven of them carry a planted lie in the right-hand picture.

export const SCENES = [
  { name: 'Pasar Malam', place: 'the ferris-wheel gate', sky: ['#1b2350', '#4a2a6d'], ground: '#2e2140', accent: '#ffb703', backdrop: 'wheel', sign: 'PASAR MALAM', signAlt: 'PASAR MALAN', sign2: 'DODOL · 5RB', sign2Alt: 'DODOL · 6RB', hang: 'lantern', props: ['jar', 'fruit', 'cup', 'bottle', 'cake', 'toy'], figure: 'person' },
  { name: 'Warung Kopi', place: 'Bu Sari’s coffee stall', sky: ['#241a3f', '#59331f'], ground: '#33241a', accent: '#ffcf87', backdrop: 'stalls', sign: 'KOPI TUBRUK', signAlt: 'KOPI TUBRUK!', sign2: 'INDOMIE TELUR', sign2Alt: 'INDOMIE TELOR', hang: 'bulb', props: ['cup', 'jar', 'bottle', 'cake', 'kettle', 'book'], figure: 'person' },
  { name: 'Stasiun Kota', place: 'platform two, last train', sky: ['#16283f', '#2e4a63'], ground: '#24313d', accent: '#ffd166', backdrop: 'train', sign: 'STASIUN KOTA', signAlt: 'STASIUN KOTTA', sign2: 'JALUR 2', sign2Alt: 'JALUR 3', hang: 'lamp', props: ['bag', 'book', 'cup', 'bottle', 'clock', 'plant'], figure: 'person' },
  { name: 'Pelabuhan', place: 'the fish auction at dawn', sky: ['#123a4d', '#c96f4a'], ground: '#274b52', accent: '#ffe8b6', backdrop: 'sea', sign: 'PELELANGAN IKAN', signAlt: 'PELELANGAN IKAN!', sign2: 'TONGKOL SEGAR', sign2Alt: 'TONGKOL SEGAR?', hang: 'flag', props: ['crate', 'fish', 'jar', 'bottle', 'bucket', 'rope'], figure: 'person' },
  { name: 'Taman Kota', place: 'the banyan and the kite sellers', sky: ['#1d3a5f', '#7a4a7e'], ground: '#1f4034', accent: '#ffd93d', backdrop: 'park', sign: 'TAMAN MELATI', signAlt: 'TAMAN MELATTI', sign2: 'LAYANGAN 10RB', sign2Alt: 'LAYANGAN 15RB', hang: 'kite', props: ['balloon', 'kite', 'cup', 'fruit', 'toy', 'plant'], figure: 'cat' },
  { name: 'Pasar Pagi', place: 'the spice rows before sunrise', sky: ['#3a2a5d', '#b45a41'], ground: '#3d2c22', accent: '#ffb703', backdrop: 'stalls', sign: 'BUMBU DAPUR', signAlt: 'BUMBU DAPURR', sign2: 'CABAI RAWIT', sign2Alt: 'CABAI MERAH', hang: 'lantern', props: ['fruit', 'jar', 'basket', 'bottle', 'cake', 'plant'], figure: 'person' },
  { name: 'Bengkel Bang Udin', place: 'one motorbike, forty tools', sky: ['#20242e', '#4a4238'], ground: '#2b2b30', accent: '#f4d35e', backdrop: 'shelves', sign: 'BENGKEL UDIN', signAlt: 'BENGKEL UDIN!', sign2: 'TAMBAL BAN', sign2Alt: 'TAMBAL BAN 24J', hang: 'bulb', props: ['wheel', 'bottle', 'jar', 'tool', 'bucket', 'crate'], figure: 'cat' },
  { name: 'Perpustakaan', place: 'the reading room after hours', sky: ['#2a2118', '#54402a'], ground: '#3a2c1e', accent: '#e9c46a', backdrop: 'shelves', sign: 'RUANG BACA', signAlt: 'RUANG BACA!', sign2: 'HARAP TENANG', sign2Alt: 'HARAP TENANG.', hang: 'lamp', props: ['book', 'cup', 'clock', 'plant', 'jar', 'globe'], figure: 'cat' },
  { name: 'Pantai Selatan', place: 'warungs along the black sand', sky: ['#173a5e', '#e07a5f'], ground: '#4a3b2c', accent: '#ffe8b6', backdrop: 'sea', sign: 'ES KELAPA MUDA', signAlt: 'ES KELAPA TUA', sign2: 'SEWA TIKAR', sign2Alt: 'SEWA TIKAR 20RB', hang: 'flag', props: ['umbrella', 'fruit', 'cup', 'bucket', 'fish', 'toy'], figure: 'person' },
  { name: 'Sawah Sore', place: 'the hut between two paddies', sky: ['#274060', '#d98e4a'], ground: '#2f5233', accent: '#ffe29a', backdrop: 'hills', sign: 'SAUNG TANI', signAlt: 'SAUNG TANI!', sign2: 'PANEN RAYA', sign2Alt: 'PANEN RAYA?', hang: 'kite', props: ['basket', 'hat', 'jar', 'fruit', 'bucket', 'plant'], figure: 'person' },
  { name: 'Terminal Bus', place: 'the midnight departure board', sky: ['#141c33', '#37415c'], ground: '#232936', accent: '#ffd166', backdrop: 'bus', sign: 'TERMINAL ANTAR KOTA', signAlt: 'TERMINAL ANTAR KOTA!', sign2: 'BANDUNG 23.45', sign2Alt: 'BANDUNG 23.54', hang: 'lamp', props: ['bag', 'cup', 'bottle', 'book', 'clock', 'crate'], figure: 'person' },
  { name: 'Rooftop Jakarta', place: 'the whole city, one last look', sky: ['#101736', '#3d2b63'], ground: '#1d2138', accent: '#ffcf87', backdrop: 'roofs', sign: 'KEDAI ATAP', signAlt: 'KEDAI ATAP!', sign2: 'BUKA SAMPAI PAGI', sign2Alt: 'BUKA SAMPAI PAGI.', hang: 'bulb', props: ['cup', 'plant', 'book', 'bottle', 'cake', 'globe'], figure: 'cat' },
];

const PALETTE = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0', '#f78c6b', '#b388eb', '#90e0a8', '#ff9e6d'];
const CLOSE = { '#ef476f': '#e75480', '#ffd166': '#f4c95d', '#06d6a0': '#2ec4a6', '#4cc9f0': '#63b3ed', '#f78c6b': '#e8836b', '#b388eb': '#a78bfa', '#90e0a8': '#7fd08c', '#ff9e6d': '#f59e6c' };

export function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Lay out one scene's objects. Positions are fixed per scene (so the two
// panels match exactly); the seed only chooses colours and which seven
// objects lie. Every object knows how it can lie: vanish, change colour,
// shift, grow, flip, or — for signs — change its words.
export function buildItems(scene, sceneIndex, seed) {
  const rng = mulberry(seed * 7919 + sceneIndex * 104729 + 13);
  const items = [];
  let id = 0;
  const add = (kind, x, y, s, opts = {}) => {
    const c = opts.c || PALETTE[Math.floor(rng() * PALETTE.length)];
    items.push({ id: id++, kind, x, y, s, c, c2: PALETTE[Math.floor(rng() * PALETTE.length)], text: opts.text || '', altText: opts.altText || '', flip: !!opts.flip, diffable: opts.diffable !== false });
  };

  // sky filler: stars / birds, never a lie (too small to be fair)
  for (let i = 0; i < 9; i++) add('star', 30 + rng() * 540, 18 + rng() * 70, 0.5 + rng() * 0.7, { c: '#fff3c4', diffable: false });
  add('moon', 528, 52, 1.15, { c: '#ffeeb8' });

  // hanging row on a sagging wire
  for (let i = 0; i < 7; i++) {
    const x = 52 + i * 82;
    const y = 96 + Math.sin((i / 6) * Math.PI) * 26;
    add(scene.hang, x, y, 1, {});
  }

  // the two signs — word lies live here
  add('sign', 300, 168, 1.25, { c: scene.accent, text: scene.sign, altText: scene.signAlt });
  add('sign', 104, 224, 0.66, { c: '#f4f1de', text: scene.sign2, altText: scene.sign2Alt });

  // shelf rows of props (the meat of the hunt)
  const rows = [262, 322];
  rows.forEach((y, r) => {
    for (let i = 0; i < 6; i++) {
      const kind = scene.props[(i + r * 3 + sceneIndex) % scene.props.length];
      add(kind, 58 + i * 97 + (r ? 22 : 0), y, 0.95, {});
    }
  });

  // figures standing in the scene
  const figX = [86, 238, 392, 516];
  figX.forEach((x, i) => {
    const kind = i === 2 ? scene.figure : (i % 2 ? 'person' : scene.figure);
    add(kind, x, 404, kind === 'cat' ? 0.8 : 1.05, { flip: i % 2 === 1 });
  });

  // foreground clutter
  const fg = ['crate', 'plant', 'bucket', 'basket', 'bottle', 'crate'];
  fg.forEach((kind, i) => add(kind, 44 + i * 104, 438, 0.9, {}));

  return items;
}

// Choose seven lies, spread across the panel so they never cluster, with
// subtler mutations as the night goes on.
export function plantLies(items, sceneIndex, seed) {
  const rng = mulberry(seed * 31 + sceneIndex * 997 + 7);
  const pool = items.filter((it) => it.diffable);
  const buckets = [[], [], [], [], [], [], []];
  pool.forEach((it) => buckets[Math.min(6, Math.floor(it.x / 86))].push(it));
  const chosen = [];
  for (const bucket of buckets) {
    const shuffled = bucket.sort(() => rng() - 0.5);
    // prefer a mix of heights: take the first, but skip a second sign
    let pick = shuffled.find((it) => !(it.kind === 'sign' && chosen.some((c) => c.kind === 'sign')));
    if (!pick) pick = shuffled[0];
    if (pick) chosen.push(pick);
  }
  // top up if a bucket was empty
  const rest = pool.filter((it) => !chosen.includes(it)).sort(() => rng() - 0.5);
  while (chosen.length < 7 && rest.length) chosen.push(rest.pop());
  // every scene lies in words once: swap a pick for a sign if none was chosen
  if (!chosen.some((it) => it.kind === 'sign')) {
    const signs = pool.filter((it) => it.kind === 'sign');
    if (signs.length) chosen[chosen.length - 1] = signs[Math.floor(rng() * signs.length)];
  }

  const subtle = sceneIndex >= 8;
  const mid = sceneIndex >= 4;
  const kinds = subtle
    ? ['shift', 'grow', 'shade', 'flip', 'text', 'shift', 'shade']
    : mid
      ? ['recolor', 'shift', 'vanish', 'grow', 'text', 'flip', 'recolor']
      : ['vanish', 'recolor', 'grow', 'text', 'shift', 'recolor', 'vanish'];

  return chosen.slice(0, 7).map((item, i) => {
    let lie = kinds[i % kinds.length];
    if (item.kind === 'sign') lie = 'text';
    else if (lie === 'text') lie = 'recolor';
    if (lie === 'flip' && !['person', 'cat', 'kite', 'flag', 'fish', 'umbrella'].includes(item.kind)) lie = 'shift';
    const mag = subtle ? 0.55 : mid ? 0.8 : 1.15;
    return {
      itemId: item.id,
      lie,
      dx: Math.round(20 * mag) * (rng() > 0.5 ? 1 : -1),
      dy: Math.round(13 * mag) * (rng() > 0.5 ? 1 : -1),
      scale: 1 + 0.34 * mag * (rng() > 0.45 ? 1 : -0.55),
      altColor: subtle ? (CLOSE[item.c] || '#e75480') : PALETTE[(PALETTE.indexOf(item.c) + 3) % PALETTE.length],
      found: false,
    };
  });
}

export const TOTAL_SCENES = SCENES.length;
export const LIES_PER_SCENE = 7;
export const TOTAL_LIES = TOTAL_SCENES * LIES_PER_SCENE;
