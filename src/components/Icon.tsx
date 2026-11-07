import type { ReactNode } from 'react'

export type IconName =
  | 'activity' | 'leaf' | 'building' | 'route' | 'factory' | 'network'
  | 'infrastructure' | 'plug' | 'shield' | 'support' | 'check'
  | 'arrow-right' | 'arrow-up-right' | 'menu' | 'close' | 'compass'
  | 'chart' | 'bolt' | 'water' | 'lock' | 'clock' | 'map' | 'chevron-down'

const artwork: Record<IconName, ReactNode> = {
  activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /><circle cx="10" cy="4" r="1" /></>,
  leaf: <><path d="M20 4c-8 0-13 3-13 9a6 6 0 0 0 6 6c6 0 9-7 7-15Z" /><path d="M4 21c2-5 6-9 12-12" /></>,
  building: <><path d="M4 21V5l8-2v18M12 9h8v12M2 21h20" /><path d="M7 8h2m-2 4h2m-2 4h2m7-1h2m-2 4h2" /></>,
  route: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h4a4 4 0 0 0 4-4v-4a4 4 0 0 1 4-4" /></>,
  factory: <><path d="M3 21V9l6 4V9l6 4V5l6 3v13H3Z" /><path d="M7 17h2m3 0h2m3 0h2M16 5V3" /></>,
  network: <><circle cx="12" cy="5" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" /><path d="m11 7-5 9m7-9 5 9M7 18h10" /></>,
  infrastructure: <><path d="M3 19h18M5 19V8l7-4 7 4v11" /><path d="M9 19v-6h6v6M9 9h.01M15 9h.01" /></>,
  plug: <><path d="M9 7V3m6 4V3M6 7h12v3a6 6 0 0 1-6 6v5m-4-8h8" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  support: <><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><path d="M4 13v4a2 2 0 0 0 2 2h2v-6H6a2 2 0 0 0-2 2Zm16 0v4a2 2 0 0 1-2 2h-2v-6h2a2 2 0 0 1 2 2Z" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  'arrow-right': <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  'arrow-up-right': <><path d="M7 17 17 7M7 7h10v10" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" /></>,
  chart: <><path d="M4 19V5m0 14h17" /><path d="m7 15 4-4 3 2 5-6" /></>,
  bolt: <path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z" />,
  water: <><path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z" /><path d="M9 15a3 3 0 0 0 3 3" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15m6-12v15" /></>,
  'chevron-down': <path d="m6 9 6 6 6-6" />,
}

export function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      {artwork[name]}
    </svg>
  )
}
