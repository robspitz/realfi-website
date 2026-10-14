import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, ArrowRight, ChevronDown, Plus, Minus, Menu, X, Info, ShieldCheck, Network, Users, ArrowLeftRight, Layers, Wallet, CircleDot, Sprout, Landmark, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/realfi-glass.jpg';
import logo from '@/assets/realfi-logo.asset.json';
import { faqs, gatedSections, canShowSection, lossOrder, yieldTarget } from '@/lib/site-content';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'RealFi — Digital dollars. Real-world returns.' },
    { name: 'description', content: 'Meet USDrf and sUSDrf: digital dollars connected to real-world lending on Cardano. Explore the 8–10% target yield, how it works, and the risks.' },
    { property: 'og:title', content: 'RealFi — Digital dollars. Real-world returns.' },
    { property: 'og:description', content: 'A dollar to keep. A dollar to grow. Discover RealFi’s real-world lending infrastructure on Cardano. Variable returns. Capital at risk.' },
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
  return <Button asChild className={`main-button ${className}`}><a href={APP} target="_blank" rel="noopener noreferrer">Launch App <ArrowUpRight size={15} /></a></Button>;
}

function Disclosure() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    const outside = (event: MouseEvent) => { if (event.target instanceof Node && !ref.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('keydown', onKey); document.addEventListener('mousedown', outside);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', outside); };
  }, [open]);
  return <span className="info-wrap" ref={ref}>
    <Button variant="ghost" size="icon" className="info-trigger" aria-label="About the target yield" aria-expanded={open} onClick={() => setOpen(!open)}><Info size={14} /></Button>
    {open && <span role="dialog" aria-label="Target yield disclosure" className="info-panel">
      <Button variant="ghost" size="icon" className="close-info" aria-label="Close disclosure" onClick={() => setOpen(false)}><X size={14} /></Button>
      <h3>About the target yield</h3><p>The 8–10% figure is a target, not a live rate or a promise. Actual returns depend on reserve performance and can be lower. Capital is at risk.</p><p>sUSDrf absorbs losses before USDrf. USDrf is designed to track $1 but may not hold its target value.</p><p>Basis: website engineering brief. Concept reference: 14 October 2026. Final wording requires legal approval.</p><a href="#important-information" className="text-link" onClick={() => setOpen(false)}>Read important information <ArrowRight size={14} /></a>
    </span>}
  </span>;
}

function RiskLine() { return <p className="risk-line"><ShieldCheck size={12} /> Target. Variable, not guaranteed. Capital at risk. <a href="#safety">Understand the risks</a></p>; }

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const nav = [['What is RealFi?', '#what-is-realfi'], ['How it works', '#how-it-works'], ['Safety', '#safety'], ['For DeFi', '#for-defi']];
  const publishedSections = gatedSections.filter(canShowSection);
  return <>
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
          <h1 id="hero-title">RealFi.<br />Your dollars.<br /><span>More possibility.</span></h1>
          <p className="hero-description">Digital dollars that put real-world lending to work.<br />A dollar to keep. A dollar to grow. On your terms.</p>
          <div className="hero-yield"><strong>{yieldTarget.min}–{yieldTarget.max}%</strong> target annual yield <Disclosure /></div>
          <div className="hero-buttons"><Launch className="large" /><Button asChild variant="outline" className="main-button large"><a href="#how-it-works">How it works <ArrowRight size={15} /></a></Button></div>
          <RiskLine />
        </div><div className="hero-index"><span /> REAL VALUE. REAL FOUNDATIONS.</div>
      </section>

      <div className="ecosystem-strip"><div className="site-width ecosystem-inner"><span className="ecosystem-caption">Connected to the<br />Cardano ecosystem</span><span className="partner cardano"><Network /> CARDANO</span><span className="partner"><CircleDot /> SundaeSwap</span><span className="partner"><Layers /> Liqwid</span><span className="partner lace">lace</span><span className="partner"><Wallet /> gero</span></div></div>

      <section className="section" id="yield"><div className="site-width yield-layout">
        <div><div className="eyebrow">01 / THE RETURN</div><h2 className="section-heading">Real-world lending.<br />Real-world returns.</h2><div className="yield-number">{yieldTarget.min}–{yieldTarget.max}<span className="percent">%</span><Disclosure /></div><div className="yield-label">Target annual yield on sUSDrf</div><RiskLine /></div>
        <div className="yield-detail"><h3>Not magic. Not token emissions.<br />Real businesses, paying interest.</h3><p className="section-copy">Your dollars help finance the real economy. The interest borrowers pay flows back into the reserve — and is shared with sUSDrf holders.</p><div className="asset-tags"><span>Direct lending</span><span>Money markets</span><span>Treasury bills</span><span>Floating-rate bonds</span></div><a className="text-link mt-5" href="#how-it-works">See how your money earns <ArrowRight size={15} /></a></div>
      </div></section>

      <section className="section philosophy" id="what-is-realfi"><div className="site-width"><div className="eyebrow">02 / WHAT REALFI IS</div><h2 className="section-heading">A different foundation<br />for your money.</h2><div className="principles">
        {[{ Icon: Landmark, title: 'Not a bank.', copy: 'A new way to hold and put digital dollars to work. No bank account required. No deposit insurance, either.' }, { Icon: Network, title: 'Open infrastructure.', copy: 'Built on Cardano. Connect with the wallets, exchanges and financial tools you already use.' }, { Icon: Users, title: 'Built around people.', copy: 'Real-world lending connects your digital dollars to businesses doing real work in the real economy.' }].map(({ Icon, title, copy }) => <article className="principle" key={title}><Icon /><h3>{title}</h3><p>{copy}</p></article>)}
      </div></div></section>

      <section className="section" id="how-it-works"><div className="site-width"><div className="section-top"><div><div className="eyebrow">03 / HOW IT WORKS</div><h2 className="section-heading">One dollar to keep.<br />One dollar to grow.</h2></div><p className="section-copy">Two tokens. Two different roles.<br />You choose what works for you.</p></div>
        <div className="token-grid"><article className="token-card"><div className="token-card-top"><span className="token-symbol">$</span><span className="token-kind">THE DIGITAL DOLLAR</span></div><h3>USDrf</h3><p>Your digital dollar, designed to track $1. Hold it, send it or use it across the Cardano ecosystem.</p><div className="token-bottom"><span>Designed to track $1. Value can change.</span><ArrowUpRight size={14} /></div></article><article className="token-card grow"><div className="token-card-top"><span className="token-symbol"><Sprout size={23} /></span><span className="token-kind">THE EARNING DOLLAR</span></div><h3>sUSDrf</h3><p>Stake USDrf to receive sUSDrf. Its value in USDrf grows as returns are paid into the reserve.</p><div className="token-bottom"><span>Variable returns. Absorbs losses first.</span><ArrowUpRight size={14} /></div></article></div>
        <div className="earning-steps">{[['01', 'You put dollars to work.', 'Get USDrf and stake it for sUSDrf through a supported app or wallet.'], ['02', 'The real world gets to work.', 'The reserve finances businesses and holds a mix of income-producing assets.'], ['03', 'You share in the earnings.', 'As earnings are distributed, each sUSDrf can be worth more in USDrf. Losses can reduce its value.']].map(([n, title, copy]) => <div key={n}><div className="step-number">{n}</div><h3>{title}</h3><p>{copy}</p></div>)}</div>
      </div></section>

      <section className="section philosophy" id="safety"><div className="site-width safety-layout"><div><div className="eyebrow">04 / SAFETY & RISK</div><h2 className="section-heading">Risk, in the open.<br />Not in the small print.</h2><p className="section-copy">Protection starts with the assets and the borrowers. Then come the stability fund and the token structure. Each layer has a role — none removes risk.</p><div className="safety-note"><AlertTriangle size={15} /><span>sUSDrf is the cushion. It absorbs losses before USDrf. Both tokens can lose value.</span></div><OutLink href={DOCS}>Read the full risk documentation</OutLink></div><div><div className="loss-title">HOW LOSSES ARE ABSORBED / FIRST TO LAST</div>{lossOrder.map((layer, i) => <div className="loss-layer" key={layer}><span>{layer}</span><small>{['First line of defence', 'Additional buffer', 'Absorbs losses first', 'Touched last — not risk-free'][i]}</small></div>)}</div></div></section>

      {publishedSections.length > 0 && <section className="section" aria-label="Published evidence"><div className="site-width">{publishedSections.map(s => <OutLink key={s.id} href={s.evidenceUrl ?? DOCS}>{s.id}</OutLink>)}</div></section>}

      <section className="section" id="get-started"><div className="site-width"><div className="section-top"><div><div className="eyebrow">05 / GET STARTED</div><h2 className="section-heading">Already hold ADA or USDCx?<br />You’re closer than you think.</h2></div><p className="section-copy">Choose a way in.<br />Use the tools that feel like home.</p></div><div className="access-grid">
        {[{ Icon: ArrowLeftRight, title: 'Swap into sUSDrf', copy: 'Use a Cardano exchange to swap supported tokens into USDrf or sUSDrf. Check liquidity and fees before you confirm.', label: 'Explore SundaeSwap', url: 'https://sundaeswap.finance' }, { Icon: Layers, title: 'Put it to work', copy: 'Explore the RealFi market on Liqwid. Supply, borrow or use supported tokens as collateral. Additional risks apply.', label: 'Explore Liqwid', url: 'https://www.liqwid.finance' }, { Icon: Wallet, title: 'Start with your wallet', copy: 'Connect a supported Cardano wallet to the RealFi app to explore staking. Eligibility and location restrictions apply.', label: 'Launch App', url: APP }].map(({ Icon, title, copy, label, url }) => <article className="access-card" key={title}><Icon className="access-icon" /><h3>{title}</h3><p>{copy}</p><OutLink href={url}>{label}</OutLink></article>)}
        </div><div className="wallets"><span>SUPPORTED WALLETS</span><span>lace</span><span>Eternl</span><span>gero</span></div></div></section>

      <section className="section defi" id="for-defi"><div className="site-width defi-inner"><div><div className="eyebrow">06 / FOR DEFI USERS</div><h2 className="section-heading">Stake. Earn. Build on it.</h2><p className="section-copy">A real-world yield engine. Connected to your ecosystem.</p><div className="defi-steps"><span>Get USDrf <ArrowRight size={13} /></span><span>Stake to sUSDrf <ArrowRight size={13} /></span><span>Explore Cardano DeFi</span></div><a className="text-link mt-3" href="#safety">Understand staking and DeFi risks <ArrowUpRight size={13} /></a></div><div className="defi-actions"><Launch /><OutLink href={DOCS}>Read the docs</OutLink></div></div></section>

      <section className="section" id="faq"><div className="site-width faq-layout"><div><div className="eyebrow">07 / GOOD QUESTIONS</div><h2 className="section-heading">Clarity comes first.</h2><p className="section-copy">Real answers. No financial jargon.<br />Because it’s your money.</p><OutLink href={DOCS}>Explore the documentation</OutLink></div><div>{faqs.map(([question, answer], i) => <div className="faq-item" key={question}><Button className="faq-trigger" variant="ghost" aria-expanded={faqOpen === i} aria-controls={`faq-answer-${i}`} onClick={() => setFaqOpen(faqOpen === i ? null : i)}>{question}{faqOpen === i ? <Minus size={15} /> : <Plus size={15} />}</Button>{faqOpen === i && <div id={`faq-answer-${i}`} className="faq-answer">{answer}</div>}</div>)}</div></div></section>

      <section className="closing-band"><div className="site-width closing-inner"><div><h2>Your money. More possibility.</h2><p>Explore digital dollars with a real-world foundation. Capital at risk.</p></div><Launch className="large closing-button" /></div></section>
    </main>

    <footer className="site-footer"><div className="site-width"><div className="footer-top"><div><a href="#" aria-label="RealFi home"><img src={logo.url} alt="RealFi" className="brand-logo" width={111} height={38} loading="lazy" /></a><p className="footer-tagline">Real-world finance. On your terms.</p></div><div className="footer-links"><div><h3>Explore</h3><a href="#what-is-realfi">What is RealFi?</a><a href="#how-it-works">How it works</a><a href="#get-started">Get started</a><a href="#for-defi">For DeFi users</a></div><div><h3>Resources</h3><a href={DOCS} target="_blank" rel="noopener noreferrer">Documentation ↗</a><a href="#safety">Safety & risk</a><a href="#faq">FAQ</a><a href="https://realfi.co/brand" target="_blank" rel="noopener noreferrer">Brand assets ↗</a></div><div><h3>Legal</h3><a href="#important-information">Important information</a><a href="https://realfi.co" target="_blank" rel="noopener noreferrer">Official policies ↗</a><a href={DOCS} target="_blank" rel="noopener noreferrer">Token terms ↗</a></div></div></div>
      <div className="legal" id="important-information"><h3>Important information</h3><p>USDrf and sUSDrf carry risk. Returns are variable and not guaranteed. Your capital is at risk. sUSDrf absorbs losses before USDrf. USDrf is not a bank deposit, is not covered by deposit insurance and may not maintain its target value. Consider whether these products are suitable for you and read all applicable terms and risk disclosures. Nothing on this website is an offer, investment advice or a promise of future returns.</p><p>Direct minting and use of the RealFi app are subject to eligibility and territory restrictions, including the United States, European Union, United Kingdom and sanctioned jurisdictions. Hong Kong access is limited to professional investors. Third-party platforms have their own terms and restrictions.</p><p>Website concept: yield figures are targets, not live data. Disclosure and territory wording is draft material for legal review before publication.</p></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} RealFi. All rights reserved.</span><div className="footer-socials"><a href="https://x.com/realfi_co" target="_blank" rel="noopener noreferrer">X ↗</a><a href="https://www.linkedin.com/company/realfi/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={DOCS} target="_blank" rel="noopener noreferrer">Docs ↗</a></div><span>Built on Cardano.</span></div>
    </div></footer>
  </>;
}
