import { useEffect, useState } from 'react';
import { ApiError } from './api';
import Editor from './Editor';
import Login from './Login';
import { VIEWS, loadView } from './views';
import './editor.css';

const savedView = () => { try { const v = localStorage.getItem('qe-view'); return VIEWS[v] ? v : 'kiit'; } catch { return 'kiit'; } };

export default function EditorApp() {
  const [token, setToken] = useState(null); // memory only: a page reload means logging in again
  const [view, setView] = useState(savedView);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Quest book editor';
    const meta = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' });
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    if (!token) return undefined;
    let live = true;
    loadView(token, view)
      .then((d) => live && setData(d))
      .catch((e) => {
        if (!live) return;
        if (e instanceof ApiError && e.status === 401) { setToken(null); setError('Session expired, log in again.'); } else setError(e.message);
      });
    return () => { live = false; };
  }, [token, view]);

  const switchView = (v) => {
    setData(null);
    setView(v);
    try { localStorage.setItem('qe-view', v); } catch { /* fine without it */ }
  };
  const logout = () => { setToken(null); setData(null); setError(''); };
  if (!token) return <><Login onToken={setToken} />{error && <p className="qe-error qe-center">{error}</p>}</>;
  if (!data || data.view !== view) return <p className="qe-center">{error || `Loading the ${VIEWS[view].label} map…`}</p>;
  return (
    <Editor
      key={view} token={token} view={view} views={VIEWS} onView={switchView} voxel={data.voxel} candidates={data.candidates} defaultBook={data.defaultBook}
      onLogout={logout} onAuthLost={() => { logout(); setError('Session expired, log in again.'); }}
    />
  );
}
