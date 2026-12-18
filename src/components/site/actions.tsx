'use client'

import type { ReactNode } from 'react'
import { useSite, type RequestMode } from './SiteProvider'

/** Anchor to the enquiry form that also presets the request type and plot size. */
export function ContactLink({ kind = 'enquiry', size = '', className, children }: { kind?: RequestMode; size?: string; className?: string; children: ReactNode }) {
  const { contact } = useSite()
  return (
    <a href="#enquiry-form" onClick={() => contact(kind, size)} className={className}>
      {children}
    </a>
  )
}

/**
 * Opens `href` (tel:, mailto: or an external URL) when it is set.
 * Until the real value is supplied, shows an explanatory dialog instead.
 */
export function ActionButton({ href, fallbackTitle, fallbackDetail, className, ariaLabel, children }: { href?: string; fallbackTitle: string; fallbackDetail: string; className?: string; ariaLabel?: string; children: ReactNode }) {
  const { info } = useSite()
  const onClick = () => {
    if (!href) return info(fallbackTitle, fallbackDetail)
    if (/^(tel|mailto):/.test(href)) window.location.assign(href)
    else window.open(href, '_blank', 'noopener,noreferrer')
  }
  return (
    <button type="button" aria-label={ariaLabel} onClick={onClick} className={className}>
      {children}
    </button>
  )
}
