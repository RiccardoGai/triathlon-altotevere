import Link from 'next/link'
import type { ReactNode } from 'react'
import { photoRatio } from '@/lib/photos'
import { getSettings } from '@/lib/queries'
import { clubName } from '@/lib/seo'
import { Menu } from './Menu'
import { SanityPhoto } from './SanityPhoto'
import { TriBar } from './TriBar'

const column = 'flex flex-col items-start [&>a]:py-1.5 [&>a:hover]:text-white [&>a:hover]:underline'
const outside = { target: '_blank', rel: 'noopener noreferrer' }

export async function SiteShell({ children }: { children: ReactNode }) {
  const settings = await getSettings()
  const { logo, menu, place, phone, email, facebook, instagram, privacy, cookie } = settings
  return (
    <>
      <a
        href="#contenuto"
        className="absolute top-2 -left-[9999px] z-100 rounded-box bg-action px-4 py-2.5 text-white focus:left-2"
      >
        Vai al contenuto
      </a>
      <header className="sticky top-0 z-30 border-b border-line bg-white">
        <div className="wrap flex min-h-20 items-center justify-between gap-6 py-2">
          <Link href="/" aria-label={`${clubName}, home`} className="shrink-0">
            {logo ? (
              <span className="relative block h-16" style={{ aspectRatio: photoRatio(logo) }}>
                <SanityPhoto image={logo} alt="" sizes="100px" fit="contain" priority />
              </span>
            ) : (
              <span className="display text-[28px]">{clubName}</span>
            )}
          </Link>
          <Menu items={menu} />
        </div>
      </header>
      <main id="contenuto">{children}</main>
      <footer className="mt-16 bg-blue-700 text-[14px] text-blue-100">
        <div className="wrap">
          <div className="grid gap-10 pt-14 md:grid-cols-3">
            <div>
              <div className="display text-[38px] text-white">{clubName}</div>
              <TriBar onBlue />
              <p className="mt-4 mb-0 max-w-80">
                Il triathlon per tutti, qualunque sia l’età, la capacità, l’esperienza.
              </p>
            </div>
            <div className={column}>
              <span className="display mb-1.5 text-[24px] text-white">Contatti</span>
              {place ? <span className="py-1.5">{place}</span> : null}
              {phone ? <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a> : null}
              {email ? <a href={`mailto:${email}`}>{email}</a> : null}
            </div>
            <div className={column}>
              <span className="display mb-1.5 text-[24px] text-white">Seguici</span>
              {facebook ? (
                <a href={facebook} {...outside}>
                  Facebook
                </a>
              ) : null}
              {instagram ? (
                <a href={instagram} {...outside}>
                  Instagram
                </a>
              ) : null}
              <a href="https://www.atleticaavissansepolcro.it/" {...outside}>
                Atletica Avis Sansepolcro
              </a>
            </div>
          </div>
          <div className="mt-11 flex flex-wrap items-center justify-between gap-x-6 border-t border-blue-400 py-4 text-[13px] [&>a]:py-2 [&>a:hover]:underline">
            <span>
              © {new Date().getFullYear()} {clubName}
            </span>
            {privacy ? (
              <a href={privacy} {...outside}>
                Privacy policy
              </a>
            ) : null}
            {cookie ? (
              <a href={cookie} {...outside}>
                Cookie policy
              </a>
            ) : null}
            <Link href="/studio" prefetch={false}>
              Area redazione
            </Link>
          </div>
        </div>
      </footer>
    </>
  )
}
