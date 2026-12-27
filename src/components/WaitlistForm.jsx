import { useEffect, useState } from 'react';
import { BASE, request } from '../editor/api';
import { CITIES, DEVICES, cityFrom, deviceFrom, explain, sourceFrom } from '../waitlistForm';

export default function WaitlistForm() {
  const search = window.location.search;
  const [device, setDevice] = useState(() => deviceFrom(search));
  const android = device === 'android'; // they become testers, and Google Play adds testers by email
  const [city, setCity] = useState(() => cityFrom(search));
  const [state, setState] = useState('idle'); // idle | saving | done
  const [error, setError] = useState(null);

  // The server sleeps when nobody uses it and takes about half a minute to wake. Waking it as the page opens means it is ready by the
  // time someone has filled the form in.
  useEffect(() => {
    fetch(`${BASE}/health`).catch(() => { /* the real request reports any trouble */ });
  }, []);

  const submit = async (ev) => {
    ev.preventDefault();
    if (state === 'saving') return;
    const form = ev.currentTarget;
    const f = Object.fromEntries(new FormData(form));
    setState('saving');
    setError(null);
    try {
      await request('/api/waitlist', { body: { ...f, source: sourceFrom(search) } });
      setState('done');
    } catch (e) {
      const why = explain(e, f.device);
      setError(why);
      setState('idle');
      if (why.field) form.elements[why.field]?.focus();
    }
  };

  if (state === 'done') {
    return (
      <div className="blk wl wl-done" id="join" role="status">
        <h2>You're in!</h2>
        <p>{android ? 'We will email you a tester link for the Android app.' : 'You are on the waitlist. We will message you when Kurukuru opens near you.'}</p>
      </div>
    );
  }
  const bad = (name) => (error?.field === name ? { 'aria-invalid': true, 'aria-describedby': 'wl-error' } : {});
  return (
    <form className="blk wl" id="join" onSubmit={submit}>
      <h2>Join the waitlist</h2>
      <label>Your name<input name="name" autoComplete="name" maxLength={60} required {...bad('name')} /></label>
      <label>Your phone
        <select name="device" value={device} onChange={(e) => { setDevice(e.target.value); setError(null); }} required {...bad('device')}>
          <option value="" disabled>Pick one</option>
          {DEVICES.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <label>{android ? 'Your Google Play email' : 'Phone or email'}
        <input name="contact" type={android ? 'email' : 'text'} autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={120} placeholder={android ? 'you@gmail.com' : '98765 43210'} required {...bad('contact')} />
      </label>
      <div className="wl-two">
        <label>City
          <select name="city" value={city} onChange={(e) => setCity(e.target.value)}>
            {CITIES.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label>Area (optional)<input name="area" maxLength={60} placeholder={{ mumbai: 'Worli', bengaluru: 'Indiranagar' }[city] || 'Your area'} {...bad('area')} /></label>
      </div>
      <label className="wl-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {error && <p className="wl-error" id="wl-error" role="alert">{error.message}</p>}
      <button className="btn" disabled={state === 'saving'}>{state === 'saving' ? 'Saving…' : 'Join the waitlist'}</button>
      <p className="wl-note">We will only use this to tell you about Kurukuru. <a href="/privacy">Privacy</a></p>
    </form>
  );
}
