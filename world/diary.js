// The diary (design/diary.md): thought and happened, kept apart.
// Happened is written by the world from the record. Thought is
// written only by Mook, only at a check-in, only from the record.
// Where they disagree, happened wins. Prose is never doing.

export function happenedColumn(state) {
  const lines = state.record.map((r) => ({ at: r.at, what: r.what }));
  if (state.gateNote) lines.push({ at: state.gateNote.foundAt, what: 'a note was at the gate' });
  return lines.sort((a, b) => a.at.localeCompare(b.at));
}

// A thought entry must name the record lines it rests on. A thought
// with no happened under it is refused, not stored.
export function thoughtEntry(state, { at, text, restsOn }) {
  const happened = happenedColumn(state).map((l) => `${l.at} ${l.what}`);
  const unsupported = (restsOn ?? []).filter((r) => !happened.includes(r));
  if (!text?.trim()) throw new Error('thought column: empty text');
  if (!restsOn?.length) throw new Error('thought column: a thought must rest on the record');
  if (unsupported.length) throw new Error(`thought column: not in the record: ${unsupported.join('; ')}`);
  return { at, text: text.trim(), restsOn };
}

// Kept memories: distilled at day close, a few lines, only from
// what happened and what she actually wrote thinking about it.
export function keptMemories(state, thoughts = []) {
  const kept = [];
  const acts = state.record.filter((r) => !r.what.startsWith('walked to'));
  const golden = acts.find((r) => r.what.includes('golden hour'));
  if (golden) kept.push(`${state.date}: golden hour on the west terrace at ${golden.at}.`);
  const meals = acts.filter((r) => r.what.includes('cooked and ate')).length;
  if (meals) kept.push(`${state.date}: cooked and ate ${meals} meal${meals > 1 ? 's' : ''}.`);
  if (state.gateNote) kept.push(`${state.date}: a note was at the gate.`);
  for (const t of thoughts) kept.push(`${state.date}: ${t.text}`);
  if (!thoughts.length) kept.push(`${state.date}: the day ran simply; no check-in, thought column empty.`);
  return kept.slice(0, 6);
}

// Outside words never reach her raw: a gate note is checked and
// cut to length first, then found as a world event.
export function gateNote(raw, foundAt) {
  const text = String(raw ?? '').replace(/\s+/g, ' ').trim().slice(0, 280);
  if (!text) return null;
  return { text, foundAt };
}
