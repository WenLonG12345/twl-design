import { getDictionary } from '@/lib/dictionaries'
import { defaultLocale, hasLocale } from '@/lib/i18n'
import { techLabel } from '@/lib/motions'
import { ogSize, renderOg, type OgContent } from '@/lib/og'
import { getMotion } from '@/motions'

export const size = ogSize
export const contentType = 'image/png'
// Static: generateImageMetadata would add a segment Cache Components can't prerender.
export const alt = 'Design Library: web animations and website themes with AI prompts'

type Params = { locale: string; slug: string }

function content({ locale: raw, slug }: Params) {
  const locale = hasLocale(raw) ? raw : defaultLocale
  const dict = getDictionary(locale)
  const motion = getMotion(slug)
  const og: OgContent = motion
    ? {
        title: motion.i18n[locale].title,
        subtitle: [techLabel[motion.tech], dict.component[motion.component], dict.trigger[motion.trigger]].join(' · '),
        footer: `${dict.copy.idle} · twlworks.com`,
      }
    : { title: dict.brand, subtitle: dict.meta.description, footer: 'twlworks.com' }
  return { locale, og }
}

export default async function Image({ params }: { params: Promise<Params> }) {
  const { locale, og } = content(await params)
  return renderOg({ locale, ...og })
}
