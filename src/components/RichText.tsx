import { PortableText, type PortableTextComponents } from 'next-sanity'
import Link from 'next/link'
import { buttonHref, isExternal, type RawButton } from '@/lib/links'
import { photoRatio } from '@/lib/photos'
import type { SanityImage } from '@/lib/queries'
import { SanityPhoto } from './SanityPhoto'
import { TriBar } from './TriBar'

const newTab = (href: string) => (isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})

function components(bars: false | 'white' | 'blue'): PortableTextComponents {
  return {
    block: bars
      ? {
          h2: ({ children }) => (
            <>
              <h2>{children}</h2>
              <TriBar onBlue={bars === 'blue'} />
            </>
          ),
        }
      : {},
    types: {
      image: ({ value }: { value: SanityImage }) => (
        <figure>
          {/* Whole photo, never cropped: many are maps. Tall ones stop at 640 px. */}
          <div
            className="relative overflow-hidden rounded-box"
            style={{ aspectRatio: photoRatio(value), maxWidth: `${Math.round(photoRatio(value) * 640)}px` }}
          >
            <SanityPhoto image={value} sizes="(max-width: 860px) 100vw, 800px" />
          </div>
          {value.caption ? <figcaption>{value.caption}</figcaption> : null}
        </figure>
      ),
      pulsante: ({ value }: { value: RawButton }) => {
        const href = buttonHref(value)
        if (!href) return null
        return (
          <p>
            <Link
              href={href}
              className={`button ${value.stile === 'principale' ? 'button--solid' : 'button--outline'}`}
              {...newTab(href)}
            >
              {value.testo}
            </Link>
          </p>
        )
      },
      separatore: () => <hr />,
    },
    marks: {
      link: ({ value, children }) => {
        const href: string = value?.href ?? '#'
        return (
          <a href={href} {...newTab(href)}>
            {children}
          </a>
        )
      },
    },
  }
}

type Props = {
  value?: unknown[] | null
  /** Three-colour bar under the headings, for the background they sit on. */
  bars?: false | 'white' | 'blue'
}

/** Rich text written in the Studio. */
export function RichText({ value, bars = false }: Props) {
  if (!value?.length) return null
  return <PortableText value={value as Parameters<typeof PortableText>[0]['value']} components={components(bars)} />
}
