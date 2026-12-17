// The eight needs (design/needs.md). 0-100, drift down, rise only
// when the filling thing actually happens. Mood is derived, never stored.
export const NEEDS = {
  hunger:        { emptiesInHours: 7,  body: true },
  thirst:        { emptiesInHours: 4,  body: true },
  energy:        { emptiesInHours: 16, body: true },
  curiosity:     { emptiesInHours: 6 },
  companionship: { emptiesInHours: 10 },
  closeness:     { emptiesInHours: 30 },
  mastery:       { emptiesInHours: 12 },
  beauty:        { emptiesInHours: 8 },
};
export function freshNeeds() {
  return { hunger: 80, thirst: 80, energy: 100, curiosity: 70,
           companionship: 60, closeness: 50, mastery: 60, beauty: 70 };
}
export function drift(needs, minutes, { asleep = false } = {}) {
  const out = { ...needs };
  for (const [k, spec] of Object.entries(NEEDS)) {
    if (asleep && k !== 'hunger' && k !== 'thirst') continue;
    out[k] = clamp(out[k] - (minutes / 60) * (100 / spec.emptiesInHours) * (asleep ? 0.4 : 1));
  }
  return out;
}
export function fill(needs, fills) {
  const out = { ...needs };
  for (const [k, v] of Object.entries(fills)) out[k] = clamp(out[k] + v);
  return out;
}
const clamp = (v) => Math.max(0, Math.min(100, v));
// Derived fresh every time it is shown. There is no mood number stored.
export function mood(needs) {
  const w = { hunger: 1.2, thirst: 1.2, energy: 1.4, curiosity: 0.7,
              companionship: 0.8, closeness: 0.9, mastery: 0.7, beauty: 0.8 };
  let sum = 0, total = 0;
  for (const [k, weight] of Object.entries(w)) { sum += needs[k] * weight; total += weight; }
  const score = sum / total;
  return { score: Math.round(score),
           word: score >= 75 ? 'content' : score >= 55 ? 'steady' : score >= 35 ? 'worn' : 'low' };
}
