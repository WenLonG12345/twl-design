import Link from 'next/link'
import type { Dictionary } from '@/lib/dictionaries'
import type { Locale } from '@/lib/i18n'
import { techLabel } from '@/lib/motions'
import type { LocalizedMotion } from '@/motions'
import CopyButton from './CopyButton'
import MotionDemo from './MotionDemo'

/** A motion in a grid: live demo, title, summary, tags, copy button. Used by the library and the group pages. */
export default function MotionCard({ m, locale, dict }: { m: LocalizedMotion; locale: Locale; dict: Pick<Dictionary, 'trigger' | 'copy' | 'card'> }) {
  return (
    <article className="card">
      <div className="stage">
        <MotionDemo slug={m.slug} labels={m.labels} />
      </div>
      <div className="card__body">
        <h3 className="card__title">
          <Link href={`/${locale}/motion/${m.slug}`}>{m.title}</Link>
        </h3>
        <p className="card__summary">{m.summary}</p>
        <ul className="tags">
          <li>{techLabel[m.tech]}</li>
          <li>{dict.trigger[m.trigger]}</li>
        </ul>
      </div>
      <div className="card__actions">
        <CopyButton text={m.prompt} labels={dict.copy} variant="primary" />
        <Link className="link" href={`/${locale}/motion/${m.slug}`}>
          {dict.card.details}
        </Link>
      </div>
    </article>
  )
}
