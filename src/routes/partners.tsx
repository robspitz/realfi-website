import { createFileRoute } from '@tanstack/react-router';
import { SiteHeader, SiteFooter, MobileAppBar } from '@/components/realfi-shell';
import { PartnerEnquiryForm } from '@/components/partner-enquiry-form';
import { partnerGroups } from '@/lib/partner-logos';

export const Route = createFileRoute('/partners')({
  head: () => ({ meta: [
    { title: 'Ecosystem — RealFi' },
    { name: 'description', content: 'Wallets, markets and data providers that work with RealFi. Explore the ecosystem or send a business partnership enquiry.' },
    { property: 'og:title', content: 'Ecosystem — RealFi' },
    { property: 'og:description', content: 'Wallets, markets and data providers that work with RealFi.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: PartnersPage,
});

function PartnersPage() {
  return <><SiteHeader /><main id="main">
    <section className="section partners-page" aria-labelledby="partners-page-title"><div className="site-width">
      <h1 id="partners-page-title" className="rb-heading">Ecosystem</h1>
      <p className="partners-subline">Wallets, markets and data providers that work with RealFi.</p>
      {partnerGroups.map(group => <section className="partner-group" key={group.heading} aria-label={group.heading}>
        <h2>{group.heading}</h2><div className="partner-logo-grid">{group.logos.map(logo => <div className="partner-logo-card" key={logo.name}><a href={logo.href} target="_blank" rel="noopener noreferrer" aria-label={`${logo.name} — opens in a new tab`}><img src={logo.url} alt={logo.name} height={32} /></a></div>)}</div>
      </section>)}
    </div></section>
    <section className="section partner-enquiry-section" id="become-a-partner" aria-labelledby="become-partner-title"><div className="site-width partner-enquiry-layout">
      <div><h2 id="become-partner-title" className="rb-heading">Want to build with RealFi?</h2><p className="partners-subline">Tell us what you'd like to do.</p></div>
      <PartnerEnquiryForm />
    </div></section>
  </main><SiteFooter /><MobileAppBar /></>;
}