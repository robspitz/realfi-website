import { createFileRoute, Link } from '@tanstack/react-router';
import { Launch, MobileAppBar, SiteFooter, SiteHeader } from '@/components/realfi-shell';
import { InfoPopover, ScrollReveal } from '@/components/realfi-interactions';
import { lossLayers } from '@/lib/site-content';
import usdrfImage from '@/assets/realfi-new-usdrf.jpg.asset.json';

export const Route = createFileRoute('/usdrf')({
  head: () => ({ meta: [
    { title: 'USDrf — RealFi' },
    { name: 'description', content: 'USDrf is stable money to hold, designed to track $1. It takes losses after sUSDrf and is not a bank deposit. Capital at risk.' },
    { property: 'og:title', content: 'USDrf — RealFi' },
    { property: 'og:description', content: 'Stable money to hold. Designed to track $1.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: UsdrfPage,
});

function UsdrfPage() {
  const usdrfLayer = lossLayers[1];
  return <>
    <ScrollReveal />
    <SiteHeader />
    <main id="main">
      <section className="section token-page" aria-labelledby="token-page-title"><div className="site-width">
        <div className="token-hero">
          <div className="token-hero-copy">
            <h1 id="token-page-title" className="rb-heading">USDrf</h1>
            <p className="token-sub">Stable money to hold. Designed to track $1.</p>
            <ul className="token-facts">
              <li>Designed to track $1</li>
              <li>Takes losses after sUSDrf<InfoPopover label="About USDrf losses" title="About USDrf"><p>{usdrfLayer?.disclosure}</p></InfoPopover></li>
              <li>Not a bank deposit</li>
            </ul>
            <div className="rb-hero-actions token-actions"><Launch className="large" /><Link to="/susdrf" className="text-link">Opt in to sUSDrf</Link></div>
            <div className="token-notes">
              <p className="rb-returns-note">USDrf is designed to track $1 but may not hold that value. Capital at risk.</p>
              <p className="rb-returns-note">Available only where permitted. <InfoPopover label="Eligibility and restricted regions" title="Eligibility and restricted regions" trigger={<button type="button" className="token-note-link">See eligibility and restricted regions</button>}><p>Use of the RealFi app is subject to eligibility and territory restrictions, including the United States, European Union, United Kingdom and sanctioned jurisdictions.</p><p>Access in Hong Kong is limited to professional investors.</p></InfoPopover></p>
            </div>
          </div>
          <img className="token-hero-image" src={usdrfImage.url} alt="" width={1145} height={768} />
        </div>
      </div></section>
    </main>
    <SiteFooter />
    <MobileAppBar />
  </>;
}
