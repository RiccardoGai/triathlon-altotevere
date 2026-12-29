export type MenuItem = { label: string; href?: string; featured?: boolean; children: MenuItem[] }

type RawItem = { testo?: string | null; indirizzo?: string | null; evidenza?: boolean | null; voci?: RawItem[] | null }

/** Address stored in Sanity ("home", "news/2025/x") to a site path. */
export function pathOf(address: string): string {
  return address === 'home' ? '/' : `/${address}`
}

/** Skips the items whose page was deleted or unpublished, and the groups left empty. */
export function toMenu(items: RawItem[] | null | undefined): MenuItem[] {
  return (items ?? []).flatMap((item) => {
    const children = toMenu(item.voci)
    const href = children.length || !item.indirizzo ? undefined : pathOf(item.indirizzo)
    if (!item.testo || (!href && !children.length)) return []
    return [{ label: item.testo, href, featured: Boolean(item.evidenza), children }]
  })
}

export type RawButton = {
  _key: string
  testo: string
  stile?: string
  pagina?: string | null
  file?: string | null
  link?: string | null
}

/** Destination of a button: page, then file, then external address. */
export function buttonHref(button: RawButton): string | null {
  return button.pagina ? pathOf(button.pagina) : button.file || button.link || null
}

export const isExternal = (href: string) => /^https?:\/\//.test(href)
