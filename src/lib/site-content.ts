export const yieldTarget = { min: 8, max: 10, kind: 'target' as const };
export const unstakeCooldownDays = 7;
export function illustrativeAnnualReturn(principal: number, rate: number) { return principal * rate / 100; }
// TODO: [LIVE RATE URL] — only display the See live rate link when supplied.
export const liveRateUrl: string | null = null;
// TODO: [RISK DOCS URL] — keep the general documentation link until supplied.
// TODO: [ONE AGREED ASSET LIST AND ONE EXPLANATION OF WHERE RETURNS COME FROM].
// TODO: [CONFIRMED LOSS ORDER] — do not assert a complete order until confirmed.
// TODO: [USDrf REDEMPTION/SWAP DETAILS].
// TODO: Uploaded availability answer ends at “US, EU, UK or”; confirm remaining wording.

export const gatedSections = [
  { id: 'proof', visible: false, evidenceUrl: null },
  { id: 'audits', visible: false, evidenceUrl: null },
  { id: 'plan', visible: false, evidenceUrl: null },
];

export function canShowSection(section: { visible: boolean; evidenceUrl: string | null }) {
  return section.visible && Boolean(section.evidenceUrl);
}

export const lossOrder = ['Borrower protections & collateral', 'Stability fund', 'sUSDrf', 'USDrf'];

export const faqs = [
  ['Is RealFi a bank or a savings account?', 'No. RealFi is financial infrastructure built on Cardano. USDrf and sUSDrf are digital tokens, not bank deposits. They are not covered by deposit insurance and your capital is at risk.'],
  ['Where do the returns come from?', 'sUSDrf targets returns from real-world credit. The 8–10% target applies to sUSDrf only, after protocol take. Returns are variable and not guaranteed. Capital is at risk.'],
  ['What is the difference between USDrf and sUSDrf?', 'USDrf is the liquid, reserve-backed stable digital dollar designed to track $1, for holding and payments. sUSDrf is the opt-in staked token that targets variable returns and absorbs losses first. USDrf may not hold its target value.'],
  ['How do I get my money out?', `sUSDrf unstaking has a ${unstakeCooldownDays}-day cooldown. Review the applicable terms in the RealFi app before unstaking or redeeming. Market and liquidity risk may affect your exit.`],
  ['What could go wrong?', 'Borrowers may fail to repay, market prices may change, liquidity may be limited and smart contracts can have vulnerabilities. sUSDrf absorbs losses before USDrf, but USDrf can also lose value. Read the full risk documentation before using either token.'],
  ['Where is RealFi available?', 'Direct minting and the RealFi app are subject to eligibility and location restrictions. Access is restricted in the US, EU, UK and sanctioned jurisdictions; Hong Kong access is limited to professional investors. Third-party platforms have their own terms. Check the latest terms before proceeding.'],
  ['Is this the same as USDR?', 'No. RealFi’s USDrf and sUSDrf are not associated with the unrelated USDR protocol. Always check the token details and official links before making a transaction.'],
];