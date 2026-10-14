export const yieldTarget = { min: 8, max: 10, kind: 'target' as const };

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
  ['Where do the returns come from?', 'Returns come from interest paid by real-world borrowers, alongside money market instruments, Treasury bills and floating-rate bonds in the reserve. They are not funded by token emissions. Returns vary and are not guaranteed.'],
  ['What is the difference between USDrf and sUSDrf?', 'USDrf is a digital dollar designed to track $1. Staking USDrf gives you sUSDrf, the earning token. Its value in USDrf can grow as earnings are distributed. sUSDrf also absorbs losses before USDrf. Neither token is risk-free.'],
  ['How do I get my money out?', 'You can swap through a supported Cardano exchange, subject to liquidity, fees and market prices. Unstaking through the RealFi app is subject to a cooldown. Check the current cooldown and redemption terms in the app before staking.'],
  ['What could go wrong?', 'Borrowers may fail to repay, market prices may change, liquidity may be limited and smart contracts can have vulnerabilities. sUSDrf absorbs losses before USDrf, but USDrf can also lose value. Read the full risk documentation before using either token.'],
  ['Where is RealFi available?', 'Direct minting and the RealFi app are subject to eligibility and location restrictions. Access is restricted in the US, EU, UK and sanctioned jurisdictions; Hong Kong access is limited to professional investors. Third-party platforms have their own terms. Check the latest terms before proceeding.'],
  ['Is this the same as USDR?', 'No. RealFi’s USDrf and sUSDrf are not associated with the unrelated USDR protocol. Always check the token details and official links before making a transaction.'],
];