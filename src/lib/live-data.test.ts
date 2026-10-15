import { describe, expect, it } from 'vitest';
import { sampleLiveMetrics, STALE_AFTER_MS, isStale } from './live-data';

describe('sample live metrics', () => {
  it('gives all four boxes one identical update timestamp', () => {
    const metrics = sampleLiveMetrics();
    expect(metrics).toHaveLength(4);
    expect(new Set(metrics.map(metric => metric.updatedAt)).size).toBe(1);
  });

  it('keeps the current rate at 12.1% and variable', () => {
    expect(sampleLiveMetrics().find(metric => metric.id === 'currentRate')).toMatchObject({ value: '12.1%', isRate: true });
  });

  it('marks data stale only after 24 hours', () => {
    const updatedAt = '2026-10-15T00:00:00Z';
    const updated = Date.parse(updatedAt);
    expect(STALE_AFTER_MS).toBe(86_400_000);
    expect(isStale(updatedAt, updated + STALE_AFTER_MS)).toBe(false);
    expect(isStale(updatedAt, updated + STALE_AFTER_MS + 1)).toBe(true);
  });
});