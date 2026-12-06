import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CopyButton from '@/components/CopyButton'
import JsonLd from '@/components/JsonLd'
import { getDictionary } from '@/lib/dictionaries'
import { highlightSource } from '@/lib/highlight'
import { fill, hasLocale, languageAlternates, locales, otherLocale, SITE_URL, type Locale } from '@/lib/i18n'
import { breadcrumbs, publisher } from '@/lib/schema'
import { getIcon, iconDisplay, iconFile, iconJsx, icons, iconSvg, type RegionalIcon } from '@/icons'

export const generateStaticParams = () => locales.flatMap((locale) => icons.map((i) => ({ locale, slug: i.slug })))

const sizes = [16, 20, 24, 32, 48]

/** Page description, built from the icon's names and tags so every page reads differently. */
const describe = (icon: RegionalIcon, locale: Locale) => {
  const copy = icon.i18n[locale]
  const dict = getDictionary(locale)
  return fill(dict.icons.detail.summary, { name: copy.name, tags: copy.tags.join(dict.sep) })
}

export async function generateMetadata({ params }: PageProps<'/[locale]/icons/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params
  const icon = getIcon(slug)
  if (!hasLocale(locale) || !icon) return {}
  const { brand, icons: t } = getDictionary(locale)
  const name = icon.i18n[locale].name
  return {
    title: { absolute: fill(t.detail.metaTitle, { name }) },
    description: describe(icon, locale),
    keywords: icon.i18n[locale].tags,
    alternates: { canonical: `/${locale}/icons/${slug}`, languages: languageAlternates(`/icons/${slug}`) },
    openGraph: { type: 'article', siteName: brand, title: fill(t.detail.title, { name }), description: describe(icon, locale) },
  }
}

export default async function IconPage({ params }: PageProps<'/[locale]/icons/[slug]'>) {
  const { locale, slug } = await params
  const icon = getIcon(slug)
  if (!hasLocale(locale) || !icon) notFound()
  const dict = getDictionary(locale)
  const t = dict.icons
  const copy = icon.i18n[locale]
  const other = otherLocale(locale)
  const at = icons.indexOf(icon)
  const prev = icons[(at - 1 + icons.length) % icons.length]
  const next = icons[(at + 1) % icons.length]
  const svg = iconSvg(icon)
  const jsx = iconJsx(icon)
  const url = `${SITE_URL}/${locale}/icons/${slug}`
  const codeLabels = { ...dict.copy, idle: dict.copy.code }

  // ImageObject with licence fields, so image search can show the icon as free to use.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    name: fill(t.detail.title, { name: copy.name }),
    description: describe(icon, locale),
    contentUrl: `${SITE_URL}${iconFile(icon)}`,
    encodingFormat: 'image/svg+xml',
    license: 'https://opensource.org/licenses/MIT',
    acquireLicensePage: url,
    creator: publisher,
    copyrightNotice: 'twlworks',
    keywords: copy.tags.join(', '),
    inLanguage: locale,
    dateCreated: icon.added,
    url,
  }

  return (
    <article className="detail">
      <JsonLd
        data={[
          jsonLd,
          breadcrumbs([[dict.brand, `/${locale}`], [t.meta.title, `/${locale}/icons`], [copy.name, `/${locale}/icons/${slug}`]]),
        ]}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link className="link" href={`/${locale}/icons`}>
          <ArrowLeft className="arrow" /> {t.detail.back}
        </Link>
        <Link className="link" href={`/${other}/icons/${slug}`} hrefLang={other} lang={other}>
          {t.detail.readOther}
        </Link>
      </nav>

      <header className="detail__head">
        <p className="hero__count">
          {String(at + 1).padStart(2, '0')} / {String(icons.length).padStart(2, '0')}
        </p>
        <h1 className="detail__title">{fill(t.detail.title, { name: copy.name })}</h1>
        <p className="detail__summary">{describe(icon, locale)}</p>
        <ul className="tags" aria-label={t.detail.aka}>
          {copy.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </header>

      <div className="detail__body">
        <div className="iconstage">
          {/* Our own static markup from icons/index.ts, not user input. */}
          <span className="iconstage__glyph draw" dangerouslySetInnerHTML={{ __html: iconDisplay(icon) }} />
          <ul className="iconsizes" aria-label={t.detail.sizes}>
            {sizes.map((px) => (
              <li key={px}>
                <span className="iconsizes__glyph" style={{ width: px, height: px }} dangerouslySetInnerHTML={{ __html: svg }} />
                <span className="iconsizes__px">{px}px</span>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary" href={iconFile(icon)} download={`${slug}.svg`}>
            {t.detail.download}
          </a>
        </div>

        <div className="iconcode">
          <figure className="code">
            <figcaption className="code__bar">
              <span>{t.detail.svg}</span>
              <CopyButton text={svg} labels={codeLabels} variant="dark" />
            </figcaption>
            {/* escaped by the highlighter */}
            <div dangerouslySetInnerHTML={{ __html: highlightSource(`${slug}.tsx`, svg) }} />
          </figure>
          <figure className="code">
            <figcaption className="code__bar">
              <span>{t.detail.react}</span>
              <CopyButton text={jsx} labels={codeLabels} variant="dark" />
            </figcaption>
            <div dangerouslySetInnerHTML={{ __html: highlightSource(`${slug}.tsx`, jsx) }} />
          </figure>
        </div>
      </div>

      <section className="source" aria-labelledby="more-title">
        <h2 id="more-title" className="source__title">
          {t.detail.more}
        </h2>
        <ul className="iconmore">
          {icons
            .filter((i) => i !== icon)
            .map((i) => (
              <li key={i.slug}>
                <Link className="iconmore__link" href={`/${locale}/icons/${i.slug}`}>
                  <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconSvg(i) }} />
                  {i.i18n[locale].name}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <nav className="pager" aria-label={t.detail.more}>
        <Link className="pager__link" href={`/${locale}/icons/${prev.slug}`} rel="prev">
          <span className="pager__label"><ArrowLeft className="arrow" /> {t.detail.prev}</span>
          <span className="pager__name">{prev.i18n[locale].name}</span>
        </Link>
        <Link className="pager__link pager__link--next" href={`/${locale}/icons/${next.slug}`} rel="next">
          <span className="pager__label">{t.detail.next} <ArrowRight className="arrow" /></span>
          <span className="pager__name">{next.i18n[locale].name}</span>
        </Link>
      </nav>
    </article>
  )
}
