export const yieldTarget = { min: 10, max: 15, kind: 'target' as const };
export const comparisonAxisMax = 20;
export const comparisonAxisTicks = [0, 4, 8, 12, 16, 20] as const;
/** Concept sample, not a connected live rate. Shared with the live-data box. */
export const currentSampleRate = 12.1;
/** Definition shared by the hero's current-rate popover and the live-data box. */
export const currentRateMethod = 'How this is calculated: method to be confirmed. This is a historical figure and future results may differ. RealFi does not guarantee any specific level of returns.';
/** Popover text for the hero's current-rate (i); the hero shows no other disclosure line. */
export const heroRateDisclosure = 'This is a historical figure and future results may differ. RealFi does not guarantee any specific level of returns. Variable, not guaranteed. Capital at risk. sUSDrf takes losses first.';

// TODO: [COMPETITOR AVERAGE] — the competitor row must become an average of published rates
//   for a defined set of yield-bearing stablecoins, with the date and method shown. No named
//   product or company may appear in this section.
export const comparisonBenchmarks = [
  { label: 'Competitor yield / returns (average)', rate: 5.2, sourceDate: '2026-10-13', sample: true, note: 'Average of published rates for a defined set of yield-bearing stablecoins as of [date]. Sample figure.' },
  { label: 'Stablecoins, holding only', rate: 0, sourceDate: '2026-10-13', sample: true, note: 'Stablecoins that do not pay yield to holders, as of [date]. Sample figure.' },
  { label: 'Government bills (USD, 3-month)', rate: 4.26, sourceDate: '2026-10-13', sample: true, note: 'US Treasuries 3-month yield as of 13 Oct 2026.' },
  { label: 'Bank savings (USD, average)', rate: 0.38, sourceDate: '2026-08-17', sample: true, note: 'FDIC national average rate for savings deposits as of 17 Aug 2026.' },
] as const;
export const susdrfTargetNote = 'Target return, not a promise. The current rate is a historical figure and future results may differ. RealFi does not guarantee any specific level of returns.';
/** Popover on the sUSDrf card in the two-token section: what "takes losses first" means there. */
export const susdrfLossPopover = {
  label: 'What takes losses first means for sUSDrf',
  title: 'What “takes losses first” means',
  paragraphs: [
    'If loans are not repaid and the borrower protections and stability fund are used up, sUSDrf holders bear the loss before USDrf holders. sUSDrf holders opt in to this extra risk for a target return, which is variable and not guaranteed.',
    'USDrf takes losses only after sUSDrf is used up.',
  ],
} as const;
/** The one legal line under the comparison chart, 16px below the axis labels. */
export const comparisonFootnote = 'Returns are illustrative, based on current APYs and the sUSDrf target range. Variable, not guaranteed. Capital at risk. sUSDrf absorbs losses first.';
/** The (i) after that line. "Risks page" opens the same documentation as the footer's "Risks" link. */
export const comparisonFootnoteDisclosure = {
  label: 'About this comparison',
  title: 'About this comparison',
  before: 'Rates are variable and products carry different risks. Yield on investments is in part a reflection of the risk such investments bear. See our ',
  linkLabel: 'Risks page',
  after: ' for a description of the risks of holding USDrf.',
} as const;
export function comparisonWidth(rate: number) { return rate / comparisonAxisMax * 100; }
/** Dollar view for the comparison toggle: $10,000 at the annual rate, no compounding. */
export function formatAnnualDollars(rate: number) { return `$${Math.round(illustrativeAnnualReturn(10000, rate)).toLocaleString('en-US')}`; }
// ===== How it works: where returns come from (supplied copy; no figures) =====
export const returnSources = [
  { name: 'Direct lending', line: 'Loans to real businesses, repaid with interest.' },
  { name: 'Government bills', line: 'Short-term government debt.' },
  { name: 'Floating-rate bonds', line: 'Bonds whose interest moves with market rates.' },
] as const;
/** The one small line under the "See where it goes" table. Its (i) opens returnsDisclosureText. */
export const returnsFootnote = "Our loans are senior, with the borrower's own equity beneath them as a buffer. Target return is variable and not guaranteed. Capital at risk. sUSDrf absorbs losses first.";
export const returnsDisclosureText = "Our loans are senior; the borrower's own equity sits beneath them as a buffer. Equity buffers reduce the risk of loss on a loan but do not remove it. Returns are variable and not guaranteed. Capital is at risk.";

// ===== See where it goes: sample allocation (concept data, not connected) =====
// TODO: [ENGINEERING] replace with the real allocation feed before launch.
export const allocationRows = [
  { name: 'Direct lending', description: 'Loans to real businesses', share: 62, status: 'Active' },
  { name: 'Government bills', description: 'Short-term government debt', share: 24, status: 'Active' },
  { name: 'Floating-rate bonds', description: 'Bonds whose interest moves with market rates', share: 14, status: 'Active' },
] as const;
export const allocationFootnote = 'More asset types can be added over time.';

export const withdrawCooldownDays = 7;
export function illustrativeAnnualReturn(principal: number, rate: number) { return principal * rate / 100; }
// TODO: [LIVE RATE URL] — only display the See live rate link when supplied.
export const liveRateUrl: string | null = null;
// TODO: [RISK DOCS URL] — keep the general documentation link until supplied.
// TODO: [ONE AGREED ASSET LIST AND ONE EXPLANATION OF WHERE RETURNS COME FROM].
// TODO: [CONFIRMED LOSS ORDER] — do not assert a complete order until confirmed.
// TODO: [USDrf REDEMPTION/SWAP DETAILS].
// TODO: [CONFIRM WITH LEGAL] — "after fees" in main copy; exact fee wording lives in the yield popover.
// TODO: Uploaded availability answer ends at “US, EU, UK or”; confirm remaining wording.

export const yieldSentence = `Opt in to sUSDrf for a target yield of ${yieldTarget.min}–${yieldTarget.max}% from real-world lending.`;
export const riskLine = 'Variable, not guaranteed. Capital at risk. sUSDrf absorbs losses first.';

export const gatedSections = [
  { id: 'proof', visible: false, evidenceUrl: null },
  { id: 'audits', visible: false, evidenceUrl: null },
  { id: 'plan', visible: false, evidenceUrl: null },
];

export function canShowSection(section: { visible: boolean; evidenceUrl: string | null }) {
  return section.visible && Boolean(section.evidenceUrl);
}

export const lossOrder = ['Borrower protections & collateral', 'Stability fund', 'sUSDrf', 'USDrf'];

// ===== Risk, in the open: one disclosure per loss row =====
export const lossLayers = [
  { token: 'sUSDrf', label: 'Takes losses first', disclosure: 'If the loans lose money, sUSDrf is reduced first. This is why sUSDrf has a target return, which is variable and not guaranteed.' },
  { token: 'USDrf', label: 'Takes losses after sUSDrf', disclosure: 'USDrf is only affected if losses are larger than the funds in sUSDrf. It is designed to track $1 but is not guaranteed to hold that value, and it is not a bank deposit.' },
] as const;

/** Words that must not appear in visitor-facing copy. "Cardano" is the one permitted network name (added 14 Oct 2026); Ethereum/EVM/multichain stay banned. "unstake" was unbanned 16 Oct 2026 when the copy moved to unstaking wording. */
export const bannedCopyTerms = ['ADA', 'USDCx', 'Ethereum', 'EVM', 'multichain', 'first-loss', 'protocol take'];

/**
 * The six questions and answers from the homepage spec, kept in spec order.
 * Visitor-facing text never shows a bracketed placeholder: the spec's
 * [ASSET LIST / SOURCE], [USDrf REDEMPTION/SWAP DETAILS] and the truncated
 * territory list stay out of the copy until they are supplied.
 */
// TODO: [ONE AGREED ASSET LIST AND ONE EXPLANATION OF WHERE RETURNS COME FROM] —
//   the updated answer is "The 10–15% target for sUSDrf comes from [ASSET LIST / SOURCE]";
//   "real-world lending" is used until the agreed list and explanation arrive.
// TODO: [USDrf REDEMPTION/SWAP DETAILS] — the spec answer to "How do I withdraw?" ends
//   with this placeholder, so that sentence stays out of the copy until supplied.
// TODO: [CONFIRM WITH LEGAL] — the spec answer to "Where is it available?" is cut off in
//   the source at "the US, EU, UK or"; confirm the full list and the exact wording.
export const faqs = [
  ['Is RealFi a bank?', 'No. It is not a bank, USDrf is not a deposit, and there is no deposit insurance.'],
  ['Where do returns come from?', `The ${yieldTarget.min}–${yieldTarget.max}% target for sUSDrf comes from real-world lending. It is a target after fees, variable, and not guaranteed.`],
  ['USDrf vs sUSDrf?', 'USDrf is the liquid stable token designed to track $1. sUSDrf is the staked token that targets returns and absorbs losses first.'],
  ['How do I withdraw or unstake?', `Withdrawals from sUSDrf have a ${withdrawCooldownDays}-day cooldown.`],
  ['What could go wrong?', 'Borrower defaults, smart-contract risk, market and liquidity risk. There is also blockchain network risk. sUSDrf absorbs losses first, USDrf may not hold its target value, and capital is at risk.'],
  ['Where is it available?', 'Not available to persons in the US, EU, UK or sanctioned countries. USDrf and sUSDrf are available on Cardano.'],
];

// ===== News: the three articles shown on the homepage and on /news =====
// TODO: [NEWS FEED] — replace with the published blog feed before launch.
export const newsPosts = [
  { title: 'RealFi is Live on Cardano Mainnet', date: 'October 1, 2026', href: 'https://realfi.co/blog/realfi-is-live-on-cardano', image: 'https://cdn.sanity.io/images/yyy4usl2/production/15bd3dda0be8260047913c871b418cf049e7ee50-8192x5461.jpg?q=85&auto=format&w=1200' },
  { title: 'RealFi Pioneer Season Closes Today: What This Means for You and Your R-Points', date: 'September 29, 2026', href: 'https://realfi.co/blog/realfi-pioneer-season-closes', image: 'https://cdn.sanity.io/images/yyy4usl2/production/30d3e071eac4f3e821b8f7a27843aae0dc399a95-1920x1280.jpg?q=85&auto=format&w=1200' },
  { title: 'RealFi Office Hours Recap: August 2026', date: 'September 4, 2026', href: 'https://realfi.co/blog/realfi-office-hours-recap-august-2026', image: 'https://cdn.sanity.io/images/yyy4usl2/production/15bd3dda0be8260047913c871b418cf049e7ee50-8192x5461.jpg?q=85&auto=format&w=1200' },
] as const;
