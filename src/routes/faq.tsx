import { createFileRoute } from '@tanstack/react-router';
import { MobileAppBar, SiteFooter, SiteHeader } from '@/components/realfi-shell';
import { RealFiFAQ, ScrollReveal } from '@/components/realfi-interactions';

export const Route = createFileRoute('/faq')({
  head: () => ({ meta: [
    { title: 'Questions — RealFi' },
    { name: 'description', content: 'Answers about USDrf and sUSDrf: where returns come from, how unstaking works, and what could go wrong. Capital at risk.' },
    { property: 'og:title', content: 'Questions — RealFi' },
    { property: 'og:description', content: 'Answers about USDrf and sUSDrf, including how unstaking works and what could go wrong.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: FaqPage,
});

function FaqPage() {
  return <>
    <ScrollReveal />
    <SiteHeader />
    <main id="main">
      <section className="section faq-page" aria-labelledby="faq-page-title"><div className="site-width rb-faq">
        <h1 id="faq-page-title" className="rb-heading">Questions</h1>
        <RealFiFAQ />
      </div></section>
    </main>
    <SiteFooter />
    <MobileAppBar />
  </>;
}
