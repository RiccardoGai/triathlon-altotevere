import { DocumentPage, metadataFor } from '@/components/DocumentPage'

export const revalidate = 300

export const generateMetadata = () => metadataFor('home')

export default function Home() {
  return <DocumentPage address="home" />
}
