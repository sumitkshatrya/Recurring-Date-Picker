import { describe, expect, it } from 'vitest';
import { format } from 'date-fns';
import { generateRecurringDates } from './recurrenceUtils';

const range = { start: '2026-01-01', end: '2026-01-05', type: 'daily', interval: 2 };

describe('generateRecurringDates', () => {
  it('includes the start and end dates at the requested interval', () => {
    expect(generateRecurringDates(range).map(date => format(date, 'yyyy-MM-dd')))
      .toEqual(['2026-01-01', '2026-01-03', '2026-01-05']);
  });

  it('rejects invalid intervals without looping', () => {
    for (const interval of [0, -1, 1.5, Infinity, NaN]) {
      expect(generateRecurringDates({ ...range, interval })).toEqual([]);
    }
  });

  it('rejects invalid dates and recurrence types', () => {
    expect(generateRecurringDates({ ...range, start: 'invalid' })).toEqual([]);
    expect(generateRecurringDates({ ...range, type: 'unknown' })).toEqual([]);
    expect(generateRecurringDates({ ...range, end: '2025-12-31' })).toEqual([]);
  });
});
