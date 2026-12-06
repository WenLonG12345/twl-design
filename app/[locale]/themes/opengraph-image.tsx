import { getDictionary } from '@/lib/dictionaries'
import { defaultLocale, fmt, hasLocale } from '@/lib/i18n'
import { ogSize, renderOg, type OgContent } from '@/lib/og'
import { designStyles } from '@/styles'

export const size = ogSize
export const contentType = 'image/png'
// Static: generateImageMetadata would add a segment Cache Components can't prerender.
export const alt = 'Design Library: web animations and website themes with AI prompts'

type Params = { locale: string }

function content(raw: string) {
  const locale = hasLocale(raw) ? raw : defaultLocale
  const { styles } = getDictionary(locale)
  const n = designStyles.length
  const og: OgContent = {
    title: styles.hero.title.map((part) => fmt(part, n)).join(''),
    subtitle: designStyles.slice(0, 4).map((s) => s.i18n[locale].name).join(' · '),
    footer: 'twlworks.com · EN / 中文',
  }
  return { locale, og }
}

export default async function Image({ params }: { params: Promise<Params> }) {
  const { locale, og } = content((await params).locale)
  return renderOg({ locale, ...og })
}
