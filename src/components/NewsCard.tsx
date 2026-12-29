import Link from 'next/link'
import { pathOf } from '@/lib/links'
import type { NewsSummary } from '@/lib/queries'
import { formatDate } from '@/lib/seo'
import { SanityPhoto } from './SanityPhoto'

export function NewsCard({ news }: { news: NewsSummary }) {
  return (
    <Link href={pathOf(news.address)} className="news-card">
      <div className="news-card__photo">
        <SanityPhoto image={news.photo} alt="" sizes="(min-width: 860px) 400px, (min-width: 560px) 50vw, 100vw" />
      </div>
      <div className="news-card__body">
        <div className="news-card__date">{formatDate(news.date)}</div>
        <h3 className="display">{news.title}</h3>
        {news.summary ? <p className="news-card__summary">{news.summary}</p> : null}
      </div>
    </Link>
  )
}
