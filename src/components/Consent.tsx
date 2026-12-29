import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Script from 'next/script'

const configuration = {
  siteId: 3768958,
  cookiePolicyId: 12131529,
  lang: 'it',
  perPurposeConsent: true,
  floatingPreferencesButtonDisplay: 'bottom-left',
  banner: {
    position: 'float-bottom-center',
    acceptButtonDisplay: true,
    rejectButtonDisplay: true,
    customizeButtonDisplay: true,
    closeButtonDisplay: false,
    acceptButtonColor: '#004dbf',
    acceptButtonCaptionColor: '#ffffff',
    backgroundColor: '#ffffff',
    textColor: '#394657',
  },
}

/** Iubenda cookie banner and Vercel statistics, as on the previous website. Only on the published site. */
export function Consent() {
  if (process.env.VERCEL_ENV !== 'production') return null
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window._iub = window._iub || []; window._iub.csConfiguration = ${JSON.stringify(configuration)};`,
        }}
      />
      <Script src="https://cdn.iubenda.com/cs/iubenda_cs.js" strategy="afterInteractive" />
      <Analytics />
      <SpeedInsights />
    </>
  )
}
