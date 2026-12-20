/* Field Day page helpers. The puzzles themselves are released one day at a time as days/<date>.json. */
(function (root) {
'use strict';
const LAUNCH = '2027-01-01';
function dayNumber(dateStr) { const [y, m, d] = dateStr.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); }
const dayOf = dateStr => dayNumber(dateStr) - dayNumber(LAUNCH);
function hash32(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
  h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909);
  return (h ^ h >>> 16) >>> 0;
}
function makeRng(seed) {
  let a = hash32(seed);
  const f = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const r = {
    f,
    int: (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)),
    pick: arr => arr[Math.floor(f() * arr.length)],
    normal: () => { let u = 0; while (!u) u = f(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * f()); },
    shuffle: arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; },
  };
  return r;
}
function check(p, part, answer) {
  const want = p.parts[part - 1].answer, got = String(answer).trim().replace(/\s+/g, '');
  if (!got) return { ok: false, msg: 'Type an answer first.' };
  if (/^[A-Za-z]+$/.test(want)) return got.toUpperCase() === want ? { ok: true } : { ok: false, msg: 'That is not the right answer.' };
  if (!/^-?\d+$/.test(got)) return { ok: false, msg: 'This answer should be a whole number.' };
  if (got === want) return { ok: true };
  const g = BigInt(got), w = BigInt(want);
  return { ok: false, msg: 'That is not the right answer. ' + (g > w ? 'Your answer is too high.' : 'Your answer is too low.') };
}

const PROLOGUE = `<p>Mount Halden rises straight out of the valley above the village of Hollin: green meadows, then pine forest, then red crags, then snowfields, and at the very top an old stone observatory that nobody has reached in years.</p>
<p>Every few years an expedition sets out to climb it, restart the observatory's instruments and bring its records home. The last one was led by Oskar, a surveyor who knew every path on the mountain and turned every problem into numbers. Near the snowline, Oskar sent the others back down and carried on alone. He never came back. All anyone has of him is his notebooks, which he left at camps along the way, full of maps, measurements and half-finished calculations.</p>
<p>This year's expedition leaves Hollin on New Year's Day and plans to reach the summit by New Year's Eve, one camp at a time. They have a quartermaster, an engineer, a naturalist, a photographer and a radio operator. What they don't have is anyone to do what Oskar did. That's you. Every day, someone on the mountain will bring you a problem. Solve it, and the expedition climbs on.</p>
<p>The party are <b>Dot</b>, the quartermaster, who knows where every last tin of beans is; <b>Bram</b>, the engineer, who can fix anything with a pump in it; <b>Teo</b>, the naturalist, who stops to count everything; <b>Ines</b>, the photographer, who develops her film in a tent; and <b>Mags</b>, who carries the radio and listens to everything. You'll meet plenty of others on the way up.</p>`;
root.FieldDay = { LAUNCH, dayOf, makeRng, check, PROLOGUE };
})(self);
