'use client'

import { usePathname } from 'next/navigation'
import { useId, useRef, useState } from 'react'
import type { Dictionary } from '@/lib/dictionaries'
import { suggest } from '@/lib/suggest'

/** Floating "suggest an idea" button for motions or themes. The server posts it as a GitHub issue, so visitors need no account. */
export default function ContributeFab({ labels, locale }: { labels: Dictionary['contribute']; locale: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  const pathname = usePathname()
  const [kind, setKind] = useState<'motion' | 'theme'>('motion')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const t = labels[kind]
  const close = () => dialog.current?.close()
  // Start on whatever the visitor is looking at.
  const open = () => {
    setKind(pathname.includes('/themes') ? 'theme' : 'motion')
    if (status !== 'sending') setStatus('idle')
    dialog.current?.showModal()
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    const data = new FormData(e.currentTarget)
    data.set('kind', kind)
    data.set('locale', locale)
    setStatus('sending')
    // Offline, the call itself throws.
    setStatus((await suggest(data).catch(() => false)) ? 'sent' : 'failed')
  }

  return (
    <>
      <button type="button" className="fab" aria-haspopup="dialog" onClick={open}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="fab__label">{labels.fab}</span>
      </button>
      <dialog
        ref={dialog}
        className="contrib"
        aria-labelledby={`${id}-title`}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <form className="contrib__form" onSubmit={submit}>
          <div className="contrib__head">
            <h2 id={`${id}-title`}>{labels.title}</h2>
            <button type="button" className="contrib__close" aria-label={labels.close} onClick={close}>
              ×
            </button>
          </div>
          {status === 'sent' ? (
            <>
              <p role="status" className="contrib__lede">{labels.sent}</p>
              <div className="contrib__actions">
                <button type="button" className="btn btn--primary" autoFocus onClick={close}>
                  {labels.close}
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="contrib__lede">{labels.lede}</p>
              <fieldset className="contrib__kind">
                <legend>{labels.kind}</legend>
                {(['motion', 'theme'] as const).map((k) => (
                  <label key={k} className="chip">
                    <input type="radio" name="kind" className="sr-only" checked={kind === k} onChange={() => setKind(k)} />
                    {labels[k].label}
                  </label>
                ))}
              </fieldset>
              <label className="field">
                {t.name}
                <input name="name" required maxLength={80} placeholder={t.namePh} autoComplete="off" />
              </label>
              <label className="field">
                {t.details}
                <textarea name="details" required maxLength={1500} rows={4} placeholder={t.detailsPh} />
              </label>
              <label className="field">
                <span>
                  {labels.link} <em>({labels.optional})</em>
                </span>
                <input name="link" type="url" maxLength={300} placeholder="https://" />
              </label>
              <div className="sr-only" aria-hidden="true">
                <input name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <p className="contrib__note">{labels.note}</p>
              {status === 'failed' && (
                <p role="alert" className="contrib__error">
                  {labels.failed}
                </p>
              )}
              <div className="contrib__actions">
                <button type="button" className="btn btn--ghost" onClick={close}>
                  {labels.cancel}
                </button>
                <button type="submit" className="btn btn--primary" aria-disabled={status === 'sending'}>
                  {status === 'sending' ? labels.sending : labels.submit}
                </button>
              </div>
            </>
          )}
        </form>
      </dialog>
    </>
  )
}
