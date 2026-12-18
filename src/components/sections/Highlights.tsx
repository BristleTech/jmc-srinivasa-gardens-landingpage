import { highlights } from '@/lib/content'
import { section, wrap } from '@/lib/styles'
import { Heading } from '@/components/ui/Heading'
import { Icon } from '@/components/ui/Icon'

export function Highlights() {
  return (
    <section id="highlights" className={`${section} bg-forest text-white`}>
      <div className={wrap}>
        <Heading tag="At a Glance" title="Project Highlights" detail="The layout at a glance. Plot availability changes regularly, so contact our team for the latest status." center dark />
        <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {highlights.map(([icon, value, title]) => (
            <article key={title} className="min-w-0 rounded-sm border border-[#416053] bg-[#19382e] p-4 transition-colors hover:border-gold sm:p-5">
              <span className="grid size-10 place-items-center rounded-full border border-gold/50 text-gold">
                <Icon name={icon} size={20} />
              </span>
              <p className="mt-5 font-display text-[clamp(1.4rem,2.4vw,2.15rem)] leading-tight">{value}</p>
              <h3 className="mt-2 text-sm text-[#e2eae3]">{title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
