import type { Settings } from '@/lib/queries'

/** Address, phone and email from the site settings. */
export function ContactLinks({ settings }: { settings: Settings }) {
  const { place, phone, email } = settings
  const rows = [
    place && {
      label: 'Dove siamo',
      text: place,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`,
    },
    phone && { label: 'Telefono', text: phone, href: `tel:${phone.replace(/\s/g, '')}` },
    email && { label: 'Email', text: email, href: `mailto:${email}` },
  ].filter((row) => !!row)
  return (
    <dl className="m-0 grid gap-4">
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="eyebrow">{row.label}</dt>
          <dd className="m-0 mt-1 text-[17px] wrap-anywhere">
            <a href={row.href} className="text-action underline hover:no-underline">
              {row.text}
            </a>
          </dd>
        </div>
      ))}
    </dl>
  )
}
