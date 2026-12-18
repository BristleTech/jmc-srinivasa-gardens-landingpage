'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Icon } from './Icon'

// Intrinsic sizes of the files in public/images.
const sizes: Record<string, [number, number]> = {
  aerial: [1536, 864],
  'jmc-aerial': [1920, 1080],
  'jmc-entrance': [1920, 1080],
  'jmc-play-area': [1920, 1080],
  'jmc-compound-wall': [1920, 1080],
}
const fallbackSize: [number, number] = [640, 480]

type Props = { name: string; alt: string; className?: string; eager?: boolean; sizes?: string }

export function Photo({ name, alt, className = '', eager = false, sizes: sizesAttr = '(min-width: 768px) 50vw, 100vw' }: Props) {
  const [failed, setFailed] = useState('')
  if (failed === name) {
    return (
      <div role="img" aria-label={alt} className={`grid place-content-center gap-2 bg-pine text-center text-sm text-white ${className}`}>
        <Icon name="image" size={26} />
        <span>Image unavailable</span>
      </div>
    )
  }
  const [width, height] = sizes[name] ?? fallbackSize
  return (
    <Image
      src={`/images/${name}.webp`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizesAttr}
      priority={eager}
      onError={() => setFailed(name)}
      className={`object-cover ${className}`}
    />
  )
}
