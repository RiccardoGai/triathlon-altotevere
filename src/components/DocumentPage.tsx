import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pathOf } from '@/lib/links'
import { getDocument, type NewsPost } from '@/lib/queries'
import { documentMetadata, formatDate, siteUrl } from '@/lib/seo'
import { PageHero } from './PageHero'
import { RichText } from './RichText'
import { Opening, Sections } from './Sections'

export async function metadataFor(address: string): Promise<Metadata> {
  const doc = await getDocument(address)
  return doc ? documentMetadata(doc) : { title: 'Pagina non trovata' }
}

function News({ post }: { post: NewsPost }) {
  const url = encodeURIComponent(siteUrl + pathOf(post.address))
  const share = [
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    ['WhatsApp', `https://wa.me/?text=${encodeURIComponent(post.title)}%20${url}`],
    ['X', `https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(post.title)}`],
  ]
  return (
    <>
      <PageHero
        title={post.title}
        label={formatDate(post.date)}
        photo={post.photo}
        breadcrumbs={[
          { href: '/', label: 'Home' },
          { href: '/news', label: 'News' },
        ]}
      />
      <article className="wrap section">
        <div className="mx-auto max-w-190">
          {post.summary ? <p className="lead mb-8">{post.summary}</p> : null}
          <div className="rich-text">
            <RichText value={post.body} />
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <span className="eyebrow mr-2">Condividi</span>
            {share.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="button button--outline px-5"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </article>
    </>
  )
}

/** Any page or news of the site, by address. */
export async function DocumentPage({ address }: { address: string }) {
  const doc = await getDocument(address)
  if (!doc) notFound()
  if (doc._type === 'notizia') return <News post={doc} />

  const [first, ...rest] = doc.sections
  if (first?._type === 'sezioneApertura')
    return (
      <>
        <Opening section={first} title={doc.title} isHome={address === 'home'} />
        <Sections sections={rest} />
      </>
    )
  return (
    <>
      <PageHero title={doc.title} breadcrumbs={[{ href: '/', label: 'Home' }, { label: doc.title }]} />
      <Sections sections={doc.sections} />
    </>
  )
}
