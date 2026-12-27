import { useCallback, useEffect, useState } from 'react';
import { ApiError, listWaitlist, removeWaitlist } from './api';
import { tally, toCsv } from './waitlistLogic';

const top = (entries, field) => tally(entries, field).slice(0, 8).map(([k, n]) => `${k} ${n}`).join(' · ');

export default function Waitlist({ token, onAuth }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [asking, setAsking] = useState(null); // the row waiting for a second click

  const failed = useCallback((e) => { if (e instanceof ApiError && e.status === 401) onAuth(); else setError(e.message); }, [onAuth]);
  const load = useCallback(() => { listWaitlist(token).then((d) => { setData(d); setError(''); }).catch(failed); }, [token, failed]);
  useEffect(load, [load]);

  const remove = (id) => { removeWaitlist(token, id).then(() => { setAsking(null); load(); }).catch(failed); };
  const download = () => {
    const url = URL.createObjectURL(new Blob(['\ufeff', toCsv(data.entries)], { type: 'text/csv;charset=utf-8' }));
    Object.assign(document.createElement('a'), { href: url, download: 'kurukuru-waitlist.csv' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  if (!data) return error ? <p className="ad-msg error">{error}</p> : <p className="ad-muted">Loading…</p>;
  const { entries, total } = data;
  return (
    <div className="ad-cards">
      {error && <p className="ad-msg error">{error}</p>}
      <div className="ad-row">
        <b>{total} {total === 1 ? 'person' : 'people'}</b>
        <button type="button" onClick={load}>Refresh</button>
        <button type="button" onClick={download} disabled={!entries.length}>Download spreadsheet</button>
        {entries.length < total && <span className="ad-muted">Showing the newest {entries.length}. The spreadsheet has the same rows.</span>}
      </div>
      {entries.length > 0 && (
        <div className="ad-card">
          <p className="ad-now"><b>Cities:</b> {top(entries, 'city')}</p>
          <p className="ad-now"><b>Areas:</b> {top(entries, 'area')}</p>
          <p className="ad-now"><b>Phones:</b> {top(entries, 'device')}</p>
          <p className="ad-now"><b>Came from:</b> {top(entries, 'source')}</p>
        </div>
      )}
      <table className="ad-table">
        <thead><tr><th>When</th><th>Name</th><th>Contact</th><th>City</th><th>Area</th><th>Phone</th><th>From</th><th /></tr></thead>
        <tbody>
          {entries.length === 0 && <tr><td colSpan="8" className="ad-muted">Nobody yet.</td></tr>}
          {entries.map((e) => (
            <tr key={e.id}>
              <td>{new Date(e.created_at).toLocaleString()}</td><td>{e.name}</td><td>{e.contact}</td><td>{e.city}</td><td>{e.area}</td><td>{e.device}</td><td>{e.source}</td>
              <td>{asking === e.id
                ? <><button type="button" className="ad-danger" onClick={() => remove(e.id)}>Delete for good</button> <button type="button" onClick={() => setAsking(null)}>Keep</button></>
                : <button type="button" onClick={() => setAsking(e.id)}>Remove</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
