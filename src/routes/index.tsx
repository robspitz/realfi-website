import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, ArrowRight, ChevronDown, Menu, X, Network, Users, ArrowLeftRight, Layers, Wallet, Sprout, Landmark, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/realfi-glass.jpg';
import logo from '@/assets/realfi-logo.asset.json';
import { gatedSections, canShowSection, yieldTarget, liveRateUrl, illustrativeAnnualReturn, unstakeCooldownDays } from '@/lib/site-content';

import { YieldDisclosure, YieldCount, ScrollReveal, RealFiFAQ } from '@/components/realfi-interactions';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'RealFi — Stable money. Real-world yield.' },
    { name: 'description', content: 'Meet USDrf, the stable digital dollar, and sUSDrf, the opt-in staked token on Cardano. Explore the 8–10% target yield, how it works, and the risks.' },
    { property: 'og:title', content: 'RealFi — Stable money. Real-world yield.' },
    { property: 'og:description', content: 'One token to hold. One to stake. Discover RealFi’s real-world lending infrastructure on Cardano. Variable returns. Capital at risk.' },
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

function RiskLine() { return <p className="risk-line">Variable, not guaranteed. Capital at risk. sUSDrf absorbs losses first.</p>; }

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menuOpen]);
  const nav = [['What is RealFi?', '#what-is-realfi'], ['How it works', '#how-it-works'], ['Safety', '#safety'], ['For DeFi', '#for-defi']];
  const publishedSections = gatedSections.filter(canShowSection);
  return <>
    <ScrollReveal />
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="site-width header-inner">
      <a href="#" aria-label="RealFi home"><img src={logo.url} alt="RealFi" className="brand-logo" width={111} height={38} /></a>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}<a className="nav-resource" href="#faq">Resources <ChevronDown size={12} /></a></nav>
      <div className="header-actions"><Launch /><Button variant="ghost" size="icon" className="mobile-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
    </div>{menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation">{[...nav, ['Resources & FAQ', '#faq'], ['Get started', '#get-started']].map(([label, href]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>}</header>

    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <img src={heroImage} width={1920} height={1024} alt="Architectural columns of clear mint glass rising on a stone foundation" className="hero-image" fetchPriority="high" />
        <div className="site-width hero-content"><div className="eyebrow"><span className="status-dot" /> REAL-WORLD FINANCE. BUILT ON CARDANO.</div>
          <h1 id="hero-title">Stable money you hold.<br />Real-world yield you choose.</h1>
          <p className="hero-description">USDrf is the stable digital dollar. sUSDrf is the staked layer that targets returns from real-world credit. Live on Cardano.</p>
          <div className="hero-yield"><YieldCount /><YieldDisclosure /></div>
          <div className="yield-label">target yield on sUSDrf, after protocol take.</div>
          <RiskLine />
          <div className="hero-buttons"><Launch className="large" /><Button asChild variant="outline" className="main-button large"><a href="#how-it-works">How it works <ArrowRight size={15} /></a></Button></div>
          {/* TODO: [LIVE RATE URL] — omit this link until the URL is supplied. */}
          {liveRateUrl && <OutLink href={liveRateUrl}>See live rate</OutLink>}

        </div><div className="hero-index"><span /> REAL VALUE. REAL FOUNDATIONS.</div>
      </section>

      <div className="ecosystem-strip"><div className="site-width ecosystem-inner"><span className="ecosystem-caption">Available via</span>{['SundaeSwap', 'Liqwid', 'Lace', 'gero'].map(name => <span className="partner" key={name}>{name}</span>)}</div></div>

      <section className="section" id="yield"><div className="site-width yield-layout">
        <div><div className="eyebrow section-eyebrow"><span className="section-number">01</span><span>THE RETURN</span></div><h2 className="section-heading">Real-world lending.<br />Real-world returns.</h2><div className="yield-number">{yieldTarget.min}–{yieldTarget.max}<span className="percent">%</span><YieldDisclosure /></div><div className="yield-label">Target yield on sUSDrf, after protocol take.</div><RiskLine /></div>
        <div className="yield-detail"><h3>Opt in to real-world yield.</h3><p className="section-copy">The 8–10% target applies to sUSDrf only, after protocol take. sUSDrf targets returns from real-world credit. Returns are variable, and capital is at risk.</p>{/* TODO: [ONE AGREED ASSET LIST AND ONE EXPLANATION OF WHERE RETURNS COME FROM] */}<div className="illustrative-example"><span className="example-caption">AN ILLUSTRATION, NOT A PROMISE</span><p>$10,000 at a 9% target</p><strong>≈ ${illustrativeAnnualReturn(10000, 9).toLocaleString('en-US')} <small>a year</small></strong><span>Illustrative only. Not a forecast. Returns are variable.</span></div><a className="text-link" href="#how-it-works">How the two tokens work <ArrowRight size={15} /></a></div>
      </div></section>

      <section className="section philosophy" id="what-is-realfi"><div className="site-width"><div className="eyebrow section-eyebrow"><span className="section-number">02</span><span>WHAT REALFI IS</span></div><h2 className="section-heading">A different foundation<br />for your money.</h2><div className="principles">
        {[{ Icon: Landmark, title: 'Not a bank.', copy: 'USDrf is not a bank deposit. It is a reserve-backed stable token, with no deposit insurance.' }, { Icon: Network, title: 'Open infrastructure.', copy: 'Built on Cardano. Connect with the wallets, exchanges and financial tools you already use.' }, { Icon: Users, title: 'Built around people.', copy: 'sUSDrf lets you opt in to returns from real-world credit. Returns are variable and capital is at risk.' }].map(({ Icon, title, copy }) => <article className="principle" key={title}><Icon /><h3>{title}</h3><p>{copy}</p></article>)}
      </div></div></section>

      <section className="section" id="how-it-works"><div className="site-width"><div className="section-top"><div><div className="eyebrow section-eyebrow"><span className="section-number">03</span><span>HOW IT WORKS</span></div><h2 className="section-heading">One token to hold.<br />One to stake.</h2></div><p className="section-copy">Two tokens. Two different roles.<br />You choose what works for you.</p></div>
        <div className="token-grid"><article className="token-card"><div className="token-card-top"><span className="token-symbol">$</span><span className="token-kind">THE DIGITAL DOLLAR</span></div><h3>USDrf</h3><p>The liquid, reserve-backed stable digital dollar designed to track $1. For holding and payments on Cardano.</p><div className="token-bottom"><span>Designed to track $1. Value can change.</span><ArrowUpRight size={14} /></div></article><article className="token-card grow"><div className="token-card-top"><span className="token-symbol"><Sprout size={23} /></span><span className="token-kind">THE OPT-IN STAKED TOKEN</span></div><h3>sUSDrf</h3><p>Stake USDrf to receive sUSDrf. It targets variable returns from real-world credit and absorbs losses first.</p><div className="token-bottom"><span>Variable returns. {unstakeCooldownDays}-day unstake cooldown.</span><ArrowUpRight size={14} /></div></article></div>
        <div className="earning-steps">{[['01', 'Hold USDrf.', 'Start with the stable, reserve-backed digital dollar designed to track $1.'], ['02', 'Choose to stake.', 'Opt in to sUSDrf to target returns from real-world credit. Returns are variable.'], ['03', 'Receive variable returns.', 'sUSDrf targets returns after protocol take. It absorbs losses first, and its value can fall.'], ['04', 'Unstake when you choose.', `${unstakeCooldownDays}-day unstake cooldown. Review the applicable terms before exiting.`]].map(([n, title, copy]) => <div key={n}><div className="step-number">{n}</div><h3>{title}</h3><p>{copy}</p></div>)}</div>
      </div></section>

      <section className="section philosophy" id="safety"><div className="site-width safety-layout"><div><div className="eyebrow section-eyebrow"><span className="section-number">04</span><span>SAFETY & RISK</span></div><h2 className="section-heading">Risk, in the open.<br />Not in the small print.</h2><p className="section-copy">Borrower defaults, smart-contract risk, and market and liquidity risk can affect both tokens. The structure does not remove risk.</p><div className="safety-note"><AlertTriangle size={17} /><span>sUSDrf absorbs losses first. USDrf may not hold its target value. Capital is at risk.</span></div>{/* TODO: [RISK DOCS URL] */}<OutLink href={DOCS}>Explore the risk documentation</OutLink></div><figure className="loss-diagram"><figcaption className="loss-title">TOKEN LOSS ABSORPTION</figcaption>{/* TODO: [CONFIRMED LOSS ORDER] — show only the confirmed token relationship, not an unconfirmed full waterfall. */}<div className="loss-arrow"><span>Losses</span><ArrowRight size={16} /></div><div className="loss-layer first-loss"><div><span className="layer-index">01</span><strong>sUSDrf</strong></div><span className="layer-label">FIRST-LOSS LAYER</span><p>The opt-in staked token absorbs losses first.</p></div><div className="loss-connector" /><div className="loss-layer"><div><span className="layer-index">02</span><strong>USDrf</strong></div><span className="layer-label">STABLE TOKEN</span><p>Absorbs losses after sUSDrf. Value is not guaranteed.</p></div><p className="diagram-note">Token relationship only. Both tokens carry risk.</p></figure></div></section>

      {publishedSections.length > 0 && <section className="section" aria-label="Published evidence"><div className="site-width">{publishedSections.map(s => <OutLink key={s.id} href={s.evidenceUrl ?? DOCS}>{s.id}</OutLink>)}</div></section>}

      <section className="section" id="get-started"><div className="site-width"><div className="section-top"><div><div className="eyebrow section-eyebrow"><span className="section-number">05</span><span>GET STARTED</span></div><h2 className="section-heading">Already hold ADA or USDCx?<br />You’re closer than you think.</h2></div><p className="section-copy">Choose a way in.<br />Use the tools that feel like home.</p></div><div className="access-grid">
        {[{ Icon: ArrowLeftRight, title: 'Swap into sUSDrf', copy: 'Use a Cardano exchange to swap supported tokens into USDrf or sUSDrf. Check liquidity and fees before you confirm.', label: 'Explore SundaeSwap', url: 'https://sundaeswap.finance' }, { Icon: Layers, title: 'Put it to work', copy: 'Explore the RealFi market on Liqwid. Supply, borrow or use supported tokens as collateral. Additional risks apply.', label: 'Explore Liqwid', url: 'https://www.liqwid.finance' }, { Icon: Wallet, title: 'Start with your wallet', copy: 'Connect a supported Cardano wallet to the RealFi app to explore staking. Eligibility and location restrictions apply.', label: 'Launch App', url: APP }].map(({ Icon, title, copy, label, url }) => <article className="access-card" key={title}><Icon className="access-icon" /><h3>{title}</h3><p>{copy}</p><OutLink href={url}>{label}</OutLink></article>)}
        </div><div className="wallets"><span>SUPPORTED WALLETS</span><span>lace</span><span>Eternl</span><span>gero</span></div></div></section>

      <section className="section defi" id="for-defi"><div className="site-width defi-inner"><div><div className="eyebrow section-eyebrow"><span className="section-number">06</span><span>FOR DEFI USERS</span></div><h2 className="section-heading">Stake. Earn. Build on it.</h2><p className="section-copy">An opt-in staked token targeting variable returns. Connected to your ecosystem.</p><div className="defi-steps"><span>Get USDrf <ArrowRight size={13} /></span><span>Stake to sUSDrf <ArrowRight size={13} /></span><span>Explore Cardano DeFi</span></div><a className="text-link mt-3" href="#safety">Understand staking and DeFi risks <ArrowUpRight size={13} /></a></div><div className="defi-actions"><Launch /><OutLink href={DOCS}>Read the docs</OutLink></div></div></section>

      <section className="section" id="faq"><div className="site-width faq-layout"><div><div className="eyebrow section-eyebrow"><span className="section-number">07</span><span>GOOD QUESTIONS</span></div><h2 className="section-heading">Clarity comes first.</h2><p className="section-copy">Real answers. No financial jargon.<br />Because it’s your money.</p><OutLink href={DOCS}>Explore the documentation</OutLink></div><RealFiFAQ /></div></section>

      <section className="closing-band"><div className="site-width closing-inner"><div><h2>Your money. More possibility.</h2><p>Hold USDrf. Opt in to sUSDrf. Variable returns. Capital at risk.</p></div><Launch className="large closing-button" /></div></section>
    </main>

    <footer className="site-footer"><div className="site-width"><div className="footer-top"><div><a href="#" aria-label="RealFi home"><img src={logo.url} alt="RealFi" className="brand-logo" width={111} height={38} loading="lazy" /></a><p className="footer-tagline">Real-world finance. On your terms.</p></div><div className="footer-links"><div><h3>Explore</h3><a href="#what-is-realfi">What is RealFi?</a><a href="#how-it-works">How it works</a><a href="#get-started">Get started</a><a href="#for-defi">For DeFi users</a></div><div><h3>Resources</h3><a href={DOCS} target="_blank" rel="noopener noreferrer">Documentation ↗</a><a href="#safety">Safety & risk</a><a href="#faq">FAQ</a><a href="https://realfi.co/brand" target="_blank" rel="noopener noreferrer">Brand assets ↗</a></div><div><h3>Legal</h3><a href="#important-information">Important information</a><a href="https://realfi.co" target="_blank" rel="noopener noreferrer">Official policies ↗</a><a href={DOCS} target="_blank" rel="noopener noreferrer">Token terms ↗</a></div></div></div>
      <div className="legal" id="important-information"><h3>Important information</h3><p>USDrf and sUSDrf carry risk. Returns are variable and not guaranteed. Your capital is at risk. sUSDrf absorbs losses before USDrf. USDrf is not a bank deposit, is not covered by deposit insurance and may not maintain its target value. Consider whether these products are suitable for you and read all applicable terms and risk disclosures. Nothing on this website is an offer, investment advice or a promise of future returns.</p><p>Direct minting and use of the RealFi app are subject to eligibility and territory restrictions, including the United States, European Union, United Kingdom and sanctioned jurisdictions. Hong Kong access is limited to professional investors. Third-party platforms have their own terms and restrictions.</p><p>Website concept: yield figures are targets, not live data. Disclosure and territory wording is draft material for legal review before publication.</p></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} RealFi. All rights reserved.</span><div className="footer-socials"><a href="https://x.com/realfi_co" target="_blank" rel="noopener noreferrer">X ↗</a><a href="https://www.linkedin.com/company/realfi/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={DOCS} target="_blank" rel="noopener noreferrer">Docs ↗</a></div><span>Built on Cardano.</span></div>
    </div></footer>
    <div className="mobile-app-bar"><span>RealFi <small>Live on Cardano</small></span><Launch /></div>
  </>;
}
