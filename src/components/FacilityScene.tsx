import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

export type HeroLayer = 'it' | 'iot' | 'operations' | 'governance'

const stageForLayer: Record<HeroLayer, string> = {
  it: '01',
  iot: '02',
  operations: '03',
  governance: '04',
}

const signalPath = 'M178 375 C210 366 238 330 270 325 C310 319 345 312 385 325 C405 331 415 347 425 355 C455 378 505 383 548 355 C585 331 635 286 670 265'

function StageTile({
  stage,
  label,
  x,
  y,
  tileDelay,
  iconDelay,
  children,
}: {
  stage: string
  label: string
  x: number
  y: number
  tileDelay: string
  iconDelay: string
  children: ReactNode
}) {
  return (
    <g className="scene-stage" data-stage={stage} style={{ '--tile-delay': tileDelay, '--icon-delay': iconDelay } as CSSProperties}>
      <g className="scene-tile">
        <rect className="tile-ghost" x={x + 10} y={y + 10} width="150" height="150" rx="18" />
        <rect className="tile-background" x={x} y={y} width="150" height="150" rx="18" />
        <rect className="tile-wash" x={x + 1} y={y + 1} width="148" height="148" rx="17" />
        <rect className="tile-active-fill" x={x + 1} y={y + 1} width="148" height="148" rx="17" />
        <rect className="tile-outline" x={x} y={y} width="150" height="150" rx="18" pathLength="1" />
        <rect className="tile-active-outline" x={x} y={y} width="150" height="150" rx="18" pathLength="1" />
        <path className="tile-corners" pathLength="1" d={`M${x + 9} ${y + 17}v-8h8 M${x + 133} ${y + 9}h8v8 M${x + 141} ${y + 133}v8h-8 M${x + 17} ${y + 141}h-8v-8`} />
        <g className="scene-icon">{children}</g>
      </g>
      <text className="stage-label" x={x + 75} y={y + 178} textAnchor="middle">
        <tspan className="stage-number">{stage}</tspan>
        <tspan className="stage-copy">{' '}{label}</tspan>
      </text>
      <text className="stage-number-active" x={x + 75} y={y + 178} textAnchor="middle" aria-hidden="true">
        <tspan>{stage}</tspan><tspan>{' '}{label}</tspan>
      </text>
    </g>
  )
}

export function FacilityScene({ activeLayer }: { activeLayer: HeroLayer | null }) {
  const sceneRef = useRef<SVGSVGElement>(null)
  const [inView, setInView] = useState(false)
  const [tabVisible, setTabVisible] = useState(() => !document.hidden)
  const [reducedMotion, setReducedMotion] = useState(false)
  const playing = inView && tabVisible && !reducedMotion

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.08 })
    observer.observe(scene)
    const updateTabVisibility = () => setTabVisible(!document.hidden)
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setReducedMotion(motionPreference.matches)

    updateTabVisibility()
    updateMotionPreference()
    document.addEventListener('visibilitychange', updateTabVisibility)
    motionPreference.addEventListener('change', updateMotionPreference)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updateTabVisibility)
      motionPreference.removeEventListener('change', updateMotionPreference)
    }
  }, [])

  const activeStage = activeLayer ? stageForLayer[activeLayer] : 'all'

  return (
    <svg
      ref={sceneRef}
      className="facility-scene"
      viewBox="0 0 760 620"
      role="img"
      aria-label="Diagram: four connected stages - Establish with IT, Connect with IoT, Understand with operations intelligence, Govern AI"
      aria-describedby="facility-scene-description"
      data-active={activeStage}
      data-playing={playing}
      data-static={reducedMotion}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="facility-scene-title">Signal Path</title>
      <desc id="facility-scene-description">Diagram: four connected stages - Establish with IT, Connect with IoT, Understand with operations intelligence, Govern AI.</desc>

      <path className="scene-signal-track" d={signalPath} pathLength="1" />
      <path className="scene-track-reveal" d={signalPath} pathLength="1" />
      <path className="scene-signal-tail scene-signal-tail-two" d={signalPath} pathLength="1" />
      <path className="scene-signal-tail scene-signal-tail-one" d={signalPath} pathLength="1" />
      <path className="scene-signal-packet" d={signalPath} pathLength="1" />

      <StageTile stage="01" label="ESTABLISH · IT" x={65} y={375} tileDelay="0ms" iconDelay="600ms">
        <rect className="icon-draw" x="108" y="417" width="64" height="16" rx="5" pathLength="1" />
        <rect className="icon-draw" x="108" y="439" width="64" height="16" rx="5" pathLength="1" />
        <rect className="icon-draw" x="108" y="461" width="64" height="16" rx="5" pathLength="1" />
        <circle className="icon-draw" cx="116" cy="425" r="1.5" pathLength="1" />
        <circle className="icon-draw" cx="123" cy="425" r="1.5" pathLength="1" />
        <circle className="icon-draw" cx="116" cy="447" r="1.5" pathLength="1" />
        <circle className="icon-draw" cx="123" cy="447" r="1.5" pathLength="1" />
        <circle className="icon-draw" cx="116" cy="469" r="1.5" pathLength="1" />
        <circle className="icon-draw" cx="123" cy="469" r="1.5" pathLength="1" />
        <circle className="status-led" cx="116" cy="425" r="1.5" />
        <path className="icon-draw" d="M154 425h10m-10 22h10m-10 22h10M140 477v10h9" pathLength="1" />
      </StageTile>

      <StageTile stage="02" label="CONNECT · IoT" x={235} y={175} tileDelay="150ms" iconDelay="1s">
        <rect className="icon-draw" x="272" y="244" width="70" height="32" rx="16" pathLength="1" />
        <path className="icon-draw" d="M281 249v22m10-24v26m10-26v26m10-26v26m10-24v22M342 260h19m-7-5v10M267 284h80m-72-8v8m64-8v8" pathLength="1" />
        <circle className="sensor-puck icon-draw" cx="307" cy="232" r="6" pathLength="1" />
        <g className="sensor-arcs">
          <path className="icon-draw sensor-arc" d="M299 224q8-8 16 0" pathLength="1" />
          <path className="icon-draw sensor-arc" d="M294 221q13-13 26 0" pathLength="1" />
          <path className="icon-draw sensor-arc" d="M289 218q18-18 36 0" pathLength="1" />
        </g>
        <circle className="sensor-ripple" cx="307" cy="232" r="8" />
      </StageTile>

      <StageTile stage="03" label="UNDERSTAND · OPERATIONS INTELLIGENCE" x={425} y={355} tileDelay="300ms" iconDelay="1.4s">
        <rect className="icon-draw" x="458" y="384" width="84" height="74" rx="5" pathLength="1" />
        <circle className="icon-draw" cx="469" cy="395" r="1.5" pathLength="1" />
        <circle className="icon-draw" cx="478" cy="395" r="1.5" pathLength="1" />
        <circle className="icon-draw" cx="487" cy="395" r="1.5" pathLength="1" />
        <path className="chart-line" d="m470 430 14-11 12 6 12-26 13 15 14-10" pathLength="1" />
        <rect className="icon-draw" x="470" y="445" width="5" height="8" rx="1" pathLength="1" />
        <rect className="icon-draw" x="480" y="440" width="5" height="13" rx="1" pathLength="1" />
        <rect className="icon-draw" x="490" y="447" width="5" height="6" rx="1" pathLength="1" />
        <path className="icon-draw alert-marker" d="m529 401 5 9h-10z" pathLength="1" />
        <circle className="chart-end" cx="535" cy="404" r="2.5" />
      </StageTile>

      <StageTile stage="04" label="GOVERN · AI GOVERNANCE" x={555} y={115} tileDelay="450ms" iconDelay="1.8s">
        <circle className="icon-draw governance-ring" cx="630" cy="187" r="34" pathLength="1" />
        <path className="governance-tick" d="M630 145v8m42 34h-8m-34 42v-8m-42-34h8" pathLength="1" />
        <circle className="governance-inner" cx="630" cy="187" r="25" />
        <circle className="governance-close" cx="630" cy="187" r="34" pathLength="1" />
        <path className="governance-check" d="m613 188 12 12 23-26" pathLength="1" />
        <circle className="governance-ripple" cx="630" cy="187" r="34" />
      </StageTile>
    </svg>
  )
}
