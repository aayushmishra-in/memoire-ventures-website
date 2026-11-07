import { lifecycle } from '../data'
import { ButtonLink, ClosingCta, Eyebrow, PageIntro } from '../components/SiteLayout'
import { Icon } from '../components/Icon'

const delivery = [
  { icon: 'compass' as const, title: 'Discovery and assessment', text: 'Clarify the need, current systems, site conditions, data availability and constraints.' },
  { icon: 'chart' as const, title: 'Solution design', text: 'Set the scope, interfaces, responsibilities, milestones and acceptance criteria.' },
  { icon: 'plug' as const, title: 'Integration and commissioning', text: 'Coordinate compatible devices, software and customer-approved connections.' },
  { icon: 'activity' as const, title: 'Configuration and handover', text: 'Set up views, alerts and reporting; review operation and documentation with users.' },
  { icon: 'support' as const, title: 'Support and improvement', text: 'Agree support ownership, review cadence and changes as needs evolve.' },
]

export default function Services() {
  return <>
    <PageIntro eyebrow="HOW WE WORK" title="A clear path from first question to ongoing support." description="Connected technology projects involve systems, people and site conditions. A shared delivery process helps define the work, verify what is ready and make ownership clear." />
    <section className="section lifecycle-section"><div className="container">
      <div className="lifecycle-section-heading"><div><Eyebrow>PROJECT LIFECYCLE</Eyebrow><h2>Understand the need. Deliver in agreed steps.</h2></div><p>Some projects begin with one system. Others span a facility or several business teams. The sequence stays clear while the scope reflects the work.</p></div>
      <div className="lifecycle-timeline">{lifecycle.map((step, index) => <article className="lifecycle-step" key={step.number}><div className="lifecycle-step-marker"><span>{step.number}</span>{index < lifecycle.length - 1 && <i aria-hidden="true" />}</div><div><span className="lifecycle-step-label">STEP {step.number}</span><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div>
    </div></section>
    <section className="section delivery-services"><div className="container"><div className="delivery-services-header"><Eyebrow>SUPPORTING DELIVERY WORK</Eyebrow><h2>Practical work around the core solution.</h2><p>Depending on the brief, delivery can include:</p></div><div className="delivery-service-grid">{delivery.map((item, index) => <article key={item.title}><span className="delivery-service-icon"><Icon name={item.icon} size={21} /></span><span className="delivery-service-number">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
    <section className="section delivery-readiness"><div className="container delivery-readiness-inner"><div><Eyebrow light>WHAT AFFECTS DELIVERY</Eyebrow><h2>Site readiness shapes the plan.</h2><p>Access, safety, connectivity, available data and customer approvals can affect scope and timing. We confirm the dependencies before work proceeds.</p></div><div className="readiness-grid"><p><Icon name="map" size={19} /><span><strong>Site access and safety</strong>Permits, work windows, inductions and safe isolation requirements.</span></p><p><Icon name="plug" size={19} /><span><strong>Systems and connectivity</strong>Equipment interfaces, network boundaries, power and data availability.</span></p><p><Icon name="check" size={19} /><span><strong>Permissions and approvals</strong>Customer access, security review, privacy and integration approvals.</span></p><p><Icon name="support" size={19} /><span><strong>People and ownership</strong>Named reviewers, escalation paths and support responsibilities.</span></p></div><div className="delivery-scope-note"><Icon name="shield" size={19} /><p><strong>Clear operating boundary.</strong> Monitoring, analytics and recommendations are separate from direct control. Safety-critical actions stay with customer-approved systems, procedures and qualified personnel.</p></div></div></section>
    <section className="section delivery-specialists"><div className="container specialist-inner"><div><Eyebrow>QUALIFIED SPECIALIST SUPPORT</Eyebrow><h2>Bring in specialist expertise where the scope requires it.</h2></div><div><p>Some network security, cybersecurity assessment, compliance interpretation or analytics work may require qualified staff, customer-appointed specialists or approved partners. Responsibilities and deliverables are made clear in the project scope.</p><ButtonLink href="/solutions" variant="outline">Explore all offerings <Icon name="arrow-right" size={17} /></ButtonLink></div></div></section>
    <ClosingCta title="Plan a practical first discussion." text="A short conversation can help identify the people, systems and site conditions that should shape a useful first scope." />
  </>
}
