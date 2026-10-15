import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Menu, X, ChevronLeft, ChevronRight, Wallet, Repeat, Clock, HandCoins, Landmark, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/realfi-new-hero.jpg.asset.json';
import usdrfImage from '@/assets/realfi-new-usdrf.jpg.asset.json';
import susdrfImage from '@/assets/realfi-new-susdrf.jpg.asset.json';
import lendingImage from '@/assets/realfi-new-lending.jpg.asset.json';
import riskImage from '@/assets/realfi-new-risk.jpg.asset.json';
import startImage from '@/assets/realfi-new-start.jpg.asset.json';
import laceLogo from '@/assets/lace-logo.svg.asset.json';
import eternlLogo from '@/assets/eternl-logo.png.asset.json';
import sundaeLogo from '@/assets/sundaeswap-logo.png.asset.json';
import liqwidLogo from '@/assets/liqwid-logo.svg.asset.json';
import cardanoLogo from '@/assets/cardano-logo.svg.asset.json';
import strikeLogo from '@/assets/strike-finance-logo.svg.asset.json';
import midnightCityLogo from '@/assets/midnight-city-logo.svg.asset.json';
import tokenTerminalLogo from '@/assets/tokenterminal-logo.svg.asset.json';
import logo from '@/assets/realfi-logo.asset.json';
import { withdrawCooldownDays, yieldTarget, comparisonBenchmarks, comparisonWidth, formatAnnualDollars, comparisonAxisTicks, comparisonAxisMax, currentSampleRate, currentRateMethod, heroRateCaption, returnSources, seniorityLine, seniorityPopoverText, allocationRows } from '@/lib/site-content';
import { YieldDisclosure, ScrollReveal, RealFiFAQ, InfoPopover, LiveDataStrip } from '@/components/realfi-interactions';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'RealFi — Stable money you hold. Real-world yield you choose.' },
    { name: 'description', content: 'USDrf to hold. sUSDrf to opt in for a target return from real-world lending. Variable, not guaranteed. Capital at risk.' },
    { property: 'og:title', content: 'RealFi — Stable money you hold. Real-world yield you choose.' },
    { property: 'og:description', content: 'USDrf to hold. sUSDrf to opt in for a target return. Variable, not guaranteed. Capital at risk.' },
    { property: 'og:type', content: 'website' },
     { property: 'og:image', content: heroImage.url },
    { name: 'twitter:card', content: 'summary_large_image' },
     { name: 'twitter:image', content: heroImage.url },
  ] }),
  component: Index,
});

const APP = 'https://app.realfi.co';
const DOCS = 'https://docs.realfi.co';
const DISCORD = 'https://discord.gg/realfi';
const RISK = 'Target yield is variable and not guaranteed. Capital at risk. sUSDrf absorbs losses first.';
const range = `${yieldTarget.min}–${yieldTarget.max}%`;

function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">{children}<ArrowUpRight size={15} /></a>;
}
function Launch({ className = '' }: { className?: string }) {
  return <Button asChild variant="fintech" className={`main-button ${className}`}><a href={APP} target="_blank" rel="noopener noreferrer">Launch App <ArrowUpRight size={15} /></a></Button>;
}

// TODO: [PARTNER LIST] — confirm partners and links; brief text was cut off at section 7.
const partners = [
  { name: 'Lace', logo: laceLogo.url, line: 'A Cardano wallet.', href: 'https://www.lace.io' },
  { name: 'Eternl', logo: eternlLogo.url, line: 'A Cardano wallet.', href: 'https://eternl.io' },
  { name: 'RealFi app', logo: logo.url, line: 'Get USDrf and choose what to do next.', href: APP },
];

// TODO: [PARTNER LIST] — logo files come from each partner's own published assets (sundae.fi logo kit, Liqwid brand kit, gerowallet.io, cardano.org, strikefinance.org, midnight.city site mark, tokenterminal.xyz header mark, bitgo.com icon) and realfi.co for Lace; confirm usage rights and order with the partners.
const stripLogos = [
  { name: 'SundaeSwap', logo: sundaeLogo.url, href: 'https://sundae.fi', size: 'is-sm' },
  { name: 'Liqwid', logo: liqwidLogo.url, href: 'https://www.liqwid.finance', size: '' },
  { name: 'Lace', logo: laceLogo.url, href: 'https://www.lace.io', size: '' },
  { name: 'Cardano', logo: cardanoLogo.url, href: 'https://cardano.org', size: '' },
  { name: 'Strike Finance', logo: strikeLogo.url, href: 'https://www.strikefinance.org', size: 'is-native' },
  { name: 'Midnight City', logo: midnightCityLogo.url, href: 'https://midnight.city', size: '' },
  { name: 'Token Terminal', logo: tokenTerminalLogo.url, href: 'https://www.tokenterminal.xyz', size: 'is-xs' },
];

function PartnerStrip() {
  return <section className="logo-strip" aria-label="Partner logos"><div className="site-width"><div className="logo-strip-inner">
    <ul className="logo-strip-row">{stripLogos.map(l => <li key={l.name}><a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.name}><img src={l.logo} alt={l.name} loading="lazy" className={l.size || undefined} /></a></li>)}</ul>
  </div></div></section>;
}


function Partners() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return <section className="section" aria-labelledby="partners-title"><div className="site-width">
    <div className="rb-head-row"><h2 id="partners-title" className="rb-heading">Where to get started</h2>
      <div className="rb-carousel-controls"><Button variant="outline" size="icon" aria-label="Previous partners" onClick={() => scroll(-1)}><ChevronLeft /></Button><Button variant="outline" size="icon" aria-label="Next partners" onClick={() => scroll(1)}><ChevronRight /></Button></div></div>
    <div className="rb-carousel" ref={track} role="region" aria-label="Partners" tabIndex={0}>
      {partners.map(p => <a className="rb-partner" href={p.href} target="_blank" rel="noopener noreferrer" key={p.name}><img src={p.logo} alt={p.name} height={32} loading="lazy" /><h3>{p.name}</h3><p>{p.line}</p></a>)}
    </div>
  </div></section>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compareMode, setCompareMode] = useState<'rate' | 'dollar'>('rate');
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menuOpen]);
  const nav = [['How it works', '#how-it-works'], ['FAQ', '#faq']];
  return <>
    <ScrollReveal />
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="site-width header-inner">
      <a href="#" aria-label="RealFi home"><img src={logo.url} alt="RealFi" className="brand-logo" width={111} height={38} /></a>
      <nav className="desktop-nav" aria-label="Main navigation"><a href="#how-it-works">How it works</a><a href={DOCS} target="_blank" rel="noopener noreferrer">Read Docs</a><a href="#faq">FAQ</a><a href={DISCORD} target="_blank" rel="noopener noreferrer">Get Support</a></nav>
      <div className="header-actions"><Launch className="header-launch" /><Button variant="ghost" size="icon" className="mobile-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
    </div>{menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation">{nav.map(([l, h]) => <a href={h} key={h} onClick={() => setMenuOpen(false)}>{l}</a>)}<a href={DOCS} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Docs</a></nav>}</header>

    <main id="main">
      <section className="rb-hero" aria-labelledby="hero-title" style={{ backgroundImage: `url(${heroImage.url})` }}>
        <div className="site-width rb-hero-inner">
          <div className="rb-hero-copy">
          <h1 id="hero-title"><span>Stable money you hold.</span><span>Real-world yield you choose.</span></h1>
          <p className="rb-sub">USDrf to hold. sUSDrf to opt in for a target return.</p>
          <div className="rb-hero-rate">
            <dl>
              <dt><span>sUSDrf current rate (variable)</span><span className="sample-tag">Sample</span><InfoPopover label="How the sUSDrf current rate is measured" title="How the sUSDrf current rate is measured"><p>{currentRateMethod}</p></InfoPopover></dt>
              <dd>{currentSampleRate}%</dd>
            </dl>
            <p className="rb-hero-rate-caption">{heroRateCaption}</p>
            <p className="rb-risk">{RISK}</p>
          </div>
          <div className="rb-hero-actions"><Launch className="large" /><a className="text-link" href="#how-it-works">How it works</a></div>
          </div>
          <dl className="rb-stats">
            <div><dt>USDrf</dt><dd>Designed to track $1</dd></div>

            <div><dt>Withdrawal</dt><dd>{withdrawCooldownDays}-day wait on sUSDrf</dd></div>
          </dl>
        </div>
      </section>

      <section className="section" aria-label="The two tokens"><div className="site-width rb-tokens">
        <article className="rb-token"><img src={usdrfImage.url} alt="" loading="lazy" width={1145} height={768} /><div><h2>USDrf</h2><p>Stable money to hold.</p></div></article>
        <article className="rb-token"><img src={susdrfImage.url} alt="" loading="lazy" width={1145} height={768} /><div><h2>sUSDrf</h2><p>Opt in for a target return. Takes losses first.</p></div></article>
      </div></section>

      <section className="section" id="how-it-works" aria-labelledby="how-title"><div className="site-width">
        <h2 id="how-title" className="rb-heading">How it works</h2>
        <ol className="rb-steps">
          <li className="rb-step"><Wallet className="rb-step-icon" aria-hidden /><span className="rb-step-num" aria-hidden>01</span><h3>Get USDrf</h3><p>Connect a supported wallet and get USDrf, designed to track $1.</p></li>
          <li className="rb-step"><Repeat className="rb-step-icon" aria-hidden /><span className="rb-step-num" aria-hidden>02</span><h3>Choose</h3><p>Hold USDrf, or opt in to sUSDrf for a target return.</p></li>
          <li className="rb-step"><Clock className="rb-step-icon" aria-hidden /><span className="rb-step-num" aria-hidden>03</span><h3>Withdraw</h3><p>sUSDrf has a 7-day wait to withdraw.</p></li>
        </ol>
        <div className="rb-returns">
          <h3 className="rb-returns-title">Where returns come from</h3>
          <div className="rb-returns-grid">
            {returnSources.map((source, index) => { const Icon = [HandCoins, Landmark, TrendingUp][index]!; return <div className="rb-return-card" key={source.name}><Icon className="rb-return-icon" aria-hidden /><h4>{source.name}</h4><p>{source.line}</p></div>; })}
          </div>
          <p className="rb-risk left">{seniorityLine} <InfoPopover label="About equity buffers" title="About equity buffers"><p>{seniorityPopoverText}</p></InfoPopover></p>
        </div>
        <p className="rb-risk left">Target return is variable and not guaranteed. Capital at risk. sUSDrf absorbs losses first. <YieldDisclosure /></p>
      </div></section>

      <section className="section" id="where-it-goes" aria-labelledby="alloc-title"><div className="site-width rb-alloc">
        <div>
          <h2 id="alloc-title" className="rb-heading">See where it goes</h2>
          <p className="rb-alloc-sub">Every asset and its status, in one place.</p>
        </div>
        <div className="rb-alloc-card">
          <div className="rb-alloc-head"><span className="sample-tag">Sample</span></div>
          <ul className="rb-alloc-rows">
            {allocationRows.map(row => <li key={row.name}><span className="rb-alloc-name">{row.name}</span><span className="rb-alloc-bar" aria-hidden><span style={{ width: `${row.share}%` }} /></span><span className="rb-alloc-share">{row.share}%</span><span className="rb-alloc-status">{row.status}</span></li>)}
          </ul>
          <div className="rb-alloc-foot">
            <p>More asset types can be added over time.</p>
            <Button asChild variant="outline" size="sm"><a href={APP} target="_blank" rel="noopener noreferrer">Open portal</a></Button>
          </div>
        </div>
      </div></section>

      <PartnerStrip />

      <LiveDataStrip />

      <section className="section" aria-labelledby="compare-title"><div className="site-width">
        <h2 id="compare-title" className="rb-heading">See how it compares.</h2>
        <p className="rb-compare-sub">Idle money earns little. Know what yours is worth.</p>
        {/* TODO: [CONFIRM WITH LEGAL] — comparison figures and footnote need legal approval. */}
        <div className="rb-compare-controls" role="group" aria-label="Comparison unit">
          <div className="mode-toggle">
            <button type="button" aria-pressed={compareMode === 'rate'} onClick={() => setCompareMode('rate')}>% a year</button>
            <button type="button" aria-pressed={compareMode === 'dollar'} onClick={() => setCompareMode('dollar')}>$10,000 a year</button>
          </div>
        </div>
        <div className={`rb-bars rb-comparison${compareMode === 'dollar' ? ' is-dollar' : ''}`}>
          <div className="rb-bar-row"><span className="rb-bar-label">sUSDrf (target)</span><div className="rb-bar-track"><div className="rb-bar accent" style={{ width: `${comparisonWidth(yieldTarget.min)}%` }} /><div className="rb-bar range-extension" style={{ width: `${comparisonWidth(yieldTarget.max - yieldTarget.min)}%` }} /><span className="rb-current-marker" style={{ left: `${comparisonWidth(currentSampleRate)}%` }} title="Sample data">Current {currentSampleRate}%</span></div><span className="rb-bar-value">{compareMode === 'rate' ? range : `${formatAnnualDollars(yieldTarget.min)}–${formatAnnualDollars(yieldTarget.max)}`}{compareMode === 'dollar' && <span className="sample-tag">Illustrative</span>}</span></div>
          {comparisonBenchmarks.map(benchmark => <div className="rb-bar-row" key={benchmark.label}><span className="rb-bar-label">{benchmark.label}</span><div className="rb-bar-track"><div className="rb-bar benchmark" style={{ width: `${comparisonWidth(benchmark.rate)}%` }} /></div><span className="rb-bar-value">{compareMode === 'rate' ? `${benchmark.rate}%` : formatAnnualDollars(benchmark.rate)} <span className="sample-tag">Sample</span>{compareMode === 'dollar' && <span className="sample-tag">Illustrative</span>}</span></div>)}
          <div className="rb-bar-row rb-axis" aria-label={`Shared axis from ${compareMode === 'rate' ? `0% to ${comparisonAxisMax}%` : `$0 to ${formatAnnualDollars(comparisonAxisMax)}`}`}><div className="rb-axis-ticks">{comparisonAxisTicks.map(tick => <span key={tick}>{compareMode === 'rate' ? `${tick}%` : formatAnnualDollars(tick)}</span>)}</div></div>
        </div>
        <p className="rb-compare-note">Rates are variable. Different products carry different risks.</p>
        <p className="rb-risk left">{RISK} <InfoPopover label="About this comparison"><p>Sample figures. Final figures will show the source and the date for each rate.</p>{compareMode === 'dollar' && <p>Illustrative only: $10,000 x annual rate, no compounding, before fees and tax. sUSDrf's target is variable, not guaranteed, and capital is at risk.</p>}</InfoPopover></p>
      </div></section>

      <section className="section" aria-label="Features"><div className="site-width rb-features">
        {[{ image: lendingImage.url, t: 'Real-world lending', c: 'sUSDrf targets returns from real-world lending.' }, { image: riskImage.url, t: 'Clear on risk', c: 'See who takes losses first, before you choose.' }, { image: startImage.url, t: 'Simple to start', c: 'Connect a supported wallet, get USDrf, then choose what to do next.' }].map(({ image, t, c }) => <article className="rb-feature" key={t}><img src={image} alt="" width={1145} height={768} loading="lazy" /><div className="rb-feature-copy"><h3>{t}</h3><p>{c}</p></div></article>)}
      </div></section>

      <section className="section" id="safety" aria-labelledby="safety-title"><div className="site-width rb-safety">
        <h2 id="safety-title" className="rb-heading">Risk, in the open. <InfoPopover label="What takes losses first means" title="What “takes losses first” means"><p>If loans are not repaid and the borrower protections and stability fund are used up, sUSDrf holders bear the loss before USDrf holders. That is why sUSDrf targets a higher return.</p><p>USDrf takes losses only after sUSDrf is used up.</p></InfoPopover></h2>
        <figure className="rb-layers" aria-label="Who takes losses first">
          <div className="rb-layer first"><span>1</span><strong>sUSDrf</strong><em>Takes losses first</em></div>
          <div className="rb-layer"><span>2</span><strong>USDrf</strong><em>Takes losses next</em></div>
        </figure>
        {/* TODO: [RISK DOCS URL] */}
        <OutLink href={DOCS}>Read the full risk documentation</OutLink>
      </div></section>

      <Partners />

      <section className="section" id="news" aria-labelledby="news-title"><div className="site-width">
        <div className="rb-head-row"><h2 id="news-title" className="rb-heading">Latest from RealFi</h2><OutLink href="https://realfi.co/blog">View all news</OutLink></div>
        <div className="rb-news">
          {[
            { title: 'RealFi is Live on Cardano Mainnet', date: 'October 1, 2026', href: 'https://realfi.co/blog/realfi-is-live-on-cardano', image: 'https://cdn.sanity.io/images/yyy4usl2/production/15bd3dda0be8260047913c871b418cf049e7ee50-8192x5461.jpg?q=85&auto=format&w=1200' },
            { title: 'RealFi Pioneer Season Closes Today: What This Means for You and Your R-Points', date: 'September 29, 2026', href: 'https://realfi.co/blog/realfi-pioneer-season-closes', image: 'https://cdn.sanity.io/images/yyy4usl2/production/30d3e071eac4f3e821b8f7a27843aae0dc399a95-1920x1280.jpg?q=85&auto=format&w=1200' },
            { title: 'RealFi Office Hours Recap: August 2026', date: 'September 4, 2026', href: 'https://realfi.co/blog/realfi-office-hours-recap-august-2026', image: 'https://cdn.sanity.io/images/yyy4usl2/production/15bd3dda0be8260047913c871b418cf049e7ee50-8192x5461.jpg?q=85&auto=format&w=1200' },
          ].map(post => <a className="rb-news-card" href={post.href} target="_blank" rel="noopener noreferrer" key={post.href}><img src={post.image} alt="" loading="lazy" /><div className="rb-news-copy"><time>{post.date}</time><h3>{post.title}</h3></div></a>)}
        </div>
      </div></section>

      <section className="section" id="faq" aria-labelledby="faq-title"><div className="site-width rb-faq"><h2 id="faq-title" className="rb-heading">Questions</h2><RealFiFAQ /></div></section>
    </main>

    <footer className="site-footer"><div className="site-width">
      {/* TODO: [CONFIRM WITH LEGAL] — final disclaimer and territory wording. */}
      <div className="legal footer-links">
        <InfoPopover label="Important information" title="Important information" trigger={<button type="button" className="text-link" id="important-information">Important information</button>}><p>USDrf and sUSDrf carry risk. Returns are variable and not guaranteed. Your capital is at risk. sUSDrf absorbs losses before USDrf. USDrf is not a bank deposit, is not covered by deposit insurance and may not maintain its target value. Nothing on this website is an offer, investment advice or a promise of future returns.</p></InfoPopover>
        <InfoPopover label="Eligibility and restricted regions" title="Eligibility and restricted regions" trigger={<button type="button" className="text-link">Eligibility and restricted regions</button>}><p>Use of the RealFi app is subject to eligibility and territory restrictions, including the United States, European Union, United Kingdom and sanctioned jurisdictions.</p><p>Access in Hong Kong is limited to professional investors.</p>{/* TODO: [CONFIRM WITH LEGAL] — counsel must confirm the exact wording of the Hong Kong professional-investor line. */}</InfoPopover>
      </div>
      {/* Social links and their addresses are taken from realfi.co's own footer. */}
      <div className="footer-bottom"><span>© {new Date().getFullYear()} RealFi</span><div className="footer-socials"><a href="https://x.com/realfi_co" target="_blank" rel="noopener noreferrer">X ↗</a><a href="https://discord.gg/realfi" target="_blank" rel="noopener noreferrer">Discord ↗</a><a href="https://t.me/RealFi_Official" target="_blank" rel="noopener noreferrer">Telegram ↗</a><a href="https://youtube.com/@Real_Fi" target="_blank" rel="noopener noreferrer">YouTube ↗</a><a href="https://linkedin.com/company/real-fi" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={DOCS} target="_blank" rel="noopener noreferrer">Docs ↗</a></div></div>
    </div></footer>
    <div className="mobile-app-bar"><span>RealFi</span><Launch /></div>
  </>;
}
