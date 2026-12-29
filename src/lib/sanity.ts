import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId } from '@/sanity/env'

const isProduction = process.env.NODE_ENV === 'production'

/** Read-only client. The dataset is public: no token here. In development the CDN is skipped, so edits show at once. */
export const client = createClient({ projectId, dataset, apiVersion, useCdn: isProduction, perspective: 'published' })

/** How often (seconds) the site re-reads content. */
const REVALIDATE_SECONDS = isProduction ? 300 : 0

/** Errors are not hidden: when Sanity is down, Next.js keeps serving the last good page. */
export function fetchSanity<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  return client.fetch<T>(query, params, { next: { revalidate: REVALIDATE_SECONDS } })
}
