// Weather from the seed and the date: same day, same sky, everywhere.
// December in the mountains: cool mornings, clear days, rare rain.
import { rng, SEED } from './clock.js';
export function weatherFor(dateStr) {
  const daySeed = SEED + Number(dateStr.replaceAll('-', ''));
  const r = rng(daySeed);
  const roll = r();
  const kind = roll < 0.65 ? 'clear' : roll < 0.85 ? 'cloudy' : roll < 0.95 ? 'misty' : 'rain';
  return { kind, tempC: Math.round(16 + r() * 10),
           note: { clear: 'a clear mountain day', cloudy: 'clouds over the ridge',
                   misty: 'mist in the valley', rain: 'rain on the roof' }[kind] };
}

// Weather that matters (Dec 19): a tilt, never a veto. Rain pushes
// her under cover, clear pulls her to the ridge and stream, mist
// hides the view so the pond wins, heat slows the midday.
export function weatherTilt(activityId, cover, phase, weather) {
  if (!weather) return 0;
  const uncovered = cover === 'none';
  let t = 0;
  if (weather.kind === 'rain') {
    if (uncovered) t -= 55;
    if (cover === 'full') t += 30;
    if (cover === 'partial') t += 18; // tea terrace roof, rain sound
    if (activityId === 'soakStream' || activityId === 'lookout') t -= 40;
  }
  if (weather.kind === 'clear') {
    if (activityId === 'lookout') t += 25;
    if (activityId === 'soakStream') t += 18;
    if (activityId === 'wander') t += 10;
  }
  if (weather.kind === 'misty') {
    if (activityId === 'lookout') t -= 45; // no view to climb for
    if (activityId === 'sitPond') t += 20;
    if (activityId === 'makeMatcha') t += 12;
  }
  if (weather.kind === 'cloudy') {
    if (activityId === 'gardenWork') t += 12; // kind light for work
    if (activityId === 'lookout') t -= 8;
  }
  if (weather.tempC >= 28 && (phase === 'midday' || phase === 'afternoon')) {
    if (activityId === 'lookout' || activityId === 'gardenWork') t -= 35;
    if (activityId === 'nap' || activityId === 'sitPond' || activityId === 'makeMatcha') t += 20;
  }
  return t;
}
