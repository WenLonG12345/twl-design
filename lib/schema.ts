import { SITE_URL } from './i18n'

export const REPO_URL = 'https://github.com/WenLonG12345/twl-motions'

export const publisher = {
  '@type': 'Organization',
  name: 'twlworks',
  url: 'https://www.twlworks.com',
  sameAs: [REPO_URL],
}

/** BreadcrumbList from [name, path] pairs; paths are site-relative, e.g. "/en/motion/tilt-card". */
export const breadcrumbs = (items: [name: string, path: string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}` })),
})
