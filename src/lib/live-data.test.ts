import { describe, expect, it } from 'vitest';
import { isStale, sampleLiveMetrics } from './live-data';

describe('live data', () => {
  it('uses the supplied 12.1% current sample rate', () => {
    expect(sampleLiveMetrics().find(m => m.id === 'currentRate')?.value).toBe('12.1%');
  });
  it('marks data older than 24 hours as stale', () => {
    const now = Date.parse('2026-10-14T12:00:00Z');
    expect(isStale('2026-10-13T11:59:00Z', now)).toBe(true);
    expect(isStale('2026-10-13T12:01:00Z', now)).toBe(false);
  });
  it('labels every rate box "Current rate (variable)"', () => {
    sampleLiveMetrics().filter(m => m.isRate).forEach(m => expect(m.label).toBe('Current rate (variable)'));
  });
  it('has exactly the four concept metrics', () => {
    expect(sampleLiveMetrics().map(m => m.id)).toEqual(['tvl', 'usdrfSupply', 'susdrfStaked', 'currentRate']);
  });
  it('says the three volume metrics are measured on Cardano, and the rate box is not', () => {
    const metrics = sampleLiveMetrics();
    for (const id of ['tvl', 'usdrfSupply', 'susdrfStaked']) {
      expect(metrics.find(m => m.id === id)?.method).toMatch(/Measured on Cardano\.$/);
    }
    expect(metrics.find(m => m.id === 'currentRate')?.method).not.toMatch(/Cardano/);
  });
});
