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

const PROLOGUE = `<p>Skerra is a scrap of rock and heather ninety miles off the north-west coast, three hours by ferry when the sea allows. On its western cliffs sits Skerra Field Station: a few huts, a radio mast, a darkroom, an old quarry and five people who study everything the island does, from its seabirds and tides to the lichen creeping over its standing stones.</p>
<p>For eleven years, every awkward problem at the station went to Oskar. He kept the instruments running and turned their numbers into answers. In November, Oskar left on the last ferry of the year with hardly a word. He left behind a shed full of notebooks, a cupboard of half-finished programs, and a note pinned to his door: <i>"Whoever comes next: they'll bring you everything. Good luck."</i></p>
<p>You are whoever comes next. You've signed on for the whole of 2027, and you step off the ferry on New Year's Day. The satellite link is barely fast enough for email, so it's you, your laptop and whatever tools you brought. Every day someone at the station will bring you a problem. Solve them, keep the station running, and by December the crew might just have enough results to keep Skerra open for another year.</p>
<p>The crew are <b>Bram</b>, the engineer, who keeps the pumps and generators alive; <b>Teo</b>, the ecologist, out in all weathers counting things; <b>Ines</b>, who runs the cameras and the darkroom; <b>Mags</b>, on the radio mast, listening to everything; and <b>Dot</b>, the quartermaster, who knows where every last tin of beans is.</p>`;
root.FieldDay = { LAUNCH, dayOf, makeRng, check, PROLOGUE };
})(self);
