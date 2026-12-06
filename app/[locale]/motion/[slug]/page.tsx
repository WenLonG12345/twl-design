import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CopyButton from '@/components/CopyButton'
import JsonLd from '@/components/JsonLd'
import MotionCard from '@/components/MotionCard'
import MotionDemo from '@/components/MotionDemo'
import { getDictionary } from '@/lib/dictionaries'
import { highlightSource } from '@/lib/highlight'
import { fill, hasLocale, languageAlternates, locales, otherLocale, SITE_URL } from '@/lib/i18n'
import { techLabel } from '@/lib/motions'
import { breadcrumbs, publisher, REPO_URL } from '@/lib/schema'
import { getMotion, motions, motionsFor } from '@/motions'
import sources from '@/motions/sources.generated.json'

export const generateStaticParams = () =>
  locales.flatMap((locale) => motions.map((m) => ({ locale, slug: m.slug })))

export async function generateMetadata({ params }: PageProps<'/[locale]/motion/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params
  const motion = getMotion(slug)
  if (!hasLocale(locale) || !motion) return {}
  const copy = motion.i18n[locale]
  const dict = getDictionary(locale)
  const tech = techLabel[motion.tech]
  const description = fill(dict.detail.metaDesc, { summary: copy.summary, tech })
  return {
    title: { absolute: fill(dict.detail.metaTitle, { title: copy.title, tech, trigger: dict.trigger[motion.trigger] }) },
    description,
    alternates: { canonical: `/${locale}/motion/${slug}`, languages: languageAlternates(`/motion/${slug}`) },
    openGraph: { type: 'article', siteName: dict.brand, title: copy.title, description },
  }
}

export default async function MotionPage({ params }: PageProps<'/[locale]/motion/[slug]'>) {
  const { locale, slug } = await params
  const motion = getMotion(slug)
  if (!hasLocale(locale) || !motion) notFound()
  const dict = getDictionary(locale)
  const copy = motion.i18n[locale]
  const other = otherLocale(locale)
  const source = sources[slug as keyof typeof sources] ?? []
  const path = `/${locale}/motion/${slug}`
  // Same component first, then same trigger, so the links stay on topic.
  const related = motionsFor(locale)
    .filter((m) => m.slug !== slug && (m.component === motion.component || m.trigger === motion.trigger))
    .sort((a, b) => Number(b.component === motion.component) - Number(a.component === motion.component))
    .slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: copy.title,
    description: copy.summary,
    text: copy.prompt,
    programmingLanguage: source.map((f) => (f.name.endsWith('.css') ? 'CSS' : 'TypeScript')),
    runtimePlatform: 'React',
    codeSampleType: 'full solution',
    codeRepository: `${REPO_URL}/tree/main/motions/${slug}`,
    license: 'https://opensource.org/licenses/MIT',
    inLanguage: locale,
    dateCreated: motion.added,
    keywords: [techLabel[motion.tech], dict.component[motion.component], dict.trigger[motion.trigger]].join(', '),
    author: publisher,
    publisher,
    url: `${SITE_URL}${path}`,
  }

  return (
    <article className="detail">
      <JsonLd
        data={[
          jsonLd,
          breadcrumbs([[dict.brand, `/${locale}`], [dict.groups[motion.component].title, `/${locale}/animations/${motion.component}`], [copy.title, path]]),
        ]}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link className="link" href={`/${locale}`}>
          <ArrowLeft className="arrow" /> {dict.detail.back}
        </Link>
        <Link className="link" href={`/${other}/motion/${slug}`} hrefLang={other} lang={other}>
          {dict.detail.readOther}
        </Link>
      </nav>

      <header className="detail__head">
        <h1 className="detail__title">{copy.title}</h1>
        <p className="detail__summary">{copy.summary}</p>
        <ul className="tags">
          <li>
            <Link href={`/${locale}/animations/${motion.tech}`}>{techLabel[motion.tech]}</Link>
          </li>
          <li>
            <Link href={`/${locale}/animations/${motion.component}`}>{dict.component[motion.component]}</Link>
          </li>
          <li>{dict.trigger[motion.trigger]}</li>
          <li>
            {dict.detail.added} <time dateTime={motion.added}>{motion.added}</time>
          </li>
        </ul>
      </header>

      <div className="detail__body">
        <div className="stage stage--lg">
          <MotionDemo slug={slug} labels={copy.labels} />
        </div>
        <section className="prompt" aria-labelledby="prompt-title">
          <div className="prompt__bar">
            <h2 id="prompt-title" className="prompt__title">
              {dict.detail.prompt}
            </h2>
            <CopyButton text={copy.prompt} labels={dict.copy} variant="primary" />
          </div>
          <p className="prompt__text">{copy.prompt}</p>
        </section>
      </div>

      <section className="source" aria-labelledby="source-title">
        <h2 id="source-title" className="source__title">
          {dict.detail.source}
        </h2>
        {source.map((f) => (
          <figure key={f.name} className="code">
            <figcaption className="code__bar">
              <span>{f.name}</span>
              <CopyButton text={f.code} labels={{ ...dict.copy, idle: dict.copy.code }} variant="dark" />
            </figcaption>
            {/* our own source files, escaped by the highlighter */}
            <div dangerouslySetInnerHTML={{ __html: highlightSource(f.name, f.code) }} />
          </figure>
        ))}
      </section>

      {related.length > 0 && (
        <section className="related" aria-labelledby="related-title">
          <h2 id="related-title" className="band__title">
            {dict.detail.related}
          </h2>
          <div className="grid">
            {related.map((m) => (
              <MotionCard key={m.slug} m={m} locale={locale} dict={dict} />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
