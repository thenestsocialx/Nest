'use client'

import { useState, type FormEvent } from 'react'
import { FORMSPREE_ENDPOINT } from '@/lib/config'
import styles from '../walk.module.css'
import { WHATSAPP_NUMBER, WHATSAPP_TEXT } from '../_lib/content'

type Field = 'name' | 'phone' | 'morning'
type Status = 'idle' | 'sending' | 'sent' | 'error'

const MORNINGS = ['Saturday', 'Sunday', 'Either']
const AGES = ['Under 25', '25–34', '35–45', 'Over 45']
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`

/** An Indian mobile number (10 digits starting 6–9, with or without +91/0), or any 11–15 digit international number */
function validPhone(raw: string): boolean {
  const digits = raw.replace(/[\s()+-]/g, '')
  if (!/^\d+$/.test(digits)) return false
  const local = digits.replace(/^(91|0)(?=\d{10}$)/, '')
  return /^[6-9]\d{9}$/.test(local) || (digits.length >= 11 && digits.length <= 15)
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.7z" />
      <path d="M9 9.5c.3 1.6 1.9 3.6 3.6 4.3l1.2-1.1 2 1-.6 1.6c-2.8.2-6.6-3.2-6.4-6.4l1.6-.6 1 2z" />
    </svg>
  )
}

export default function RequestForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [morning, setMorning] = useState('')
  const [age, setAge] = useState('')
  const [about, setAbout] = useState('')
  const [invalid, setInvalid] = useState<Set<Field>>(new Set())
  const [status, setStatus] = useState<Status>('idle')

  const clear = (f: Field) => {
    if (invalid.has(f)) setInvalid((s) => { const n = new Set(s); n.delete(f); return n })
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // A field people never see; bots that fill it get the thank-you screen and nothing is sent
    if (((new FormData(e.currentTarget).get('_gotcha') as string) ?? '').trim()) { setStatus('sent'); return }

    const bad = new Set<Field>()
    if (!name.trim()) bad.add('name')
    if (!validPhone(phone)) bad.add('phone')
    if (!morning) bad.add('morning')
    setInvalid(bad)
    if (bad.size) return

    if (!FORMSPREE_ENDPOINT) { setStatus('error'); return }
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _subject: `Walk and Talk request: ${name.trim()} (${morning})`,
          form: 'Walk and Talk',
          name: name.trim(),
          whatsapp: phone.trim(),
          morning,
          age_range: age,
          about: about.trim(),
          page: window.location.href,
        }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    const first = name.trim().split(/\s+/)[0]
    return (
      <div className={styles.formCard} role="status">
        <div className={styles.sent}>
          <svg width="56" height="40" viewBox="0 0 56 40" fill="none" aria-hidden="true">
            <path d="M2 30 Q 15 22 28 30 T 54 30" stroke="#c9b08a" strokeWidth="1.5" />
            <circle cx="28" cy="16" r="9" fill="#e8c8a0" />
          </svg>
          <p className={styles.sentTitle}>Thank you{first ? `, ${first}` : ''}.</p>
          <p className={styles.sentText}>We’ll message you on WhatsApp within three days to set up a short call. See you by the sea.</p>
        </div>
      </div>
    )
  }

  const inputClass = (f: Field) => `${styles.input} ${invalid.has(f) ? styles.inputError : ''}`

  return (
    <div className={styles.formCard}>
      <form onSubmit={submit} noValidate>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Your name</span>
          <input className={inputClass('name')} name="name" autoComplete="name" maxLength={80} value={name} aria-invalid={invalid.has('name')}
            onChange={(e) => { setName(e.target.value); clear('name') }} placeholder="What should we call you?" />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>WhatsApp number</span>
          <input className={inputClass('phone')} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} value={phone} aria-invalid={invalid.has('phone')}
            onChange={(e) => { setPhone(e.target.value); clear('phone') }} placeholder="98765 43210" />
        </label>
        <fieldset className={styles.field} style={{ border: 0, padding: 0, margin: '0 0 18px' }}>
          <legend className={styles.fieldLabel}>Which morning suits you?</legend>
          <div className={`${styles.choiceRow} ${invalid.has('morning') ? styles.choiceRowError : ''}`}>
            {MORNINGS.map((m) => (
              <label key={m} className={styles.choice}>
                <input type="radio" name="morning" value={m} checked={morning === m} onChange={() => { setMorning(m); clear('morning') }} />
                <span>{m}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className={styles.field} style={{ border: 0, padding: 0, margin: '0 0 18px' }}>
          <legend className={styles.fieldLabel}>Your age <span>(optional, it helps us pair you)</span></legend>
          <div className={styles.choiceRow}>
            {AGES.map((a) => (
              <label key={a} className={styles.choice}>
                <input type="radio" name="age_range" value={a} checked={age === a} onChange={() => setAge(a)} />
                <span>{a}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>One line about you <span>(optional)</span></span>
          <textarea className={`${styles.input} ${styles.textarea}`} name="about" maxLength={600} rows={3} value={about}
            onChange={(e) => setAbout(e.target.value)} placeholder="What you do on a slow morning, what you’re hoping for, anything." />
        </label>
        <label className={styles.honeypot} aria-hidden="true">Leave this empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label>

        {invalid.size > 0 && (
          <p className={styles.formError} role="alert">
            Please add {[invalid.has('name') && 'your name', invalid.has('phone') && 'a WhatsApp number we can reach', invalid.has('morning') && 'a morning'].filter(Boolean).join(', ')}.
          </p>
        )}
        {status === 'error' && (
          <p className={styles.formError} role="alert">
            That didn’t go through. Please try again, or <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
          </p>
        )}

        <button type="submit" className={`${styles.btn} ${styles.btnTerra}`} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Request a spot →'}
        </button>
        <p className={`${styles.micro} ${styles.formFoot}`}>Free. We write back within three days, sometimes sooner.</p>
      </form>
      <div style={{ textAlign: 'center' }}>
        <a className={styles.waLink} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />Prefer WhatsApp? Say hi there
        </a>
      </div>
    </div>
  )
}
