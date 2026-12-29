'use client'

import { useEffect, useRef } from 'react'

/** Muted background video. With "reduce motion" on, it does not start. With a label it is content: it gets the controls. */
export function HeroVideo({ src, poster, label }: { src: string; poster?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      if (reduced.matches) video.pause()
      // Browsers may refuse autoplay (e.g. low power mode): the poster stays.
      else video.play().catch(() => {})
    }
    update()
    reduced.addEventListener('change', update)
    return () => reduced.removeEventListener('change', update)
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload={poster ? 'none' : 'metadata'}
      {...(label ? { controls: true, 'aria-label': label } : { 'aria-hidden': true })}
      className="absolute inset-0 size-full object-cover"
    />
  )
}
