'use server'

import { hasLocale } from './i18n'

const OWNER = 'WenLonG12345'
const REPO = `${OWNER}/twl-design`
// ponytail: one cap for everyone, counted from the repository itself, so a flood can shut the
// form for an hour. Add a Vercel Firewall rate limit per IP if that ever happens.
const MAX_PER_HOUR = 10

/** No @mention pings anyone, no #123 links an issue, and no HTML hides text. */
const defuse = (text: string) => text.replace(/[@#]/g, '$&\u200b').replace(/</g, '&lt;')
const quote = (text: string) => text.split(/\r?\n/).map((l) => `> ${defuse(l)}`).join('\n')

async function github(path: string, init?: RequestInit) {
  const res = await fetch(`https://api.github.com/repos/${REPO}/${path}`, {
    ...init,
    cache: 'no-store',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${process.env.GITHUB_ISSUES_TOKEN}`,
      'User-Agent': 'suggestion-form',
    },
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
  return res.json()
}

/** Opens a public issue from the "Suggest an idea" dialog. False when it was not sent; the form then keeps their text. */
export async function suggest(data: FormData): Promise<boolean> {
  // Anyone can call this with anything, so the form's own limits are checked again here.
  const field = (k: string, max: number) => String(data.get(k) ?? '').trim().slice(0, max)
  const name = field('name', 80).replace(/\s+/g, ' ')
  const details = field('details', 1500)
  const link = field('link', 300).replace(/[`\s]/g, '')
  const theme = field('kind', 10) === 'theme'
  const lang = field('locale', 10)
  // People never see this field, so only a bot fills it in; it is told all went well.
  if (field('website', 1)) return true
  if (!name || !details) return false

  try {
    if (!process.env.GITHUB_ISSUES_TOKEN) throw new Error('GITHUB_ISSUES_TOKEN is not set')
    const since = new Date(Date.now() - 3_600_000).toISOString()
    // Newest first, so a full page inside the hour means the cap is reached.
    const recent: { created_at: string }[] = await github(`issues?state=all&per_page=${MAX_PER_HOUR}`)
    if (recent.filter((i) => i.created_at > since).length >= MAX_PER_HOUR) throw new Error('hourly cap reached')
    await github('issues', {
      method: 'POST',
      // Headings stay in English so the tracker reads the same whatever language the visitor used.
      body: JSON.stringify({
        // Titles are plain text on GitHub, so nothing needs defusing there.
        title: `${theme ? 'Theme' : 'Motion'} idea: ${name}`,
        body: [
          theme ? '**What it looks like**' : '**What it does**',
          quote(details),
          // As code, so a posted link is not clickable and is worth nothing to spammers.
          link && `**Reference**\n\`${link}\``,
          `---\n_Submitted from Design Library (${hasLocale(lang) ? lang : 'unknown'})_`,
        ]
          .filter(Boolean)
          .join('\n\n'),
        labels: ['enhancement'],
        assignees: [OWNER],
      }),
    })
    return true
  } catch (err) {
    console.error('Suggestion not sent:', err)
    return false
  }
}
