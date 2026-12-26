'use client'

import Link from 'next/link'
import { useState } from 'react'
import { categories, type Category } from '@/icons'
import type { Dictionary } from '@/lib/dictionaries'
import { fmt, type Locale } from '@/lib/i18n'
import CopyButton from './CopyButton'

/** `terms` holds the slug, names and tags in every locale, so either language finds the icon. */
type Item = { slug: string; category: Category; name: string; svg: string; display: string; terms: string }

export default function IconGrid({ locale, items, dict }: { locale: Locale; items: Item[]; dict: Dictionary['icons'] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | ''>('')
  const q = query.trim().toLowerCase()
  const shown = items.filter((i) => (!category || i.category === category) && i.terms.includes(q))
  const groups = categories.map((c) => ({ c, list: shown.filter((i) => i.category === c) })).filter((g) => g.list.length)
  const count = (c: Category) => items.filter((i) => i.category === c).length

  return (
    <>
      <div className="filters">
        <div className="filters__inner">
          <div className="chips">
            {(['', ...categories] as const).map((c) => (
              <button key={c || 'all'} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c ? dict.category[c] : dict.all}
                <span className="chip__n">{c ? count(c) : items.length}</span>
              </button>
            ))}
          </div>
          <div className="filters__row">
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
      </div>

      {groups.length === 0 && <p className="band empty">{dict.search.empty}</p>}

      {groups.map(({ c, list }) => (
        <section key={c} className="band" aria-labelledby={`band-${c}`}>
          <h2 id={`band-${c}`} className="band__title">
            {dict.category[c]} <span className="band__count">{list.length}</span>
          </h2>
          <ul className="icongrid">
            {list.map((i) => (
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
      ))}
    </>
  )
}
