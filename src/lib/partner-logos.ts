import lace from '@/assets/lace-logo.svg.asset.json';
import eternl from '@/assets/eternl-logo.png.asset.json';
import liqwid from '@/assets/liqwid-logo.svg.asset.json';
import sundae from '@/assets/sundaeswap-logo.png.asset.json';
import strike from '@/assets/strike-finance-logo.svg.asset.json';
import terminal from '@/assets/tokenterminal-logo.svg.asset.json';
import midnight from '@/assets/midnight-city-logo.svg.asset.json';
import bitgo from '@/assets/bitgo-logo-lockup.svg.asset.json';
import cardano from '@/assets/cardano-logo.svg.asset.json';

export const partnerGroups = [
  { heading: 'Supported wallets', logos: [{ name: 'Lace', url: lace.url, href: 'https://www.lace.io' }, { name: 'Eternl', url: eternl.url, href: 'https://eternl.io' }] },
  { heading: 'Lending and trading', logos: [{ name: 'Liqwid', url: liqwid.url, href: 'https://app.liqwid.finance/realfi' }, { name: 'Sundae Labs', url: sundae.url, href: 'https://sundae.fi' }, { name: 'Strike Finance', url: strike.url, href: 'https://www.strikefinance.org' }] },
  { heading: 'Ecosystem and data', logos: [{ name: 'Token Terminal', url: terminal.url, href: 'https://tokenterminal.com/explorer/projects/realfi' }, { name: 'Midnight City', url: midnight.url, href: 'https://midnight.city' }, { name: 'BitGo', url: bitgo.url, href: 'https://www.bitgo.com' }, { name: 'Cardano', url: cardano.url, href: 'https://cardano.org' }] },
];