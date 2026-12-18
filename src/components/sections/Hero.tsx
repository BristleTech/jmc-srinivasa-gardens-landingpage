import { quickFacts } from '@/lib/content'
import { button, gold, label, wrap } from '@/lib/styles'
import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'
import { ContactLink } from '@/components/site/actions'

export function Hero() {
  return (
    <>
      <section id="home" className="relative isolate scroll-mt-22 bg-forest text-white">
        <Photo name="jmc-aerial" alt="Aerial view of the JMC Srinivasa Garden layout with its internal roads and compound wall" eager sizes="100vw" className="absolute inset-0 -z-20 h-full w-full object-[61%_50%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071c15]/92 via-[#0b2118]/69 to-[#0b2118]/15" />
        <div className={`${wrap} relative flex min-h-[555px] flex-col justify-center pb-23 pt-13 sm:min-h-[580px] lg:min-h-[625px] lg:pb-26 short:min-h-0 short:pb-18 short:pt-7`}>
          <p className={`mb-5 flex items-center gap-3 text-gold ${label} short:mb-3`}>
            <span className="h-px w-8 bg-gold" /> RERA & Municipal Approved Premium Venture
          </p>
          <h1 className="max-w-4xl font-display text-[clamp(3.25rem,6.8vw,6.6rem)] leading-[.99] tracking-[-.055em] short:text-5xl">
            JMC Srinivasa
            <br />
            <em className="font-normal text-[#f1dbab]">Garden</em>
          </h1>
          <p className="mt-6 max-w-[600px] text-lg font-semibold sm:text-[22px] short:mt-3 short:text-lg">Find Your Perfect Plot. Build Your Dream Home.</p>
          <p className="mt-2 max-w-lg text-base leading-relaxed text-[#f4eee0]">A premium plotted venture in Chittoor, 500 m from SITAMS Engineering College and 2.5 km from Apollo University.</p>
          <div className="mt-7 flex flex-wrap gap-3 short:mt-4">
            <a href="#about" className={gold}>
              Explore Project <Icon name="arrow" size={17} />
            </a>
            <ContactLink kind="visit" className={`${button} border border-white/70 bg-black/15 text-white hover:bg-white hover:text-forest`}>
              <Icon name="calendar" size={17} /> Book a Site Visit
            </ContactLink>
          </div>
        </div>
      </section>

      <div className={`${wrap} relative z-10 -mt-11`}>
        <div className="grid grid-cols-2 divide-line rounded-sm border border-line bg-paper shadow-[0_12px_35px_#152c2212] lg:grid-cols-4 lg:divide-x">
          {quickFacts.map(([icon, name, value], i) => (
            <div
              key={name}
              className={`flex flex-col gap-2 px-3 py-4 sm:flex-row sm:items-center sm:gap-3 sm:px-5 lg:px-6 lg:py-5 ${i < 2 ? 'max-lg:border-b max-lg:border-line' : ''} ${i % 2 === 0 ? 'max-lg:border-r max-lg:border-line' : ''}`}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f0ebdc] text-bronze sm:size-11">
                <Icon name={icon} size={19} />
              </span>
              <div>
                <div className="text-sm text-muted">{name}</div>
                <div className="mt-0.5 text-sm font-bold sm:text-base">{value}</div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-right text-sm text-muted">Plot availability changes regularly. Contact our team for the latest status.</p>
      </div>
    </>
  )
}
