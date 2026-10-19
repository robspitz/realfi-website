import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { ArrowUpRight, BookOpen, ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import logo from '@/assets/realfi-logo.asset.json';
import { InfoPopover } from '@/components/realfi-interactions';
import { SocialIcon, socialLinks } from '@/components/realfi-socials';

export const APP = 'https://app.realfi.co';
export const DOCS = 'https://docs.realfi.co';
export const DISCORD = 'https://discord.gg/realfi';

/** External link with the shared trailing arrow. */
export function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">{children}<ArrowUpRight size={15} /></a>;
}

/** The one mint call-to-action: opens the RealFi app. */
export function Launch({ className = '' }: { className?: string }) {
  return <Button asChild variant="fintech" className={`main-button focus-visible:ring-0 ${className}`}><a href={APP} target="_blank" rel="noopener noreferrer">Launch App <ArrowUpRight size={15} /></a></Button>;
}

/**
 * A link to a homepage section. On the home page it stays an in-page anchor;
 * from any other page it navigates home and lands on that section.
 */
function HomeAnchor({ hash, children }: { hash: string; children: ReactNode }) {
  const isHome = useLocation({ select: location => location.pathname === '/' });
  return isHome
    ? <a href={`#${hash}`}>{children}</a>
    : <Link to="/" hash={hash}>{children}</Link>;
}

/**
 * Docs, FAQ and Support, grouped under one "Resources" control.
 * Opens on hover with a mouse, and on tap or keyboard for everyone else.
 */
function ResourcesMenu() {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const openedByMouse = useRef(false);
  const onFaq = useLocation({ select: location => location.pathname === '/faq' });
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const hover = (next: boolean) => (e: ReactPointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { openedByMouse.current = next; setOpen(next); }, next ? 120 : 220);
  };
  const keepFocus = (e: Event) => { if (openedByMouse.current) e.preventDefault(); };
  return <DropdownMenu modal={false} open={open} onOpenChange={setOpen}>
    <div className="nav-group" onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <DropdownMenuTrigger asChild>
        <button type="button" className={`nav-trigger${onFaq ? ' is-active' : ''}`}>Resources <ChevronDown size={14} /></button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="resources-menu" align="center" sideOffset={12} collisionPadding={16} onPointerEnter={hover(true)} onPointerLeave={hover(false)} onCloseAutoFocus={keepFocus}>
        <DropdownMenuItem asChild><Link to="/faq">FAQ</Link></DropdownMenuItem>
        <DropdownMenuItem asChild><a href={DOCS} target="_blank" rel="noopener noreferrer">Docs <ArrowUpRight size={14} /></a></DropdownMenuItem>
        <DropdownMenuItem asChild><a href={DISCORD} target="_blank" rel="noopener noreferrer">Support <ArrowUpRight size={14} /></a></DropdownMenuItem>
      </DropdownMenuContent>
    </div>
  </DropdownMenu>;
}

/**
 * Mouse-driven focus — hovering a menu item, clicking a control — must never paint a
 * focus ring, while keyboard focus still does. Records the last input device on <html>
 * so the header's focus rules can tell the two apart.
 */
function usePointerFocusMode() {
  useEffect(() => {
    const html = document.documentElement;
    const markPointer = () => { if (!html.hasAttribute('data-pointer')) html.setAttribute('data-pointer', ''); };
    const markKeyboard = () => html.removeAttribute('data-pointer');
    window.addEventListener('pointerdown', markPointer, true);
    window.addEventListener('pointermove', markPointer, true);
    window.addEventListener('keydown', markKeyboard, true);
    return () => {
      window.removeEventListener('pointerdown', markPointer, true);
      window.removeEventListener('pointermove', markPointer, true);
      window.removeEventListener('keydown', markKeyboard, true);
      html.removeAttribute('data-pointer');
    };
  }, []);
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const isHome = useLocation({ select: location => location.pathname === '/' });
  const [overHero, setOverHero] = useState(isHome);
  usePointerFocusMode();
  /* The home hero runs behind the navigation, so the bar stays clear while the hero is
     under it and takes its shade and divider back as soon as the hero has scrolled away. */
  useEffect(() => {
    if (!isHome) { setOverHero(false); return; }
    /* The hero can land in the document a frame after this header does, and the page can
       be moved by a link jump rather than by the user's own scroll, so watch where the
       hero actually sits relative to the bar instead of listening for scroll events. */
    let tries = 0;
    let frame = 0;
    let observer: IntersectionObserver | null = null;
    const start = () => {
      const hero = document.querySelector<HTMLElement>('.rb-hero');
      if (!hero) {
        if (tries++ < 120) frame = requestAnimationFrame(start);
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => setOverHero(Boolean(entry?.isIntersecting)),
        { rootMargin: "-68px 0px 0px 0px", threshold: 0 },
      );
      observer.observe(hero);
    };
    start();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [isHome]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menuOpen]);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`site-header${overHero ? '' : ' is-solid'}`}><div className="site-width header-inner">
      <Link to="/" aria-label="RealFi home"><img src={logo.url} alt="RealFi" className="brand-logo" width={111} height={38} /></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <HomeAnchor hash="how-it-works">How it works</HomeAnchor>
        <Link to="/partners" activeProps={{ className: 'is-active' }}>Ecosystem</Link>
        <Link to="/news" activeProps={{ className: 'is-active' }}>News</Link>
        <ResourcesMenu />
      </nav>
      <div className="header-actions"><Launch className="header-launch" /><Button variant="ghost" size="icon" className="mobile-toggle focus-visible:ring-0" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
    </div>{menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation">
      <HomeAnchor hash="how-it-works">How it works</HomeAnchor>
      <Link to="/partners" activeProps={{ className: 'is-active' }} onClick={() => setMenuOpen(false)}>Ecosystem</Link>
      <Link to="/news" activeProps={{ className: 'is-active' }} onClick={() => setMenuOpen(false)}>News</Link>
      <div className="mobile-group">
        <button type="button" className="mobile-group-trigger" aria-expanded={resourcesOpen} onClick={() => setResourcesOpen(!resourcesOpen)}>Resources <ChevronDown size={15} /></button>
        {resourcesOpen && <div className="mobile-sub">
          <Link to="/faq" activeProps={{ className: 'is-active' }} onClick={() => setMenuOpen(false)}>FAQ</Link>
          <a href={DOCS} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Docs <ArrowUpRight size={14} /></a>
          <a href={DISCORD} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Support <ArrowUpRight size={14} /></a>
        </div>}
      </div>
    </nav>}</header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="site-width">
    {/* TODO: [CONFIRM WITH LEGAL] — final disclaimer and territory wording. */}
    {/* TODO: [CONFIRM WITH LEGAL] — replace [RealFi entity name] with the legal entity. */}
    <p className="footer-disclaimer">All historical data presented is for informational purposes only and should not be construed as advice. Actual future results may vary due to changes in market conditions. Neither USDrf nor sUSDrf is a bank deposit, savings account, or banking product of any kind; it is not issued, offered, or guaranteed by [RealFi entity name] (which is not a bank, trust company, or other regulated depository institution), and it is not insured or guaranteed by the FDIC, SIPC, or any other government agency or private insurer.</p>
    <div className="legal footer-links">
      <InfoPopover label="Important information" title="Important information" trigger={<button type="button" className="text-link" id="important-information">Important information</button>}><p>USDrf and sUSDrf carry risk. Returns are variable and not guaranteed. Your capital is at risk. sUSDrf absorbs losses before USDrf. USDrf is not a bank deposit, is not covered by deposit insurance and may not maintain its target value. Nothing on this website is an offer, investment advice or a promise of future returns.</p></InfoPopover>
      <InfoPopover label="Eligibility and restricted regions" title="Eligibility and restricted regions" trigger={<button type="button" className="text-link">Eligibility and restricted regions</button>}><p>Use of the RealFi app is subject to eligibility and territory restrictions, including the United States, European Union, United Kingdom and sanctioned jurisdictions.</p><p>Access in Hong Kong is limited to professional investors.</p>{/* TODO: [CONFIRM WITH LEGAL] — counsel must confirm the exact wording of the Hong Kong professional-investor line. */}</InfoPopover>
      <OutLink href={DOCS}>Risks</OutLink>
    </div>
    {/* Social links and their addresses are taken from realfi.co's own footer. */}
    <div className="footer-bottom"><span>© {new Date().getFullYear()} RealFi</span><div className="footer-socials"><a href="https://x.com/realfi_co" target="_blank" rel="noopener noreferrer">X ↗</a><a href="https://discord.gg/realfi" target="_blank" rel="noopener noreferrer">Discord ↗</a><a href="https://t.me/RealFi_Official" target="_blank" rel="noopener noreferrer">Telegram ↗</a><a href="https://youtube.com/@Real_Fi" target="_blank" rel="noopener noreferrer">YouTube ↗</a><a href="https://linkedin.com/company/real-fi" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={DOCS} target="_blank" rel="noopener noreferrer">Docs ↗</a></div></div>
  </div></footer>;
}

export function MobileAppBar() {
  return <div className="mobile-app-bar"><span>RealFi</span><Launch /></div>;
}
