import type { ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  leaf: <><path d="M19 4c-8 0-13 3-13 9a5 5 0 0 0 5 5c6 0 9-6 8-14Z" /><path d="M4 21c3-5 6-8 11-11" /></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  area: <><rect x="4" y="4" width="16" height="16" rx="1" /><path d="m8 16 8-8m-5 0h5v5" /></>,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  grid: <><rect x="3.5" y="3.5" width="17" height="17" rx="1" /><path d="M12 3.5v17M3.5 12h17" /></>,
  road: <path d="m7 3-4 18M17 3l4 18M12 3v4m0 3v4m0 3v4" />,
  shield: <><path d="m12 22 3-2c3-2 5-5 5-9V5l-8-3-8 3v6c0 5 3 8 8 11Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  gate: <path d="M3 21V5h4v16m10 0V5h4v16M7 9h10M7 17h10m-7 0V9m4 8V9M2 21h20" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
  drop: <path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z" />,
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />,
  book: <path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15" />,
  cross: <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z" />,
  bag: <><path d="M4 7h16l1 14H3L4 7Z" /><path d="M8 9V6a4 4 0 0 1 8 0v3" /></>,
  home: <path d="m3 11 9-8 9 8m-2-1v11h-5v-6h-4v6H5V10" />,
  arrow: <path d="M3 12h17m-6-6 6 6-6 6" />,
  left: <path d="M21 12H4m6 6-6-6 6-6" />,
  up: <path d="M6 18 18 6M8 6h10v10" />,
  down: <path d="M12 4v15m-6-6 6 6 6-6" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2" /></>,
  phone: <path d="m7 3 4 5-3 3a17 17 0 0 0 5 5l3-3 5 4c0 2-2 4-4 4A17 17 0 0 1 3 7c0-2 2-4 4-4Z" />,
  chat: <><path d="M21 11.5a9 9 0 0 1-13 8.1L3 21l1.4-4.7A9 9 0 1 1 21 11.5Z" /><path d="M8 8c.5 4.1 3 6.4 7 7l1-2-3-1-1 1-2-2 1-1-1-3Z" /></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8" cy="9" r="1.4" /><path d="m3 17 5-4 3 3 4-5 6 6" /></>,
  check: <path d="m4 12 5 5L20 6" />,
}

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      {paths[name]}
    </svg>
  )
}
