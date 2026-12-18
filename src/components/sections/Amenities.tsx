'use client'

import { useState } from 'react'
import { amenities } from '@/lib/content'
import { outline, section, wrap } from '@/lib/styles'
import { Heading } from '@/components/ui/Heading'
import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'

export function Amenities() {
  const [open, setOpen] = useState(false)
  return (
    <section id="amenities" className={`${section} border-y border-line bg-paper`}>
      <div className={wrap}>
        <Heading tag="Amenities & Infrastructure" title="Designed Layout Amenities" detail="Built with the approvals, safeguards and utility infrastructure a growing family needs." center />
        <div id="amenity-grid" className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.slice(0, open ? amenities.length : 3).map(([title, detail, image, icon]) => (
            <article key={title} className="overflow-hidden rounded-sm border border-line bg-ivory sm:max-lg:last:odd:col-span-2">
              <Photo
                name={image}
                alt={image.startsWith('jmc-') ? `${title} at JMC Srinivasa Garden` : `Illustrative image for ${title.toLowerCase()}`}
                className="aspect-[1.8] w-full"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="p-5">
                <div className="flex items-center gap-2 text-bronze">
                  <Icon name={icon} />
                  <span className="text-xs font-bold uppercase tracking-wider">Amenity</span>
                </div>
                <h3 className="mt-2 font-display text-2xl">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button type="button" className={outline} aria-controls="amenity-grid" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Show Fewer Amenities' : 'View All Amenities'}
            <span className={open ? 'rotate-180' : ''}>
              <Icon name="down" size={17} />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
