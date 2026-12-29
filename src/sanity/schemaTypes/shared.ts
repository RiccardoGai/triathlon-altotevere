import { defineArrayMember, defineField } from 'sanity'

const altField = defineField({
  name: 'alt',
  title: 'Descrizione della foto',
  type: 'string',
  description: 'Una frase breve che dice cosa si vede. Serve a chi usa un lettore di schermo.',
})

export const photoField = (
  name: string,
  title: string,
  description = 'Il ritaglio cambia con lo schermo: con l’icona di ritaglio metti il cerchio sui volti, così restano sempre visibili.',
) => defineField({ name, title, description, type: 'image', options: { hotspot: true }, fields: [altField] })

export const pageReference = (name: string, title: string) =>
  defineField({ name, title, type: 'reference', to: [{ type: 'pagina' }, { type: 'notizia' }] })

/** Where a button goes. Exactly one destination is used, in this order: page, file, address. */
export const buttonFields = [
  defineField({ name: 'testo', title: 'Testo', type: 'string', validation: (r) => r.required() }),
  defineField({
    name: 'stile',
    title: 'Stile',
    type: 'string',
    initialValue: 'principale',
    options: {
      layout: 'radio',
      list: [
        { title: 'Principale (blu)', value: 'principale' },
        { title: 'Secondario (bordo)', value: 'secondario' },
      ],
    },
  }),
  pageReference('pagina', 'Pagina del sito'),
  defineField({
    name: 'file',
    title: 'File da scaricare',
    type: 'file',
    description: 'Usato solo se non scegli una pagina.',
  }),
  defineField({
    name: 'link',
    title: 'Indirizzo esterno',
    type: 'url',
    description: 'Usato solo se non scegli una pagina o un file.',
    validation: (r) => r.uri({ scheme: ['http', 'https', 'mailto', 'tel'] }),
  }),
]

/** Rich text with headings, lists, links, photos, buttons and dividers. */
export const richTextField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        styles: [
          { title: 'Testo', value: 'normal' },
          { title: 'Titolo', value: 'h2' },
          { title: 'Sottotitolo', value: 'h3' },
          { title: 'Titoletto', value: 'h4' },
          { title: 'Riquadro', value: 'blockquote' },
        ],
        lists: [
          { title: 'Elenco', value: 'bullet' },
          { title: 'Elenco numerato', value: 'number' },
        ],
        marks: {
          decorators: [
            { title: 'Grassetto', value: 'strong' },
            { title: 'Corsivo', value: 'em' },
          ],
          annotations: [
            {
              name: 'link',
              type: 'object',
              title: 'Link',
              fields: [
                defineField({
                  name: 'href',
                  type: 'url',
                  title: 'Indirizzo',
                  validation: (r) => r.uri({ scheme: ['http', 'https', 'mailto', 'tel'] }),
                }),
              ],
            },
          ],
        },
      }),
      defineArrayMember({
        type: 'image',
        title: 'Foto',
        options: { hotspot: true },
        fields: [altField, defineField({ name: 'didascalia', title: 'Didascalia', type: 'string' })],
      }),
      defineArrayMember({ type: 'object', name: 'pulsante', title: 'Pulsante', fields: buttonFields }),
      defineArrayMember({
        type: 'object',
        name: 'separatore',
        title: 'Linea di separazione',
        fields: [defineField({ name: 'stile', type: 'string', hidden: true, initialValue: 'linea' })],
        preview: { prepare: () => ({ title: '———' }) },
      }),
    ],
  })

export const seoField = defineField({
  name: 'seo',
  title: 'Google e condivisioni',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'titolo',
      title: 'Titolo',
      type: 'string',
      description: 'Se vuoto si usa il titolo della pagina.',
    }),
    defineField({
      name: 'descrizione',
      title: 'Descrizione',
      type: 'text',
      rows: 3,
      description: 'Una o due frasi, circa 150 caratteri.',
    }),
  ],
})
