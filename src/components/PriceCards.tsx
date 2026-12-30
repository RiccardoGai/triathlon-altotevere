export type Price = { name: string; price: number; note?: string; featured?: boolean }

const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

/** Membership prices. Same cards as the Atletica Avis Sansepolcro website. */
export function PriceCards({ prices }: { prices: Price[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {prices.map((p) => (
        <div key={p.name} className={`panel relative flex flex-col ${p.featured ? 'ring-2 ring-action' : ''}`}>
          {p.featured ? <span className="ribbon ribbon--night absolute -top-3 right-5">Offerta</span> : null}
          <span className="eyebrow">{p.name}</span>
          <span className={`display mt-2 text-[64px] leading-none ${p.featured ? 'text-action' : ''}`}>
            {euro.format(p.price)}
          </span>
          {p.note ? <p className="mt-3 mb-0 text-[15px] text-gray-600">{p.note}</p> : null}
        </div>
      ))}
    </div>
  )
}
