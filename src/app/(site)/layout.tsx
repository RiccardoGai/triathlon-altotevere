import { Consent } from '@/components/Consent'
import { SiteShell } from '@/components/SiteShell'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteShell>{children}</SiteShell>
      <Consent />
    </>
  )
}
