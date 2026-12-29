import Link from 'next/link'
import { PageHero } from './PageHero'

export function MissingPage() {
  return (
    <>
      <PageHero title="Pagina non trovata" label="Errore 404" breadcrumbs={[]} />
      <div className="wrap section">
        <p className="lead max-w-160">Il link potrebbe essere vecchio o l’indirizzo incompleto.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="button button--solid">
            Torna alla home
          </Link>
          <Link href="/news" className="button button--outline">
            Leggi le news
          </Link>
        </div>
      </div>
    </>
  )
}
