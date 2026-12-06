import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import IconGrid from '@/components/IconGrid'
import { getDictionary } from '@/lib/dictionaries'
import { fmt, hasLocale, languageAlternates, locales } from '@/lib/i18n'
import { icons, iconSvg } from '@/icons'

export async function generateMetadata({ params }: PageProps<'/[locale]/icons'>): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(locale)) return {}
  const { brand, icons: t } = getDictionary(locale)
  const description = fmt(t.meta.description, icons.length)
  return {
    title: t.meta.title,
    description,
    alternates: { canonical: `/${locale}/icons`, languages: languageAlternates('/icons') },
    openGraph: { siteName: brand, title: t.meta.title, description },
  }
}

export default async function IconsPage({ params }: PageProps<'/[locale]/icons'>) {
  const { locale } = await params
  if (!hasLocale(locale)) notFound()
  const t = getDictionary(locale).icons
  const n = icons.length
  const items = icons.map((icon) => ({
    slug: icon.slug,
    name: icon.i18n[locale].name,
    svg: iconSvg(icon),
    terms: [icon.slug, ...locales.flatMap((l) => [icon.i18n[l].name, ...icon.i18n[l].tags])].join(' ').toLowerCase(),
  }))

  return (
    <>
      <section className="hero">
        <h1 className="hero__title">
          {t.hero.title[0]}
          <span className="hero__mark">{t.hero.title[1]}</span>
          {t.hero.title[2]}
        </h1>
        <div className="hero__side">
          <p className="hero__lede">{fmt(t.hero.lede, n)}</p>
          <p className="hero__count">{fmt(t.hero.count, n)}</p>
        </div>
      </section>

      <IconGrid locale={locale} items={items} dict={t} />
      <p className="band icongrid__note">{t.license}</p>

      <section className="dark" aria-labelledby="use-title">
        <div className="dark__inner">
          <h2 id="use-title" className="dark__title">
            {t.use.title}
          </h2>
          <ol className="steps">
            {t.use.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
