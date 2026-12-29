import assert from 'node:assert/strict'
import { test } from 'node:test'
import { contactHtml, parseContact } from './contact.ts'
import { buttonHref, pathOf, toMenu } from './links.ts'
import { fetchMembership, toMembership } from './membership.ts'

const form = (values) => {
  const f = new FormData()
  for (const [k, v] of Object.entries(values)) f.set(k, v)
  return f
}

test('menu skips deleted pages and empty groups', () => {
  const menu = toMenu([
    {
      testo: 'Gara',
      voci: [
        { testo: 'Info', indirizzo: 'gara/info' },
        { testo: 'Persa', indirizzo: null },
      ],
    },
    { testo: 'Vuoto', voci: [{ testo: 'Persa' }] },
    { testo: 'Persa', indirizzo: null },
    { testo: 'Home', indirizzo: 'home' },
  ])
  assert.deepEqual(
    menu.map((m) => m.label),
    ['Gara', 'Home'],
  )
  assert.deepEqual(
    menu[0].children.map((m) => m.href),
    ['/gara/info'],
  )
  assert.equal(menu[1].href, '/')
  assert.deepEqual(toMenu(null), [])
})

test('button destination: page, file, link, nothing', () => {
  assert.equal(pathOf('news/2025/x'), '/news/2025/x')
  assert.equal(buttonHref({ pagina: 'contatti', file: 'f', link: 'l' }), '/contatti')
  assert.equal(buttonHref({ file: 'f', link: 'l' }), 'f')
  assert.equal(buttonHref({ testo: 'x' }), null)
})

test('membership prices come from the data', async () => {
  const prices = [60, 90, 140].map((price, i) => ({ name: `q${i}`, price }))
  const ok = async () => new Response(JSON.stringify({ result: { prices, included: null } }))
  const membership = await fetchMembership(ok, false)
  assert.deepEqual(
    membership.prices.map((p) => p.price),
    [60, 90, 140],
  )
  assert.deepEqual(membership.included, [])
})

test('membership: no prices without data', async () => {
  assert.equal(toMembership(null), null)
  assert.equal(toMembership({ prices: [{ name: 'x', price: null }] }), null)
  const down = async () => new Response('', { status: 500 })
  assert.equal(await fetchMembership(down, false), null)
  await assert.rejects(fetchMembership(down, true), /HTTP 500/)
})

test('contact form: required fields', () => {
  assert.match(parseContact(form({})).error, /nome/)
  assert.match(parseContact(form({ name: 'A', email: 'a@b' })).error, /email/)
  assert.match(parseContact(form({ name: 'A', email: 'a@b.it', message: '  ' })).error, /messaggio/)
  assert.equal(parseContact(form({ name: 'A', email: 'a@b.it', message: 'Ciao' })).error, undefined)
})

test('contact form: HTML is escaped', () => {
  const html = contactHtml({ name: '<b>x</b>', email: 'a@b.it', message: '<script>1</script>\nriga' })
  assert.doesNotMatch(html, /<script|<b>/)
  assert.match(html, /<br>riga/)
})
