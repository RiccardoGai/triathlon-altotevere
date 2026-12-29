import type { ReactNode } from 'react'
import Link from 'next/link'
import { isExternal } from '@/lib/links'
import { HeroVideo } from './HeroVideo'
import { TriBar } from './TriBar'

type Props = {
  date?: string
  title: string
  /** Text under the title. */
  children?: ReactNode
  /** The first one is the main button. */
  actions: { href: string; label: string }[]
  poster: string
  video?: string
}

/**
 * Home opening: the race video fills the whole block, with the text on top.
 * The video is vertical, so wide screens show only its central band.
 */
export function EventHero({ date, title, children, actions, poster, video }: Props) {
  return (
    <section className="relative overflow-hidden bg-action text-white">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${poster}")` }}>
        {video ? <HeroVideo src={video} poster={poster} /> : null}
        <div className="absolute inset-0 bg-blue-900/70 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgb(0_0_0/.72),rgb(0_0_0/.6)_40%,rgb(0_0_0/.12)_80%)]" />
      </div>
      <div className="relative flex min-h-[86svh] flex-col items-start justify-end px-gutter py-10 lg:justify-center lg:py-16 lg:pl-[max(var(--spacing-gutter),calc((100vw-1280px)/2+32px))]">
        {date ? <span className="ribbon ribbon--event">{date}</span> : null}
        <h1 className="display mt-5 max-w-150 text-[clamp(58px,7.4vw,120px)] text-white">{title}</h1>
        <TriBar onBlue />
        <div className="rich-text rich-text--on-blue mt-5 max-w-125">{children}</div>
        <div className="mt-7 flex flex-wrap gap-3">
          {actions.map((action, i) => (
            <Link
              key={action.href}
              href={action.href}
              className={`button ${i ? 'button--ghost' : 'button--white'}`}
              {...(isExternal(action.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {action.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
