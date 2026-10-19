import { createFileRoute, Link } from '@tanstack/react-router';
import { HandCoins, Landmark, TrendingUp } from 'lucide-react';
import { Launch, MobileAppBar, SiteFooter, SiteHeader } from '@/components/realfi-shell';
import { InfoPopover, ScrollReveal } from '@/components/realfi-interactions';
import { currentRateMethod, currentSampleRate, lossLayers, returnSources, withdrawCooldownDays, yieldTarget } from '@/lib/site-content';
import susdrfImage from '@/assets/realfi-new-susdrf.jpg.asset.json';

export const Route = createFileRoute('/susdrf')({
  head: () => ({ meta: [
    { title: 'sUSDrf — RealFi' },
    { name: 'description', content: 'sUSDrf is the opt-in staked token with a target return. It takes losses first and has a 7-day wait to unstake. Capital at risk.' },
    { property: 'og:title', content: 'sUSDrf — RealFi' },
    { property: 'og:description', content: 'Opt in for a target return. Variable, not guaranteed. Capital at risk.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: SusdrfPage,
});

function SusdrfPage() {
  const susdrfLayer = lossLayers[0];
  return <>
    <ScrollReveal />
    <SiteHeader />
    <main id="main">
      <section className="section token-page" aria-labelledby="token-page-title"><div className="site-width">
        <div className="token-hero">
          <div className="token-hero-copy">
            <h1 id="token-page-title" className="rb-heading">sUSDrf</h1>
            <p className="token-sub">Opt in for a target return.</p>
            <ul className="token-facts">
              <li>Target {yieldTarget.min}–{yieldTarget.max}%<InfoPopover label="About the sUSDrf target" title="sUSDrf (target)"><p>{currentRateMethod}</p></InfoPopover></li>
              <li>Current rate {currentSampleRate}%<span className="sample-tag">Sample</span><InfoPopover label="How the sUSDrf current rate is measured" title="How the sUSDrf current rate is measured"><p>{currentRateMethod}</p></InfoPopover></li>
              <li>Takes losses first<InfoPopover label="About sUSDrf losses" title="About sUSDrf"><p>{susdrfLayer?.disclosure}</p></InfoPopover></li>
              <li>{withdrawCooldownDays}-day wait to unstake</li>
            </ul>
            <div className="rb-hero-actions token-actions"><Launch className="large" /><Link to="/usdrf" className="text-link">Hold USDrf instead</Link></div>
            <div className="token-notes">
              <p className="rb-returns-note">Target return is variable and not guaranteed. Capital at risk. sUSDrf absorbs losses first.</p>
              <p className="rb-returns-note">Available only where permitted. <InfoPopover label="Eligibility and restricted regions" title="Eligibility and restricted regions" trigger={<button type="button" className="token-note-link">See eligibility and restricted regions</button>}><p>Use of the RealFi app is subject to eligibility and territory restrictions, including the United States, European Union, United Kingdom and sanctioned jurisdictions.</p><p>Access in Hong Kong is limited to professional investors.</p></InfoPopover></p>
            </div>
          </div>
          <img className="token-hero-image" src={susdrfImage.url} alt="" width={1145} height={768} />
        </div>
        <div className="rb-returns token-returns">
          <h2 className="rb-returns-title">Where returns come from</h2>
          <div className="rb-returns-grid">
            {returnSources.map((source, index) => { const Icon = [HandCoins, Landmark, TrendingUp][index] ?? HandCoins; return <div className="rb-return-card" key={source.name}><Icon className="rb-return-icon" aria-hidden /><h3>{source.name}</h3><p>{source.line}</p></div>; })}
          </div>
        </div>
      </div></section>
    </main>
    <SiteFooter />
    <MobileAppBar />
  </>;
}
