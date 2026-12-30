import { cache } from 'react'
import { toMenu, type MenuItem, type RawButton } from './links'
import { fetchSanity } from './sanity'

export type SanityImage = {
  asset?: { _ref: string }
  alt?: string
  caption?: string
  hotspot?: { x: number; y: number }
  crop?: { top: number; bottom: number; left: number; right: number }
}
export type RichTextValue = ({ _type: string; _key: string } & Record<string, unknown>)[]

type Base<T extends string> = { _type: T; _key: string; titolo?: string }
export type Section =
  | (Base<'sezioneApertura'> & {
      occhiello?: string
      testo?: RichTextValue
      pulsanti?: RawButton[]
      foto?: SanityImage
      videoUrl?: string
    })
  | (Base<'sezioneTesto'> & { testo?: RichTextValue })
  | (Base<'sezioneImmagine'> & { foto?: SanityImage })
  | (Base<'sezioneVideo'> & { nome?: string; videoUrl?: string; automatico?: boolean })
  | (Base<'sezioneGalleria'> & { sottotitolo?: string; foto?: SanityImage[] })
  | (Base<'sezioneSponsor'> & { sponsor?: { _key: string; nome: string; logo?: SanityImage; link?: string }[] })
  | (Base<'sezionePersone'> & { persone?: Person[] })
  | Base<'sezioneContatti'>
  | (Base<'sezioneModuloContatti'> & { sottotitolo?: string })
  | (Base<'sezionePdf'> & { documenti?: { _key: string; titolo: string; url?: string; size?: number }[] })
  | (Base<'sezioneQuote'> & {
      sottotitolo?: string
      quoteAggiuntive?: { name: string; price: number; note?: string }[]
      avviso?: RichTextValue
    })
  | (Base<'sezioneNewsInEvidenza'> & { numero?: number; inPrimoPiano?: (NewsSummary | null)[] })
  | Base<'sezioneElencoNews'>
  | (Base<'sezioneGriglia'> & { colonne?: { _key: string; larghezza?: number; contenuto?: Section[] }[] })

export type Person = {
  _key: string
  nome: string
  ruolo?: string
  descrizione?: string
  foto?: SanityImage
  sito?: string
  instagram?: string
  facebook?: string
}
export type NewsSummary = {
  _id: string
  title: string
  address: string
  date: string
  summary?: string
  photo?: SanityImage
}
type Common = { title: string; address: string; seoTitle?: string; seoDescription?: string; shareImage?: string }
export type Page = Common & { _type: 'pagina'; sections: Section[] }
export type NewsPost = Common & {
  _type: 'notizia'
  date: string
  summary?: string
  photo?: SanityImage
  body?: RichTextValue
  updatedAt: string
}
export type Settings = {
  logo?: SanityImage
  menu: MenuItem[]
  place?: string
  phone?: string
  email?: string
  facebook?: string
  instagram?: string
  privacy?: string
  cookie?: string
}

const button = `_key, _type, testo, stile, link, "pagina": pagina->indirizzo.current, "file": file.asset->url`
const richText = `[]{..., _type == "image" => {"caption": didascalia}, _type == "pulsante" => {${button}}}`
const news = `_id, "title": titolo, "address": indirizzo.current, "date": data, "summary": riassunto, "photo": foto`
const section = `
  ...,
  _type in ["sezioneApertura", "sezioneTesto"] => {"testo": testo${richText}},
  _type == "sezioneApertura" => {"pulsanti": pulsanti[]{${button}}},
  _type in ["sezioneApertura", "sezioneVideo"] => {"videoUrl": video.asset->url},
  _type == "sezioneQuote" => {
    "quoteAggiuntive": quoteAggiuntive[defined(nome) && defined(prezzo)]{"name": nome, "price": prezzo, "note": nota},
    "avviso": avviso${richText}
  },
  _type == "sezionePdf" => {"documenti": documenti[]{_key, titolo, "url": file.asset->url, "size": file.asset->size}},
  _type == "sezioneNewsInEvidenza" => {"inPrimoPiano": inPrimoPiano[]->{${news}}}`

const documentQuery = `*[_type in ["pagina", "notizia"] && indirizzo.current == $address][0]{
  _type, "title": titolo, "address": indirizzo.current, "updatedAt": _updatedAt,
  "seoTitle": seo.titolo, "seoDescription": seo.descrizione,
  "shareImage": coalesce(foto, sezioni[_type == "sezioneApertura"][0].foto).asset->url,
  _type == "notizia" => {"date": data, "summary": riassunto, "photo": foto, "body": corpo${richText}},
  _type == "pagina" => {"sections": coalesce(sezioni[]{${section},
    _type == "sezioneGriglia" => {"colonne": colonne[]{_key, larghezza, "contenuto": contenuto[]{${section}}}}
  }, [])}
}`

export const getDocument = cache((address: string) => fetchSanity<Page | NewsPost | null>(documentQuery, { address }))

export const getAddresses = () =>
  fetchSanity<{ address: string; updatedAt: string }[]>(
    `*[_type in ["pagina", "notizia"] && defined(indirizzo.current)] | order(indirizzo.current asc){"address": indirizzo.current, "updatedAt": _updatedAt}`,
  )

export const getNews = (limit = 500) =>
  fetchSanity<NewsSummary[]>(`*[_type == "notizia"] | order(data desc, titolo asc)[0...$limit]{${news}}`, { limit })

export const getSettings = cache(async (): Promise<Settings> => {
  const item = `testo, evidenza, "indirizzo": pagina->indirizzo.current`
  const raw = await fetchSanity<(Omit<Settings, 'menu'> & { menu: Parameters<typeof toMenu>[0] }) | null>(
    `*[_id == "impostazioniSito"][0]{
      logo, "place": luogo, "phone": telefono, email, facebook, instagram, privacy, cookie,
      "menu": menu[]{${item}, "voci": voci[]{${item}, "voci": voci[]{${item}}}}
    }`,
  )
  return { ...raw, menu: toMenu(raw?.menu) }
})
