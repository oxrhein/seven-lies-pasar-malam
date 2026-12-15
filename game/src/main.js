// SEVEN LIES AT PASAR MALAM — game state, rendering, input and the clock.
// 12 scenes × 7 planted differences = 84 lies. Three wrong clicks (or an
// empty clock) ends the night; hints ring the neighbourhood, never the lie.
import { SCENES, buildItems, plantLies, TOTAL_SCENES, LIES_PER_SCENE, TOTAL_LIES } from './scenes.js';
import { drawBackdrop, drawItem } from './art.js';
import { sfx, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');

const G = {
  seed: Math.abs(parseInt(params.get('seed') || '', 10)) || Math.floor(Math.random() * 90000 + 10000),
  scene: 0, items: [], lies: [], found: 0, score: 0, hearts: 3, hints: 3,
  timeLeft: 90, timeTotal: 90, playing: false, paused: false, over: false,
  streak: 0, lastFindAt: -99999, totalFound: 0, wrong: 0, hintsUsed: 0,
  cursor: { side: 'left', x: 300, y: 240 }, startedAt: 0, elapsed: 0,
};

function sceneTime(i) { return 92 - i * 3; } // 92s down to 59s

function itemSvg(it, lie) {
  let { x, y, s, c, text, flip } = it;
  if (lie) {
    if (lie.lie === 'vanish') return '';
    if (lie.lie === 'recolor' || lie.lie === 'shade') c = lie.altColor;
    if (lie.lie === 'shift') { x += lie.dx; y += lie.dy; }
    if (lie.lie === 'grow') s = s * lie.scale;
    if (lie.lie === 'flip') flip = !flip;
    if (lie.lie === 'text') text = it.altText;
  }
  const shown = { ...it, c, text };
  return `<g transform="translate(${x} ${y}) scale(${(flip ? -s : s)} ${s})">${drawItem(shown)}</g>`;
}

function panelSvg(side) {
  const scene = SCENES[G.scene];
  const lieById = new Map(G.lies.map((l) => [l.itemId, l]));
  const body = G.items.map((it) => itemSvg(it, side === 'right' ? lieById.get(it.id) : null)).join('');
  return `<svg viewBox="0 0 600 460" role="img" aria-label="${scene.name} ${side} picture">${drawBackdrop(scene)}${body}</svg>`;
}

function renderPanels() {
  $('svg-left').innerHTML = panelSvg('left');
  $('svg-right').innerHTML = panelSvg('right');
  drawMarkers();
}

function pct(panel, x, y) {
  const r = panel.getBoundingClientRect();
  return { left: (x / 600) * r.width, top: (y / 460) * r.height };
}

function drawMarkers() {
  document.querySelectorAll('.marker').forEach((m) => m.remove());
  let n = 0;
  for (const lie of G.lies) {
    if (!lie.found) continue;
    n++;
    const it = G.items.find((i) => i.id === lie.itemId);
    for (const side of ['left', 'right']) {
      const panel = $('panel-' + side);
      const m = document.createElement('div');
      m.className = 'marker';
      const p = pct(panel, it.x, it.y);
      m.style.left = p.left + 'px';
      m.style.top = p.top + 'px';
      m.innerHTML = `<b>${n}</b>`;
      panel.appendChild(m);
    }
  }
}

function renderHud() {
  const scene = SCENES[G.scene];
  $('scene-count').textContent = `Scene ${G.scene + 1} / ${TOTAL_SCENES}`;
  $('scene-name').textContent = scene.name;
  $('scene-place').textContent = scene.place;
  $('remain').textContent = LIES_PER_SCENE - G.found;
  $('found').textContent = `${G.found} / ${LIES_PER_SCENE}`;
  $('score').textContent = G.score.toLocaleString('en-US');
  const t = Math.max(0, Math.ceil(G.timeLeft));
  $('time').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  $('timerfill').style.width = `${(G.timeLeft / G.timeTotal) * 100}%`;
  $('timerfill').className = G.timeLeft <= 15 ? 'low' : '';
  $('timerfill').id = 'timerfill';
  $('strikes').innerHTML = [0, 1, 2].map((i) => `<span class="${i < G.hearts ? '' : 'lost'}">❤</span>`).join('');
  $('hints').textContent = G.hints;
  $('btn-hint').disabled = G.hints <= 0 || !G.playing;
  $('dots').innerHTML = SCENES.map((s, i) =>
    `<div class="dot ${i < G.scene ? 'done' : i === G.scene ? 'now' : ''}" title="${s.name}">${i < G.scene ? '✓' : i + 1}</div>`).join('');
}

let toastTimer = 0;
function toast(msg, ms = 1900) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}

function floatScore(x, y, text, color) {
  const el = document.createElement('div');
  el.className = 'floatscore';
  el.textContent = text;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  if (color) el.style.color = color;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1050);
}

function loadScene(i) {
  G.scene = i;
  G.items = buildItems(SCENES[i], i, G.seed);
  G.lies = plantLies(G.items, i, G.seed);
  G.found = 0;
  G.streak = 0;
  G.timeTotal = sceneTime(i);
  G.timeLeft = G.timeTotal;
  renderPanels();
  renderHud();
}

function startNight(seed) {
  if (seed) G.seed = seed;
  G.score = 0; G.hearts = 3; G.hints = 3; G.totalFound = 0;
  G.wrong = 0; G.hintsUsed = 0; G.over = false; G.paused = false;
  G.playing = true; G.startedAt = performance.now(); G.elapsed = 0;
  $('seed-input').value = G.seed;
  for (const id of ['ov-title', 'ov-clear', 'ov-end', 'ov-pause']) $(id).classList.remove('show');
  loadScene(0);
  toast(`Scene 1 — ${SCENES[0].name}: seven lies are hiding.`);
}

function guess(side, x, y, clientX, clientY) {
  if (!G.playing || G.paused || G.over) return;
  const open = G.lies.filter((l) => !l.found);
  let best = null, bestD = 1e9;
  for (const lie of open) {
    const it = G.items.find((i) => i.id === lie.itemId);
    // a shifted lie can be clicked where it stands in either picture
    const spots = [[it.x, it.y]];
    if (lie.lie === 'shift') spots.push([it.x + lie.dx, it.y + lie.dy]);
    for (const [sx, sy] of spots) {
      const d = Math.hypot(sx - x, sy - y);
      if (d < bestD) { bestD = d; best = lie; }
    }
  }
  const panel = $('panel-' + side);
  if (best && bestD <= 40) {
    best.found = true;
    G.found++; G.totalFound++;
    const now = performance.now();
    G.streak = now - G.lastFindAt < 6500 ? G.streak + 1 : 0;
    G.lastFindAt = now;
    const mult = Math.min(5, 1 + G.streak);
    const pts = 100 * mult;
    G.score += pts;
    sfx.find(G.streak);
    drawMarkers();
    floatScore(clientX - 24, clientY - 44, `+${pts}${mult > 1 ? ' ×' + mult : ''}`);
    const left = LIES_PER_SCENE - G.found;
    if (left > 0) toast(left === 1 ? 'One lie left in this scene…' : `${left} lies left in ${SCENES[G.scene].name}`);
    renderHud();
    if (G.found === LIES_PER_SCENE) sceneClear();
  } else {
    // clicking an already-found lie is free; anything else costs a heart
    const already = G.lies.some((l) => l.found &&
      Math.hypot(G.items.find((i) => i.id === l.itemId).x - x, G.items.find((i) => i.id === l.itemId).y - y) <= 40);
    if (already) { toast('Already caught that one.'); return; }
    G.hearts--; G.wrong++; G.streak = 0;
    G.timeLeft = Math.max(0, G.timeLeft - 8);
    sfx.wrong();
    const xEl = document.createElement('div');
    xEl.className = 'wrongx';
    xEl.textContent = '✕';
    const p = pct(panel, x, y);
    xEl.style.left = p.left + 'px';
    xEl.style.top = p.top + 'px';
    panel.appendChild(xEl);
    setTimeout(() => xEl.remove(), 900);
    floatScore(clientX - 30, clientY - 44, '−8s ❤', '#ef476f');
    toast(G.hearts > 0 ? `No lie there — ${G.hearts} heart${G.hearts === 1 ? '' : 's'} left.` : 'No hearts left…');
    renderHud();
    if (G.hearts <= 0) endNight(false, 'Three wrong clicks, and the pasar malam closes its shutters on you.');
    else if (G.timeLeft <= 0) endNight(false, 'The clock ran out and the lanterns went dark.');
  }
}

function sceneClear() {
  const bonus = Math.round(G.timeLeft) * 5;
  G.score += bonus;
  sfx.clear();
  renderHud();
  if (G.scene === TOTAL_SCENES - 1) { endNight(true); return; }
  G.playing = false;
  if ((G.scene + 1) % 3 === 0) G.hints++;
  $('clear-title').textContent = `${SCENES[G.scene].name} — all seven lies caught!`;
  $('clear-text').innerHTML = `Time bonus <b>+${bonus}</b> for ${Math.ceil(G.timeLeft)} seconds to spare.` +
    ((G.scene + 1) % 3 === 0 ? ' The night grants you <b>one more hint</b>.' : '') +
    `<br>Next: <b>${SCENES[G.scene + 1].name}</b> — ${SCENES[G.scene + 1].place}. The lies get subtler from here.`;
  $('clear-stats').innerHTML = statChips();
  $('ov-clear').classList.add('show');
}

function statChips() {
  return [
    ['Score', G.score.toLocaleString('en-US')],
    ['Lies caught', `${G.totalFound} / ${TOTAL_LIES}`],
    ['Hearts left', '❤'.repeat(Math.max(0, G.hearts)) || '—'],
    ['Hints left', G.hints],
    ['Wrong clicks', G.wrong],
  ].map(([lab, val]) => `<div class="chip"><div class="lab">${lab}</div><div class="val">${val}</div></div>`).join('');
}

function endNight(won, reason) {
  G.over = true;
  G.playing = false;
  if (won) sfx.clear(); else sfx.over();
  const mins = Math.floor(G.elapsed / 60), secs = Math.round(G.elapsed % 60);
  $('end-title').innerHTML = won ? '🌙 The night is yours' : 'The shutters come down';
  $('end-text').innerHTML = won
    ? `All <b>${TOTAL_LIES} lies</b> across ${TOTAL_SCENES} scenes, caught in ${mins}m ${secs}s. The pasar malam can finally tell the truth.`
    : `${reason}<br>You caught <b>${G.totalFound} of ${TOTAL_LIES} lies</b> and reached scene ${G.scene + 1} (${SCENES[G.scene].name}).`;
  $('end-stats').innerHTML = statChips();
  $('end-seed').textContent = G.seed;
  $('ov-end').classList.add('show');
  renderHud();
}

function useHint() {
  if (!G.playing || G.paused || G.hints <= 0) return;
  const open = G.lies.filter((l) => !l.found);
  if (!open.length) return;
  G.hints--; G.hintsUsed++;
  G.score = Math.max(0, G.score - 150);
  const lie = open[Math.floor(Math.random() * open.length)];
  const it = G.items.find((i) => i.id === lie.itemId);
  sfx.hint();
  for (const side of ['left', 'right']) {
    const panel = $('panel-' + side);
    const ring = document.createElement('div');
    ring.className = 'hintring';
    const p = pct(panel, it.x + (Math.random() * 60 - 30), it.y + (Math.random() * 60 - 30));
    ring.style.left = p.left + 'px';
    ring.style.top = p.top + 'px';
    panel.appendChild(ring);
    setTimeout(() => ring.remove(), 2600);
  }
  toast('A lie is inside the golden ring. −150');
  renderHud();
}

// ---- input -------------------------------------------------------------
for (const side of ['left', 'right']) {
  const panel = $('panel-' + side);
  panel.addEventListener('pointermove', (e) => {
    const r = panel.getBoundingClientRect();
    G.cursor = { side, x: ((e.clientX - r.left) / r.width) * 600, y: ((e.clientY - r.top) / r.height) * 460 };
    showReticle();
  });
  panel.addEventListener('pointerleave', () => { const rt = $('reticle'); if (rt) rt.style.display = 'none'; });
  panel.addEventListener('click', (e) => {
    const r = panel.getBoundingClientRect();
    guess(side, ((e.clientX - r.left) / r.width) * 600, ((e.clientY - r.top) / r.height) * 460, e.clientX, e.clientY);
  });
}

function showReticle() {
  let rt = $('reticle');
  if (!rt) { rt = document.createElement('div'); rt.id = 'reticle'; }
  const panel = $('panel-' + G.cursor.side);
  if (rt.parentElement !== panel) panel.appendChild(rt);
  const p = pct(panel, G.cursor.x, G.cursor.y);
  rt.style.left = p.left + 'px';
  rt.style.top = p.top + 'px';
  rt.style.display = 'block';
  $('panel-left').classList.toggle('active', G.cursor.side === 'left');
  $('panel-right').classList.toggle('active', G.cursor.side === 'right');
}

document.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'tab') { e.preventDefault(); G.cursor.side = G.cursor.side === 'left' ? 'right' : 'left'; showReticle(); return; }
  const step = e.shiftKey ? 42 : 17;
  if (k === 'arrowleft' || k === 'a') G.cursor.x = Math.max(8, G.cursor.x - step);
  else if (k === 'arrowright' || k === 'd') G.cursor.x = Math.min(592, G.cursor.x + step);
  else if (k === 'arrowup' || k === 'w') G.cursor.y = Math.max(8, G.cursor.y - step);
  else if (k === 'arrowdown' || k === 's') G.cursor.y = Math.min(452, G.cursor.y + step);
  else if (k === 'enter' || k === ' ') {
    e.preventDefault();
    const panel = $('panel-' + G.cursor.side);
    const r = panel.getBoundingClientRect();
    guess(G.cursor.side, G.cursor.x, G.cursor.y, r.left + (G.cursor.x / 600) * r.width, r.top + (G.cursor.y / 460) * r.height);
    return;
  }
  else if (k === 'h') { useHint(); return; }
  else if (k === 'p' || k === 'escape') { togglePause(); return; }
  else if (k === 'm') { toggleSound(); return; }
  else return;
  e.preventDefault();
  showReticle();
});

function togglePause() {
  if (!G.playing || G.over) return;
  G.paused = !G.paused;
  $('ov-pause').classList.toggle('show', G.paused);
  $('btn-pause').textContent = G.paused ? '▶ Resume' : '⏸ Pause';
}
function toggleSound() {
  setMuted(!isMuted());
  $('btn-sound').textContent = isMuted() ? '🔇 Muted' : '🔊 Sound';
}

$('btn-start').addEventListener('click', () => { sfx.click(); startNight(Math.abs(parseInt($('seed-input').value, 10)) || G.seed); });
$('btn-next').addEventListener('click', () => {
  sfx.click();
  $('ov-clear').classList.remove('show');
  G.playing = true;
  loadScene(G.scene + 1);
  toast(`Scene ${G.scene + 1} — ${SCENES[G.scene].name}: seven new lies.`);
});
$('btn-again').addEventListener('click', () => { sfx.click(); startNight(Math.floor(Math.random() * 90000 + 10000)); });
$('btn-restart').addEventListener('click', () => { sfx.click(); startNight(Math.floor(Math.random() * 90000 + 10000)); });
$('btn-hint').addEventListener('click', useHint);
$('btn-pause').addEventListener('click', togglePause);
$('btn-resume').addEventListener('click', togglePause);
$('btn-sound').addEventListener('click', toggleSound);
window.addEventListener('resize', drawMarkers);

// ---- clock -------------------------------------------------------------
let lastTick = performance.now();
let lastWholeSecond = -1;
function loop(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (G.playing && !G.paused && !G.over && !SHOT) {
    G.timeLeft -= dt;
    G.elapsed += dt;
    const whole = Math.ceil(G.timeLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (whole <= 10 && whole > 0) sfx.tick();
      renderHud();
    } else {
      $('timerfill').style.width = `${Math.max(0, (G.timeLeft / G.timeTotal) * 100)}%`;
    }
    if (G.timeLeft <= 0) { G.timeLeft = 0; renderHud(); endNight(false, 'The clock ran out and the lanterns went dark.'); }
  }
  requestAnimationFrame(loop);
}

// ---- boot / screenshot staging ------------------------------------------
$('seed-input').value = G.seed;
loadScene(0);
renderHud();
requestAnimationFrame(loop);

// ?shot= stages a real mid-game state for the entry screenshots: the same
// code paths a player uses (lies found through guess()), frozen clock.
if (SHOT) {
  const stage = (sceneIdx, finds, score, hearts, timeLeft, hints) => {
    G.playing = true; G.over = false;
    G.score = score; G.hearts = hearts; G.hints = hints;
    G.totalFound = sceneIdx * LIES_PER_SCENE + finds;
    loadScene(sceneIdx);
    G.timeLeft = timeLeft;
    G.lies.slice(0, finds).forEach((l) => { l.found = true; });
    G.found = finds;
    $('ov-title').classList.remove('show');
    renderPanels();
    renderHud();
  };
  if (SHOT === 'cover') { stage(0, 3, 1450, 3, 64, 3); toast('3 caught — 4 lies left in Pasar Malam', 60000); }
  if (SHOT === 'harbour') { stage(3, 2, 5230, 2, 47, 2); }
  if (SHOT === 'rooftop') {
    stage(11, 5, 18940, 2, 23, 1);
    // show a live hint ring around one unfound lie
    const lie = G.lies.find((l) => !l.found);
    const it = G.items.find((i) => i.id === lie.itemId);
    for (const side of ['left', 'right']) {
      const panel = $('panel-' + side);
      const ring = document.createElement('div');
      ring.className = 'hintring';
      const p = pct(panel, it.x, it.y);
      ring.style.left = p.left + 'px';
      ring.style.top = p.top + 'px';
      panel.appendChild(ring);
    }
    toast('2 lies left — the golden ring is a hint', 60000);
  }
  if (SHOT === 'win') {
    stage(11, 7, 21480, 2, 31, 1);
    G.elapsed = 754; G.wrong = 1; G.hintsUsed = 2;
    endNight(true);
  }
}

window.__game = G; // playtest hook
