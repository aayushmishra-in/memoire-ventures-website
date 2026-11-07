import { industries } from '../data'
import { ButtonLink, Checklist, ClosingCta, Eyebrow, PageIntro } from '../components/SiteLayout'
import { Icon } from '../components/Icon'

export default function Industries() {
  return <>
    <PageIntro eyebrow="INDUSTRIES" title="Useful technology starts with the way a site works." description="Memoire Ventures is shaping connected technology solutions for industrial facilities, commercial buildings and infrastructure. The use cases below are initial areas to explore, not claims of completed deployments." />
    <section className="section industry-page-section"><div className="container">
      <div className="industry-page-intro"><div><Eyebrow>POSSIBLE AREAS OF FIT</Eyebrow><h2>Apply the capabilities to a real operating context.</h2></div><p>Priorities, equipment, data and access vary from site to site. These examples help start a conversation; they are not fixed packages.</p></div>
      <div className="industry-page-grid">{industries.map((industry, index) => <article className="industry-detail-card" key={industry.title}>
        <div className="industry-card-heading"><span className="industry-icon"><Icon name={industry.icon} size={22} /></span><span>{String(index + 1).padStart(2, '0')}</span></div>
        <h3>{industry.title}</h3><p>{industry.description}</p>
        <div className="industry-use-case"><span>USE CASES TO EXPLORE</span><Checklist items={industry.uses} /></div>
        <a className="text-link" href="/contact">Discuss this environment <Icon name="arrow-right" size={16} /></a>
      </article>)}</div>
    </div></section>
    <section className="section industry-approach"><div className="container industry-approach-inner"><div><Eyebrow>START WITH THE SITE</Eyebrow><h2>One useful operational question is a good place to begin.</h2></div><div><p>An early discussion can identify which systems already produce useful data, where compatible sensors may help and what the people on site need to review.</p><div className="industry-approach-list"><span><Icon name="check" size={17} />Prioritize assets and systems</span><span><Icon name="check" size={17} />Review interfaces and data</span><span><Icon name="check" size={17} />Agree access, safety and approvals</span><span><Icon name="check" size={17} />Define views and support needs</span></div><ButtonLink href="/services" variant="outline">See how we work <Icon name="arrow-right" size={16} /></ButtonLink></div></div></section>
    <ClosingCta title="Talk through your operating environment." text="Share your site type, the systems you care about and what your team needs to understand more clearly." />
  </>
}
