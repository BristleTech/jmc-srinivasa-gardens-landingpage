import { brochurePdf, project } from '@/lib/content'
import { outline, section, wrap } from '@/lib/styles'
import { Heading } from '@/components/ui/Heading'
import { Icon } from '@/components/ui/Icon'

export function About() {
  return (
    <section id="about" className={`${section} !pt-14 md:!pt-18`}>
      <div className={`${wrap} grid items-center gap-10 md:grid-cols-2 lg:gap-20`}>
        <figure className="relative mr-3 mb-3 aspect-[1.36]">
          <div className="absolute inset-0 translate-x-3 translate-y-3 border border-[#b19661]" aria-hidden="true" />
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${project.videoId}`}
            title={`${project.name} project video`}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            loading="lazy"
            className="relative h-full w-full rounded-sm border-0 bg-forest"
          />
        </figure>
        <div>
          <Heading tag="The Project" title={<>A Well-Planned Community in a <em className="font-normal">Promising Location</em></>} />
          <p className="mt-5 text-base leading-7 text-muted">
            JMC Srinivasa Garden is a RERA and municipal approved premium plotted venture in Chittoor, Andhra Pradesh, close to some of the area’s leading educational institutions. It is just 500 metres from SITAMS Engineering College and about 2.5 km from Apollo University.
          </p>
          <p className="mt-3 text-base leading-7 text-muted">
            Designed for families and future homeowners, the layout offers wide 30 and 40 feet roads, a green park and children’s play area, underground drainage, 24×7 water supply, street lighting, a compound wall and CCTV security.
          </p>
          <a href={brochurePdf} download="JMC-Srinivasa-Garden-Brochure.pdf" className={`${outline} mt-6`}>
            <Icon name="download" size={18} /> Download Brochure
          </a>
        </div>
      </div>
    </section>
  )
}
