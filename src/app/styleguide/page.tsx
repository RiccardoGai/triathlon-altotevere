import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { EventHero } from '@/components/EventHero'
import { PriceCards } from '@/components/PriceCards'
import { TriBar } from '@/components/TriBar'
import s from './styleguide.module.css'

// Local development only: in production the page answers 404.
export const metadata: Metadata = {
  title: 'Guida di stile',
  robots: { index: false, follow: false },
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
const ratio = (a: string, b: string) => contrast(a, b).toFixed(1).replace('.', ',')
const textOn = (background: string) => (contrast(background, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#0B1F4A')

const COLORS = [
  { name: 'Blu Altotevere', hex: '#004DBF', note: 'Pulsanti, link, fasce. Uguale all’atletica.' },
  { name: 'Azzurro maglia', hex: '#3C78D2', note: 'Grafica e barre. Non per testo piccolo.' },
  { name: 'Blu scuro', hex: '#00378C', note: 'Piè di pagina, passaggio sui pulsanti.' },
  { name: 'Blu notte', hex: '#0B1F4A', note: 'Titoli e testo sul giallo.' },
  { name: 'Cielo', hex: '#EEF4FD', note: 'Fondo delle sezioni alternate.' },
  { name: 'Giallo logo', hex: '#F8C800', note: 'Solo dettagli: gara, menu attivo, barretta.' },
  { name: 'Rosso logo', hex: '#E01828', note: 'Solo nella barretta.' },
]
const PAIRS = [
  { background: '#004DBF', text: '#FFFFFF', name: 'Pulsanti e fasce' },
  { background: '#F8C800', text: '#0B1F4A', name: 'Nastro della gara' },
  { background: '#FFFFFF', text: '#394657', name: 'Testo su bianco' },
  { background: '#EEF4FD', text: '#4E5D71', name: 'Testo secondario su cielo' },
]
const PRICES = [
  { name: 'Atletica (FIDAL)', price: 60, note: 'Tesseramento FIDAL per l’atletica leggera.' },
  { name: 'Triathlon (FITRI)', price: 90, note: 'Tesseramento FITRI per il triathlon.' },
  { name: 'Atletica e triathlon', price: 140, note: 'Tesseramento FIDAL e FITRI', featured: true },
]
const MENU = ['La gara', 'Società', 'News', 'Sponsor', 'Media', 'Contatti']

function Section({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <section className={s.section}>
      <h2 className="display">{title}</h2>
      <TriBar />
      <p className={`${s.note} mt-3`}>{note}</p>
      {children}
    </section>
  )
}

export default function StyleGuide() {
  if (process.env.NODE_ENV === 'production') notFound()

  return (
    <div className={s.page}>
      <header className="border-b border-line bg-white">
        <div className="wrap flex min-h-20 items-center justify-between gap-6 py-2">
          <Image src="/logo.webp" alt="Triathlon Altotevere" width={92} height={64} />
          <nav aria-label="Esempio di menu" className="hidden items-center gap-6 menu:flex">
            {MENU.map((label, i) => (
              <a key={label} href="#menu" className="nav-link" aria-current={i === 0 ? 'page' : undefined}>
                {label}
              </a>
            ))}
            <a href="#quote" className="button button--solid min-h-11 px-5">
              Entra in squadra
            </a>
          </nav>
          <span className="text-[13px] font-semibold text-blue-900 menu:hidden">Guida di stile</span>
        </div>
      </header>

      <main>
        <EventHero
          date="3 maggio 2026 · San Giustino"
          title="Triathlon Sprint Altotevere"
          actions={[
            { href: '#gara', label: 'Info gara' },
            { href: '#kids', label: 'Kids e giovanile' },
          ]}
          poster="/foto/hero-poster.jpg"
        >
          <p>
            Nuoto, bici e corsa in una sola giornata. Gara di livello Silver e, la mattina, il Triathlon Altotevere
            Kids.
          </p>
        </EventHero>

        <div className={s.body}>
          <Section
            title="Colori"
            note="La famiglia di blu è quella dell’atletica. Giallo e rosso vengono dal logo del triathlon."
          >
            <div className={s.grid6}>
              {COLORS.map((c) => (
                <div key={c.hex} className={s.swatch}>
                  <div className={`display ${s.swatch__sample}`} style={{ background: c.hex, color: textOn(c.hex) }}>
                    {c.name}
                  </div>
                  <div className={s.swatch__info}>
                    <div className={s.code}>{c.hex}</div>
                    <p>{c.note}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={`${s.grid4} mt-6`}>
              {PAIRS.map((c) => (
                <div key={c.name} className={s.pair} style={{ background: c.background, color: c.text }}>
                  <div className="display">Nuoto bici corsa</div>
                  <div className="mt-1 text-[14px]">
                    {c.name} · {ratio(c.background, c.text)}:1
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Pulsanti e nastri" note="Pulsanti sempre blu. Nastro giallo solo per la gara e le sue date.">
            <div className={s.inline}>
              <a href="#pulsanti" className="button button--solid">
                Iscriviti
              </a>
              <a href="#pulsanti" className="button button--outline">
                Tutte le news
              </a>
            </div>
            <div className={`${s.inline} mt-5`}>
              <span className="ribbon ribbon--event">3 maggio 2026</span>
              <span className="ribbon">Società</span>
              <span className="ribbon ribbon--night">Offerta</span>
            </div>
          </Section>

          <Section title="Quote di tesseramento" note="Stesse schede e stessi prezzi del sito dell’atletica.">
            <div className="rounded-box bg-blue-50 p-5 pt-8 md:p-8">
              <PriceCards prices={PRICES} />
            </div>
          </Section>
        </div>

        <section className="grid bg-action text-white lg:grid-cols-2">
          <div className="px-gutter py-12 lg:py-20 lg:pl-[max(var(--spacing-gutter),calc((100vw-1280px)/2+32px))]">
            <span className="ribbon ribbon--white">La società</span>
            <h2 className="display mt-4 text-[clamp(44px,5vw,72px)] text-white">Il triathlon per tutti</h2>
            <TriBar onBlue />
            <p className="mt-5 mb-0 max-w-120 text-[17px]">
              Qualunque sia l’età, la capacità, l’esperienza. Uno sport che richiede impegno, sacrificio e umiltà, in
              gara e fuori.
            </p>
          </div>
          <div className="relative min-h-90">
            <Image
              src="/foto/squadra.jpg"
              alt="Quattro atleti del Triathlon Altotevere in riva al lago prima della gara"
              fill
              sizes="(min-width:860px) 50vw, 100vw"
              className="object-cover object-[50%_38%]"
            />
          </div>
        </section>

        <div className={s.body}>
          <Section title="Schede news" note="Foto 16:10, data blu, titolo blu notte.">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { photo: 'nuoto', date: 'Esempio di data', title: 'Si parte dalla vasca' },
                { photo: 'bici', date: 'Esempio di data', title: 'In zona cambio' },
              ].map((n) => (
                <a key={n.photo} href="#news" className="news-card">
                  <div className="news-card__photo">
                    <Image src={`/foto/${n.photo}.jpg`} alt="" fill sizes="(min-width:860px) 33vw, 100vw" />
                  </div>
                  <div className="news-card__body">
                    <div className="news-card__date">{n.date}</div>
                    <h3 className="display">{n.title}</h3>
                    <p className="news-card__summary">Riassunto breve della notizia, su una o due righe.</p>
                  </div>
                </a>
              ))}
            </div>
          </Section>
        </div>
      </main>

      <footer className="bg-blue-700 py-10 text-[14px] text-blue-100">
        <div className="wrap">
          <div className="display text-[38px] text-white">Triathlon Altotevere</div>
          <TriBar onBlue />
          <p className="mt-4 mb-0">Pagina interna, visibile solo in sviluppo.</p>
        </div>
      </footer>
    </div>
  )
}
