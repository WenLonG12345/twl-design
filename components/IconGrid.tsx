'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Dictionary } from '@/lib/dictionaries'
import { fmt, type Locale } from '@/lib/i18n'
import CopyButton from './CopyButton'

/** `terms` holds the slug, names and tags in every locale, so either language finds the icon. */
type Item = { slug: string; name: string; svg: string; display: string; terms: string }

export default function IconGrid({ locale, items, dict }: { locale: Locale; items: Item[]; dict: Dictionary['icons'] }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = items.filter((i) => i.terms.includes(q))

  return (
    <>
      <div className="filters">
        <div className="filters__inner filters__row">
          <input
            type="search"
            className="iconsearch"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.search.placeholder}
            aria-label={dict.search.label}
          />
          <p className="filters__count" aria-live="polite">
            {fmt(dict.search.results, shown.length)}
          </p>
        </div>
      </div>

      <section className="band" aria-label={dict.search.label}>
        {shown.length === 0 && <p className="empty">{dict.search.empty}</p>}
        <ul className="icongrid">
          {shown.map((i) => (
            <li key={i.slug} className="iconcard">
              {/* Our own static markup from icons/index.ts, not user input. */}
              <span className="iconcard__glyph draw" aria-hidden="true" dangerouslySetInnerHTML={{ __html: i.display }} />
              <Link className="iconcard__name" href={`/${locale}/icons/${i.slug}`}>
                {i.name}
              </Link>
              <span className="iconcard__actions">
                <CopyButton text={i.svg} labels={dict.copy} variant="ghost" />
                <a
                  className="link"
                  href={`/icons/${i.slug}.svg`}
                  download={`${i.slug}.svg`}
                  aria-label={`${dict.download} ${i.slug}.svg`}
                >
                  {dict.download}
                </a>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
