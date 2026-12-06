import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import MotionCard from '@/components/MotionCard'
import { getDictionary } from '@/lib/dictionaries'
import { fill, fmt, hasLocale, languageAlternates, locales, SITE_URL } from '@/lib/i18n'
import { groups, inGroup, isGroup } from '@/lib/motions'
import { breadcrumbs, publisher } from '@/lib/schema'
import { motionsFor } from '@/motions'

export const generateStaticParams = () => locales.flatMap((locale) => groups.map((group) => ({ locale, group })))

export async function generateMetadata({ params }: PageProps<'/[locale]/animations/[group]'>): Promise<Metadata> {
  const { locale, group } = await params
  if (!hasLocale(locale) || !isGroup(group)) return {}
  const dict = getDictionary(locale)
  const g = dict.groups[group]
  const n = motionsFor(locale).filter((m) => inGroup(m, group)).length
  const description = g.intro
  return {
    title: { absolute: fill(dict.group.metaTitle, { title: g.title, n }) },
    description,
    alternates: { canonical: `/${locale}/animations/${group}`, languages: languageAlternates(`/animations/${group}`) },
    openGraph: { siteName: dict.brand, title: g.title, description },
  }
}

export default async function GroupPage({ params }: PageProps<'/[locale]/animations/[group]'>) {
  const { locale, group } = await params
  if (!hasLocale(locale) || !isGroup(group)) notFound()
  const dict = getDictionary(locale)
  const g = dict.groups[group]
  const all = motionsFor(locale)
  const items = all.filter((m) => inGroup(m, group))
  const path = `/${locale}/animations/${group}`

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: g.title,
            description: g.intro,
            publisher,
            inLanguage: locale,
            url: `${SITE_URL}${path}`,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: items.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.title, url: `${SITE_URL}/${locale}/motion/${m.slug}` })),
            },
          },
          breadcrumbs([[dict.brand, `/${locale}`], [g.title, path]]),
        ]}
      />
      <section className="hero">
        <h1 className="hero__title">{g.title}</h1>
        <div className="hero__side">
          <p className="hero__lede">
            {g.intro} {dict.group.tail}
          </p>
          <p className="hero__count">{fmt(dict.hero.count, items.length)}</p>
        </div>
      </section>

      <nav className="filters" aria-label={dict.group.browse}>
        <div className="filters__inner">
          <div className="chips">
            <Link className="chip" href={`/${locale}`}>
              {dict.group.back}
              <span className="chip__n">{all.length}</span>
            </Link>
            {groups.map((k) => (
              <Link key={k} className="chip" href={`/${locale}/animations/${k}`} aria-current={k === group ? 'page' : undefined}>
                {dict.groups[k].title}
                <span className="chip__n">{all.filter((m) => inGroup(m, k)).length}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <section className="band" aria-label={g.title}>
        <div className="grid">
          {items.map((m) => (
            <MotionCard key={m.slug} m={m} locale={locale} dict={dict} />
          ))}
        </div>
      </section>
    </>
  )
}
