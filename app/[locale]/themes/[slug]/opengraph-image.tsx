import { getDictionary } from '@/lib/dictionaries'
import { defaultLocale, hasLocale } from '@/lib/i18n'
import { ogSize, renderOg, type OgContent } from '@/lib/og'
import { getStyle } from '@/styles'

export const size = ogSize
export const contentType = 'image/png'
// Static: generateImageMetadata would add a segment Cache Components can't prerender.
export const alt = 'Design Library: web animations and website themes with AI prompts'

type Params = { locale: string; slug: string }

function content({ locale: raw, slug }: Params) {
  const locale = hasLocale(raw) ? raw : defaultLocale
  const dict = getDictionary(locale)
  const style = getStyle(slug)
  const og: OgContent = style
    ? { title: style.i18n[locale].name, subtitle: style.i18n[locale].bestFor.join(' · '), footer: `${dict.copy.idle} · twlworks.com` }
    : { title: dict.styles.meta.title, subtitle: dict.brand, footer: 'twlworks.com' }
  return { locale, og }
}

export default async function Image({ params }: { params: Promise<Params> }) {
  const { locale, og } = content(await params)
  return renderOg({ locale, ...og })
}
