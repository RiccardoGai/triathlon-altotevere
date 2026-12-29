'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import type { MenuItem } from '@/lib/links'

const contains = (item: MenuItem, path: string): boolean =>
  item.href === path ||
  (item.href !== undefined && item.href !== '/' && path.startsWith(`${item.href}/`)) ||
  item.children.some((child) => contains(child, path))

function Links({ items, path, className }: { items: MenuItem[]; path: string; className: string }) {
  return items.map((item) =>
    item.href ? (
      <Link
        key={item.label}
        href={item.href}
        aria-current={item.href === path ? 'page' : undefined}
        className={className}
      >
        {item.label}
      </Link>
    ) : (
      <div
        key={item.label}
        role="group"
        aria-label={item.label}
        className="mb-2 border-b border-line pb-2 last:mb-0 last:border-0 last:pb-0"
      >
        <span className="eyebrow block px-5 pt-4 pb-1">{item.label}</span>
        <Links items={item.children} path={path} className={className} />
      </div>
    ),
  )
}

const row =
  'flex min-h-11 items-center px-5 py-1.5 leading-snug text-[15px] font-medium text-blue-900 hover:bg-blue-50 aria-[current=page]:text-action'

export function Menu({ items }: { items: MenuItem[] }) {
  const path = usePathname()
  const root = useRef<HTMLDivElement>(null)

  // Open menus close with a click outside or with Esc.
  useEffect(() => {
    const close = (event: Event) => {
      const open = root.current?.querySelectorAll<HTMLDetailsElement>('details[open]') ?? []
      const escape = event instanceof KeyboardEvent && event.key === 'Escape'
      for (const details of open) {
        if (escape) {
          if (details.contains(document.activeElement)) details.querySelector('summary')?.focus()
          details.open = false
        } else if (event.type === 'click' && !details.contains(event.target as Node)) details.open = false
      }
    }
    document.addEventListener('click', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', close)
    }
  }, [])

  return (
    <div ref={root} key={path}>
      <nav aria-label="Principale" className="hidden items-center gap-5 xl:gap-6 menu:flex">
        {items.map((item) =>
          item.href ? (
            <Link
              key={item.label}
              href={item.href}
              aria-current={contains(item, path) ? 'page' : undefined}
              className={item.featured ? 'button button--solid order-last min-h-11 px-5' : 'nav-link'}
            >
              {item.label}
            </Link>
          ) : (
            <details key={item.label} className="group relative">
              <summary
                data-active={contains(item, path)}
                className="nav-link cursor-pointer list-none gap-1.5 [&::-webkit-details-marker]:hidden"
              >
                {item.label}
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                  className="group-open:rotate-180"
                >
                  <path d="m2 4 4 4 4-4" />
                </svg>
              </summary>
              <div className="absolute top-full left-0 z-40 min-w-75 rounded-b-box border border-t-0 border-line bg-white py-2">
                <Links items={item.children} path={path} className={row} />
              </div>
            </details>
          ),
        )}
      </nav>
      <details className="menu:hidden">
        <summary
          aria-label="Menu"
          className="flex size-11 cursor-pointer list-none items-center justify-center text-blue-900 [&::-webkit-details-marker]:hidden"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </summary>
        <nav
          aria-label="Menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-80px)] overflow-y-auto border-b border-line bg-white pt-2 pb-6"
        >
          <Links items={items} path={path} className={row} />
        </nav>
      </details>
    </div>
  )
}
