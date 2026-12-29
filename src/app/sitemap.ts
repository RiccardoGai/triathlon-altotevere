import type { MetadataRoute } from 'next'
import { pathOf } from '@/lib/links'
import { getAddresses } from '@/lib/queries'
import { siteUrl } from '@/lib/seo'

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return (await getAddresses()).map((d) => ({ url: siteUrl + pathOf(d.address), lastModified: d.updatedAt }))
}
