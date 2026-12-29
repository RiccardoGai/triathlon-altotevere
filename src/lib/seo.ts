import type { Metadata } from 'next'
import { pathOf } from './links'
import type { NewsPost, Page } from './queries'

export const siteUrl = 'https://www.triathlonaltotevere.it'
export const clubName = 'Triathlon Altotevere'

export function documentMetadata(doc: Page | NewsPost): Metadata {
  const url = siteUrl + pathOf(doc.address)
  const title = doc.seoTitle || (doc.address === 'home' ? clubName : `${doc.title} · ${clubName}`)
  const description = doc.seoDescription || (doc._type === 'notizia' ? doc.summary : undefined)
  const images = [
    doc.shareImage ? `${doc.shareImage}?w=1200&h=630&fit=crop&auto=format` : `${siteUrl}/foto/squadra.jpg`,
  ]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: clubName,
      locale: 'it_IT',
      images,
      ...(doc._type === 'notizia'
        ? { type: 'article', publishedTime: doc.date, modifiedTime: doc.updatedAt }
        : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(date),
  )
