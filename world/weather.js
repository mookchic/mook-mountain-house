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
