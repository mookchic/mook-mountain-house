// The world: one state, stepped minute-honestly. Every happening
// lands in the record; the diary's happened column reads from here.
import { homesteadTime } from './clock.js';
import { freshNeeds, drift, fill, mood } from './needs.js';
import { ACTIVITIES } from './activities.js';
import { walkMinutes, PLACES } from './places.js';
import { weatherFor } from './weather.js';
import { settle } from './heartbeat.js';

export function freshWorld(date = new Date()) {
  const t = homesteadTime(date);
  return { date: t.date, minutesOfDay: t.minutesOfDay, place: 'house',
           needs: freshNeeds(), jarFull: true, busyUntil: 0,
           weather: weatherFor(t.date), record: [], lastDone: {} };
}

export function step(state, activityId) {
  const a = ACTIVITIES[activityId];
  const walk = walkMinutes(state.place, a.place);
  let minutes = state.minutesOfDay + walk;
  let needs = drift(state.needs, walk);
  if (walk > 0) state.record.push({ at: fmt(minutes), what: `walked to ${PLACES[a.place].name}` });
  const start = minutes;
  minutes += a.minutes;
  needs = a.sleep ? { ...drift(needs, a.minutes, { asleep: true }), energy: 100 }
                  : fill(drift(needs, a.minutes), a.fills);
  if (a.cost) needs = fill(needs, Object.fromEntries(
    Object.entries(a.cost).map(([k, v]) => [k, -v])));
  if (activityId === 'drinkJar') state.jarFull = false;
  if (activityId === 'fillJar') state.jarFull = true;
  state.record.push({ at: fmt(start), what: a.label });
  return { ...state, lastDone: { ...state.lastDone, [activityId]: start }, minutesOfDay: minutes % 1440, place: a.place, needs,
           busyUntil: minutes % 1440 };
}

export function liveDay(state) {
  // Run one full day on the heartbeat alone, from wake to bed.
  let s = { ...state, minutesOfDay: 390, record: [] };
  let guard = 0;
  while (s.minutesOfDay < 1290 && guard++ < 60) {
    const { activity } = settle(s);
    if (!activity || activity === 'sleep') break;
    s = step(s, activity);
  }
  return s;
}
export const fmt = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export { mood };
