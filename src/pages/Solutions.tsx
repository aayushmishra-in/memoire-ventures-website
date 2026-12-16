import { pools } from '../data'
import { ButtonLink, ClosingCta, Eyebrow, PageIntro, PoolCard } from '../components/SiteLayout'
import { Icon } from '../components/Icon'

const connectedSteps = [
  { title: 'Support technology', label: 'IT SOLUTIONS', icon: 'network' as const },
  { title: 'Connect operations', label: 'IoT SOLUTIONS', icon: 'activity' as const },
  { title: 'Understand signals', label: 'OPERATIONS INTELLIGENCE', icon: 'chart' as const },
  { title: 'Manage AI use', label: 'AI GOVERNANCE', icon: 'shield' as const },
]

export default function Solutions() {
  return <>
    <PageIntro eyebrow="CONNECTED TECHNOLOGY SOLUTIONS" title="One business. Four connected offering pools." description="Memoire helps businesses support their technology, connect physical operations, understand what is happening, and manage AI use responsibly." />
    <section className="solutions-story"><div className="container">
      <div className="solutions-story-heading"><Eyebrow>HOW THE PIECES FIT</Eyebrow><h2>Start where the need is.<br /><span>Bring the right capabilities together.</span></h2><p>IT systems create the foundation. IoT connects equipment and utilities. Operational intelligence helps make information useful. AI governance helps people manage AI use with clear ownership and review.</p></div>
      <div className="connection-flow" aria-label="Four connected capabilities">
        {connectedSteps.map((step, index) => <div className="connection-step" key={step.title}>
          <span className="connection-icon"><Icon name={step.icon} size={22} /></span>
          <div><small>{step.label}</small><strong>{step.title}</strong></div>
          {index < connectedSteps.length - 1 && <Icon name="arrow-right" size={20} className="connection-arrow" />}
        </div>)}
      </div>
    </div></section>
    <section className="section pool-overview-section"><div className="container">
      <div className="pool-overview-head"><div><Eyebrow>EXPLORE THE OFFERINGS</Eyebrow><h2>Four useful starting points.</h2></div><p>Choose one area to explore in more detail. Project scope depends on your requirements, systems, site conditions and approvals.</p></div>
      <div className="pool-grid">{pools.map((pool) => <PoolCard key={pool.slug} pool={pool} />)}</div>
      <div className="solutions-note"><Icon name="compass" size={19} /><p><strong>Designed around your context.</strong> The four pools connect, but a project only includes the work that fits its agreed need and scope.</p></div>
    </div></section>
    <section className="section launch-focus"><div className="container launch-focus-inner"><div><Eyebrow light>INITIAL DELIVERY FOCUS</Eyebrow><h2>Build from a practical industrial use case.</h2><p>Early IoT work is focused on industrial energy and critical-asset monitoring. Water and facilities monitoring can follow; predictive maintenance, fleet and broader analytics depend on validated demand and delivery capacity.</p><ButtonLink href="/solutions/iot-solutions" variant="primary">Explore IoT solutions <Icon name="arrow-right" size={17} /></ButtonLink></div><div className="launch-steps"><div><span>01</span><strong>Energy & electrical</strong><small>Consumption, electrical status and agreed faults</small></div><div><span>02</span><strong>Critical assets</strong><small>Equipment status and condition signals</small></div><div><span>03</span><strong>Expand with evidence</strong><small>Water, facilities and later needs as ready</small></div></div></div></section>
    <section className="section solution-boundaries"><div className="container boundary-grid"><div><Eyebrow>DELIVERED WITH CLEAR BOUNDARIES</Eyebrow><h2>Useful information. Clear responsibility.</h2></div><div className="boundary-points"><p><Icon name="check" size={18} />Components and integrations are selected to match compatibility and customer requirements.</p><p><Icon name="check" size={18} />Analytics and AI support investigation; people remain responsible for consequential decisions.</p><p><Icon name="check" size={18} />Equipment and safety-critical control remains with approved site systems and qualified personnel.</p></div></div></section>
    <ClosingCta title="Tell us what you need to make clearer." text="Start with a business system, an operational asset, a data question or an AI oversight need. We can discuss the right first step." />
  </>
}
