import { getDictionary } from '@/lib/dictionaries'
import { defaultLocale, fill, hasLocale } from '@/lib/i18n'
import { IconVisual, ogSize, renderOg } from '@/lib/og'
import { getIcon, iconSvg } from '@/icons'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Design Library'

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params
  const locale = hasLocale(raw) ? raw : defaultLocale
  const dict = getDictionary(locale)
  const icon = getIcon(slug)
  if (!icon) return renderOg({ locale, title: dict.brand, subtitle: dict.meta.description, footer: 'twlworks.com' })
  const copy = icon.i18n[locale]
  return renderOg({
    locale,
    title: fill(dict.icons.detail.title, { name: copy.name }),
    subtitle: copy.tags.slice(0, 4).join(' · '),
    footer: `SVG · React · MIT · twlworks.com`,
    visual: <IconVisual svg={iconSvg(icon)} />,
  })
}
