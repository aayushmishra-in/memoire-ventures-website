import { pools } from '../data'
import { ButtonLink, ClosingCta, Eyebrow, PageIntro } from '../components/SiteLayout'
import { Icon } from '../components/Icon'

const principles = [
  { number: '01', title: 'Start with the need', text: 'Understand the business process or operating question before selecting technology.' },
  { number: '02', title: 'Fit the environment', text: 'Shape components and integrations around existing systems, site conditions and approvals.' },
  { number: '03', title: 'Keep people accountable', text: 'Make ownership clear when teams review information, recommendations or AI use.' },
  { number: '04', title: 'Grow on evidence', text: 'Extend the portfolio as demand, readiness and delivery capacity develop.' },
]

export default function About() {
  return <>
    <PageIntro eyebrow="ABOUT MEMOIRE VENTURES" title="One enterprise technology business, built around connected needs." description="Memoire helps businesses support their technology, connect physical operations, understand what is happening and manage AI use responsibly. The offering pools are related parts of one company, shaped around each customer’s context." />
    <section className="section about-story"><div className="container about-story-layout"><div className="about-mark-panel"><span className="about-mark-image"><img src="/images/memoire-mark.png" alt="Memoire Ventures symbol" /></span><span>IT · IoT · INTELLIGENCE · GOVERNANCE</span></div><div className="about-story-copy"><Eyebrow>ONE COMPANY, FOUR RELATED OFFERINGS</Eyebrow><h2>Technology should fit the work it is there to support.</h2><p>Business systems, physical operations and AI use often intersect. Memoire brings IT solutions, IoT, operations intelligence and AI governance into one technology solutions business, so customers can start with a defined need and connect related capabilities where they fit.</p><p>The initial IoT delivery focus is industrial energy and critical-asset monitoring. Water and facility monitoring can follow, with predictive maintenance and fleet solutions considered as demand and delivery capacity are validated.</p><ButtonLink href="/solutions" variant="outline">Explore the offerings <Icon name="arrow-right" size={17} /></ButtonLink></div></div></section>
    <section className="section about-pools"><div className="container"><div className="section-heading"><Eyebrow>THE MEMOIRE PORTFOLIO</Eyebrow><h2>Four pools. A connected operating story.</h2></div><div className="about-pool-list">{pools.map((pool) => <a href={`/solutions/${pool.slug}`} key={pool.slug}><span>{pool.number}</span><Icon name={pool.icon} size={21} /><strong>{pool.shortTitle}</strong><small>{pool.summary}</small><Icon name="arrow-up-right" size={17} /></a>)}</div></div></section>
    <section className="section about-principles"><div className="container"><div className="about-principle-heading"><div><Eyebrow>HOW WE THINK</Eyebrow><h2>Practical choices from the start.</h2></div><p>Technology decisions should account for the people, equipment, systems and responsibilities that make up each customer environment.</p></div><div className="principle-grid">{principles.map((item) => <article className="principle-card" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
    <section className="section about-details"><div className="container"><div className="about-details-intro"><Eyebrow>COMPANY DETAILS TO COMPLETE</Eyebrow><h2>Make the company story specific to the people behind it.</h2><p>These editable items stay open until the company confirms the details.</p></div><div className="company-facts-grid">
      <article><span><Icon name="support" size={20} /></span><p>FOUNDER’S MESSAGE</p><h3>[ADD FOUNDER MESSAGE]</h3></article>
      <article><span><Icon name="network" size={20} /></span><p>FOUNDER</p><h3>[ADD FOUNDER NAME AND TITLE]</h3></article>
      <article><span><Icon name="activity" size={20} /></span><p>TEAM</p><h3>[ADD TEAM BIOS]</h3></article>
      <article><span><Icon name="clock" size={20} /></span><p>COMPANY BACKGROUND</p><h3>[ADD COMPANY BACKGROUND]</h3></article>
      <article><span><Icon name="map" size={20} /></span><p>OPERATING LOCATIONS</p><h3>[ADD OPERATING LOCATIONS]</h3></article>
      <article><span><Icon name="route" size={20} /></span><p>SERVICE REGIONS</p><h3>[ADD SERVICE REGIONS]</h3></article>
    </div></div></section>
    <ClosingCta title="Get to know the work through a real need." text="Tell us what your organization wants to connect or understand. We can begin with the context and shape the conversation from there." />
  </>
}
