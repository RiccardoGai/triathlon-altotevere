/**
 * Membership prices, instructions and forms. The only source is the Atletica Avis Sansepolcro Studio
 * (public dataset): change them there and both websites follow. Never copy the values here.
 */
const QUERY = `*[_id == "tesseramento"][0]{
  "prices": quote[]{"name": nome, "price": prezzo, "note": nota, "featured": inEvidenza},
  "included": incluso, "paidExtras": aPagamento, "body": corpo,
  "forms": moduli[]{"title": titolo, "url": file.asset->url, "extension": file.asset->extension}
}`
const ENDPOINT = 'https://xmn0962y.apicdn.sanity.io/v2025-01-01/data/query/production'

export type Membership = {
  prices: { name: string; price: number; note?: string; featured?: boolean }[]
  included: string[]
  paidExtras: string[]
  body: ({ _type: string; _key: string } & Record<string, unknown>)[]
  forms: { title: string; url: string; extension?: string }[]
}

/** Null when there are no usable prices. */
export function toMembership(raw: unknown): Membership | null {
  const data = (raw ?? {}) as { [K in keyof Membership]?: Membership[K] | null }
  const prices = (data.prices ?? []).filter((p) => p?.name && typeof p.price === 'number')
  if (!prices.length) return null
  return {
    prices,
    included: data.included ?? [],
    paidExtras: data.paidExtras ?? [],
    body: data.body ?? [],
    forms: (data.forms ?? []).filter((f) => f?.title && f.url),
  }
}

/**
 * When the read fails while a published page is being refreshed, the error goes up: Next.js keeps the last
 * good page. During a build or in development there is no such page, so the caller shows the contacts.
 */
export async function fetchMembership(
  request: typeof fetch = fetch,
  keepLastPage = process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build',
): Promise<Membership | null> {
  try {
    const response = await request(`${ENDPOINT}?query=${encodeURIComponent(QUERY)}`, {
      next: { revalidate: 300 },
    } as RequestInit)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return toMembership((await response.json()).result)
  } catch (error) {
    if (keepLastPage) throw error
    console.error('Membership prices not available:', error instanceof Error ? error.message : error)
    return null
  }
}
