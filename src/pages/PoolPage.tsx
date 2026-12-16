import { pools } from '../data'
import { ButtonLink, Checklist, ClosingCta, Eyebrow, PageIntro } from '../components/SiteLayout'
import { Icon } from '../components/Icon'

export default function PoolPage({ poolSlug }: { poolSlug: string }) {
  const pool = pools.find((item) => item.slug === poolSlug)
  if (!pool) return <section className="not-found"><div className="container"><Eyebrow>OFFERING NOT FOUND</Eyebrow><h1>This page is unavailable.</h1><ButtonLink href="/solutions">Return to all solutions</ButtonLink></div></section>

  return <>
    <PageIntro eyebrow={pool.eyebrow} title={pool.title} description={pool.intro} />
    <section className="pool-page-lead">
      <div className="container pool-page-lead-inner">
        <span className="pool-lead-icon"><Icon name={pool.icon} size={26} /></span>
        <div><span className="pool-lead-index">OFFERING POOL {pool.number}</span><h2>{pool.summary}</h2></div>
        <a className="text-link" href="/solutions">View all four pools <Icon name="arrow-right" size={17} /></a>
      </div>
    </section>
    <section className="section offer-section">
      <div className="container">
        <div className="pool-section-intro"><div><Eyebrow>WAYS WE CAN HELP</Eyebrow><h2>Start with the need. Shape the scope together.</h2></div><p>Each engagement is sized around the systems, people and outcomes involved. Explore the kinds of work that may fit your requirements.</p></div>
        <div className="offer-grid">
          {pool.offers.map((offer, index) => <article className="offer-card" key={offer.title}>
            <div className="offer-card-top"><span>{String(index + 1).padStart(2, '0')}</span>{offer.phase && <span className="offer-phase">{offer.phase}</span>}</div>
            <h3>{offer.title}</h3>
            <p className="offer-summary">{offer.summary}</p>
            <div className="offer-need"><span>Customer need</span><p>{offer.customerNeed}</p></div>
            <div className="offer-columns">
              <div><h4>{pool.slug === 'iot-solutions' ? 'Typical systems or signals' : pool.slug === 'ai-governance-risk' ? 'Review may include' : 'May involve'}</h4><Checklist items={offer.scope} /></div>
              <div><h4>Typical deliverables</h4><Checklist items={offer.outputs} /></div>
            </div>
            {offer.note && <p className="offer-note"><Icon name="compass" size={17} />{offer.note}</p>}
          </article>)}
        </div>
        <div className="pool-boundary"><Icon name="shield" size={22} /><p><strong>Scope and compatibility matter.</strong> {pool.boundary}</p></div>
      </div>
    </section>
    <section className="section pool-cta-band"><div className="container pool-cta-inner"><div><Eyebrow light>RELATED OFFERINGS</Eyebrow><h2>Connect this work to the wider business context.</h2><p>Some needs span more than one offering pool. We can start with a defined question and include related work when it is relevant.</p></div><div className="pool-related-links">{pools.filter((item) => item.slug !== pool.slug).map((item) => <a href={`/solutions/${item.slug}`} key={item.slug}>{item.shortTitle}<Icon name="arrow-up-right" size={16} /></a>)}</div></div></section>
    <ClosingCta title="Talk through this offering." href={`/contact?interest=${pool.slug}`} text={'Tell us what you are trying to ' + (pool.slug === 'it-solutions' ? 'support or connect.' : pool.slug === 'iot-solutions' ? 'monitor at your site.' : pool.slug === 'ai-governance-risk' ? 'inventory, review or govern.' : 'understand from your operating data.')} />
  </>
}
