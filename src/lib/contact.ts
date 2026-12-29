export type ContactMessage = { name: string; email: string; message: string }
export type ContactResult = { status: 'idle' | 'sent' | 'error'; error?: string; values?: ContactMessage }

export function parseContact(form: FormData): { values: ContactMessage; error?: string } {
  const read = (key: string, max: number) =>
    String(form.get(key) ?? '')
      .trim()
      .slice(0, max)
  const values = { name: read('name', 120), email: read('email', 200), message: read('message', 5000) }
  if (!values.name) return { values, error: 'Scrivi il tuo nome.' }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(values.email))
    return { values, error: 'Controlla l’indirizzo email: non sembra completo.' }
  if (!values.message) return { values, error: 'Scrivi il messaggio.' }
  return { values }
}

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export function contactHtml({ name, email, message }: ContactMessage): string {
  const lines = escapeHtml(message).replace(/\r?\n/g, '<br>')
  return `Nome: ${escapeHtml(name)}<br><br>Email: ${escapeHtml(email)}<br><br>Messaggio: ${lines}`
}
