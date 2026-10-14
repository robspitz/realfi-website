export const yieldTarget = { min: 8, max: 10, kind: 'target' as const };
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

/** Words that must not appear in visitor-facing copy (chain-neutral, plain-English rules). */
export const bannedCopyTerms = ['Cardano', 'ADA', 'USDCx', 'Ethereum', 'EVM', 'multichain', 'unstake', 'first-loss', 'protocol take'];

export const faqs = [
  ['Is RealFi a bank or a savings account?', 'No. USDrf and sUSDrf are digital tokens, not bank deposits. They are not covered by deposit insurance, and your capital is at risk.'],
  ['Where do the returns come from?', 'sUSDrf aims to earn from real-world lending. The 8–10% target applies to sUSDrf only, after fees. Returns go up and down, are not guaranteed, and you could lose money.'],
  ['What is the difference between USDrf and sUSDrf?', 'USDrf is a stable, reserve-backed token designed to stay at $1. You can simply hold it. sUSDrf is optional: you choose to swap USDrf into it to aim for a return. sUSDrf takes losses first. USDrf may not always hold its $1 value.'],
  ['How do I get my money out?', `You can withdraw when you choose. Withdrawing from sUSDrf takes ${withdrawCooldownDays} days. Check the terms in the RealFi app first. Market conditions can affect how quickly and at what price you can exit.`],
  ['What could go wrong?', 'Borrowers may not repay, prices can move, it may be harder to sell at times, and software can have faults. sUSDrf takes losses before USDrf, but USDrf can also lose value. Please read the risk documentation before using either token.'],
  ['Where is RealFi available?', 'The RealFi app is not available everywhere. Access is restricted in the US, EU, UK and sanctioned countries; in Hong Kong it is limited to professional investors. Other platforms have their own terms. Please check the latest terms before going ahead.'],
  ['Which wallets can I use?', 'You can use supported wallets. See the app for what is currently supported.'],
  ['Is this the same as USDR?', 'No. RealFi’s USDrf and sUSDrf are not connected to the unrelated USDR project. Always check token details and official links before you do anything.'],
];
