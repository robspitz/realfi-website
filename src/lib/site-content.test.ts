import { describe, expect, it } from 'vitest';
import { canShowSection, gatedSections, lossOrder, yieldTarget } from './site-content';

describe('RealFi claim rules', () => {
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
    expect(lossOrder).toEqual(['Borrower protections & collateral', 'Stability fund', 'sUSDrf', 'USDrf']);
  });
});