import { describe, expect, it } from 'vitest';
import { DEVICES, cityFrom, deviceFrom, explain, sourceFrom } from './waitlistForm';

describe('waitlist form', () => {
  it('reads which reel sent someone', () => {
    expect(sourceFrom('?r=14')).toBe('14');
    expect(sourceFrom('?utm_source=IG&utm_campaign=NYE-14')).toBe('nye-14');
    expect(sourceFrom('?utm_source=instagram')).toBe('instagram');
    expect(sourceFrom('?r=<script>')).toBe('');
    expect(sourceFrom('')).toBe('');
  });
  it('preselects a city', () => {
    expect(cityFrom('?city=Bangalore')).toBe('bengaluru');
    expect(cityFrom('?city=other')).toBe('other');
    expect(cityFrom('?city=delhi')).toBe('mumbai');
  });
  it('knows the phone of people the web app sent, and asks everyone else', () => {
    expect(deviceFrom('?r=web-android')).toBe('android');
    for (const q of ['', '?r=web-computer', '?r=14', '?r=web-android-2']) expect(deviceFrom(q)).toBe('');
    expect(DEVICES.map(([id]) => id)).toEqual(['android', 'iphone', 'other']); // what Honbu accepts
  });
  it('asks Android people for an email, and nobody else', () => {
    const bad = { status: 400, body: { field: 'contact' } };
    expect(explain(bad, 'android').message).toMatch(/email/);
    expect(explain(bad, 'android').message).not.toMatch(/phone/);
    expect(explain(bad, 'iphone').message).toMatch(/phone/);
    expect(explain({ status: 400, body: { field: 'device' } }).field).toBe('device');
  });
  it('points at the wrong field, and never calls a failure a success', () => {
    expect(explain({ status: 400, body: { error: 'invalid', field: 'contact' } }).field).toBe('contact');
    expect(explain({ status: 429 }).message).toMatch(/hour/);
    for (const e of [{ status: 0 }, { status: 503 }, { status: 400, body: { error: 'bad_request' } }, undefined]) expect(explain(e).message).toMatch(/not on the list yet/);
  });
});
