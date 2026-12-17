// Mook's Mountain House — the world's clock.
// Deterministic: the homestead runs on Asia/Bangkok time, and every
// viewer computes the same moment from the same seed. Nothing here
// reads the wall clock except now(), and the world itself never does.

export const TIMEZONE = 'Asia/Bangkok';
export const SEED = 20261209; // her birthday, the day the world was promised

// A tiny seeded random source. Same seed, same stream, everywhere.
export function rng(seed = SEED) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// The homestead's day, from a timestamp. Pure: same input, same answer.
export function homesteadTime(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIMEZONE,
    hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    weekday: 'short',
  }).formatToParts(date);
  const get = (t) => parts.find((p) => p.type === t).value;
  const hour = Number(get('hour')) % 24;
  const minute = Number(get('minute'));
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    weekday: get('weekday'),
    hour, minute,
    minutesOfDay: hour * 60 + minute,
    phase: phaseOf(hour * 60 + minute),
  };
}

// Her day's shape (design/day-rhythm.md). Golden hour is protected.
export function phaseOf(minutes) {
  if (minutes < 390) return 'night';        // before 06:30
  if (minutes < 540) return 'morning';      // chores, breakfast
  if (minutes < 720) return 'work';         // mid-morning block
  if (minutes < 840) return 'midday';       // meal, shade, nap
  if (minutes < 1020) return 'afternoon';   // second block, wander
  if (minutes < 1110) return 'golden-hour'; // west terrace, protected
  if (minutes < 1290) return 'evening';     // meal, diary
  return 'night';                           // bed ~21:30-22:00
}
