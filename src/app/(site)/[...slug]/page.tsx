import { DocumentPage, metadataFor } from '@/components/DocumentPage'
import { getAddresses } from '@/lib/queries'

export const revalidate = 300

type Props = { params: Promise<{ slug: string[] }> }

const addressOf = async ({ params }: Props) => (await params).slug.map(decodeURIComponent).join('/')

export async function generateStaticParams() {
  const all = await getAddresses()
  return all.filter(({ address }) => address !== 'home').map(({ address }) => ({ slug: address.split('/') }))
}

export async function generateMetadata(props: Props) {
  return metadataFor(await addressOf(props))
}

export default async function Page(props: Props) {
  return <DocumentPage address={await addressOf(props)} />
}
