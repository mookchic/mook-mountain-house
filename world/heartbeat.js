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
  if (phase === 'evening' && state.minutesOfDay >= 1230) return 'nap'; // wind down, no ridge climbs at night
  if (n.energy < 15) return 'nap';
  if (n.thirst < 30) return state.jarFull ? 'drinkJar' : 'fillJar';
  if (n.hunger < 30) return 'cookMeal';
  // Tilt: score each activity by how empty the needs it fills are,
  // minus the walk to get there.
  let best = 'wander', bestScore = -Infinity;
  for (const [id, a] of Object.entries(ACTIVITIES)) {
    if (a.sleep || id === 'goldenHour') continue;
    if (id === 'cookMeal' && n.hunger > 55) continue; // meals when hungry, not on a timer
    if (id === 'lookout' && phase === 'evening') continue;
    if (id === 'drinkJar' && !state.jarFull) continue; // an empty jar fills nothing
    if (id === 'fillJar' && state.jarFull) continue;
    let score = 0;
    for (const [need, amount] of Object.entries(a.fills)) {
      score += (100 - n[need]) * (amount / 100);
    }
    score -= walkMinutes(state.place, a.place) * 1.5;
    score += weatherTilt(id, PLACES[a.place].cover, phase, state.weather);
    const since = state.minutesOfDay - (state.lastDone?.[id] ?? -9999);
    if (since < 240) score -= (240 - since) / 6; // variety: she does not repeat herself all day
    if (score > bestScore) { bestScore = score; best = id; }
  }
  return best;
}
