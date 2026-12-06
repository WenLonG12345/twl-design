import { getDictionary } from './dictionaries'
import { fmt, locales, SITE_URL } from './i18n'
import { groups, techLabel } from './motions'
import { motions } from '@/motions'
import { icons } from '@/icons'
import { designStyles } from '@/styles'

const heading = { en: 'English', 'zh-CN': '简体中文' } as const

/** llms.txt format (llmstxt.org): H1, blockquote summary, then H2 sections of links. */
export function llmsIndex() {
  const en = getDictionary('en')
  const lines = [
    `# ${en.brand}`,
    '',
    `> ${en.meta.description} Also ${fmt(en.styles.meta.description, designStyles.length)}`,
    '',
    'Each motion page has a live demo, its full source code (MIT), and an AI prompt that recreates it. Each theme page shows a sample business page, its palette and fonts, and an AI prompt that restyles a site. Everything exists in English (/en) and Simplified Chinese (/zh-CN). The full prompts are in /llms-full.txt.',
    '',
  ]
  for (const locale of locales) {
    const dict = getDictionary(locale)
    lines.push(`## ${dict.brand} (${heading[locale]})`, '')
    for (const m of motions) {
      const c = m.i18n[locale]
      lines.push(
        `- [${c.title}](${SITE_URL}/${locale}/motion/${m.slug}): ${c.summary} (${techLabel[m.tech]} · ${dict.component[m.component]} · ${dict.trigger[m.trigger]})`,
      )
    }
    lines.push('', `## ${dict.styles.meta.title} (${heading[locale]})`, '')
    for (const s of designStyles) {
      const c = s.i18n[locale]
      lines.push(`- [${c.name}](${SITE_URL}/${locale}/themes/${s.slug}): ${c.summary} (${c.bestFor.join(dict.sep)})`)
    }
    lines.push('', `## ${dict.icons.meta.title} (${heading[locale]})`, '')
    for (const i of icons) {
      const c = i.i18n[locale]
      lines.push(`- [${c.name}](${SITE_URL}/${locale}/icons/${i.slug}): SVG ${SITE_URL}/icons/${i.slug}.svg (${c.tags.join(dict.sep)})`)
    }
    lines.push('', `## ${dict.group.browse} (${heading[locale]})`, '')
    for (const g of groups) lines.push(`- [${dict.groups[g].title}](${SITE_URL}/${locale}/animations/${g}): ${dict.groups[g].intro}`)
    lines.push('')
  }
  lines.push('## Optional', '', `- [Full prompts](${SITE_URL}/llms-full.txt): every motion and theme with its complete AI prompt in both languages`, '')
  return lines.join('\n')
}

export function llmsFull() {
  const en = getDictionary('en')
  const lines = [`# ${en.brand}: full prompts`, '', `> ${en.meta.description}`, '', '# Motions', '']
  for (const m of motions) {
    lines.push(`## ${m.i18n.en.title} / ${m.i18n['zh-CN'].title}`, '')
    lines.push(`- Tech: ${techLabel[m.tech]}`, `- Component: ${m.component}`, `- Trigger: ${m.trigger}`, `- Added: ${m.added}`, '')
    for (const locale of locales) {
      const c = m.i18n[locale]
      lines.push(`### ${heading[locale]}`, '', `Page: ${SITE_URL}/${locale}/motion/${m.slug}`, '', c.summary, '', 'Prompt:', '', c.prompt, '')
    }
  }
  lines.push('# Themes', '')
  for (const s of designStyles) {
    lines.push(`## ${s.i18n.en.name} / ${s.i18n['zh-CN'].name}`, '')
    lines.push(`- Fonts: ${s.fonts.display} / ${s.fonts.body}`, `- Palette: ${s.palette.map((p) => `${p.role} ${p.hex}`).join(', ')}`, `- Added: ${s.added}`, '')
    for (const locale of locales) {
      const c = s.i18n[locale]
      lines.push(`### ${heading[locale]}`, '', `Page: ${SITE_URL}/${locale}/themes/${s.slug}`, '', c.summary, '', `Best for: ${c.bestFor.join(', ')}`, '', 'Prompt:', '', c.prompt, '')
    }
  }
  return lines.join('\n')
}
