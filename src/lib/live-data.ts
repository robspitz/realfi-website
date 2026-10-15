import { currentSampleRate } from './site-content';

// TODO: [ENGINEERING] — replace these SAMPLE values with real feeds. Engineering will confirm which metrics have a live source.
export type LiveMetricId = 'tvl' | 'usdrfSupply' | 'susdrfStaked' | 'currentRate';
export type LiveMetric = { id: LiveMetricId; label: string; value: string; updatedAt: string; method: string; isRate?: boolean };

export const STALE_AFTER_MS = 24 * 60 * 60 * 1000;
export const isStale = (updatedAt: string, now = Date.now()) => now - new Date(updatedAt).getTime() > STALE_AFTER_MS;

const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000).toISOString();

export const sampleLiveMetrics = (): LiveMetric[] => [
  { id: 'tvl', label: 'Total value locked', value: '$48.2M', updatedAt: minutesAgo(4), method: 'Sum of USDrf and sUSDrf held in RealFi contracts, valued at $1 per USDrf. Measured on Cardano.' },
  { id: 'usdrfSupply', label: 'USDrf in circulation', value: '31.6M', updatedAt: minutesAgo(4), method: 'Total USDrf issued minus USDrf withdrawn. Measured on Cardano.' },
  { id: 'susdrfStaked', label: 'sUSDrf staked', value: '16.6M', updatedAt: minutesAgo(4), method: 'USDrf currently converted into sUSDrf, including amounts in the withdrawal wait. Measured on Cardano.' },
  { id: 'currentRate', label: 'Current rate (variable)', value: `${currentSampleRate}%`, updatedAt: minutesAgo(60), method: 'Annualised sUSDrf return over the last 7 days, after fees. Past rates do not predict future returns.', isRate: true },
];

/** Concept-only loader. `mode` lets reviewers preview loading, error and stale states (?live=loading|error|stale). */
export async function fetchLiveMetrics(mode: string | null = null): Promise<LiveMetric[]> {
  await new Promise(r => setTimeout(r, 700));
  if (mode === 'loading') return new Promise(() => {});
  if (mode === 'error') throw new Error('Data unavailable');
  const data = sampleLiveMetrics();
  return mode === 'stale' ? data.map(m => ({ ...m, updatedAt: new Date(Date.now() - 30 * 3600_000).toISOString() })) : data;
}
