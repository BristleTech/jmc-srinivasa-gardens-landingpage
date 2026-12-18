import Image from 'next/image'
import { project } from '@/lib/content'

export function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#home" aria-label={`${project.name} by ${project.developer} – home`} className={`inline-flex min-h-11 shrink-0 items-center gap-3 ${dark ? 'text-white' : 'text-forest'}`}>
      {/* The logo's dark green lettering needs a light backdrop on the dark footer. */}
      <span className={dark ? 'rounded-sm bg-white p-2' : ''}>
        <Image
          src="/images/shri-gurukeshav-logo.webp"
          alt={project.developer}
          width={600}
          height={427}
          priority={!dark}
          className={dark ? 'h-20 w-auto' : 'h-14 w-auto xl:h-16 short:h-11'}
        />
      </span>
      <span className={`hidden border-l pl-3 sm:block ${dark ? 'border-white/30' : 'border-line'}`}>
        <span className="block font-display text-[17px] leading-tight">JMC Srinivasa</span>
        <span className="block text-[12px] font-bold uppercase tracking-[.29em]">Garden</span>
      </span>
    </a>
  )
}
