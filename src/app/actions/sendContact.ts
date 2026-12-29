'use server'

import { contactHtml, parseContact, type ContactResult } from '@/lib/contact'

const FAILED = 'Il messaggio non è partito. Riprova tra poco oppure scrivici via email.'

export async function sendContact(_previous: ContactResult, form: FormData): Promise<ContactResult> {
  // Hidden field: only bots fill it in.
  if (form.get('website')) return { status: 'sent' }
  const { values, error } = parseContact(form)
  if (error) return { status: 'error', error, values }

  const key = process.env.RESEND_API_KEY
  const to = process.env.RESEND_MAIL_TO?.split(';').filter(Boolean)
  if (!key || !to?.length) {
    console.error('Contact form: RESEND_API_KEY or RESEND_MAIL_TO is missing')
    return { status: 'error', error: FAILED, values }
  }
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'richiestatriathlonaltotevere@resend.dev',
        to,
        reply_to: values.email,
        subject: 'Richiesta Contatto Triathlon Altotevere',
        html: contactHtml(values),
      }),
    })
    if (!response.ok) throw new Error(`Resend: HTTP ${response.status}`)
    return { status: 'sent' }
  } catch (e) {
    console.error('Contact form:', e instanceof Error ? e.message : e)
    return { status: 'error', error: FAILED, values }
  }
}
