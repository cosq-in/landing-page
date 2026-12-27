import { describe, expect, it } from 'vitest';
import { tally, toCsv } from './waitlistLogic';

describe('waitlist admin', () => {
  it('counts places whatever the spelling case, blanks last-named', () => {
    expect(tally([{ area: 'Worli' }, { area: 'worli ' }, { area: '' }, { area: 'Bandra' }], 'area')).toEqual([['Worli', 2], ['Bandra', 1], ['not given', 1]]);
  });
  it('escapes a spreadsheet file and defuses formulas', () => {
    const csv = toCsv([{ name: '=HYPERLINK("x")', contact: '+919876543210', city: 'mumbai', area: 'Worli, Naka', device: 'android', source: '14', created_at: 't' }]);
    expect(csv.split('\r\n')[1]).toBe(`"'=HYPERLINK(""x"")",'+919876543210,mumbai,"Worli, Naka",android,14,t`);
  });
});
