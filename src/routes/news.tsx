import { createFileRoute } from '@tanstack/react-router';
import { MobileAppBar, SiteFooter, SiteHeader } from '@/components/realfi-shell';
import { ScrollReveal } from '@/components/realfi-interactions';
import { newsPosts } from '@/lib/site-content';

export const Route = createFileRoute('/news')({
  head: () => ({ meta: [
    { title: 'News — RealFi' },
    { name: 'description', content: 'The latest updates from RealFi: product news, staking seasons and office hours recaps. USDrf and sUSDrf carry risk. Capital at risk.' },
    { property: 'og:title', content: 'News — RealFi' },
    { property: 'og:description', content: 'The latest updates from RealFi.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: newsPosts[0].image },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: newsPosts[0].image },
  ] }),
  component: News,
});

function News() {
  return <>
    <ScrollReveal />
    <SiteHeader />
    <main id="main">
      <section className="section news-page" aria-labelledby="news-page-title"><div className="site-width">
        <h1 id="news-page-title" className="rb-heading">News</h1>
        <div className="rb-news">
          {newsPosts.map(post => <a className="rb-news-card" href={post.href} target="_blank" rel="noopener noreferrer" key={post.href}><img src={post.image} alt="" loading="lazy" /><div className="rb-news-copy"><time>{post.date}</time><h3>{post.title}</h3></div></a>)}
        </div>
      </div></section>
    </main>
    <SiteFooter />
    <MobileAppBar />
  </>;
}
