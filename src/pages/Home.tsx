import { useState, type FocusEvent, type MouseEvent } from 'react'
import { industries, lifecycle, pools } from '../data'
import { ButtonLink, ClosingCta, Eyebrow, PoolCard } from '../components/SiteLayout'
import { Icon } from '../components/Icon'
import { FacilityScene, type HeroLayer } from '../components/FacilityScene'

const heroLayers: { id: HeroLayer; number: string; label: string; href: string }[] = [
  { id: 'it', number: '01', label: 'ESTABLISH · IT', href: '/solutions/it-solutions' },
  { id: 'iot', number: '02', label: 'CONNECT · IoT', href: '/solutions/iot-solutions' },
  { id: 'operations', number: '03', label: 'UNDERSTAND · OPERATIONS INTELLIGENCE', href: '/solutions/ai-infrastructure-intelligence' },
  { id: 'governance', number: '04', label: 'GOVERN · AI GOVERNANCE', href: '/solutions/ai-governance-risk' },
]

function clearLayerOnPointerLeave(event: MouseEvent<HTMLAnchorElement>, clear: () => void) {
  if (!event.currentTarget.matches(':focus-visible')) clear()
}

function clearLayerOnBlur(event: FocusEvent<HTMLAnchorElement>, clear: () => void) {
  if (!event.currentTarget.matches(':hover')) clear()
}

const story = [
  { icon: 'network' as const, number: '01', title: 'Support your technology', text: 'Plan and connect the business systems people rely on.' },
  { icon: 'activity' as const, number: '02', title: 'Connect physical operations', text: 'Bring compatible assets, utilities and site signals into view.' },
  { icon: 'chart' as const, number: '03', title: 'Understand what is happening', text: 'Organize information and explore useful operational patterns.' },
  { icon: 'shield' as const, number: '04', title: 'Manage AI use responsibly', text: 'Make AI ownership, review and oversight easier to organize.' },
]

export default function Home() {
  const [activeHeroLayer, setActiveHeroLayer] = useState<HeroLayer | null>(null)

  return <>
    <section className="hero-section">
      <div className="container hero-layout">
        <div className="hero-copy">
          <Eyebrow>TECHNOLOGY SOLUTIONS &amp; TRANSFORMATION</Eyebrow>
          <h1>One Business.<br /><em>Connected Technology.</em></h1>
          <p className="hero-lede">We connect your IT, equipment and operational data so you can see what’s happening, and put clear controls around how AI is used. One accountable partner, from first assessment to ongoing support.</p>
          <div className="hero-actions"><ButtonLink href="/contact">Discuss a solution <Icon name="arrow-right" size={18} /></ButtonLink><ButtonLink href="/solutions" variant="outline">Explore our capabilities <Icon name="arrow-right" size={17} /></ButtonLink></div>
        </div>
        <figure className="hero-visual">
          <FacilityScene activeLayer={activeHeroLayer} />
        </figure>
      </div>
      <div className="container hero-bottom-line" role="group" aria-label="Highlight a connected stage in the Signal Path illustration">
        {heroLayers.map((layer) => <a
          key={layer.id}
          href={layer.href}
          className="hero-layer-button"
          data-stage={layer.id}
          onMouseEnter={() => setActiveHeroLayer(layer.id)}
          onMouseLeave={(event) => clearLayerOnPointerLeave(event, () => setActiveHeroLayer(null))}
          onFocus={() => setActiveHeroLayer(layer.id)}
          onBlur={(event) => clearLayerOnBlur(event, () => setActiveHeroLayer(null))}
        ><span>{layer.number}</span>{layer.label}</a>)}
      </div>
    </section>

    <section className="section story-section"><div className="container">
      <div className="story-intro"><div><Eyebrow>ONE CONNECTED BUSINESS</Eyebrow><h2>From everyday technology to physical operations and AI oversight.</h2></div><p>Organizations need reliable systems, useful operational information and clear responsibility as technology grows. Memoire brings related capabilities together around the problem at hand.</p></div>
      <div className="story-grid">{story.map((item, index) => <article className="story-step" key={item.number}><div className="story-step-top"><span className="story-step-icon"><Icon name={item.icon} size={22} /></span><span>{item.number}</span></div><h3>{item.title}</h3><p>{item.text}</p>{index < story.length - 1 && <span className="story-step-arrow" aria-hidden="true"><Icon name="arrow-right" size={18} /></span>}</article>)}</div>
    </div></section>

    <section className="section home-pools"><div className="container">
      <div className="section-heading"><Eyebrow>FOUR OFFERING POOLS</Eyebrow><h2>Choose a place to start.<br /><span>The work can connect from there.</span></h2><p>One focused assessment can clarify what is already in place, what information is available and which next step fits.</p></div>
      <div className="pool-grid">{pools.map((pool) => <PoolCard key={pool.slug} pool={pool} />)}</div>
      <div className="section-end-link"><a className="text-link" href="/solutions">See how the offerings connect <Icon name="arrow-right" size={17} /></a></div>
    </div></section>

    <section className="section home-process"><div className="container">
      <div className="process-header"><div><Eyebrow>HOW MEMOIRE WORKS</Eyebrow><h2>Clear steps from first question to ongoing support.</h2></div><a className="text-link" href="/services">View the delivery approach <Icon name="arrow-right" size={17} /></a></div>
      <div className="process-track">{lifecycle.map((step, index) => <article className="process-step" key={step.number}><span className="process-number">{step.number}</span><div className="process-step-copy"><h3>{step.title}</h3><p>{step.text}</p></div>{index < lifecycle.length - 1 && <span className="process-arrow" aria-hidden="true"><Icon name="arrow-right" size={17} /></span>}</article>)}</div>
      <p className="process-note"><Icon name="compass" size={18} />Site access, safety, connectivity, data availability and customer approvals all shape the final delivery plan.</p>
    </div></section>

    <section className="section home-industries"><div className="container">
      <div className="home-industry-header"><div><Eyebrow>WHERE THESE CAPABILITIES MAY FIT</Eyebrow><h2>Built around real operating environments.</h2></div><p>Initial sectors to explore. These examples describe possible use cases and are not claims of existing deployments.</p></div>
      <div className="home-industry-grid">{industries.map((industry, index) => <a className="home-industry-card" key={industry.title} href="/industries"><span className="home-industry-top"><Icon name={industry.icon} size={22} /><small>0{index + 1}</small></span><h3>{industry.title}</h3><p>{industry.description}</p><span className="home-industry-link">Explore use cases <Icon name="arrow-up-right" size={15} /></span></a>)}</div>
      <div className="section-end-link"><a className="text-link" href="/industries">Explore industries <Icon name="arrow-right" size={17} /></a></div>
    </div></section>

    <section className="section home-delivery"><div className="container delivery-layout">
      <div className="delivery-intro"><Eyebrow light>BUILT FOR PRACTICAL DELIVERY</Eyebrow><h2>Designed around compatibility, access and ownership.</h2><p>We begin with the site and the people who will use the result. The plan accounts for existing systems, approved access and the roles needed to act on information.</p><ButtonLink href="/services" variant="outline">How we work <Icon name="arrow-right" size={17} /></ButtonLink></div>
      <div className="delivery-points"><article><span><Icon name="plug" size={20} /></span><div><h3>Integrate with care</h3><p>Check interfaces and permissions before choosing devices, software or connection methods.</p></div></article><article><span><Icon name="map" size={20} /></span><div><h3>Plan for site conditions</h3><p>Coordinate access, safety, connectivity, installation and customer approvals.</p></div></article><article><span><Icon name="shield" size={20} /></span><div><h3>Coordinate security</h3><p>Review data flows and access with customer teams and qualified specialists where needed.</p></div></article><article><span><Icon name="support" size={20} /></span><div><h3>Make responsibilities clear</h3><p>Agree who reviews alerts and recommendations, and who owns operational decisions.</p></div></article></div>
      <p className="delivery-boundary"><strong>Monitoring and recommendations do not directly control equipment.</strong> Safety-critical actions stay with approved site systems, qualified personnel and customer procedures.</p>
    </div></section>

    <ClosingCta title="Let's find the right first step." text="Tell us what your team needs to connect, understand or manage. We will use that context to frame a practical conversation." />
  </>
}
