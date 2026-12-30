import type { ComponentProps } from 'react'
import { fetchMembership } from '@/lib/membership'
import { getSettings } from '@/lib/queries'
import { ContactLinks } from './ContactLinks'
import { PriceCards, type Price } from './PriceCards'
import { RichText } from './RichText'
import { TriBar } from './TriBar'

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <div className="panel">
      <h3 className="display text-[30px]">{title}</h3>
      <ul className="mt-3 mb-0 flex flex-col gap-2 pl-5 text-[15px] leading-[1.6]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

type Props = {
  title?: string
  subtitle?: string
  /** Prices that exist only for the triathlon club, from this website's Studio. */
  extraPrices?: Price[] | null
  notice?: ComponentProps<typeof RichText>['value'] | null
}

/** Prices, documents and forms, read live from the Atletica Avis website. Without them, only the contacts. */
export async function MembershipSection({ title, subtitle, extraPrices, notice }: Props) {
  const [membership, settings] = await Promise.all([fetchMembership(), getSettings()])
  return (
    <section className="wrap section">
      <h2 className="display section__title">{title || 'Quote di tesseramento'}</h2>
      <TriBar />
      {subtitle ? <p>{subtitle}</p> : null}
      {membership ? (
        <>
          <div className="mt-8">
            <PriceCards prices={[...membership.prices, ...(extraPrices ?? [])]} />
          </div>
          {notice?.length ? (
            <div className="panel rich-text mt-6">
              <RichText value={notice} />
            </div>
          ) : null}
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
            <article className="rich-text min-w-0 lg:col-span-2">
              <h2>Documenti e invio</h2>
              <RichText value={membership.body} />
            </article>
            <aside className="flex min-w-0 flex-col gap-6">
              {membership.forms.length ? (
                <div className="panel panel--blue">
                  <h3 className="display text-[30px]">Moduli da scaricare</h3>
                  {membership.forms.map((form) => (
                    <a
                      key={form.url}
                      href={`${form.url}?dl=`}
                      className="button button--white mt-4 w-full py-2 text-center"
                    >
                      {form.title}
                      {form.extension ? ` (.${form.extension})` : ''}
                    </a>
                  ))}
                </div>
              ) : null}
              <List title="Incluso nella quota" items={membership.included} />
              <List title="A pagamento" items={membership.paidExtras} />
            </aside>
          </div>
        </>
      ) : (
        <div className="panel mt-6 max-w-160">
          <p className="mt-0">Per quote e modalità di iscrizione contattaci.</p>
          <ContactLinks settings={settings} />
        </div>
      )}
    </section>
  )
}
