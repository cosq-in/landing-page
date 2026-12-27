import { describe, expect, it } from 'vitest';
import { cityFrom, explain, sourceFrom } from './waitlistForm';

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
  it('points at the wrong field, and never calls a failure a success', () => {
    expect(explain({ status: 400, body: { error: 'invalid', field: 'contact' } }).field).toBe('contact');
    expect(explain({ status: 429 }).message).toMatch(/hour/);
    for (const e of [{ status: 0 }, { status: 503 }, { status: 400, body: { error: 'bad_request' } }, undefined]) expect(explain(e).message).toMatch(/not on the list yet/);
  });
});
