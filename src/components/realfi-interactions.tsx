import { useEffect, useState } from 'react';
import { Info, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { faqs } from '@/lib/site-content';

export function YieldDisclosure() {
  const [open, setOpen] = useState(false);
  return <Popover open={open} onOpenChange={setOpen}><PopoverTrigger asChild><Button variant="ghost" size="icon" className="info-trigger" aria-label="About the target yield"><Info size={18} /></Button></PopoverTrigger><PopoverContent className="yield-popover" align="start" sideOffset={12} collisionPadding={20} aria-label="Target yield disclosure">
    <Button variant="ghost" size="icon" className="close-info" aria-label="Close disclosure" onClick={() => setOpen(false)}><X size={16} /></Button>
    {/* TODO: [CONFIRM WITH LEGAL] — exact fee wording below. */}
    <h3>About the target yield</h3><p>The 8–10% target applies to sUSDrf only, after protocol take (the share of returns kept by the protocol). It is not a live rate, a forecast or a promise. Actual returns go up and down and may be lower. Capital is at risk.</p><p>sUSDrf is optional and takes losses first. USDrf is designed to stay at $1, but may not always hold that value.</p><a className="text-link" href="#important-information" onClick={() => setOpen(false)}>Read important information</a>
  </PopoverContent></Popover>;
}

export function InfoPopover({ label, children }: { label: string; children: React.ReactNode }) {
  return <Popover><PopoverTrigger asChild><Button variant="ghost" size="icon" className="info-trigger" aria-label={label}><Info size={18} /></Button></PopoverTrigger><PopoverContent className="yield-popover" align="start" sideOffset={12} collisionPadding={20}><p>{children}</p></PopoverContent></Popover>;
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
