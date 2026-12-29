'use client'

import { useActionState } from 'react'
import { sendContact } from '@/app/actions/sendContact'

const field =
  'w-full rounded-[3px] border-2 border-gray-300 bg-white px-4 py-3 font-[inherit] text-[16px] text-body focus:border-action'

export function ContactForm() {
  const [result, action, pending] = useActionState(sendContact, { status: 'idle' })
  if (result.status === 'sent')
    return (
      <p role="status" className="lead mt-5">
        Messaggio inviato. Ti rispondiamo appena possibile.
      </p>
    )
  return (
    <form action={action} className="mt-5 grid gap-4">
      <label>
        <span className="field-label">Nome</span>
        <input
          name="name"
          required
          maxLength={120}
          autoComplete="name"
          defaultValue={result.values?.name}
          className={field}
        />
      </label>
      <label>
        <span className="field-label">Email</span>
        <input
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          defaultValue={result.values?.email}
          className={field}
        />
      </label>
      <label>
        <span className="field-label">Messaggio</span>
        <textarea
          name="message"
          required
          maxLength={5000}
          rows={6}
          defaultValue={result.values?.message}
          className={field}
        />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {result.error ? (
        <p role="alert" className="m-0 font-semibold text-error">
          {result.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="button button--solid justify-self-start">
        {pending ? 'Invio in corso…' : 'Invia'}
      </button>
    </form>
  )
}
