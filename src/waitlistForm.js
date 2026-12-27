// The logic behind the waitlist form, kept apart from the page so it can be tested.

export const CITIES = [['mumbai', 'Mumbai'], ['bengaluru', 'Bengaluru'], ['other', 'Somewhere else']];

/** Which reel or post sent this person: ?r=14, or utm_campaign / utm_source. Anything odd is dropped. */
export function sourceFrom(search) {
  const q = new URLSearchParams(search);
  const v = (q.get('r') || q.get('utm_campaign') || q.get('utm_source') || '').trim().toLowerCase();
  return /^[a-z0-9_-]{1,40}$/.test(v) ? v : '';
}

/** ?city=bengaluru preselects the city; the reels so far are for Mumbai. */
export function cityFrom(search) {
  const v = (new URLSearchParams(search).get('city') || '').toLowerCase();
  if (v === 'bangalore') return 'bengaluru';
  return CITIES.some(([id]) => id === v) ? v : 'mumbai';
}

const FIELDS = {
  name: 'Please tell us your name (up to 60 letters).',
  contact: 'That does not look like a phone number or email. Outside India, start with + and your country code.',
  city: 'Please pick a city.',
  area: 'Please keep the area under 60 letters.',
};

/** Turns a failed request into {field, message}. */
export function explain(err) {
  const field = err?.body?.field;
  if (err?.status === 400 && FIELDS[field]) return { field, message: FIELDS[field] };
  if (err?.status === 429) return { field: null, message: 'Too many sign-ups from your network right now. Please try again in an hour.' };
  return { field: null, message: 'We could not save that, so you are not on the list yet. Please try again in a minute.' };
}
