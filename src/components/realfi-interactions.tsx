import { useEffect, useState } from 'react';
import { Info, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { faqs, yieldTarget } from '@/lib/site-content';

export function YieldDisclosure() {
  const [open, setOpen] = useState(false);
  return <Popover open={open} onOpenChange={setOpen}><PopoverTrigger asChild><Button variant="ghost" size="icon" className="info-trigger" aria-label="About the target yield"><Info size={17} /></Button></PopoverTrigger><PopoverContent className="yield-popover" align="start" sideOffset={12} collisionPadding={20} aria-label="Target yield disclosure">
    <Button variant="ghost" size="icon" className="close-info" aria-label="Close disclosure" onClick={() => setOpen(false)}><X size={16} /></Button>
    <h3>About the target yield</h3><p>The 8–10% target applies to sUSDrf only, after protocol take. It is not a live rate, a forecast or a promise. Actual returns are variable and may be lower. Capital is at risk.</p><p>sUSDrf is the opt-in staked token and absorbs losses first. USDrf is designed to track $1, but may not maintain its target value.</p><a className="text-link" href="#important-information" onClick={() => setOpen(false)}>Read important information ↗</a>
  </PopoverContent></Popover>;
}

export function YieldCount() {
  const [values, setValues] = useState([yieldTarget.min, yieldTarget.max]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / 1000, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValues([Math.round(yieldTarget.min * eased), Math.round(yieldTarget.max * eased)]);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <span className="count-value" aria-label="8 to 10 percent target yield"><span aria-hidden="true">{values[0]}–{values[1]}<span className="count-percent">%</span></span></span>;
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