import { defineArrayMember, defineField, defineType } from 'sanity'
import { buttonFields, photoField, richTextField } from './shared'

/** Studio preview: section type, then a title chosen by the editor. */
const preview = (kind: string, title: string) => ({
  select: { title },
  prepare: ({ title: value }: { title?: string }) => ({ title: value || kind, subtitle: kind }),
})
const title = defineField({ name: 'titolo', title: 'Titolo', type: 'string' })
const subtitle = defineField({ name: 'sottotitolo', title: 'Sottotitolo', type: 'text', rows: 2 })

const opening = defineType({
  name: 'sezioneApertura',
  title: 'Apertura',
  type: 'object',
  description: 'Va messa per prima. Con un video diventa l’apertura grande della gara.',
  fields: [
    defineField({ name: 'occhiello', title: 'Riga sopra il titolo', type: 'string' }),
    title,
    richTextField('testo', 'Testo'),
    defineField({
      name: 'pulsanti',
      title: 'Pulsanti',
      type: 'array',
      of: [defineArrayMember({ type: 'object', name: 'pulsante', title: 'Pulsante', fields: buttonFields })],
    }),
    photoField('foto', 'Foto', 'Se c’è anche il video, è l’immagine mostrata mentre si carica.'),
    defineField({ name: 'video', title: 'Video', type: 'file', options: { accept: 'video/*' } }),
  ],
  preview: preview('Apertura', 'titolo'),
})

const text = defineType({
  name: 'sezioneTesto',
  title: 'Testo',
  type: 'object',
  fields: [
    defineField({ name: 'nome', title: 'Nome', type: 'string', description: 'Solo per ritrovarla nel pannello.' }),
    richTextField('testo', 'Testo'),
  ],
  preview: preview('Testo', 'nome'),
})

const image = defineType({
  name: 'sezioneImmagine',
  title: 'Foto',
  type: 'object',
  fields: [photoField('foto', 'Foto')],
  preview: { select: { media: 'foto' }, prepare: ({ media }) => ({ title: 'Foto', media }) },
})

const video = defineType({
  name: 'sezioneVideo',
  title: 'Video',
  type: 'object',
  fields: [
    defineField({ name: 'nome', title: 'Descrizione', type: 'string' }),
    defineField({ name: 'video', title: 'Video', type: 'file', options: { accept: 'video/*' } }),
    defineField({
      name: 'automatico',
      title: 'Parte da solo, senza audio e a ripetizione',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: preview('Video', 'nome'),
})

const gallery = defineType({
  name: 'sezioneGalleria',
  title: 'Galleria foto',
  type: 'object',
  fields: [
    title,
    subtitle,
    defineField({
      name: 'foto',
      title: 'Foto',
      type: 'array',
      options: { layout: 'grid' },
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [defineField({ name: 'alt', title: 'Descrizione della foto', type: 'string' })],
        }),
      ],
    }),
  ],
  preview: preview('Galleria foto', 'titolo'),
})

const sponsors = defineType({
  name: 'sezioneSponsor',
  title: 'Sponsor',
  type: 'object',
  fields: [
    defineField({ name: 'titolo', title: 'Titolo o ringraziamento', type: 'text', rows: 2 }),
    defineField({
      name: 'sponsor',
      title: 'Sponsor',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'sponsor',
          fields: [
            defineField({ name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'logo', title: 'Logo', type: 'image' }),
            defineField({ name: 'link', title: 'Sito', type: 'url' }),
          ],
          preview: { select: { title: 'nome', media: 'logo' } },
        }),
      ],
    }),
  ],
  preview: preview('Sponsor', 'titolo'),
})

const people = defineType({
  name: 'sezionePersone',
  title: 'Persone',
  type: 'object',
  fields: [
    title,
    defineField({
      name: 'persone',
      title: 'Persone',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'persona',
          fields: [
            defineField({ name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'ruolo', title: 'Ruolo', type: 'string' }),
            defineField({ name: 'descrizione', title: 'Descrizione', type: 'text', rows: 5 }),
            photoField('foto', 'Foto'),
            defineField({ name: 'sito', title: 'Sito', type: 'url' }),
            defineField({ name: 'instagram', title: 'Instagram', type: 'url' }),
            defineField({ name: 'facebook', title: 'Facebook', type: 'url' }),
          ],
          preview: { select: { title: 'nome', subtitle: 'ruolo', media: 'foto' } },
        }),
      ],
    }),
  ],
  preview: preview('Persone', 'titolo'),
})

const contacts = defineType({
  name: 'sezioneContatti',
  title: 'Contatti',
  type: 'object',
  description: 'Mostra indirizzo, telefono ed email delle Impostazioni del sito.',
  fields: [defineField({ ...title, initialValue: 'Contatti' })],
  preview: preview('Contatti', 'titolo'),
})

const contactForm = defineType({
  name: 'sezioneModuloContatti',
  title: 'Modulo contatti',
  type: 'object',
  fields: [defineField({ ...title, initialValue: 'Contattaci' }), subtitle],
  preview: preview('Modulo contatti', 'titolo'),
})

const documents = defineType({
  name: 'sezionePdf',
  title: 'PDF',
  type: 'object',
  description: 'Starting list, risultati, regolamenti.',
  fields: [
    title,
    defineField({
      name: 'documenti',
      title: 'Documenti',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'documento',
          fields: [
            defineField({ name: 'titolo', title: 'Titolo', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'file', title: 'File', type: 'file', options: { accept: 'application/pdf' } }),
          ],
          preview: { select: { title: 'titolo' } },
        }),
      ],
    }),
  ],
  preview: preview('PDF', 'titolo'),
})

const membership = defineType({
  name: 'sezioneQuote',
  title: 'Quote di tesseramento',
  type: 'object',
  description:
    'Prezzi, istruzioni e moduli arrivano dal sito dell’Atletica Avis. Si modificano lì, in "Tesseramento". Qui si aggiungono solo le quote del triathlon che lì non ci sono.',
  fields: [
    title,
    subtitle,
    defineField({
      name: 'quoteAggiuntive',
      title: 'Quote solo del triathlon',
      type: 'array',
      description: 'Compaiono dopo le quote dell’atletica. Non ripetere qui quelle che ci sono già.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'quotaAggiuntiva',
          title: 'Quota',
          fields: [
            defineField({ name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'prezzo',
              title: 'Prezzo in euro',
              type: 'number',
              validation: (r) => r.required().min(0),
            }),
            defineField({ name: 'nota', title: 'Nota', type: 'string' }),
          ],
          preview: {
            select: { title: 'nome', price: 'prezzo' },
            prepare: ({ title, price }) => ({ title: `${title ?? 'Quota'} · ${price ?? 0} €` }),
          },
        }),
      ],
    }),
    richTextField('avviso', 'Riquadro sotto le quote'),
  ],
  preview: preview('Quote di tesseramento', 'titolo'),
})

const latestNews = defineType({
  name: 'sezioneNewsInEvidenza',
  title: 'Ultime news',
  type: 'object',
  fields: [
    title,
    defineField({
      name: 'numero',
      title: 'Quante news',
      type: 'number',
      initialValue: 3,
      validation: (r) => r.required().integer().min(1).max(12),
    }),
    defineField({
      name: 'inPrimoPiano',
      title: 'News da mettere per prime',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'notizia' }] }],
    }),
  ],
  preview: preview('Ultime news', 'titolo'),
})

const newsList = defineType({
  name: 'sezioneElencoNews',
  title: 'Elenco di tutte le news',
  type: 'object',
  fields: [title],
  preview: preview('Elenco di tutte le news', 'titolo'),
})

/** Sections that can also go inside a grid column. */
const columnSections = [text, image, video, membership, contactForm, gallery, sponsors, people, contacts]

const grid = defineType({
  name: 'sezioneGriglia',
  title: 'Colonne',
  type: 'object',
  fields: [
    defineField({ name: 'nome', title: 'Nome', type: 'string', description: 'Solo per ritrovarla nel pannello.' }),
    defineField({
      name: 'colonne',
      title: 'Colonne',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'colonna',
          fields: [
            defineField({ name: 'nome', title: 'Nome', type: 'string' }),
            defineField({
              name: 'larghezza',
              title: 'Larghezza',
              type: 'number',
              initialValue: 50,
              options: { list: [25, 50, 75, 100].map((value) => ({ title: `${value}%`, value })) },
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'contenuto',
              title: 'Contenuto',
              type: 'array',
              of: columnSections.map(({ name }) => defineArrayMember({ type: name })),
            }),
          ],
          preview: {
            select: { title: 'nome', width: 'larghezza' },
            prepare: ({ title, width }) => ({ title: title || 'Colonna', subtitle: `${width ?? 50}%` }),
          },
        }),
      ],
    }),
  ],
  preview: preview('Colonne', 'nome'),
})

export const sectionTypes = [opening, ...columnSections, grid, latestNews, newsList, documents]
