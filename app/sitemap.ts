import type { MetadataRoute } from 'next'
import { languageAlternates, locales, SITE_URL } from '@/lib/i18n'
import { groups, inGroup } from '@/lib/motions'
import { motions } from '@/motions'
import { icons } from '@/icons'
import { designStyles } from '@/styles'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: '', lastModified: motions.map((m) => m.added).sort().at(-1) },
    ...motions.map((m) => ({ path: `/motion/${m.slug}`, lastModified: m.added })),
    ...groups.map((g) => ({ path: `/animations/${g}`, lastModified: motions.filter((m) => inGroup(m, g)).map((m) => m.added).sort().at(-1) })),
    { path: '/themes', lastModified: designStyles.map((s) => s.added).sort().at(-1) },
    ...designStyles.map((s) => ({ path: `/themes/${s.slug}`, lastModified: s.added })),
    { path: '/icons', lastModified: icons.map((i) => i.added).sort().at(-1) },
    ...icons.map((i) => ({ path: `/icons/${i.slug}`, lastModified: i.added })),
  ]
  return paths.flatMap(({ path, lastModified }) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified,
      alternates: { languages: languageAlternates(path) },
    })),
  )
}
