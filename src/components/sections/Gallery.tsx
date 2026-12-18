'use client'

import { photos } from '@/lib/content'
import { button, section, wrap } from '@/lib/styles'
import { Heading } from '@/components/ui/Heading'
import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'
import { useSite } from '@/components/site/SiteProvider'

export function Gallery() {
  const { openGallery } = useSite()
  return (
    <section id="gallery" className={`${section} bg-forest text-white`}>
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <Heading tag="Project Gallery" title="Explore Srinivasa Garden" detail="Photographs from the JMC Srinivasa Garden site." dark />
          <button type="button" onClick={() => openGallery(null)} className={`${button} border border-gold text-gold hover:bg-gold hover:text-forest`}>
            View All Photos <Icon name="up" size={17} />
          </button>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:auto-rows-[190px] lg:grid-cols-4">
          {photos.slice(0, 5).map(([name, alt], i) => (
            <button
              type="button"
              key={name}
              onClick={() => openGallery(i)}
              aria-label={`Enlarge ${alt}`}
              className={`group relative isolate overflow-hidden rounded-sm text-left ${i === 0 ? 'col-span-2 aspect-[1.55] lg:row-span-2 lg:aspect-auto' : i === 3 && photos.length === 4 ? 'col-span-2 aspect-[1.55] lg:aspect-auto' : 'aspect-[1.25] lg:aspect-auto'}`}
            >
              <Photo name={name} alt={alt} className="absolute inset-0 -z-20 h-full w-full transition-transform duration-500 group-hover:scale-105" sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'} />
              <span className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-black/90 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 text-sm font-semibold sm:p-4">
                {alt}
                <Icon name="up" size={17} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
