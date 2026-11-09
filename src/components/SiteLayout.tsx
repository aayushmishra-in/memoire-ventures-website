import { useEffect, useState, type FocusEvent, type ReactNode } from 'react'
import { pools, type Pool } from '../data'
import { Icon } from './Icon'

const standardLinks = [
  { href: '/industries', label: 'Industries' },
  { href: '/services', label: 'How we work' },
  { href: '/about', label: 'About' },
]

export function SiteLayout({ children, currentPath }: { children: ReactNode; currentPath: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const solutionsActive = currentPath === '/solutions' || currentPath.startsWith('/solutions/')

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setSolutionsOpen(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const closeMenus = () => {
    setMenuOpen(false)
    setSolutionsOpen(false)
  }

  const handleMenuBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setSolutionsOpen(false)
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header" onMouseLeave={() => setSolutionsOpen(false)} onBlur={handleMenuBlur}>
        <div className="header-inner container">
          <a className="brand" href="/" aria-label="Memoire Ventures home" onClick={closeMenus}>
            <span className="brand-mark"><img src="/images/memoire-mark.png" alt="" /></span>
            <span className="brand-name"><span className="brand-primary">Memoire</span><span className="brand-secondary">Ventures</span></span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={23} />
          </button>
          <nav id="primary-navigation" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
            <div
              className={`nav-solutions${solutionsOpen ? ' is-open' : ''}`}
              onMouseEnter={() => setSolutionsOpen(true)}
            >
              <a href="/solutions" className={`nav-link${solutionsActive ? ' is-active' : ''}`} aria-current={solutionsActive ? 'page' : undefined} onFocus={() => setSolutionsOpen(true)} onClick={closeMenus}>Solutions</a>
              <button
                type="button"
                className="solutions-toggle"
                aria-label={solutionsOpen ? 'Hide solution areas' : 'Show solution areas'}
                aria-expanded={solutionsOpen}
                aria-controls="solutions-menu"
                onClick={() => {
                  if (window.matchMedia('(max-width: 820px)').matches) setSolutionsOpen((open) => !open)
                  else setSolutionsOpen(true)
                }}
              >
                <Icon name="chevron-down" size={15} />
              </button>
            </div>
            {solutionsOpen && <div className="solutions-scrim" aria-hidden="true" />}
            <div className={`solutions-menu${solutionsOpen ? ' is-open' : ''}`} id="solutions-menu" aria-label="Solution areas" aria-hidden={!solutionsOpen}>
              <div className="solutions-menu-head"><span>OUR SOLUTION AREAS</span><a href="/solutions" onClick={closeMenus}>View all solutions <Icon name="arrow-right" size={15} /></a></div>
              <div className="solutions-menu-grid">
                {pools.map((pool) => <PoolMenuLink key={pool.slug} pool={pool} close={closeMenus} active={currentPath === `/solutions/${pool.slug}`} />)}
              </div>
              <div className="solutions-menu-cta"><strong>Not sure where to start?</strong><span className="solutions-menu-cta-separator" aria-hidden="true">|</span><a href="/contact" onClick={closeMenus}>Schedule a call with us <Icon name="arrow-right" size={16} /></a></div>
            </div>
            {standardLinks.map((item) => {
              const active = currentPath === item.href || currentPath.startsWith(`${item.href}/`)
              return <a key={item.href} href={item.href} aria-current={active ? 'page' : undefined} className={`nav-link${active ? ' is-active' : ''}`} onClick={closeMenus}>{item.label}</a>
            })}
            <a href="/contact" className="button button-nav" onClick={closeMenus}>Contact <Icon name="arrow-right" size={16} /></a>
          </nav>
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand-block">
            <a className="brand brand-footer" href="/" aria-label="Memoire Ventures home">
              <span className="brand-mark"><img src="/images/memoire-mark.png" alt="" /></span>
              <span className="brand-name"><span className="brand-primary">Memoire</span><span className="brand-secondary">Ventures</span></span>
            </a>
            <p>Support your technology. Connect operations. Understand what is happening. Manage AI use responsibly.</p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <a href="/solutions">All solutions</a>
            <a href="/industries">Industries</a>
            <a href="/services">How we work</a>
            <a href="/about">About Memoire</a>
          </div>
          <div className="footer-column">
            <h2>Offering pools</h2>
            {pools.map((pool) => <a key={pool.slug} href={`/solutions/${pool.slug}`}>{pool.shortTitle}</a>)}
          </div>
          <div className="footer-column footer-contact-column">
            <h2>Get in touch</h2>
            <a href="/contact">Discuss a solution <Icon name="arrow-up-right" size={15} /></a>
            <span className="footer-placeholder">[ADD EMAIL]</span>
            <span className="footer-placeholder">[ADD PHONE]</span>
            <span className="footer-placeholder">[ADD SERVICE REGIONS]</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Memoire Ventures. All rights reserved.</span>
          <div className="footer-legal-links"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
        </div>
      </footer>
    </>
  )
}

function PoolMenuLink({ pool, close, active }: { pool: Pool; close: () => void; active: boolean }) {
  return <a className={`pool-menu-card${active ? ' is-active' : ''}`} href={`/solutions/${pool.slug}`} onClick={close} aria-current={active ? 'page' : undefined}>
    <span className="pool-menu-icon">{pool.slug === 'iot-solutions' ? <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="8" width="14" height="8" rx="4" /><path d="M6 9v6m3-6v6m3-6v6m5-4h6m-2-2v4M4 19h14M7 16v3m10-3v3" /><circle cx="10" cy="5" r="2" /><path d="M7 3q3-3 6 0M5 1q5-5 10 0" /></svg> : <Icon name={pool.icon} size={18} />}</span>
    <span><strong className={pool.slug === 'iot-solutions' ? 'pool-menu-title iot-menu-title' : 'pool-menu-title'}>{pool.slug === 'iot-solutions' ? 'IoT SOLUTIONS' : pool.shortTitle.toUpperCase()}</strong><small>{pool.summary}</small></span>
    <Icon name="arrow-right" size={16} className="pool-menu-arrow" />
  </a>
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? ' eyebrow-light' : ''}`}><span aria-hidden="true" />{children}</p>
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="page-intro"><div className="container page-intro-inner"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{description}</p></div></section>
}

export function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className={`section-heading${light ? ' section-heading-light' : ''}`}><Eyebrow light={light}>{eyebrow}</Eyebrow><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

export function ButtonLink({ href, children, variant = 'primary', className = '' }: { href: string; children: ReactNode; variant?: 'primary' | 'outline' | 'dark'; className?: string }) {
  return <a className={`button button-${variant}${className ? ` ${className}` : ''}`} href={href}>{children}</a>
}

export function PoolCard({ pool, compact = false }: { pool: Pool; compact?: boolean }) {
  return <a className={`pool-card${compact ? ' pool-card-compact' : ''}`} href={`/solutions/${pool.slug}`}>
    <div className="pool-card-top"><span className="pool-icon"><Icon name={pool.icon} size={23} /></span><span className="pool-number">{pool.number}</span></div>
    <p className="pool-eyebrow">{pool.eyebrow}</p>
    <h3>{pool.title}</h3>
    <p className="pool-summary">{pool.summary}</p>
    <span className="pool-card-link">Explore this offering <Icon name="arrow-right" size={17} /></span>
  </a>
}

export function Checklist({ items }: { items: string[] }) {
  return <ul className="check-list">{items.map((item) => <li key={item}><Icon name="check" size={17} />{item}</li>)}</ul>
}

export function ClosingCta({ title = 'Start with the question your team needs to answer.', text = 'Share what you are trying to connect, understand or manage. We can help shape a practical first conversation around your needs.', href = '/contact' }: { title?: string; text?: string; href?: string }) {
  return <section className="closing-cta"><div className="container closing-cta-inner"><div><Eyebrow light>START A CONVERSATION</Eyebrow><h2>{title}</h2><p>{text}</p></div><ButtonLink href={href} variant="primary">Talk to Memoire <Icon name="arrow-up-right" size={18} /></ButtonLink></div></section>
}
