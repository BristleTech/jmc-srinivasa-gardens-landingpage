'use client'

import { useRef, useState } from 'react'
import { nav } from '@/lib/content'
import { primary } from '@/lib/styles'
import { Brand } from '@/components/ui/Brand'
import { Icon } from '@/components/ui/Icon'
import { useSite } from '@/components/site/SiteProvider'

export function Header() {
  const [menu, setMenu] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { contact } = useSite()

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex min-h-[74px] w-[calc(100%-2rem)] max-w-[1344px] items-center justify-between gap-3 lg:w-[calc(100%-4rem)] xl:min-h-[80px] short:min-h-[60px]">
        <Brand />
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Main navigation">
          {nav.map(([name, id]) => (
            <a key={id} href={`#${id}`} className={`inline-flex min-h-11 items-center whitespace-nowrap text-sm font-semibold hover:text-bronze ${id === 'home' ? 'text-bronze' : ''}`}>
              {name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 xl:gap-4">
          <a href="#enquiry-form" onClick={() => { contact(); setMenu(false) }} className={`${primary} whitespace-nowrap max-sm:min-h-11 max-sm:px-3`}>
            Enquire Now{' '}
            <span className="hidden xl:inline">
              <Icon name="up" size={16} />
            </span>
          </a>
          <button
            ref={toggle}
            type="button"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menu}
            aria-controls="mobile-nav"
            className="grid size-11 shrink-0 place-items-center lg:hidden"
          >
            <Icon name={menu ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      {menu && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full grid max-h-[calc(100dvh-74px)] overflow-auto border-b border-line bg-paper px-5 py-3 shadow-lg lg:hidden short:max-h-[calc(100dvh-60px)] short:grid-cols-2 short:gap-x-6 short:py-1"
          onKeyDown={event => {
            if (event.key === 'Escape') {
              setMenu(false)
              toggle.current?.focus()
            }
          }}
        >
          {nav.map(([name, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="flex min-h-11 items-center border-b border-line px-2 text-sm font-semibold last:border-0 short:border-0">
              {name}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
