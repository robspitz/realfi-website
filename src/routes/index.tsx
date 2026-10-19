import { createFileRoute } from '@tanstack/react-router';
import { Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Wallet, Repeat, Clock, HandCoins, Landmark, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/realfi-new-hero.jpg.asset.json';
import usdrfImage from '@/assets/realfi-new-usdrf.jpg.asset.json';
import susdrfImage from '@/assets/realfi-new-susdrf-wide.jpg.asset.json';
import laceLogo from '@/assets/lace-logo.svg.asset.json';
import eternlLogo from '@/assets/eternl-logo.png.asset.json';
import sundaeLogo from '@/assets/sundaeswap-logo.png.asset.json';
import liqwidLogo from '@/assets/liqwid-logo.svg.asset.json';
import cardanoLogo from '@/assets/cardano-logo.svg.asset.json';
import strikeLogo from '@/assets/strike-finance-logo.svg.asset.json';
import midnightCityLogo from '@/assets/midnight-city-logo.svg.asset.json';
import tokenTerminalLogo from '@/assets/tokenterminal-logo.svg.asset.json';
import logo from '@/assets/realfi-logo.asset.json';
import { withdrawCooldownDays, yieldTarget, comparisonBenchmarks, comparisonWidth, formatAnnualDollars, comparisonAxisTicks, comparisonAxisMax, currentSampleRate, currentRateMethod, heroRateDisclosure, seniorityLine, returnsDisclosureText, allocationRows, returnSources, newsPosts, lossLayers, susdrfTargetNote, susdrfLossPopover } from '@/lib/site-content';
import { ScrollReveal, InfoPopover, LiveDataStrip } from '@/components/realfi-interactions';
import { APP, DOCS, Launch, MobileAppBar, OutLink, SiteFooter, SiteHeader } from '@/components/realfi-shell';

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

const RISK = 'Target yield is variable and not guaranteed. Capital at risk. sUSDrf absorbs losses first.';
const range = `${yieldTarget.min}–${yieldTarget.max}%`;

// TODO: [PARTNER LIST] — confirm partners and links; brief text was cut off at section 7.
type PartnerCard = { name: string; logo: string; line: string; href: string; pill?: string };
const partners: PartnerCard[] = [
  { name: 'Lace', logo: laceLogo.url, line: 'Get USDrf and stake into sUSDrf, all inside your Lace wallet.', href: 'https://www.lace.io', pill: 'In-wallet' },
  { name: 'Eternl', logo: eternlLogo.url, line: 'Connect Eternl to the RealFi app to get USDrf and stake into sUSDrf.', href: 'https://eternl.io' },
  { name: 'RealFi app', logo: logo.url, line: 'Get USDrf, hold it, or opt in to sUSDrf for a target return.', href: APP },
  { name: 'Liqwid', logo: liqwidLogo.url, line: 'Lend or borrow with USDrf on Liqwid.', href: 'https://www.liqwid.finance' },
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
    <ul className="logo-strip-row">{stripLogos.map(l => <li key={l.name}><Link to="/partners" aria-label={l.name}><img src={l.logo} alt={l.name} loading="lazy" className={l.size || undefined} /></Link></li>)}</ul>
    <div className="logo-strip-actions"><Link to="/partners" className="text-link">See all <ArrowRight size={15} aria-hidden /></Link><Button asChild variant="outline" size="sm"><Link to="/partners" hash="become-a-partner">Become a partner</Link></Button></div>
  </div></div></section>;
}


function Partners() {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const sync = () => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  };
  useEffect(() => {
    sync();
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  /** One card plus the gap between cards, so the arrows move exactly one card at a time. */
  const step = () => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    return card ? card.getBoundingClientRect().width + 24 : (el?.clientWidth ?? 0) / 3;
  };
  const scroll = (d: number) => track.current?.scrollBy({ left: d * step(), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return <section className="section" aria-labelledby="partners-title"><div className="site-width">
    <div className="rb-head-row"><h2 id="partners-title" className="rb-heading">Where to get started</h2>
      <div className="rb-carousel-controls"><Button variant="outline" size="icon" aria-label="Previous partners" disabled={atStart} onClick={() => scroll(-1)}><ChevronLeft /></Button><Button variant="outline" size="icon" aria-label="Next partners" disabled={atEnd} onClick={() => scroll(1)}><ChevronRight /></Button></div></div>
    <div className="rb-carousel" ref={track} role="region" aria-label="Partners" tabIndex={0} onScroll={sync}>
      {partners.map(p => <a className="rb-partner" href={p.href} target="_blank" rel="noopener noreferrer" key={p.name}>{p.pill && <span className="sample-tag rb-partner-pill">{p.pill}</span>}<img src={p.logo} alt={p.name} height={32} loading="lazy" /><h3>{p.name}</h3><p>{p.line}</p></a>)}
    </div>
  </div></section>;
}

function Index() {
  const [compareMode, setCompareMode] = useState<'rate' | 'dollar'>('rate');
  return <>
    <ScrollReveal />
    <SiteHeader />

    <main id="main">
      <section className="rb-hero" aria-labelledby="hero-title" style={{ backgroundImage: `url(${heroImage.url})` }}>
        <div className="site-width rb-hero-inner">
          <div className="rb-hero-copy">
          <h1 id="hero-title"><span>Stable money you hold.</span><span>Real-world yield you choose.</span></h1>
          <p className="rb-sub">USDrf to hold. sUSDrf to opt in for a target return.</p>
          <div className="rb-hero-rate">
            <dl>
              <dt><span>sUSDrf current rate</span><InfoPopover label="How the sUSDrf current rate is measured" title="How the sUSDrf current rate is measured"><p>{heroRateDisclosure}</p></InfoPopover></dt>
              <dd>{currentSampleRate}%</dd>
            </dl>
          </div>
          <div className="rb-hero-actions"><Launch className="large" /><a className="text-link" href="#how-it-works">How it works</a></div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="The two tokens"><div className="site-width rb-tokens">
        <Link to="/usdrf" className="rb-token rb-token-link" aria-label="USDrf — stable money to hold"><ArrowUpRight className="rb-card-arrow" aria-hidden /><img src={usdrfImage.url} alt="" loading="lazy" width={1145} height={768} /><div><h2>USDrf</h2><p>Stable money to hold. Designed to track $1.</p></div></Link>
        <Link to="/susdrf" className="rb-token rb-token-link" aria-label="sUSDrf — opt in for a target return"><ArrowUpRight className="rb-card-arrow" aria-hidden /><img src={susdrfImage.url} alt="" loading="lazy" width={2270} height={1288} /><div><h2>sUSDrf</h2><p>Opt in for a target return of {yieldTarget.min}–{yieldTarget.max}% after fees. Takes losses first. {withdrawCooldownDays}-day wait to unstake.<span onClickCapture={e => { e.preventDefault(); e.stopPropagation(); }}><InfoPopover label={susdrfLossPopover.label} title={susdrfLossPopover.title}>{susdrfLossPopover.paragraphs.map(p => <p key={p}>{p}</p>)}</InfoPopover></span></p></div></Link>
      </div></section>

      <section className="section" id="how-it-works" aria-labelledby="how-title"><div className="site-width">
        <h2 id="how-title" className="rb-heading">How it works</h2>
        <ol className="rb-steps">
          <li className="rb-step"><Wallet className="rb-step-icon" aria-hidden /><span className="rb-step-num" aria-hidden>01</span><h3>Get USDrf</h3><p>Connect a supported wallet and get <Link to="/usdrf" className="rb-step-token">USDrf</Link>, designed to track $1.</p></li>
          <li className="rb-step"><Repeat className="rb-step-icon" aria-hidden /><span className="rb-step-num" aria-hidden>02</span><h3>Choose</h3><p>Hold <Link to="/usdrf" className="rb-step-token">USDrf</Link>, or opt in and stake into <Link to="/susdrf" className="rb-step-token">sUSDrf</Link> for a target return.</p></li>
          <li className="rb-step"><Clock className="rb-step-icon" aria-hidden /><span className="rb-step-num" aria-hidden>03</span><h3>Unstake</h3><p>Unstaking <Link to="/susdrf" className="rb-step-token">sUSDrf</Link> has a 7-day wait.</p></li>
        </ol>
        <div className="rb-alloc">
        <div>
          <h2 id="alloc-title" className="rb-heading">See where it goes</h2>
          <p className="rb-alloc-sub">Every asset and its status, in one place.</p>
        </div>
        <div className="rb-alloc-card">
          <div className="rb-alloc-head"><span className="sample-tag">Sample</span></div>
          <ul className="rb-alloc-rows">
            {allocationRows.map(row => <li key={row.name}><span className="rb-alloc-name">{row.name}<span className="rb-alloc-description">{row.description}</span></span><span className="rb-alloc-bar" aria-hidden><span style={{ width: `${row.share}%` }} /></span><span className="rb-alloc-share">{row.share}%</span><span className="rb-alloc-status">{row.status}</span></li>)}
          </ul>
          <div className="rb-alloc-foot">
            <p>More asset types can be added over time.</p>
            <Button asChild variant="outline" size="sm"><a href={APP} target="_blank" rel="noopener noreferrer">Open portal</a></Button>
          </div>
        </div>
        </div>
        <div className="rb-returns">
          <h3 className="rb-returns-title">Where returns come from</h3>
          <div className="rb-returns-grid">
            {returnSources.map((source, index) => { const Icon = [HandCoins, Landmark, TrendingUp][index] ?? HandCoins; return <div className="rb-return-card" key={source.name}><Icon className="rb-return-icon" aria-hidden /><h4>{source.name}</h4><p>{source.line}</p></div>; })}
          </div>
          <div className="rb-returns-notes">
            <p className="rb-returns-note">{seniorityLine}</p>
            <p className="rb-returns-note">Target return is variable and not guaranteed. Capital at risk. sUSDrf absorbs losses first.<InfoPopover label="About these returns" title="About these returns"><p>{returnsDisclosureText}</p></InfoPopover></p>
          </div>
        </div>
      </div></section>

      <PartnerStrip />

      <LiveDataStrip />

      <section className="section" aria-labelledby="compare-title"><div className="site-width">
        <div className="section-label-row"><h2 id="compare-title" className="rb-heading">See how it compares.</h2><span className="sample-tag">Sample data</span></div>
        <p className="rb-compare-sub">Idle money earns little. Know what yours is worth.</p>
        {/* TODO: [CONFIRM WITH LEGAL] — comparison figures and footnote need legal approval. */}
        <div className="rb-compare-controls" role="group" aria-label="Comparison unit">
          <div className="mode-toggle">
            <button type="button" aria-pressed={compareMode === 'rate'} onClick={() => setCompareMode('rate')}>% a year</button>
            <button type="button" aria-pressed={compareMode === 'dollar'} onClick={() => setCompareMode('dollar')}>$10,000 a year</button>
          </div>
        </div>
        <div className={`rb-bars rb-comparison${compareMode === 'dollar' ? ' is-dollar' : ''}`}>
          <div className="rb-bar-row"><span className="rb-bar-label">sUSDrf (target)</span><div className="rb-bar-track"><div className="rb-bar accent" style={{ width: `${comparisonWidth(yieldTarget.min)}%` }} /><div className="rb-bar range-extension" style={{ width: `${comparisonWidth(yieldTarget.max - yieldTarget.min)}%` }} /><span className="rb-current-marker" style={{ left: `${comparisonWidth(currentSampleRate)}%` }} title="Sample data">Current {currentSampleRate}%</span></div><span className="rb-bar-value">{compareMode === 'rate' ? range : `${formatAnnualDollars(yieldTarget.min)}–${formatAnnualDollars(yieldTarget.max)}`}{compareMode === 'dollar' && <span className="sample-tag">Illustrative</span>}<InfoPopover label="About sUSDrf (target)" title="sUSDrf (target)"><p>{susdrfTargetNote}</p><p>{currentRateMethod}</p></InfoPopover></span></div>
          {comparisonBenchmarks.map(benchmark => <div className="rb-bar-row" key={benchmark.label}><span className="rb-bar-label">{benchmark.label}</span><div className="rb-bar-track"><div className="rb-bar benchmark" style={{ width: `${comparisonWidth(benchmark.rate)}%` }} /></div><span className="rb-bar-value">{compareMode === 'rate' ? `${benchmark.rate}%` : formatAnnualDollars(benchmark.rate)}{compareMode === 'dollar' && <span className="sample-tag">Illustrative</span>}<InfoPopover label={`About ${benchmark.label}`} title={benchmark.label}><p>{benchmark.note}</p></InfoPopover></span></div>)}
          <div className="rb-bar-row rb-axis" aria-label={`Shared axis from ${compareMode === 'rate' ? `0% to ${comparisonAxisMax}%` : `$0 to ${formatAnnualDollars(comparisonAxisMax)}`}`}><div className="rb-axis-ticks">{comparisonAxisTicks.map(tick => <span key={tick}>{compareMode === 'rate' ? `${tick}%` : formatAnnualDollars(tick)}</span>)}</div></div>
        </div>
        <p className="rb-risk left">Rates are variable and products carry different risks. {RISK} <InfoPopover label="About this comparison"><p>Sample figures. The competitor figure will be an average of published rates for a defined set of yield-bearing stablecoins, with the date and method shown.</p><p>Yield on investments is in part a reflection of the risk such investments bear. See RealFi's <a className="text-link" href={DOCS} target="_blank" rel="noopener noreferrer">risk factors page</a> for a description of the risks associated with holding USDrf.</p>{compareMode === 'dollar' && <p>Illustrative only: $10,000 x annual rate, no compounding, before fees and tax. sUSDrf's target is variable, not guaranteed, and capital is at risk.</p>}</InfoPopover></p>
      </div></section>

      <section className="section" id="safety" aria-labelledby="safety-title"><div className="site-width rb-safety">
        <h2 id="safety-title" className="rb-heading">Risk, in the open. <InfoPopover label="What takes losses first means" title="What “takes losses first” means"><p>If loans are not repaid and the borrower protections and stability fund are used up, sUSDrf holders bear the loss before USDrf holders. That is why sUSDrf targets a higher return.</p><p>USDrf takes losses only after sUSDrf is used up.</p></InfoPopover></h2>
        <figure className="rb-layers" aria-label="Who takes losses first">
          {lossLayers.map((layer, index) => <div className={`rb-layer rb-layer-link${index === 0 ? ' first' : ''}`} key={layer.token}>
            <Link to={layer.token === 'sUSDrf' ? '/susdrf' : '/usdrf'} className="rb-layer-hit" aria-label={`${layer.token} — ${layer.label}`} />
            <span>{index + 1}</span><strong>{layer.token}</strong>
            <div className="rb-layer-tail"><ArrowUpRight className="rb-card-arrow" aria-hidden /><InfoPopover label={`About ${layer.token}`} title={`About ${layer.token}`}><p>{layer.disclosure}</p></InfoPopover><em>{layer.label}</em></div>
          </div>)}
        </figure>
        {/* TODO: [RISK DOCS URL] */}
        <OutLink href={DOCS}>Read the full risk documentation</OutLink>
      </div></section>

      <Partners />

      <section className="section" id="news" aria-labelledby="news-title"><div className="site-width">
        <div className="rb-head-row"><h2 id="news-title" className="rb-heading">Latest from RealFi</h2><Link to="/news" className="text-link">View all news</Link></div>
        <div className="rb-news">
          {newsPosts.map(post => <a className="rb-news-card" href={post.href} target="_blank" rel="noopener noreferrer" key={post.href}><img src={post.image} alt="" loading="lazy" /><div className="rb-news-copy"><time>{post.date}</time><h3>{post.title}</h3></div></a>)}
        </div>
      </div></section>

      <section className="section faq-link-section" aria-label="Questions"><div className="site-width">
        <Link to="/faq" className="text-link">Questions? Read the FAQ<ArrowRight size={15} aria-hidden /></Link>
      </div></section>
    </main>

    <SiteFooter />
    <MobileAppBar />
  </>;
}
