import { advantages } from '@/lib/content'
import { section, wrap } from '@/lib/styles'
import { Heading } from '@/components/ui/Heading'
import { Icon } from '@/components/ui/Icon'

export function WhyUs() {
  return (
    <section className={section} id="why">
      <div className={wrap}>
        <Heading tag="Why Choose Us" title="Why Choose JMC Srinivasa Garden?" detail="Key layout merits that make it a strong choice for your future home." center />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map(([icon, title, detail]) => (
            <article key={title} className="rounded-sm border border-line bg-paper p-5">
              <span className="grid size-11 place-items-center rounded-full bg-[#f0ebdc] text-bronze">
                <Icon name={icon} size={22} />
              </span>
              <h3 className="mt-4 font-display text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
