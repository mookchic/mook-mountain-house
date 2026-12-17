// The nine places (design/map.md). Walking takes real minutes and
// costs energy. Nobody teleports; every move is in the record.
export const PLACES = {
  house:        { name: 'the wooden house', cover: 'full' },
  teaTerrace:   { name: 'the tea terrace', cover: 'partial' },
  westTerrace:  { name: 'the west terrace', cover: 'none' },
  garden:       { name: 'the garden', cover: 'none' },
  coop:         { name: 'the chicken coop', cover: 'none' },
  pond:         { name: 'the fish pond', cover: 'shade' },
  streamPool:   { name: 'the stream pool', cover: 'none' },
  lookout:      { name: 'the ridge lookout', cover: 'none' },
  gate:         { name: 'the gate', cover: 'none' },
};
// minutes of walking between places (undirected)
const PATHS = [
  ['house','teaTerrace',0], ['house','garden',2], ['garden','coop',1],
  ['house','pond',3], ['pond','streamPool',2], ['house','westTerrace',2],
  ['house','gate',4], ['garden','lookout',8], ['house','coop',3],
  ['westTerrace','streamPool',4], ['garden','pond',2],
];
export function walkMinutes(from, to) {
  if (from === to) return 0;
  const seen = new Map([[from, 0]]);
  const queue = [from];
  while (queue.length) {
    const cur = queue.shift();
    for (const [a, b, m] of PATHS) {
      const next = a === cur ? b : b === cur ? a : null;
      if (!next) continue;
      const d = seen.get(cur) + m;
      if (d < (seen.get(next) ?? Infinity)) { seen.set(next, d); queue.push(next); }
    }
  }
  return seen.get(to) ?? Infinity;
}
