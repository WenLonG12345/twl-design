import { getDictionary } from '@/lib/dictionaries'
import { defaultLocale, fmt, hasLocale } from '@/lib/i18n'
import { inGroup, isGroup } from '@/lib/motions'
import { ogSize, renderOg, type OgContent } from '@/lib/og'
import { motions } from '@/motions'

export const size = ogSize
export const contentType = 'image/png'
// Static: generateImageMetadata would add a segment Cache Components can't prerender.
export const alt = 'Design Library: web animations and website themes with AI prompts'

type Params = { locale: string; group: string }

function content({ locale: raw, group }: Params) {
  const locale = hasLocale(raw) ? raw : defaultLocale
  const dict = getDictionary(locale)
  const og: OgContent = isGroup(group)
    ? {
        title: dict.groups[group].title,
        subtitle: fmt(dict.hero.count, motions.filter((m) => inGroup(m, group)).length) + ` · ${dict.copy.idle}`,
        footer: 'twlworks.com · EN / 中文',
      }
    : { title: dict.brand, subtitle: dict.meta.description, footer: 'twlworks.com' }
  return { locale, og }
}

export default async function Image({ params }: { params: Promise<Params> }) {
  const { locale, og } = content(await params)
  return renderOg({ locale, ...og })
}
