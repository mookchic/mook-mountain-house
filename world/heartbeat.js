// The heartbeat: three settles. Bedtime never asks. Busy is left
// alone. Free means a choice is due, and the needs tilt it.
// Between Mook's real check-ins, this is how the world lives.
import { phaseOf } from './clock.js';
import { ACTIVITIES } from './activities.js';
import { walkMinutes, PLACES } from './places.js';
import { weatherTilt } from './weather.js';

export function settle(state) {
  const phase = phaseOf(state.minutesOfDay);
  if (phase === 'night') return { kind: 'bedtime', activity: 'sleep' };
  if (state.busyUntil > state.minutesOfDay) return { kind: 'busy' };
  return { kind: 'free', activity: choose(state, phase) };
}

// Body needs veto; the rest tilt. Golden hour is protected.
export function choose(state, phase) {
  const n = state.needs;
  // Golden hour, once: one sitting timed to the sunset, never twice.
  if (phase === 'golden-hour' && !state.lastDone?.goldenHour && state.minutesOfDay >= 1035) return 'goldenHour';
  if (phase === 'evening' && state.minutesOfDay >= 1230) {
    // Wind down once, write the day down once, then bed — not nap on nap.
    if ((state.lastDone?.nap ?? 0) < 1200) return 'nap';
    return state.lastDone?.writeDiary ? 'sleep' : 'writeDiary';
  }
  if (n.energy < 15) return 'nap';
  if (n.thirst < 30) {
    if ((state.jarDrinks ?? 0) > 0) return 'drinkJar';
    return state.minutesOfDay >= 1080 ? 'makeMatcha' : 'fillJar'; // no stream trips after golden hour; evening tea instead
  }
  if (n.hunger < 30) return 'cookMeal';
  // Tilt: score each activity by how empty the needs it fills are,
  // minus the walk to get there.
  let best = 'wander', bestScore = -Infinity;
  for (const [id, a] of Object.entries(ACTIVITIES)) {
    if (a.sleep || id === 'goldenHour') continue;
    if (id === 'cookMeal' && n.hunger > 50) continue; // meals when hungry, not on a timer
    if (id === 'eatRaw' && (n.hunger > 70 || n.hunger < 35)) continue; // garden fruit is a snack, not a meal
    if (['lookout','checkGate','soakStream','gardenWork','tendFlowers','wander'].includes(id) && phase === 'evening') continue; // no dark paths or garden work by night
    if (id === 'drinkJar' && !(state.jarDrinks > 0)) continue; // an empty jar fills nothing
    if (id === 'fillJar' && state.jarDrinks >= 3) continue; // a full jar needs no trip
    let score = 0;
    for (const [need, amount] of Object.entries(a.fills)) {
      score += (100 - n[need]) * (amount / 100);
    }
    score -= walkMinutes(state.place, a.place) * 1.5;
    score += weatherTilt(id, PLACES[a.place].cover, phase, state.weather);
    if (id === 'eatRaw') score += 18; // a person snacks from her own garden
    const since = state.minutesOfDay - (state.lastDone?.[id] ?? -9999);
    if (since < 240) score -= (240 - since) / 6; // variety: she does not repeat herself all day
    // Novelty: a place she has not been today pulls; the third visit
    // to one place pushes hard the other way. Home and the chickens
    // are exempt — she lives there, they need her.
    if (a.place !== 'house' && a.place !== 'coop') {
      const v = state.visits?.[a.place] ?? 0;
      score += v === 0 ? 14 : v === 1 ? -14 : -30 * (v - 1);
    }
    // Curiosity, when it is empty, actually pulls toward the things
    // that fill it — the stream, the pond and the gate compete with
    // the ridge instead of losing to the garden every time.
    if (a.fills.curiosity) score += (100 - n.curiosity) * 0.12;
    if (id === 'writeDiary') score += phase === 'evening' && !state.lastDone?.writeDiary ? 25 : -60; // once, in the evening
    if (score > bestScore) { bestScore = score; best = id; }
  }
  return best;
}
