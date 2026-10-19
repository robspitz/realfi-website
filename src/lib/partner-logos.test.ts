import { describe, expect, it } from 'vitest';
import { partnerGroups } from './partner-logos';

const logos = partnerGroups.flatMap(group => group.logos);

describe('Ecosystem page partner links', () => {
  it('gives every partner logo a partner website to open', () => {
    expect(logos).toHaveLength(9);
    for (const logo of logos) {
      expect(logo.href, `${logo.name} needs a link`).toMatch(/^https:\/\/[^\s]+$/);
    }
  });

  it('sends partners with a dedicated RealFi section straight to it', () => {
    const byName = Object.fromEntries(logos.map(logo => [logo.name, logo.href]));
    expect(byName['Liqwid']).toBe('https://app.liqwid.finance/realfi');
    expect(byName['Token Terminal']).toBe('https://tokenterminal.com/explorer/projects/realfi');
  });

  it('lists Gero with the wallets and leaves BitGo out', () => {
    const byHeading = Object.fromEntries(partnerGroups.map(group => [group.heading, group.logos.map(logo => logo.name)]));
    expect(byHeading['Supported wallets']).toEqual(['Lace', 'Eternl', 'Gero']);
    expect(byHeading['Ecosystem and data']).not.toContain('BitGo');
  });
});
