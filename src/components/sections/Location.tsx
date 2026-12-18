'use client'

import { useState } from 'react'
import { landmarks, project, type Landmark } from '@/lib/content'
import { label, primary, section, wrap } from '@/lib/styles'
import { Heading } from '@/components/ui/Heading'
import { Icon } from '@/components/ui/Icon'

// Ring radii as a percentage of the orbit's width: near, mid and far.
const rings = [24, 32, 40]
const ringFor = (place: Landmark) => {
  const upper = Number(place.min.split('–').at(-1))
  return upper <= 6 ? 0 : upper <= 13 ? 1 : 2
}

function Orbit({ icon, places, active, setActive }: { icon: string; places: Landmark[]; active: number | null; setActive: (i: number | null) => void }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px] text-forest">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {rings.map(r => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#214638" strokeOpacity=".45" strokeWidth=".3" />
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 grid aspect-square w-[25%] -translate-x-1/2 -translate-y-1/2 place-content-center justify-items-center gap-1 rounded-full border border-gold/45 bg-forest p-2 text-center text-white shadow-[0_8px_30px_#122d2533]">
        <span className="text-gold">
          <Icon name="pin" size={22} />
        </span>
        <span className="text-xs font-bold uppercase tracking-[.16em] text-gold">Project Site</span>
        <span className="font-display text-xs leading-tight sm:text-sm">{project.name}</span>
      </div>

      {places.map((place, i) => {
        const angle = ((-90 + (i * 360) / places.length) * Math.PI) / 180
        const r = rings[ringFor(place)]
        const on = active === i
        return (
          <button
            type="button"
            key={i}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            aria-label={`${place.name}: ${place.km} km, about ${place.min} minutes`}
            style={{ left: `${50 + r * Math.cos(angle)}%`, top: `${50 + r * Math.sin(angle)}%` }}
            className="absolute flex w-32 -translate-x-1/2 -translate-y-[18px] flex-col items-center gap-1 text-center transition-[left,top] duration-700 ease-out"
          >
            <span className={`grid size-8 place-items-center rounded-full border transition-colors sm:size-9 ${on ? 'border-forest bg-forest text-gold' : 'border-pine/60 bg-ivory text-pine'}`}>
              <Icon name={icon} size={16} />
            </span>
            <span className={`text-xs font-semibold leading-tight ${on ? 'text-bronze' : 'text-forest'}`}>{place.name}</span>
          </button>
        )
      })}
    </div>
  )
}

export function Location() {
  const [category, setCategory] = useState(0)
  const [active, setActive] = useState<number | null>(null)
  const group = landmarks[category]

  return (
    <section id="location" className={section}>
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14`}>
        <div className="min-w-0">
          <Heading
            tag="Location & Connectivity"
            title="Connected to Everything That Matters"
            detail="Set in Chittoor’s growth corridor near Murukambattu, JMC Srinivasa Garden is minutes from leading colleges, hospitals, the bus and railway stations, and the Chittoor Bypass Road."
          />

          <h3 className="mt-9 font-display text-2xl">Nearby Landmarks</h3>
          <div role="group" aria-label="Landmark categories" className="mt-4 flex flex-wrap gap-2">
            {landmarks.map((g, i) => (
              <button
                type="button"
                key={g.name}
                aria-pressed={category === i}
                aria-controls="landmark-list"
                onClick={() => {
                  setCategory(i)
                  setActive(null)
                }}
                className={`flex min-h-11 items-center gap-2 rounded-sm border px-4 py-2 text-sm font-bold transition-colors ${category === i ? 'border-forest bg-forest text-white' : 'border-line bg-paper text-forest hover:border-forest/40'}`}
              >
                <Icon name={g.icon} size={16} />
                {g.name}
              </button>
            ))}
          </div>

          <ul id="landmark-list" aria-live="polite" className="mt-6 grid gap-1">
            {group.places.map((place, i) => (
              <li
                key={place.name}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className={`flex items-baseline gap-3 rounded-sm px-2 py-2 text-base transition-colors ${active === i ? 'bg-[#f0ebdc]' : ''}`}
              >
                <span className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-bronze" aria-hidden="true" />
                <span className="font-semibold">{place.name}</span>
                <span className="ml-auto whitespace-nowrap text-sm text-muted">
                  {place.min} min · {place.km} km
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={project.directions} target="_blank" rel="noopener noreferrer" className={primary}>
              <Icon name="up" size={16} /> Get Directions
            </a>
            <p className="max-w-xs text-xs leading-5 text-muted">Approximate road distances; travel times vary with traffic.</p>
          </div>
        </div>

        {/* On phones the map is too small to label clearly; the list above carries the same places. */}
        <div className="max-sm:hidden">
          <p className={`${label} mb-3 text-center text-bronze lg:hidden`}>{group.name} nearby</p>
          <Orbit icon={group.icon} places={group.places} active={active} setActive={setActive} />
        </div>
      </div>
    </section>
  )
}
