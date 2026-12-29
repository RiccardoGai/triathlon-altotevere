import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenuti')
    .items([
      S.listItem()
        .title('News')
        .schemaType('notizia')
        .child(
          S.documentTypeList('notizia')
            .title('News')
            .defaultOrdering([{ field: 'data', direction: 'desc' }]),
        ),
      S.listItem()
        .title('Pagine')
        .schemaType('pagina')
        .child(
          S.documentTypeList('pagina')
            .title('Pagine')
            .defaultOrdering([{ field: 'indirizzo.current', direction: 'asc' }]),
        ),
      S.divider(),
      S.listItem()
        .title('Impostazioni del sito')
        .child(S.document().schemaType('impostazioniSito').documentId('impostazioniSito')),
    ])
