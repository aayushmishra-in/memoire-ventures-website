import { ButtonLink, Eyebrow } from '../components/SiteLayout'
import { Icon } from '../components/Icon'
import { FacilityScene } from '../components/FacilityScene'

const PRIMARY_CTA_LABEL = 'Schedule a call'
const solutions = [
  { title: 'IT Solutions', eyebrow: 'Establish the foundation', body: 'Plan, connect and support the business systems your teams rely on.', tags: ['IT health check', 'Integrations', 'Cloud and network', 'Security review', 'Support'], icon: 'network', slug: 'it-solutions' },
  { title: 'IoT Solutions', eyebrow: 'Connect physical operations', body: 'Connect equipment and utilities so teams can see status, patterns and exceptions.', tags: ['Energy and power', 'Water and environment', 'Machine health', 'Facility systems'], icon: 'activity', slug: 'iot-solutions' },
  { title: 'AI & Operations Intelligence', eyebrow: 'Understand what is happening', body: 'Turn equipment and system data into dashboards, alerts and recommendations your team can act on.', tags: ['Data readiness', 'Dashboards and alerts', 'Trend and anomaly insights', 'Monthly operating reports'], icon: 'chart', slug: 'ai-infrastructure-intelligence' },
  { title: 'AI Governance & Risk', eyebrow: 'Govern AI use', body: 'Know where AI is used, who owns it and what risks it carries, with the policies and records to back it up.', tags: ['AI inventory', 'Risk review', 'Policies and approvals', 'Audit-ready records'], icon: 'shield', slug: 'ai-governance-risk' },
]
const steps = [['01','Understand','Clarify the operating question, the people involved, your existing systems and the limits of the site.'],['02','Design','Agree scope, components, data access, responsibilities and how success will be accepted.'],['03','Pilot','Test a limited scope against an agreed baseline before committing to a full rollout.'],['04','Implement','Connect, configure and test systems and devices, then document and train your team.'],['05','Support','Monitor results, tune alerts, review progress and adjust as needs change.']]
const delivery = [['plug','Integrate with care','We check interfaces and permissions before choosing devices or software.'],['map','Plan for the site','Access, safety, connectivity and approvals shape the plan from day one.'],['shield','Coordinate security','We review data flows and access with your teams and qualified specialists.'],['network','Make ownership clear','We agree who reviews alerts and who owns operational decisions.']]
const sectors = [
  ['factory','Manufacturing and industrial sites','See machine status, downtime, energy and utility use in one place.'],['building','Commercial buildings and campuses','Track energy, HVAC, water and backup power across buildings and campuses.'],['infrastructure','Utilities and infrastructure','Monitor remote assets, energy and water networks, and field equipment.'],['route','Fleet and field operations','See vehicle location, fuel use and remote equipment status.'],['network','Digital enterprises and AI adopters','Bring your IT, data and AI use under clear control.'],
]

export default function Home() {
  const solutionHeading = <>Choose a place to start.<br /><span>The work can connect from there.</span></>
  return <>
    <section className="hero-section">
      <div className="container hero-layout">
        <div className="hero-copy">
          <Eyebrow>TECHNOLOGY SOLUTIONS &amp; TRANSFORMATION</Eyebrow>
          <h1>One Business.<br /><em>Connected Technology.</em></h1>
          <p className="hero-lede">We connect your IT, equipment and operational data so you can see what’s happening, and put clear controls around how AI is used. One accountable partner, from first assessment to ongoing support.</p>
          <div className="hero-actions"><ButtonLink href="/contact">Schedule a call <Icon name="arrow-right" size={18} /></ButtonLink><ButtonLink href="/solutions" variant="outline">See our solutions <Icon name="arrow-right" size={17} /></ButtonLink></div>
          <p className="hero-trust-line">Assessment first · Pilot before scale · Documented acceptance</p>
        </div>
        <figure className="hero-visual">
          <FacilityScene />
        </figure>
      </div>
    </section>

    <section className="section home-solutions"><div className="container"><div className="mv-section-head"><Eyebrow>OUR SOLUTIONS</Eyebrow><h2>{solutionHeading}</h2><p>You don't need everything at once. A focused assessment shows what is already in place, what information is available and which next step fits. Each solution stands on its own and connects to the others as you grow.</p></div><div className="mv-solution-grid">{solutions.map((item) => <a className="mv-solution-card" key={item.slug} href={`/solutions/${item.slug}`}><span className="mv-icon"><Icon name={item.icon as 'network'} size={24} /></span><span className="mv-card-eyebrow">{item.eyebrow}</span><h3>{item.title}</h3><p>{item.body}</p><span className="mv-tags">{item.tags.map(tag=><i key={tag}>{tag}</i>)}</span><strong>See {item.title} <Icon name="arrow-right" size={17}/></strong></a>)}</div><div className="mv-links"><ButtonLink href="/contact">{PRIMARY_CTA_LABEL} <Icon name="arrow-right" size={18}/></ButtonLink><a className="text-link" href="#how-we-work">See how the solutions connect <Icon name="arrow-right" size={17}/></a></div></div></section>
    <section className="section home-how" id="how-we-work"><div className="container"><div className="mv-section-head mv-head-row"><div><Eyebrow>HOW WE WORK</Eyebrow><h2>Clear steps from first question to ongoing support.</h2></div><a className="text-link" href="/services">See the full delivery approach <Icon name="arrow-right" size={17}/></a></div><div className="mv-steps">{steps.map(([number,title,text])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="mv-delivery"><Eyebrow>HOW WE DELIVER</Eyebrow><div>{delivery.map(([icon,title,text])=><article key={title}><span className="mv-icon"><Icon name={icon as 'plug'} size={22}/></span><h3>{title}</h3><p>{text}</p></article>)}</div></div><p className="mv-safety"><strong>Monitoring and recommendations only.</strong> We don't control equipment unless that is specifically engineered and approved with you. Safety-critical actions stay with approved site systems and qualified people.</p></div></section>
    <section className="section home-sectors"><div className="container"><div className="mv-section-head"><Eyebrow>INDUSTRIES WE SERVE</Eyebrow><h2>One partner across industries.</h2><p>We work across industries that run on equipment, systems and data.</p></div><div className="mv-sector-grid">{sectors.map(([icon,title,text],i)=><a key={title} className={i<2?'mv-sector-card mv-sector-lead':'mv-sector-card'} href="/industries"><Icon name={icon as 'factory'} size={23}/><h3>{title}</h3><p>{text}</p></a>)}</div><a className="text-link mv-industry-link" href="/industries">See all industries <Icon name="arrow-right" size={17}/></a></div></section>
    <section className="section home-closing"><div className="container"><Eyebrow>START A CONVERSATION</Eyebrow><h2>Let’s find the right first step.</h2><p>Tell us what your team needs to connect, understand or manage. We will use that context to frame a practical conversation.</p><ol>{['Schedule a call','Walk us through your needs','Get a scoped assessment or pilot proposal'].map((x,i)=><li key={x}><span>{i+1}</span>{x}</li>)}</ol><ButtonLink href="/contact">{PRIMARY_CTA_LABEL} <Icon name="arrow-right" size={18}/></ButtonLink></div></section>
  </>
}
