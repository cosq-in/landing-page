/** Counts entries by a field, biggest first: [['Worli', 12], ...]. Spelling case is ignored; blanks are 'not given'. */
export function tally(entries, field) {
  const m = new Map();
  for (const e of entries) {
    const label = (e[field] || '').trim() || 'not given';
    const k = label.toLowerCase();
    const was = m.get(k);
    m.set(k, [was ? was[0] : label, (was ? was[1] : 0) + 1]);
  }
  return [...m.values()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

// Names and areas are typed by strangers. A cell starting with = + - @ would run as a formula in Excel or Sheets, so it gets a leading '.
function cell(v) {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

export function toCsv(entries) {
  const cols = ['name', 'contact', 'city', 'area', 'device', 'source', 'created_at'];
  return [cols.join(','), ...entries.map((e) => cols.map((c) => cell(e[c])).join(','))].join('\r\n');
}
