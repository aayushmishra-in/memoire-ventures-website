import { useEffect, type ReactNode } from 'react'
import { SiteLayout } from './components/SiteLayout'
import { pageMetadata } from './data'
import Home from './pages/Home'
import Solutions from './pages/Solutions'
import PoolPage from './pages/PoolPage'
import Industries from './pages/Industries'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import Legal from './pages/Legal'

const pages: Record<string, ReactNode> = {
  '/': <Home />,
  '/solutions': <Solutions />,
  '/solutions/it-solutions': <PoolPage poolSlug="it-solutions" />,
  '/solutions/iot-solutions': <PoolPage poolSlug="iot-solutions" />,
  '/solutions/ai-infrastructure-intelligence': <PoolPage poolSlug="ai-infrastructure-intelligence" />,
  '/solutions/ai-governance-risk': <PoolPage poolSlug="ai-governance-risk" />,
  '/industries': <Industries />,
  '/services': <Services />,
  '/about': <About />,
  '/contact': <Contact />,
  '/privacy': <Legal kind="privacy" />,
  '/terms': <Legal kind="terms" />,
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const page = pages[currentPath] ?? <section className="not-found"><div className="container"><p className="eyebrow"><span />404</p><h1>Page not found</h1><p>The page you’re looking for isn’t here.</p><a className="text-link" href="/">Return home <span aria-hidden="true">→</span></a></div></section>

  useEffect(() => {
    const metadata = pageMetadata[currentPath] ?? { title: 'Page not found | Memoire Ventures', description: 'Explore connected technology solutions from Memoire Ventures.' }
    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata.description)
    const publicBase = (import.meta.env.VITE_SITE_URL || 'https://[ADD-PRIMARY-DOMAIN]').replace(/\/$/, '')
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    canonical?.setAttribute('href', `${publicBase}${currentPath === '/' ? '/' : currentPath}`)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `${publicBase}${currentPath === '/' ? '/' : currentPath}`)
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', `${publicBase}/images/industrial-pump-room.jpg`)
  }, [currentPath])

  return <SiteLayout currentPath={currentPath}><main id="main-content">{page}</main></SiteLayout>
}
