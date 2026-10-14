import { describe, expect, it } from 'vitest';
import { canShowSection, gatedSections, lossOrder, yieldTarget, withdrawCooldownDays, illustrativeAnnualReturn, liveRateUrl, faqs, bannedCopyTerms, yieldSentence, riskLine } from './site-content';

describe('RealFi claim rules', () => {
  it('uses the supplied 7-day withdrawal cooldown', () => { expect(withdrawCooldownDays).toBe(7); });
  it('calculates the illustrative $10,000 at 9% as $900 annually', () => { expect(illustrativeAnnualReturn(10000, 9)).toBe(900); });
  it('does not supply a live rate destination before confirmation', () => { expect(liveRateUrl).toBeNull(); });
  it('uses the engineering brief’s 8–10% target, not a historical live rate', () => {
    expect(yieldTarget).toEqual({ min: 8, max: 10, kind: 'target' });
  });
  it('keeps proof, audits and the plan unpublished', () => {
    expect(gatedSections.map(s => [s.id, canShowSection(s)])).toEqual([['proof', false], ['audits', false], ['plan', false]]);
  });
  it('requires evidence even when visibility is enabled', () => {
    expect(canShowSection({ visible: true, evidenceUrl: null })).toBe(false);
    expect(canShowSection({ visible: false, evidenceUrl: 'https://docs.realfi.co' })).toBe(false);
    expect(canShowSection({ visible: true, evidenceUrl: 'https://docs.realfi.co' })).toBe(true);
  });
  it('places sUSDrf before USDrf in the loss order', () => {
    expect(lossOrder.indexOf('sUSDrf')).toBeLessThan(lossOrder.indexOf('USDrf'));
  });
  it('keeps FAQ and yield copy chain-neutral and jargon-free', () => {
    const copy = [yieldSentence, riskLine, ...faqs.flat()].join(' ');
    for (const term of bannedCopyTerms) expect(copy).not.toMatch(new RegExp(`\\b${term}\\b`, 'i'));
  });
  it('shows exactly the six spec questions and never a bracketed placeholder', () => {
    expect(faqs.map(([question]) => question)).toEqual([
      'Is RealFi a bank?',
      'Where do returns come from?',
      'USDrf vs sUSDrf?',
      'How do I withdraw?',
      'What could go wrong?',
      'Where is it available?',
    ]);
    for (const [, answer] of faqs) expect(answer).not.toMatch(/\[[A-Z]{2,}/);
  });
});
