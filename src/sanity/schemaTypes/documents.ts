import { defineArrayMember, defineField, defineType } from 'sanity'
import { sectionTypes } from './sections'
import { pageReference, photoField, richTextField, seoField } from './shared'

const clean = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9/]+/g, '-')
    .replace(/^[-/]+|[-/]+$/g, '')

/** Full path of the page, without the leading slash. */
const addressField = (prefix?: (doc: Record<string, unknown>) => string) =>
  defineField({
    name: 'indirizzo',
    title: 'Indirizzo',
    type: 'slug',
    description: 'La parte dopo triathlonaltotevere.it/. Se la cambi, i vecchi link smettono di funzionare.',
    options: {
      source: (doc) => `${prefix?.(doc) ?? ''}${String(doc.titolo ?? '')}`,
      slugify: clean,
    },
    validation: (r) =>
      r.required().custom((slug) => {
        const value = slug?.current ?? ''
        if (value !== clean(value)) return 'Usa solo lettere minuscole, numeri, trattini e barre.'
        return /^(studio|api|styleguide)(\/|$)/.test(value) ? 'Questo indirizzo è riservato.' : true
      }),
  })

export const pageType = defineType({
  name: 'pagina',
  title: 'Pagina',
  type: 'document',
  fields: [
    defineField({ name: 'titolo', title: 'Titolo', type: 'string', validation: (r) => r.required() }),
    addressField(),
    defineField({
      name: 'sezioni',
      title: 'Sezioni',
      type: 'array',
      description: 'Trascinale per cambiarne l’ordine.',
      of: sectionTypes.map(({ name }) => defineArrayMember({ type: name })),
    }),
    seoField,
  ],
  preview: {
    select: { title: 'titolo', address: 'indirizzo.current' },
    prepare: ({ title, address }) => ({ title, subtitle: `/${address === 'home' ? '' : (address ?? '')}` }),
  },
})

export const newsType = defineType({
  name: 'notizia',
  title: 'News',
  type: 'document',
  fields: [
    defineField({ name: 'titolo', title: 'Titolo', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'data',
      title: 'Data',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (r) => r.required(),
    }),
    addressField((doc) => `news/${String(doc.data ?? new Date().toISOString()).slice(0, 4)}/`),
    defineField({
      name: 'riassunto',
      title: 'Riassunto',
      type: 'text',
      rows: 2,
      description: 'Compare negli elenchi delle news.',
      validation: (r) => r.required(),
    }),
    photoField('foto', 'Foto principale'),
    richTextField('corpo', 'Testo'),
    seoField,
  ],
  orderings: [{ title: 'Più recenti', name: 'dataDesc', by: [{ field: 'data', direction: 'desc' }] }],
  preview: { select: { title: 'titolo', subtitle: 'data', media: 'foto' } },
})

const menuItem = (level: 1 | 2 | 3): ReturnType<typeof defineArrayMember> =>
  defineArrayMember({
    type: 'object',
    name: `voce${level}`,
    title: 'Voce',
    fields: [
      defineField({ name: 'testo', title: 'Testo', type: 'string', validation: (r) => r.required() }),
      pageReference('pagina', 'Pagina'),
      ...(level === 1
        ? [
            defineField({
              name: 'evidenza',
              title: 'Mostra come pulsante',
              type: 'boolean',
              initialValue: false,
              description: 'Per una sola voce del menu.',
            }),
          ]
        : []),
      ...(level < 3
        ? [
            defineField({
              name: 'voci',
              title: 'Sottomenu',
              type: 'array',
              description: 'Con un sottomenu, la voce apre l’elenco e la sua pagina non si usa.',
              of: [menuItem((level + 1) as 2 | 3)],
            }),
          ]
        : []),
    ],
    preview: { select: { title: 'testo', subtitle: 'pagina.titolo' } },
  })

export const settingsType = defineType({
  name: 'impostazioniSito',
  title: 'Impostazioni del sito',
  type: 'document',
  fields: [
    defineField({ name: 'logo', title: 'Logo', type: 'image' }),
    defineField({ name: 'menu', title: 'Menu', type: 'array', of: [menuItem(1)] }),
    defineField({ name: 'luogo', title: 'Indirizzo', type: 'string' }),
    defineField({ name: 'telefono', title: 'Telefono', type: 'string' }),
    defineField({ name: 'email', title: 'Email', type: 'string', validation: (r) => r.email() }),
    defineField({ name: 'facebook', title: 'Facebook', type: 'url' }),
    defineField({ name: 'instagram', title: 'Instagram', type: 'url' }),
    defineField({ name: 'privacy', title: 'Link alla privacy policy', type: 'url' }),
    defineField({ name: 'cookie', title: 'Link alla cookie policy', type: 'url' }),
  ],
  preview: { prepare: () => ({ title: 'Impostazioni del sito' }) },
})
