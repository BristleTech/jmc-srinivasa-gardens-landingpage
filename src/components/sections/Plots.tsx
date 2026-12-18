import Image from 'next/image'
import { layoutPdf, layouts, project } from '@/lib/content'
import { label, outline, primary, section, wrap } from '@/lib/styles'
import { Heading } from '@/components/ui/Heading'
import { Icon } from '@/components/ui/Icon'
import { ActionButton } from '@/components/site/actions'

export function Plots() {
  return (
    <section id="plots" className={section}>
      <div className={wrap}>
        <Heading tag="Our Layouts" title="Explore More Plotted Layouts" detail="Discover our other plotted layouts. Open a site to see its plots, amenities and location." center />
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {layouts.map(l => (
            <article key={l.code} className="flex flex-col overflow-hidden rounded-sm border border-line bg-paper">
              <div className="relative h-[155px]">
                <Image src={l.image} alt={l.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-sm bg-white px-2 py-1 text-xs font-bold text-forest">Layout {l.code}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-5 font-display text-2xl">{l.name}</h3>
                <ActionButton
                  href={l.url}
                  fallbackTitle={l.name}
                  fallbackDetail={`The ${l.name} website is under development. Please check back soon.`}
                  className={`${outline} mt-auto w-full`}
                >
                  Open Site <Icon name="up" size={16} />
                </ActionButton>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 grid overflow-hidden rounded-sm border border-line bg-paper md:grid-cols-[1.35fr_1fr]">
          <figure className="relative self-center bg-[#eef0ea]">
            <a href="/images/jmc-layout-plan.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full-size layout plan" className="block p-3 pb-12">
              <Image
                src="/images/jmc-layout-plan.webp"
                alt="JMC Srinivasa Garden layout plan showing plot numbers, 40 ft and 30 ft roads, the park and amenity areas"
                width={1280}
                height={822}
                sizes="(min-width: 768px) 60vw, 100vw"
                className="h-auto w-full rounded-sm"
              />
            </a>
            <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] bg-forest px-3 py-1 text-xs font-semibold text-white">Layout Plan · Click to enlarge</figcaption>
          </figure>
          <div className="self-center p-6 md:p-9">
            <p className={`${label} text-bronze`}>Layout Plan</p>
            <h3 className="mt-2 font-display text-3xl">Explore the Layout Plan</h3>
            <p className="mt-3 text-base leading-7 text-muted">
              {project.totalPlots} plots from {project.plotRange}, set along wide {project.roadWidth} roads inside a compound wall. Download the layout plan with every plot number and the Phase 1 and Phase 2 area statements.
            </p>
            <a href={layoutPdf} download="JMC-Srinivasa-Garden-Layout-Plan.pdf" className={`${primary} mt-5`}>
              <Icon name="download" size={18} /> Download Layout Plan
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
