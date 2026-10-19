import { describe, expect, it } from 'vitest';
import { comparisonBenchmarks, comparisonAxisMax, comparisonAxisTicks, currentSampleRate, currentRateMethod, heroRateDisclosure, comparisonWidth, formatAnnualDollars, returnSources, returnsFootnote, returnsDisclosureText, allocationRows, allocationFootnote, comparisonFootnote, comparisonFootnoteDisclosure } from './site-content';
import { canShowSection, gatedSections, lossOrder, lossLayers, yieldTarget, withdrawCooldownDays, illustrativeAnnualReturn, liveRateUrl, faqs, bannedCopyTerms, yieldSentence, riskLine, newsPosts } from './site-content';

describe('RealFi claim rules', () => {
  const benchmark = (label: string) => {
    const found = comparisonBenchmarks.find(b => b.label === label);
    expect(found, `benchmark "${label}"`).toBeDefined();
    return found!;
  };
  it('uses 4.26% sample Treasury bills dated 13 October 2026', () => {
    expect(benchmark('Government bills (USD, 3-month)')).toMatchObject({ rate: 4.26, sourceDate: '2026-10-13', sample: true });
  });
  it('uses 0.38% sample bank savings dated 17 August 2026', () => {
    expect(benchmark('Bank savings (USD, average)')).toMatchObject({ rate: 0.38, sourceDate: '2026-08-17', sample: true });
  });
  it('lists the benchmark rows in order, each tagged sample', () => {
    expect(comparisonBenchmarks.map(b => b.label)).toEqual([
      'Competitor yield / returns (average)', 'Stablecoins, holding only',
      'Government bills (USD, 3-month)', 'Bank savings (USD, average)',
    ]);
    expect(benchmark('Competitor yield / returns (average)').rate).toBe(5.2);
    expect(benchmark('Stablecoins, holding only').rate).toBe(0);
    for (const b of comparisonBenchmarks) expect(b.sample).toBe(true);
  });
  it('keeps every named product and company out of the benchmark labels', () => {
    for (const { label } of comparisonBenchmarks) expect(label).not.toMatch(/Ethena|Sky|USDC|USDT|sUSD[ef]|Tether|Circle/i);
  });
  it('scales all comparison rates on a shared 0–20% axis', () => {
    expect(comparisonAxisMax).toBe(20);
    expect(comparisonAxisTicks).toEqual([0, 4, 8, 12, 16, 20]);
    expect(comparisonWidth(0)).toBe(0);
    expect(comparisonWidth(4.26)).toBeCloseTo(21.3);
    expect(comparisonWidth(0.38)).toBeCloseTo(1.9);
    expect(comparisonWidth(yieldTarget.min)).toBe(50);
    expect(comparisonWidth(yieldTarget.max) - comparisonWidth(yieldTarget.min)).toBe(25);
  });
  it('places the Current 12.1% sample marker inside the 10–15% target range', () => {
    expect(currentSampleRate).toBe(12.1);
    expect(comparisonWidth(currentSampleRate)).toBeCloseTo(60.5);
    expect(currentSampleRate).toBeGreaterThan(yieldTarget.min);
    expect(currentSampleRate).toBeLessThan(yieldTarget.max);
  });
  it('computes the $10,000 toggle values from the same rates, no compounding', () => {
    expect(formatAnnualDollars(yieldTarget.min)).toBe('$1,000');
    expect(formatAnnualDollars(yieldTarget.max)).toBe('$1,500');
    expect(formatAnnualDollars(benchmark('Government bills (USD, 3-month)').rate)).toBe('$426');
    expect(formatAnnualDollars(benchmark('Bank savings (USD, average)').rate)).toBe('$38');
    expect(formatAnnualDollars(benchmark('Competitor yield / returns (average)').rate)).toBe('$520');
    expect(formatAnnualDollars(benchmark('Stablecoins, holding only').rate)).toBe('$0');
  });
  it('states the hero current-rate disclosure in full', () => {
    expect(heroRateDisclosure).toBe('This is a historical figure and future results may differ. RealFi does not guarantee any specific level of returns. Variable, not guaranteed. Capital at risk. sUSDrf takes losses first.');
    expect(currentRateMethod).toMatch(/does not guarantee/i);
  });
  it('keeps the banned comparison phrases out of the comparison copy', () => {
    const copy = ['Idle money earns little. Know what yours is worth.', ...comparisonBenchmarks.map(b => b.label)].join(' ');

    for (const phrase of ['earn more', 'better than', 'safer']) expect(copy.toLowerCase()).not.toContain(phrase);
  });
  it('states the one comparison footnote and its Risks page disclosure', () => {
    expect(comparisonFootnote).toBe('Returns are illustrative, based on current APYs and the sUSDrf target range. Variable, not guaranteed. Capital at risk. sUSDrf absorbs losses first.');
    const disclosure = `${comparisonFootnoteDisclosure.before}${comparisonFootnoteDisclosure.linkLabel}${comparisonFootnoteDisclosure.after}`;
    expect(disclosure).toBe('Rates are variable and products carry different risks. Yield on investments is in part a reflection of the risk such investments bear. See our Risks page for a description of the risks of holding USDrf.');
    expect(comparisonFootnoteDisclosure.linkLabel).toBe('Risks page');
    for (const phrase of ['earn more', 'better than', 'safer']) expect(`${comparisonFootnote} ${disclosure}`.toLowerCase()).not.toContain(phrase);
  });
  it('uses the supplied 7-day withdrawal cooldown', () => { expect(withdrawCooldownDays).toBe(7); });
  it('calculates the illustrative $10,000 at 9% as $900 annually', () => { expect(illustrativeAnnualReturn(10000, 9)).toBe(900); });
  it('does not supply a live rate destination before confirmation', () => { expect(liveRateUrl).toBeNull(); });
  it('uses the updated 10–15% target, not a historical live rate', () => {
    expect(yieldTarget).toEqual({ min: 10, max: 15, kind: 'target' });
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
  it('keeps banned chain words out of FAQ and yield copy while allowing Cardano', () => {
    const copy = [yieldSentence, riskLine, ...faqs.flat()].join(' ');
    for (const term of bannedCopyTerms) expect(copy).not.toMatch(new RegExp(`\\b${term}\\b`, 'i'));
    expect(bannedCopyTerms).not.toContain('Cardano');
    expect(bannedCopyTerms).toEqual(expect.arrayContaining(['Ethereum', 'EVM', 'multichain']));
  });
  it('states the Cardano availability sentence at the end of the availability answer', () => {
    const availability = faqs.find(([question]) => question === 'Where is it available?')?.[1] ?? '';
    expect(availability.endsWith('USDrf and sUSDrf are available on Cardano.')).toBe(true);
  });
  it('mentions blockchain network risk alongside smart-contract risk', () => {
    const wrong = faqs.find(([question]) => question === 'What could go wrong?')?.[1] ?? '';
    expect(wrong).toMatch(/smart-contract risk/i);
    expect(wrong).toMatch(/blockchain network risk/i);
  });
  it('names benchmark rows without "US" or "United States"', () => {
    for (const { label } of comparisonBenchmarks) expect(label).not.toMatch(/\bUS\b|United States/i);
  });
  it('shows exactly the six spec questions and never a bracketed placeholder', () => {
    expect(faqs.map(([question]) => question)).toEqual([
      'Is RealFi a bank?',
      'Where do returns come from?',
      'USDrf vs sUSDrf?',
      'How do I withdraw or unstake?',
      'What could go wrong?',
      'Where is it available?',
    ]);
    for (const [, answer] of faqs) expect(answer).not.toMatch(/\[[A-Z]{2,}/);
  });
});

describe('returns and allocation content', () => {
  it('keeps every figure out of the "Where returns come from" copy', () => {
    const copy = [...returnSources.map(s => `${s.name} ${s.line}`), returnsFootnote, returnsDisclosureText].join(' ');
    expect(copy).not.toMatch(/\d/);
  });
  it('shows the three sample allocation rows in order, summing to 100', () => {
    expect(allocationRows.map(r => [r.name, r.share, r.status])).toEqual([
      ['Direct lending', 62, 'Active'],
      ['Government bills', 24, 'Active'],
      ['Floating-rate bonds', 14, 'Active'],
    ]);
    expect(allocationRows.reduce((sum, r) => sum + r.share, 0)).toBe(100);
  });
  it('keeps banned chain words out of the new returns and allocation copy', () => {
    const copy = [...returnSources.map(s => `${s.name} ${s.line}`), returnsFootnote, returnsDisclosureText, allocationFootnote, ...allocationRows.map(r => r.name)].join(' ');
    for (const term of bannedCopyTerms) expect(copy).not.toMatch(new RegExp(`\\b${term}\\b`, 'i'));
  });
});

describe('news articles', () => {
  it('lists the three articles with a title, a written date, a link and an image', () => {
    expect(newsPosts.map(p => p.title)).toEqual([
      'RealFi is Live on Cardano Mainnet',
      'RealFi Pioneer Season Closes Today: What This Means for You and Your R-Points',
      'RealFi Office Hours Recap: August 2026',
    ]);
    for (const post of newsPosts) {
      expect(post.date).toMatch(/^[A-Z][a-z]+ \d{1,2}, \d{4}$/);
      expect(post.href).toMatch(/^https:\/\/realfi\.co\/blog\//);
      expect(post.image).toMatch(/^https:\/\/cdn\.sanity\.io\/images\//);
    }
  });
  it('keeps banned chain words out of the news titles', () => {
    const copy = newsPosts.map(p => `${p.title} ${p.date}`).join(' ');
    for (const term of bannedCopyTerms) expect(copy).not.toMatch(new RegExp(`\\b${term}\\b`, 'i'));
  });
});

describe('risk rows', () => {
  it('labels the second row after sUSDrf, never "next"', () => {
    expect(lossLayers.map(l => [l.token, l.label])).toEqual([
      ['sUSDrf', 'Takes losses first'],
      ['USDrf', 'Takes losses after sUSDrf'],
    ]);
    for (const layer of lossLayers) expect(`${layer.label} ${layer.disclosure}`).not.toMatch(/takes losses next/i);
  });
  it('gives each row its own disclosure wording', () => {
    expect(lossLayers[0].disclosure).toBe('If the loans lose money, sUSDrf is reduced first. This is why sUSDrf has a target return, which is variable and not guaranteed.');
    expect(lossLayers[1].disclosure).toBe('USDrf is only affected if losses are larger than the funds in sUSDrf. It is designed to track $1 but is not guaranteed to hold that value, and it is not a bank deposit.');
    for (const layer of lossLayers) for (const term of bannedCopyTerms) expect(layer.disclosure).not.toMatch(new RegExp(`\\b${term}\\b`, 'i'));
  });
});
