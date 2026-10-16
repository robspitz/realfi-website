import lace from '@/assets/lace-logo.svg.asset.json';
import eternl from '@/assets/eternl-logo.png.asset.json';
import liqwid from '@/assets/liqwid-logo.svg.asset.json';
import sundae from '@/assets/sundaeswap-logo.png.asset.json';
import strike from '@/assets/strike-finance-logo.svg.asset.json';
import terminal from '@/assets/tokenterminal-logo.svg.asset.json';
import midnight from '@/assets/midnight-city-logo.svg.asset.json';

export const partnerGroups = [
  { heading: 'Supported wallets', logos: [{ name: 'Lace', url: lace.url }, { name: 'Eternl', url: eternl.url }] },
  { heading: 'Lending and trading', logos: [{ name: 'Liqwid', url: liqwid.url }, { name: 'Sundae Labs', url: sundae.url }, { name: 'Strike Finance', url: strike.url }] },
  { heading: 'Ecosystem and data', logos: [{ name: 'Token Terminal', url: terminal.url }, { name: 'Midnight City', url: midnight.url }] },
];