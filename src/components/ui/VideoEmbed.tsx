'use client'

import Image from 'next/image'
import { useState } from 'react'

type Props = { videoId: string; title: string; poster: string; className?: string }

/**
 * Shows a poster with a play button and loads the YouTube player only when tapped.
 * Keeps the page light on phones, and the poster always fills the box at any screen size.
 */
export function VideoEmbed({ videoId, title, poster, className = '' }: Props) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className={`border-0 bg-black ${className}`}
      />
    )
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${title}`} className={`group isolate overflow-hidden bg-forest ${className}`}>
      <Image src={poster} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover transition-transform duration-500 group-hover:scale-105" />
      <span className="absolute inset-0 -z-10 bg-black/20 transition-colors group-hover:bg-black/10" />
      <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#e62117] text-white shadow-lg transition-transform group-hover:scale-110 sm:size-20">
        <svg viewBox="0 0 24 24" className="ml-1 size-7 sm:size-9" fill="currentColor" aria-hidden="true">
          <path d="M8 5.5v13a.5.5 0 0 0 .77.42l10-6.5a.5.5 0 0 0 0-.84l-10-6.5A.5.5 0 0 0 8 5.5Z" />
        </svg>
      </span>
    </button>
  )
}
