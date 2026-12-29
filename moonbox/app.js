'use strict';
/* Overnight playback on iPad: iOS suspends Web Audio and page timers once the
   screen locks, but keeps a plain <audio> element going. So every mix is one
   finished, looping file, held in memory as a blob: no network, no service
   worker and no timers are needed while the iPad sleeps. */
const $ = id => document.getElementById(id);
const AUDIO_CACHE = 'moonbox-audio-v1';
const G = '#ffd76b', P = '#b9a7ff', C = '#ff9eb0', B = '#8fd3ff';
const SONGS = [
  ['nursery', 'Lullaby mix', `<path fill="${P}" d="M20 14 46 8v30h-6V17L26 20v24h-6z"/><circle cx="19" cy="45" r="8" fill="${P}"/><circle cx="39" cy="39" r="8" fill="${P}"/>`],
  ['twinkle', 'Twinkle Twinkle', `<path fill="${G}" stroke="${G}" stroke-width="5" stroke-linejoin="round" d="m28 8 6 13 14 2-10 10 2 14-12-7-12 7 2-14L8 23l14-2z"/>`],
  ['rockabye', 'Rock-a-bye Baby', `<path fill="${C}" d="M8 24h40c0 13-8 20-20 20S8 37 8 24z"/><path fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round" d="M8 46q20 9 40 0"/><path fill="${G}" d="M30 22c0-9 8-14 17-12 2 5 1 9 1 12z"/><circle cx="19" cy="18" r="6" fill="#ffe2cf"/>`],
  ['brahms', 'Brahms’ Lullaby', `<path fill="${B}" d="M16 42a10 10 0 0 1 0-20 13 13 0 0 1 25-2 11 11 0 0 1 0 22z"/><path fill="none" stroke="#33406e" stroke-width="2.5" stroke-linecap="round" d="M19 31q3 3 6 0M31 31q3 3 6 0"/>`],
  ['moonlight', 'Moonlight', `<path fill="${G}" d="M36 8a20 20 0 1 0 12 30A17 17 0 0 1 36 8z"/><circle cx="42" cy="19" r="3" fill="${P}"/><circle cx="49" cy="28" r="2" fill="${P}"/>`],
  ['none', 'No music', `<g fill="none" stroke="${B}" stroke-width="5" stroke-linecap="round"><path d="M6 20q11-9 22 0t22 0"/><path d="M6 32q11-9 22 0t22 0" opacity=".7"/><path d="M6 44q11-9 22 0t22 0" opacity=".4"/></g>`],
];
const BEDS = [['hum', 'Dreamy hum'], ['ocean', 'Ocean']];
const TIMERS = [[0, 'All night'], [60, '1 hour'], [30, '30 min']];

const audio = $('player');
const state = { song: 'nursery', bed: 'hum', timer: 0 };
try {
  const s = JSON.parse(localStorage.getItem('moonbox') || '{}');
  if (SONGS.some(x => x[0] === s.song)) state.song = s.song;
  if (BEDS.some(x => x[0] === s.bed)) state.bed = s.bed;
  if (TIMERS.some(x => x[0] === s.timer)) state.timer = s.timer;
} catch {}

let wanted = false;     // the child wants sound (as opposed to iOS pausing us)
let swapping = false;
let job = 0, startedAt = 0, loaded = null, blobUrl = null, warmed = false;
const label = (list, id) => list.find(x => x[0] === id)[1];
const track = () => `${state.song}-${state.bed}`;
const say = t => { $('status').textContent = t; };

function silence() {            // 1s silent WAV: unlocks <audio> inside the tap
  const n = 8000, d = new DataView(new ArrayBuffer(44 + n * 2));
  const w = (o, s) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt ');
  d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
  d.setUint32(24, 8000, true); d.setUint32(28, 16000, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true);
  w(36, 'data'); d.setUint32(40, n * 2, true);
  return URL.createObjectURL(new Blob([d], { type: 'audio/wav' }));
}
const SILENT = silence();

async function getBlob(name, onProgress) {
  const url = new URL(`audio/${name}.mp3`, location.href).href;
  const cache = 'caches' in window ? await caches.open(AUDIO_CACHE).catch(() => null) : null;
  const hit = cache && await cache.match(url);
  if (hit) return hit.blob();
  const res = await fetch(url);
  if (!res.ok) throw new Error(res.status);
  const total = +res.headers.get('content-length') || 0, parts = [];
  let got = 0;
  if (res.body) {
    const r = res.body.getReader();
    for (;;) {
      const { done, value } = await r.read();
      if (done) break;
      parts.push(value); got += value.length;
      if (total && onProgress) onProgress(Math.min(1, got / total));
    }
  } else parts.push(await res.arrayBuffer());
  const blob = new Blob(parts, { type: 'audio/mpeg' });
  if (cache) await cache.put(url, new Response(blob, { headers: { 'content-type': 'audio/mpeg' } })).catch(() => {});
  return blob;
}

function setSrc(url) { swapping = true; audio.src = url; audio.loop = true; }

async function start() {
  const id = ++job, name = track();
  wanted = true; startedAt = Date.now();
  if (loaded !== name) {
    setSrc(SILENT);
    audio.play().catch(() => {});       // keep this synchronous with the tap
    loaded = null; paint(true); say('Winding up…');
    let blob;
    try { blob = await getBlob(name, p => $('ring').style.strokeDasharray = `${p * 100} 100`); }
    catch { if (id === job) { stop(); say('Can’t reach that song. Check the Wi-Fi.'); } return; }
    if (id !== job) return;
    if (blobUrl) URL.revokeObjectURL(blobUrl);
    blobUrl = URL.createObjectURL(blob);
    setSrc(blobUrl); loaded = name;
  }
  audio.loop = true;
  try { await audio.play(); }
  catch (e) { if (id === job && e.name !== 'AbortError') { stop(); say('Tap the moon again'); } return; }
  if (id !== job) return;
  paint(false); say('Sweet dreams'); media(); wake(); warm();
}
function stop() {
  job++; wanted = false; audio.pause(); paint(false); say('Tap the moon'); undim();
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
}
function paint(loading) {
  document.body.classList.toggle('playing', wanted && !loading);
  document.body.classList.toggle('loading', loading);
  if (loading) $('ring').style.strokeDasharray = '0 100';
  $('moon').setAttribute('aria-label', wanted ? 'Stop' : 'Play');
}

audio.addEventListener('playing', () => { swapping = false; });
audio.addEventListener('ended', stop);              // only fires once a timer has lapsed
audio.addEventListener('timeupdate', () => {        // the timer finishes the loop, which fades out
  if (state.timer && wanted && audio.loop && Date.now() - startedAt > state.timer * 60e3) audio.loop = false;
});
// If iOS interrupts us (an alert, Siri), pick the music back up.
const resume = () => { if (wanted && loaded && audio.paused) audio.play().catch(() => {}); };
audio.addEventListener('pause', () => {
  if (wanted && !swapping && !audio.ended) [1500, 5000, 20000, 60000].forEach(t => setTimeout(resume, t));
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) resume(); });

function media() {
  if (!('mediaSession' in navigator)) return;
  const m = navigator.mediaSession;
  m.metadata = new MediaMetadata({
    title: label(SONGS, state.song), artist: 'Moonbox', album: label(BEDS, state.bed),
    artwork: [{ src: new URL('icons/icon-512.png', location.href).href, sizes: '512x512', type: 'image/png' }],
  });
  m.playbackState = 'playing';
  m.setActionHandler('play', start);
  m.setActionHandler('pause', stop);
}

async function warm() {        // quietly save the other mixes so it works with no Wi-Fi
  if (warmed || !('caches' in window)) return;
  warmed = true;
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  for (const s of SONGS) for (const b of BEDS) {
    try { await getBlob(`${s[0]}-${b[0]}`); } catch { warmed = false; return; }
  }
}

function options(el, list, key, html) {
  for (const o of list) {
    const b = document.createElement('button');
    b.setAttribute('role', 'radio'); b.innerHTML = html(o); b.dataset.v = o[0];
    if (key === 'song') b.className = 'song';
    b.onclick = () => {
      const same = state[key] === o[0];
      state[key] = o[0]; mark();
      try { localStorage.setItem('moonbox', JSON.stringify(state)); } catch {}
      if (key === 'timer') { startedAt = Date.now(); audio.loop = true; }
      else if (!(same && wanted)) { if (key === 'song' || wanted) start(); }
    };
    el.append(b);
  }
  const mark = () => [...el.children].forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === String(state[key]))));
  mark();
}
options($('songs'), SONGS, 'song', o => `<svg viewBox="0 0 56 56" aria-hidden="true">${o[2]}</svg>${o[1]}`);
options($('beds'), BEDS, 'bed', o => o[1]);
options($('timers'), TIMERS, 'timer', o => o[1]);
$('moon').onclick = () => wanted ? stop() : start();

// After a while the screen goes nearly black, in case it is left unlocked.
let dimT;
function undim() { document.body.classList.remove('dimmed'); clearTimeout(dimT); }
function wake() { undim(); if (wanted) dimT = setTimeout(() => document.body.classList.add('dimmed'), 25000); }
$('dim').addEventListener('click', wake);
document.addEventListener('pointerdown', e => { if (e.target !== $('dim')) wake(); });

// Stars; tapping the sky lets one fall.
const cv = $('sky'), cx = cv.getContext('2d');
let stars = [], falls = [], W, H;
function size() {
  const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
  cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
  stars = Array.from({ length: Math.round(W * H / 7000) }, () => ({ x: Math.random() * W, y: Math.random() * H * .85, r: .6 + Math.random() * 1.5, p: Math.random() * 6.3, s: .3 + Math.random() }));
}
let last = 0;
function draw(t) {
  requestAnimationFrame(draw);
  if (t - last < 50 || document.body.classList.contains('dimmed')) return;
  last = t; cx.clearRect(0, 0, W, H); cx.fillStyle = '#fff7dc';
  for (const s of stars) { cx.globalAlpha = .35 + .35 * Math.sin(t / 1000 * s.s + s.p); cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill(); }
  falls = falls.filter(f => t - f.t < 1400);
  for (const f of falls) {
    const k = (t - f.t) / 1400, x = f.x + k * 190, y = f.y + k * 110;
    const g = cx.createLinearGradient(x, y, x - 80, y - 46); g.addColorStop(0, '#ffe9a8'); g.addColorStop(1, '#ffe9a800');
    cx.globalAlpha = Math.max(0, 1 - k); cx.strokeStyle = g; cx.lineWidth = 3; cx.lineCap = 'round';
    cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - 80, y - 46); cx.stroke();
  }
}
size(); addEventListener('resize', size); requestAnimationFrame(draw);
document.querySelector('main').addEventListener('pointerdown', e => {
  if (!e.target.closest('button')) falls.push({ x: e.clientX, y: e.clientY, t: performance.now() });
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
