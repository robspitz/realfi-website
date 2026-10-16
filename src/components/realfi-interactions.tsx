import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Info, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { faqs, yieldTarget } from '@/lib/site-content';
import { fetchLiveMetrics, isStale, type LiveMetric } from '@/lib/live-data';

/** Opens the disclosure whose id matches, so a link elsewhere on the page can reveal a footer popover. */
export const OPEN_DISCLOSURE = 'realfi:open-disclosure';
export function openDisclosure(id: string) {
  window.dispatchEvent(new CustomEvent(OPEN_DISCLOSURE, { detail: id }));
}

/** The one (i) popover: opens on tap/click, hover (mouse only), keyboard; closes on Esc or outside tap. */
export function InfoPopover({ label, title, children, trigger, openOnId }: { label: string; title?: string; children: ReactNode; trigger?: ReactNode; openOnId?: string }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const changeOpen = (next: boolean) => {
    window.clearTimeout(timer.current);
    setOpen(next);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // A link on the page, or a deep link carrying this id as the hash, opens this disclosure.
  useEffect(() => {
    if (!openOnId) return;
    const fromEvent = (e: Event) => { if ((e as CustomEvent).detail === openOnId) setOpen(true); };
    const fromHash = () => { if (window.location.hash === `#${openOnId}`) setOpen(true); };
    fromHash();
    window.addEventListener(OPEN_DISCLOSURE, fromEvent);
    window.addEventListener('hashchange', fromHash);
    return () => { window.removeEventListener(OPEN_DISCLOSURE, fromEvent); window.removeEventListener('hashchange', fromHash); };
  }, [openOnId]);
  const hover = (next: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), next ? 120 : 220);
  };
  return <Popover open={open} onOpenChange={changeOpen}>
    <PopoverTrigger asChild onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      {trigger ?? <Button variant="ghost" size="icon" className="info-trigger" aria-label={label}><Info size={18} /></Button>}
    </PopoverTrigger>
    <PopoverContent className="yield-popover" align="start" sideOffset={10} collisionPadding={20} aria-label={label} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <Button variant="ghost" size="icon" className="close-info" aria-label="Close" onClick={() => changeOpen(false)}><X size={16} /></Button>
      {title && <h3>{title}</h3>}
      <div className="popover-body">{children}</div>
    </PopoverContent>
  </Popover>;
}

export function YieldDisclosure() {
  return <InfoPopover label="About the target yield" title="About the target yield">
    {/* TODO: [CONFIRM WITH LEGAL] — exact fee wording below. */}
    <p>The {yieldTarget.min}–{yieldTarget.max}% target applies to sUSDrf only, after fees. It is not a live rate, a forecast or a promise.</p>
    <p>Why it is variable: returns come from real-world lending, so they move with borrower repayments, demand and market rates. Actual returns go up and down and may be lower. Capital is at risk.</p>
    <p>sUSDrf is optional and takes losses first. USDrf is designed to stay at $1, but may not always hold that value.</p>
  </InfoPopover>;
}

const timeFmt = (iso: string) => new Date(iso).toLocaleString(undefined, { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' });

type LiveState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; data: LiveMetric[] };

export function useLiveMetrics() {
  const [state, setState] = useState<LiveState>({ status: 'loading' });
  useEffect(() => {
    let alive = true;
    const mode = new URLSearchParams(window.location.search).get('live');
    fetchLiveMetrics(mode).then(data => alive && setState({ status: 'ready', data }), () => alive && setState({ status: 'error' }));
    return () => { alive = false; };
  }, []);
  return state;
}

export function LiveStat({ label, metric, status, risk }: { label: string; metric?: LiveMetric | undefined; status: LiveState['status']; risk?: string | undefined }) {
  const stale = metric ? isStale(metric.updatedAt) : false;
  return <div className={`live-stat${stale ? ' is-stale' : ''}`} aria-busy={status === 'loading'}>
    <div className="live-stat-top"><dt>{label}</dt></div>
    <dd>
      {status === 'loading' && <span className="live-skeleton" aria-label="Loading" />}
      {status === 'error' && <span className="live-error">Data unavailable</span>}
      {status === 'ready' && metric && <><span>{metric.value}</span>{metric.isRate && <small className="live-variable">(variable)</small>}<InfoPopover label={`How ${label} is calculated`} title={label}><p>{metric.method}</p><p>Last updated {timeFmt(metric.updatedAt)}.</p></InfoPopover></>}
    </dd>
    {risk && <p className="rb-risk live-rate-risk">{risk}</p>}
    <p className="live-updated">{status === 'ready' && metric ? `${stale ? 'Stale · ' : ''}Updated ${timeFmt(metric.updatedAt)}` : '\u00a0'}</p>
  </div>;
}

export function LiveDataStrip() {
  const state = useLiveMetrics();
  const data = state.status === 'ready' ? state.data : [];
  const ids = [['tvl', 'Total value locked'], ['usdrfSupply', 'USDrf in circulation'], ['susdrfStaked', 'sUSDrf staked']] as const;
  return <section className="section live-section" aria-labelledby="live-title"><div className="site-width">
    <div className="section-label-row live-label-row"><h2 id="live-title" className="rb-eyebrow">Live data</h2><span className="sample-tag">Sample data</span></div>
    <dl className="live-grid">{ids.map(([id, label]) => <LiveStat key={id} label={label} status={state.status} metric={data.find(m => m.id === id)} />)}</dl>
    <p className="rb-risk live-strip-risk">Variable, not guaranteed. Capital at risk.</p>
  </div></section>;
}


export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); observer.unobserve(entry.target); }
    }), { threshold: .05 });
    document.querySelectorAll('.section').forEach(element => { element.classList.add('reveal-ready'); observer.observe(element); });
    return () => observer.disconnect();
  }, []);
  return null;
}

export function RealFiFAQ() {
  return <Accordion type="single" collapsible className="faq-list">{faqs.map(([question, answer], i) => <AccordionItem value={`question-${i}`} key={question} className="faq-item"><AccordionTrigger className="faq-trigger">{question}</AccordionTrigger><AccordionContent className="faq-answer">{answer}</AccordionContent></AccordionItem>)}</Accordion>;
}
