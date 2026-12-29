import Link from 'next/link'
import type { ReactNode } from 'react'
import { photoRatio } from '@/lib/photos'
import type { SanityImage } from '@/lib/queries'
import { SanityPhoto } from './SanityPhoto'
import { TriBar } from './TriBar'

type Props = {
  title: string
  label?: string
  breadcrumbs: { href?: string; label: string }[]
  photo?: SanityImage
  children?: ReactNode
}

/**
 * Header of the inner pages, as on the Atletica Avis website: photo on the right fading into blue, white title.
 * The point to keep in frame is the hotspot chosen in the Studio. Plain blue without a photo.
 */
export function PageHero({ title, label, breadcrumbs, photo, children }: Props) {
  // A tall photo in a wide band would show a thin slice: it gets a narrower column.
  const isTall = photo ? photoRatio(photo) < 1.1 : false
  return (
    <section className="relative overflow-hidden bg-hero text-white">
      {photo ? (
        <div
          className={`absolute inset-y-0 right-0 w-full min-[1920px]:right-[calc(50%-960px)] ${
            isTall ? 'md:w-[46%] md:max-w-155' : 'md:w-[70%] md:max-w-240'
          }`}
        >
          <SanityPhoto
            image={photo}
            alt=""
            sizes={
              isTall ? '(min-width: 760px) 620px, 100vw' : '(min-width: 1372px) 960px, (min-width: 760px) 70vw, 100vw'
            }
            priority
          />
          <div className={`hero-fade ${isTall ? 'hero-fade--tall' : ''}`} />
        </div>
      ) : null}
      <div
        className={`wrap relative ${
          photo
            ? 'flex min-h-75 flex-col justify-center py-10 md:min-h-[clamp(380px,32vw,460px)]'
            : 'py-[clamp(28px,4vw,56px)]'
        }`}
      >
        <nav aria-label="Percorso" className="text-[13px] tracking-[0.06em] text-blue-100">
          {breadcrumbs.map((b, i) => (
            <span key={b.label}>
              {i ? ' / ' : ''}
              {b.href ? (
                <Link href={b.href} className="hover:underline">
                  {b.label}
                </Link>
              ) : (
                <span aria-current="page">{b.label}</span>
              )}
            </span>
          ))}
        </nav>
        {label ? <p className="eyebrow mt-5 mb-0 text-white">{label}</p> : null}
        <h1
          className={`display mt-2 text-[clamp(40px,6vw,80px)] wrap-anywhere text-white ${!photo ? 'max-w-225' : isTall ? 'md:max-w-[52%]' : 'md:max-w-[62%]'}`}
        >
          {title}
        </h1>
        <TriBar onBlue />
        {children ? <div className="rich-text rich-text--on-blue mt-5 max-w-160 md:max-w-[50%]">{children}</div> : null}
      </div>
    </section>
  )
}
