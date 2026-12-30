import type { ReactNode } from 'react'
import { buttonHref } from '@/lib/links'
import { photoRatio } from '@/lib/photos'
import { getNews, getSettings, type NewsSummary, type Person, type Section } from '@/lib/queries'
import { ContactForm } from './ContactForm'
import { ContactLinks } from './ContactLinks'
import { EventHero } from './EventHero'
import { Gallery } from './Gallery'
import { HeroVideo } from './HeroVideo'
import { MembershipSection } from './MembershipSection'
import { NewsCard } from './NewsCard'
import { PageHero } from './PageHero'
import { RichText } from './RichText'
import { SanityPhoto } from './SanityPhoto'
import { TriBar } from './TriBar'

type Of<T extends Section['_type']> = Extract<Section, { _type: T }>

function Title({ children }: { children?: ReactNode }) {
  if (!children) return null
  return (
    <>
      <h2 className="display section__title mt-0">{children}</h2>
      <TriBar />
    </>
  )
}

export function Opening({
  section,
  title,
  isHome,
}: {
  section: Of<'sezioneApertura'>
  title: string
  isHome: boolean
}) {
  const text = <RichText value={section.testo} />
  const actions = (section.pulsanti ?? []).flatMap((b) => {
    const href = buttonHref(b)
    return href ? [{ href, label: b.testo }] : []
  })
  if (section.videoUrl || actions.length)
    return (
      <EventHero
        date={section.occhiello}
        title={section.titolo || title}
        actions={actions}
        poster="/foto/hero-poster.jpg"
        video={section.videoUrl}
      >
        {text}
      </EventHero>
    )
  return (
    <PageHero
      title={section.titolo || title}
      breadcrumbs={isHome ? [] : [{ href: '/', label: 'Home' }, { label: title }]}
      photo={section.foto}
    >
      {section.testo?.length ? text : null}
    </PageHero>
  )
}

function Video({ section, cover }: { section: Of<'sezioneVideo'>; cover?: boolean }) {
  if (!section.videoUrl) return null
  if (cover && section.automatico) return <HeroVideo src={section.videoUrl} label={section.nome || 'Video'} />
  return (
    <video
      src={section.videoUrl}
      aria-label={section.nome}
      className={cover ? 'absolute inset-0 size-full object-cover' : 'w-full rounded-box'}
      controls
      preload="metadata"
      playsInline
      {...(section.automatico ? { muted: true, loop: true, autoPlay: true } : {})}
    />
  )
}

const people = (person: Person) =>
  [
    ['Sito', person.sito],
    ['Instagram', person.instagram],
    ['Facebook', person.facebook],
  ].filter((link): link is [string, string] => Boolean(link[1]))

function NewsGrid({ news }: { news: NewsSummary[] }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 xs:grid-cols-2 lg:grid-cols-3">
      {news.map((n) => (
        <NewsCard key={n._id} news={n} />
      ))}
    </div>
  )
}

/** The content of a section, without outer margins: used on the page and inside the columns. */
async function Content({ section }: { section: Section }) {
  switch (section._type) {
    case 'sezioneTesto':
      return (
        <div className="rich-text max-w-200">
          <RichText value={section.testo} bars="white" />
        </div>
      )
    case 'sezioneImmagine':
      return section.foto ? (
        <div className="relative overflow-hidden rounded-box" style={{ aspectRatio: photoRatio(section.foto) }}>
          <SanityPhoto image={section.foto} sizes="(min-width: 860px) 640px, 100vw" />
        </div>
      ) : null
    case 'sezioneVideo':
      return <Video section={section} />
    case 'sezioneGalleria':
      return (
        <>
          <Title>{section.titolo}</Title>
          {section.sottotitolo ? <p>{section.sottotitolo}</p> : null}
          <Gallery photos={section.foto ?? []} />
        </>
      )
    case 'sezioneSponsor': {
      // The race pages use the title for a long thank-you message.
      const long = (section.titolo?.length ?? 0) > 60
      return (
        <>
          {long ? <p className="lead max-w-200 text-[18px]">{section.titolo}</p> : <Title>{section.titolo}</Title>}
          <ul className="mt-6 mb-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-4">
            {(section.sponsor ?? []).map((s) => {
              const logo = s.logo ? (
                <span className="relative block h-24 w-full">
                  <SanityPhoto image={s.logo} alt={s.nome} sizes="260px" fit="contain" />
                </span>
              ) : (
                <span className="font-semibold text-heading">{s.nome}</span>
              )
              const card = 'flex h-full items-center justify-center rounded-box border border-line bg-white p-5'
              return (
                <li key={s._key}>
                  {s.link ? (
                    <a
                      href={s.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${card} hover:border-action`}
                    >
                      {logo}
                    </a>
                  ) : (
                    <span className={card}>{logo}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </>
      )
    }
    case 'sezionePersone':
      return (
        <>
          <Title>{section.titolo}</Title>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {(section.persone ?? []).map((person) => (
              <article key={person._key} className="panel flex flex-col gap-5 xs:flex-row">
                {person.foto ? (
                  <div className="relative size-32 shrink-0 overflow-hidden rounded-box bg-blue-50">
                    <SanityPhoto image={person.foto} alt={person.foto.alt || person.nome} sizes="128px" />
                  </div>
                ) : null}
                <div className="min-w-0">
                  <h3 className="display text-[32px]">{person.nome}</h3>
                  {person.ruolo ? <p className="eyebrow mt-1 mb-0">{person.ruolo}</p> : null}
                  {person.descrizione ? <p className="mt-3 mb-0 text-[15px]">{person.descrizione}</p> : null}
                  <p className="mt-2 mb-0 flex flex-wrap gap-x-5 text-[15px]">
                    {people(person).map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} di ${person.nome}`}
                        className="py-2 font-semibold text-action underline"
                      >
                        {label}
                      </a>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </>
      )
    case 'sezioneContatti': {
      const settings = await getSettings()
      return (
        <>
          <Title>{section.titolo}</Title>
          <div className="mt-6">
            <ContactLinks settings={settings} />
          </div>
        </>
      )
    }
    case 'sezioneModuloContatti':
      return (
        <div className="panel">
          <h2 className="display text-[36px]">{section.titolo || 'Contattaci'}</h2>
          {section.sottotitolo ? <p>{section.sottotitolo}</p> : null}
          <ContactForm />
        </div>
      )
    case 'sezionePdf':
      return (
        <>
          <Title>{section.titolo}</Title>
          <ul className="mt-6 mb-0 grid list-none gap-3 p-0 md:grid-cols-2">
            {(section.documenti ?? []).map((d) =>
              d.url ? (
                <li key={d._key}>
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-18 items-center justify-between gap-4 rounded-box border border-line bg-white px-5 py-3 hover:border-action"
                  >
                    <span className="display text-[28px]">{d.titolo}</span>
                    <span className="shrink-0 text-[13px] font-semibold text-action">
                      Apri PDF{d.size ? ` · ${Math.max(1, Math.round(d.size / 1024))} KB` : ''}
                    </span>
                  </a>
                </li>
              ) : null,
            )}
          </ul>
        </>
      )
    case 'sezioneNewsInEvidenza': {
      const count = section.numero ?? 3
      const pinned = (section.inPrimoPiano ?? []).filter((n): n is NewsSummary => Boolean(n))
      const latest = await getNews(count + pinned.length)
      const news = [...pinned, ...latest.filter((n) => !pinned.some((p) => p._id === n._id))].slice(0, count)
      return (
        <>
          <Title>{section.titolo || 'Ultime news'}</Title>
          <NewsGrid news={news} />
        </>
      )
    }
    case 'sezioneElencoNews':
      return (
        <>
          <Title>{section.titolo}</Title>
          <NewsGrid news={await getNews()} />
        </>
      )
    default:
      return null
  }
}

type Column = NonNullable<Of<'sezioneGriglia'>['colonne']>[number]

/** Groups the columns in rows of 100%. */
function toRows(columns: Column[]): Column[][] {
  const rows: Column[][] = []
  let width = Infinity
  for (const column of columns) {
    const size = column.larghezza ?? 50
    if (width + size > 100) {
      rows.push([])
      width = 0
    }
    rows.at(-1)!.push(column)
    width += size
  }
  return rows
}

const spans: Record<number, string> = {
  25: 'lg:col-span-1',
  50: 'lg:col-span-2',
  75: 'lg:col-span-3',
  100: 'lg:col-span-4',
}
const only = (column: Column) => (column.contenuto?.length === 1 ? column.contenuto[0] : undefined)

function Grid({ section }: { section: Of<'sezioneGriglia'> }) {
  return toRows(section.colonne ?? []).map((row, i) => {
    const text = row.map(only).find((s) => s?._type === 'sezioneTesto')
    const media = row.map(only).find((s) => s?._type === 'sezioneImmagine' || s?._type === 'sezioneVideo')
    // Text next to a photo or a video: full-width split block, white and blue in turn.
    if (row.length === 2 && text && media) {
      const blue = i % 2 === 1
      return (
        <section key={row[0]._key} className={`grid lg:grid-cols-2 ${blue ? 'bg-action text-white' : 'bg-white'}`}>
          <div className={`relative min-h-80 lg:min-h-130 ${blue ? '' : 'lg:order-2'}`}>
            {media._type === 'sezioneVideo' ? (
              <Video section={media} cover />
            ) : (
              <SanityPhoto image={(media as Of<'sezioneImmagine'>).foto} sizes="(min-width: 860px) 50vw, 100vw" />
            )}
          </div>
          <div
            className={`flex flex-col justify-center px-gutter py-12 lg:py-20 ${
              blue
                ? 'lg:pr-[max(var(--spacing-gutter),calc((100vw-1280px)/2+32px))] lg:pl-16'
                : 'lg:pr-16 lg:pl-[max(var(--spacing-gutter),calc((100vw-1280px)/2+32px))]'
            }`}
          >
            <div className={`rich-text ${blue ? 'rich-text--on-blue' : ''}`}>
              <RichText value={(text as Of<'sezioneTesto'>).testo} bars={blue ? 'blue' : 'white'} />
            </div>
          </div>
        </section>
      )
    }
    return (
      <section key={row[0]._key} className="wrap section grid items-start gap-8 lg:grid-cols-4 lg:gap-12">
        {row.map((column) => (
          <div key={column._key} className={`min-w-0 ${spans[column.larghezza ?? 50] ?? 'lg:col-span-2'}`}>
            {column.contenuto?.map((inner) => (
              <Content key={inner._key} section={inner} />
            ))}
          </div>
        ))}
      </section>
    )
  })
}

/** All the sections after the opening. */
export function Sections({ sections }: { sections: Section[] }) {
  return sections.map((section) => {
    if (section._type === 'sezioneGriglia') return <Grid key={section._key} section={section} />
    if (section._type === 'sezioneQuote')
      return (
        <MembershipSection
          key={section._key}
          title={section.titolo}
          subtitle={section.sottotitolo}
          extraPrices={section.quoteAggiuntive}
          notice={section.avviso}
        />
      )
    return (
      <section key={section._key} className="wrap section">
        <Content section={section} />
      </section>
    )
  })
}
