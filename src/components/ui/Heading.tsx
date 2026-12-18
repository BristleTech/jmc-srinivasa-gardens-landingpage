import type { ReactNode } from 'react'
import { label } from '@/lib/styles'

type Props = { tag: string; title: ReactNode; detail?: string; center?: boolean; dark?: boolean }

export function Heading({ tag, title, detail, center = false, dark = false }: Props) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : ''}>
      <p className={`mb-3 flex items-center gap-3 ${center ? 'justify-center' : ''} ${label} ${dark ? 'text-gold' : 'text-bronze'}`}>
        <span className="h-px w-7 bg-current" />
        {tag}
      </p>
      <h2 className={`font-display text-[clamp(2.15rem,4.1vw,3.65rem)] leading-[1.12] tracking-[-.035em] ${dark ? 'text-white' : ''}`}>{title}</h2>
      {detail && <p className={`mt-4 text-base leading-7 ${dark ? 'text-[#e0e9e1]' : 'text-muted'}`}>{detail}</p>}
    </div>
  )
}
