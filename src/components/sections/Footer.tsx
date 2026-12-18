import { footerLinks, project } from '@/lib/content'
import { label, wrap } from '@/lib/styles'
import { Brand } from '@/components/ui/Brand'
import { Icon } from '@/components/ui/Icon'
import { ActionButton } from '@/components/site/actions'

export function Footer({ year }: { year: number }) {
  return (
    <footer className="bg-[#102820] pb-22 pt-12 text-white sm:pb-6">
      <div className={`${wrap} grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.1fr_.7fr_1.25fr_.8fr]`}>
        <div>
          <Brand dark />
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#dae4db]">A RERA & municipal approved premium plotted venture in Chittoor, Andhra Pradesh, by {project.developer}.</p>
        </div>

        <div>
          <h2 className={`${label} text-gold`}>Explore</h2>
          <div className="mt-2 grid grid-cols-2 gap-x-3">
            {footerLinks.map(([text, id]) => (
              <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm hover:text-gold">{text}</a>
            ))}
          </div>
        </div>

        <div>
          <h2 className={`${label} text-gold`}>Project Contact</h2>
          <address className="mt-3 text-sm not-italic leading-6 text-[#dae4db]">
            <span className="block">{project.address}</span>
            {/* Full-height tap areas so the number and email are easy to tap on phones. */}
            {project.phone ? <a href={`tel:${project.phone}`} className="flex min-h-11 items-center hover:text-gold">{project.phoneDisplay}</a> : <span className="block">{project.phoneDisplay} (placeholder)</span>}
            {project.email ? <a href={`mailto:${project.email}`} className="flex min-h-11 items-center wrap-anywhere hover:text-gold">{project.emailDisplay}</a> : <span className="block">{project.emailDisplay} (sample)</span>}
          </address>
          <ActionButton
            href={project.directions}
            fallbackTitle="Google Maps Directions"
            fallbackDetail={`A map pin for the site will be added soon. Call ${project.phoneDisplay} and our team will share the exact location.`}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold"
          >
            Google Maps Directions <Icon name="up" size={15} />
          </ActionButton>
        </div>

        <div>
          <h2 className={`${label} text-gold`}>Follow & Legal</h2>
          <div className="mt-2 flex flex-wrap gap-x-4">
            {project.socials.map(s =>
              s.url ? (
                <a key={s.label} className="inline-flex min-h-11 items-center text-sm hover:text-gold" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
              ) : (
                <ActionButton key={s.label} fallbackTitle={s.label} fallbackDetail="The official social profile has not been supplied for this preview." className="min-h-11 text-sm hover:text-gold">
                  {s.label}
                </ActionButton>
              ),
            )}
          </div>
          <p className="text-sm leading-6 text-[#dae4db]">Approval: {project.approval}.</p>
        </div>
      </div>

      <div className={`${wrap} mt-8 flex flex-wrap items-center justify-between gap-x-6 border-t border-white/20 pt-3 text-sm text-[#dae4db]`}>
        <p>© {year} {project.name} · {project.developer}</p>
        {/* Right padding keeps the links clear of the floating WhatsApp button. */}
        <div className="flex flex-wrap gap-x-4 sm:pr-16">
          <a href={`${project.website}/privacy-policy`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-gold">
            Privacy Policy
          </a>
          <a href={`${project.website}/terms`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-gold">
            Terms & Conditions
          </a>
        </div>
      </div>
    </footer>
  )
}
