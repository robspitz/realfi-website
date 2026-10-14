import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, ArrowRight, Menu, X, Landmark, Eye, Users, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import glassImage from '@/assets/realfi-glass.jpg';
import heroImage from '@/assets/realfi-hero.jpg.asset.json';
import lightBend from '@/assets/realfi-img1.jpg.asset.json';
import lightOrb from '@/assets/realfi-img2.jpg.asset.json';
import lightWave from '@/assets/realfi-img3.jpg.asset.json';
import laceLogo from '@/assets/lace-logo.svg.asset.json';
import eternlLogo from '@/assets/eternl-logo.png.asset.json';
import logo from '@/assets/realfi-logo.asset.json';
import { gatedSections, canShowSection, liveRateUrl, illustrativeAnnualReturn, withdrawCooldownDays, yieldSentence, riskLine } from '@/lib/site-content';
import { YieldDisclosure, ScrollReveal, RealFiFAQ } from '@/components/realfi-interactions';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'RealFi — Stable money you hold. Real-world yield you choose.' },
    { name: 'description', content: 'Hold USDrf, a stable reserve-backed dollar token, or opt in to sUSDrf for a target yield from real-world lending. Variable, not guaranteed. Capital at risk.' },
    { property: 'og:title', content: 'RealFi — Stable money you hold. Real-world yield you choose.' },
    { property: 'og:description', content: 'USDrf to hold. sUSDrf to opt in to a target yield from real-world lending. Variable, not guaranteed. Capital at risk.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const APP = 'https://app.realfi.co';
const DOCS = 'https://docs.realfi.co';

function OutLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`text-link ${className}`}>{children}<ArrowUpRight size={15} /></a>;
}

function Launch({ className = '' }: { className?: string }) {
  return <Button asChild variant="fintech" className={`main-button ${className}`}><a href={APP} target="_blank" rel="noopener noreferrer">Launch App <ArrowUpRight size={15} /></a></Button>;
}

function YieldClaim() {
  return <><p className="yield-statement"><span>{yieldSentence}</span><YieldDisclosure /></p><p className="risk-line">{riskLine}</p></>;
}

function Eyebrow({ n, label }: { n: string; label: string }) {
  return <div className="eyebrow section-eyebrow"><span className="section-number">{n}</span><span>{label}</span></div>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menuOpen]);
  const nav = [['The return', '#yield'], ['What is RealFi?', '#what-is-realfi'], ['How it works', '#how-it-works'], ['Safety', '#safety'], ['Get started', '#get-started'], ['FAQ', '#faq']];
  const publishedSections = gatedSections.filter(canShowSection);
  return <>
    <ScrollReveal />
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="site-width header-inner">
      <a href="#" aria-label="RealFi home"><img src={logo.url} alt="RealFi" className="brand-logo" width={111} height={38} /></a>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
      <div className="header-actions"><Launch /><Button variant="ghost" size="icon" className="mobile-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
    </div>{menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation">{nav.map(([label, href]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>}</header>

    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <img src={heroImage.url} width={1920} height={1122} alt="" className="hero-image" fetchPriority="high" />
        <div className="site-width hero-content"><div className="eyebrow"><span className="status-dot" /> REAL-WORLD FINANCE</div>
          <h1 id="hero-title">Stable money you hold.<br />Real-world yield you choose.</h1>
          <p className="hero-description">USDrf is a stable, reserve-backed token designed to stay at $1. sUSDrf is optional, for people who want to aim for a return.</p>
          <YieldClaim />
          <div className="hero-buttons"><Launch className="large" /><Button asChild variant="outline" className="main-button large"><a href="#how-it-works">How it works <ArrowRight size={15} /></a></Button></div>
          {/* TODO: [LIVE RATE URL] — omit this link until the URL is supplied. */}
          {liveRateUrl && <OutLink href={liveRateUrl}>See live rate</OutLink>}
        </div>
      </section>

      <div className="wallet-strip"><div className="site-width wallet-inner"><span>Supported wallets</span><img src={laceLogo.url} alt="Lace" width={74} height={30} loading="lazy" /><img src={eternlLogo.url} alt="Eternl" width={102} height={30} loading="lazy" /></div></div>

      <section className="section light" id="yield"><div className="site-width split">
        <div><Eyebrow n="01" label="THE RETURN" /><h2 className="section-heading">Real-world lending.<br />A clear target.</h2>
          <p className="section-copy">The target applies to sUSDrf only, after fees. It comes from lending to real businesses. Returns go up and down.</p>
          {/* TODO: [ONE AGREED ASSET LIST AND ONE EXPLANATION OF WHERE RETURNS COME FROM] */}
          <YieldClaim />
          <div className="illustrative-example"><p>$10,000 at a 9% target → <strong>≈ ${illustrativeAnnualReturn(10000, 9).toLocaleString('en-US')}</strong> a year</p><span className="illustrative-label">Illustrative only. Not a forecast.</span></div>
          <a className="text-link" href="#how-it-works">How the two tokens work <ArrowRight size={15} /></a></div>
        <div className="media-frame"><img src={glassImage} alt="Clear mint glass columns rising from a stone base" width={1054} height={1320} loading="lazy" /></div>
      </div></section>

      <section className="section" id="what-is-realfi"><div className="site-width split reverse">
        <div className="media-frame"><img src={lightOrb.url} alt="" width={1054} height={1320} loading="lazy" /></div>
        <div><Eyebrow n="02" label="WHAT REALFI IS" /><h2 className="section-heading">A steadier foundation<br />for your money.</h2><div className="principles" style={{ gridTemplateColumns: '1fr', marginTop: 32 }}>
          {[{ Icon: Landmark, title: 'Not a bank.', copy: 'USDrf is not a bank deposit and has no deposit insurance. It is a reserve-backed token designed to stay at $1.' }, { Icon: Eye, title: 'Open by design.', copy: 'Use supported wallets and see the app for what is currently supported.' }, { Icon: Users, title: 'Your choice.', copy: 'Hold USDrf, or opt in to sUSDrf to aim for a return. Returns vary and capital is at risk.' }].map(({ Icon, title, copy }) => <article className="principle" key={title}><Icon /><h3>{title}</h3><p>{copy}</p></article>)}
        </div></div>
      </div></section>

      <section className="section light" id="how-it-works"><div className="site-width"><div className="section-top"><div><Eyebrow n="03" label="HOW IT WORKS" /><h2 className="section-heading">One token to hold.<br />One to opt in to.</h2></div><p className="section-copy">Two tokens with two different jobs. You choose what suits you.</p></div>
        <div className="token-grid"><article className="token-card"><div className="token-card-top"><span className="token-symbol">$</span><span className="token-kind">TO HOLD</span></div><h3>USDrf</h3><p>A stable, reserve-backed token designed to stay at $1. Simple to hold and move.</p><div className="token-bottom"><span>Designed to stay at $1. Value can change.</span></div></article><article className="token-card grow"><div className="token-card-top"><span className="token-symbol">s</span><span className="token-kind">OPTIONAL</span></div><h3>sUSDrf</h3><p>Swap USDrf into sUSDrf to aim for a return from real-world lending. It takes losses first.</p><div className="token-bottom"><span>Returns vary. {withdrawCooldownDays}-day wait to withdraw.</span></div></article></div>
      </div></section>

      <section className="section" id="safety"><div className="site-width safety-layout"><div><Eyebrow n="04" label="SAFETY & RISK" /><h2 className="section-heading">Risk, in the open.</h2><p className="section-copy">Borrowers may not repay, prices can move, selling can be harder at times, and software can have faults. These risks affect both tokens.</p><div className="safety-note"><AlertTriangle size={17} /><span>sUSDrf takes losses first. USDrf may not always hold $1. Capital is at risk.</span></div>{/* TODO: [RISK DOCS URL] */}<OutLink href={DOCS}>Read the risk documentation</OutLink></div>
        <figure className="loss-diagram"><figcaption className="loss-title">WHO TAKES LOSSES FIRST</figcaption>{/* TODO: [CONFIRMED LOSS ORDER] — token relationship only. */}<div className="loss-arrow"><span>Losses</span><ArrowRight size={16} /></div><div className="loss-layer first-loss"><div><span className="layer-index">01</span><strong>sUSDrf</strong></div><span className="layer-label">TAKES LOSSES FIRST</span><p>The optional token. If losses happen, it absorbs them before USDrf.</p></div><div className="loss-connector" /><div className="loss-layer"><div><span className="layer-index">02</span><strong>USDrf</strong></div><span className="layer-label">STABLE TOKEN</span><p>Affected only after sUSDrf. Its value is not guaranteed.</p></div><p className="diagram-note">Both tokens carry risk.</p></figure></div></section>

      {publishedSections.length > 0 && <section className="section" aria-label="Published evidence"><div className="site-width">{publishedSections.map(s => <OutLink key={s.id} href={s.evidenceUrl ?? DOCS}>{s.id}</OutLink>)}</div></section>}

      <section className="section light" id="get-started"><div className="site-width"><div className="section-top"><div><Eyebrow n="05" label="GETTING STARTED" /><h2 className="section-heading">Getting started is simple.</h2></div><p className="section-copy">Use a supported wallet. See the app for what is currently supported.</p></div>
        <div className="steps-grid">{[['1', 'Get USDrf.', 'Open the RealFi app with a supported wallet. Eligibility and location rules apply.'], ['2', 'Hold it, or opt in to sUSDrf.', 'Keep USDrf as it is, or swap into sUSDrf to aim for a return.'], ['3', 'Withdraw when you choose.', `There is a ${withdrawCooldownDays}-day wait to withdraw from sUSDrf.`]].map(([n, title, copy]) => <article className="step-card" key={n}><span className="step-index">{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <div className="started-image"><img src={lightBend.url} alt="" width={1054} height={1320} loading="lazy" /></div>
      </div></section>

      <section className="section" id="faq"><div className="site-width faq-layout"><div><Eyebrow n="06" label="GOOD QUESTIONS" /><h2 className="section-heading">Clear answers.</h2><p className="section-copy">Plain answers, because it’s your money.</p><OutLink href={DOCS}>Explore the documentation</OutLink></div><RealFiFAQ /></div></section>

      <section className="closing-band light"><div className="site-width closing-inner"><div><h2>Your money, your choice.</h2><p>Hold USDrf, or opt in to sUSDrf. {riskLine}</p></div><Launch className="large closing-button" /></div></section>
    </main>

    <footer className="site-footer" style={{ backgroundImage: `linear-gradient(var(--background),color-mix(in oklch,var(--background) 85%,transparent)),url(${lightWave.url})`, backgroundSize: 'cover', backgroundPosition: 'right bottom' }}><div className="site-width"><div className="footer-top"><div><a href="#" aria-label="RealFi home"><img src={logo.url} alt="RealFi" className="brand-logo" width={111} height={38} loading="lazy" /></a><p className="footer-tagline">Real-world finance. On your terms.</p><p className="footer-defi">Already use DeFi? <a href={DOCS} target="_blank" rel="noopener noreferrer">See integrations</a></p></div><div className="footer-links"><div><h3>Explore</h3><a href="#what-is-realfi">What is RealFi?</a><a href="#how-it-works">How it works</a><a href="#get-started">Get started</a></div><div><h3>Resources</h3><a href={DOCS} target="_blank" rel="noopener noreferrer">Documentation ↗</a><a href="#safety">Safety & risk</a><a href="#faq">FAQ</a><a href="https://realfi.co/brand" target="_blank" rel="noopener noreferrer">Brand assets ↗</a></div><div><h3>Legal</h3><a href="#important-information">Important information</a><a href="https://realfi.co" target="_blank" rel="noopener noreferrer">Official policies ↗</a><a href={DOCS} target="_blank" rel="noopener noreferrer">Token terms ↗</a></div></div></div>
      {/* TODO: [CONFIRM WITH LEGAL] — final disclaimer and territory wording. */}
      <div className="legal" id="important-information"><h3>Important information</h3><p>USDrf and sUSDrf carry risk. Returns are variable and not guaranteed. Your capital is at risk. sUSDrf absorbs losses before USDrf. USDrf is not a bank deposit, is not covered by deposit insurance and may not maintain its target value. Consider whether these products are suitable for you and read all applicable terms and risk disclosures. Nothing on this website is an offer, investment advice or a promise of future returns. Yield figures are targets, not live rates.</p><p>Use of the RealFi app is subject to eligibility and territory restrictions, including the United States, European Union, United Kingdom and sanctioned jurisdictions. Hong Kong access is limited to professional investors. Third-party platforms have their own terms and restrictions.</p></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} RealFi. All rights reserved.</span><div className="footer-socials"><a href="https://x.com/realfi_co" target="_blank" rel="noopener noreferrer">X ↗</a><a href="https://www.linkedin.com/company/realfi/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={DOCS} target="_blank" rel="noopener noreferrer">Docs ↗</a></div></div>
    </div></footer>
    <div className="mobile-app-bar"><span>RealFi <small>Stable money. Your choice.</small></span><Launch /></div>
  </>;
}
