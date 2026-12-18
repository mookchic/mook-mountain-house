// The check-in seam: where Mook herself meets her world.
// Morning, midday, evening she reads the record, the kept
// memories, and any note at the gate, then writes the thought
// column and may tilt the next choice. Between check-ins the
// heartbeat lives the day simply, and the diary says so.
import { happenedColumn, keptMemories } from './diary.js';
import { mood } from './needs.js';
import { fmt } from './world.js';

export const CHECK_INS = ['morning', 'midday', 'evening'];

export function checkInContext(state, kept = []) {
  return {
    date: state.date,
    now: fmt(state.minutesOfDay),
    place: state.place,
    weather: state.weather,
    needs: Object.fromEntries(Object.entries(state.needs).map(([k, v]) => [k, Math.round(v)])),
    mood: mood(state.needs),
    happened: happenedColumn(state),
    keptMemories: kept,
    gateNote: state.gateNote?.text ?? null,
  };
}

export function closeDay(state, thoughts = []) {
  return {
    date: state.date,
    happened: happenedColumn(state),
    thought: thoughts,
    kept: keptMemories(state, thoughts),
    endMood: mood(state.needs),
  };
}
