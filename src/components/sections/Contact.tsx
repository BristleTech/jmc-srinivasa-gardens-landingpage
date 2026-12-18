'use client'

import { startTransition, useEffect, useState } from 'react'
import type { ChangeEvent, FocusEvent, FormEvent } from 'react'
import { availablePlots, project } from '@/lib/content'
import { field, gold, label, outline, primary, section, wrap } from '@/lib/styles'
import { Heading } from '@/components/ui/Heading'
import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'
import { useSite } from '@/components/site/SiteProvider'

const MESSAGE_MAX = 500
const BUDGET_MAX = 60
const VISIT_WINDOW_DAYS = 90

/** Local date as YYYY-MM-DD, offset by `days`. */
const localDate = (days = 0) => new Date(Date.now() + days * 86_400_000 - new Date().getTimezoneOffset() * 60_000).toISOString().slice(0, 10)

/** Accepts 10-digit Indian mobile numbers, with an optional +91, 91 or 0 prefix and spaces or dashes. */
const normalisePhone = (value: string) => value.replace(/[\s()-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '')

type Fields = 'name' | 'phone' | 'email' | 'budget' | 'visit-date' | 'message'
type Errors = Partial<Record<Fields, string>>

function validate(name: Fields, raw: string, today: string, maxDate: string): string | undefined {
  const value = raw.trim()
  switch (name) {
    case 'name':
      if (!value) return 'Please enter your full name.'
      if (value.length < 2) return 'Name must be at least 2 characters.'
      if (value.length > 60) return 'Name must be 60 characters or fewer.'
      if (!/^[A-Za-z][A-Za-z .'-]*$/.test(value)) return 'Use letters, spaces, dots, apostrophes and hyphens only.'
      return
    case 'phone':
      if (!value) return 'Please enter your mobile number.'
      if (!/^[6-9]\d{9}$/.test(normalisePhone(value))) return 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.'
      return
    case 'email':
      if (!value) return 'Please enter your email address.'
      if (value.length > 254 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(value)) return 'Enter a valid email address, e.g. name@example.com.'
      return
    case 'budget':
      if (value.length > BUDGET_MAX) return `Budget must be ${BUDGET_MAX} characters or fewer.`
      return
    case 'visit-date':
      if (!value) return 'Please choose a preferred visit date.'
      if (value < today) return 'The visit date can’t be in the past.'
      if (value > maxDate) return 'Please choose a date within the next 3 months.'
      return
    case 'message':
      if (value.length > MESSAGE_MAX) return `Message must be ${MESSAGE_MAX} characters or fewer.`
      return
  }
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null
  return (
    <span id={id} role="alert" className="mt-1.5 flex items-start gap-1 text-xs font-semibold text-[#a3341f]">
      {error}
    </span>
  )
}

export function Contact() {
  const { mode, plot, setPlot, submitted, setSubmitted, contact } = useSite()
  const [errors, setErrors] = useState<Errors>({})
  const [messageLength, setMessageLength] = useState(0)
  // "Today" is read after mount: a prerendered page can't bake in the current date.
  const [dates, setDates] = useState({ today: '', max: '' })
  useEffect(() => {
    startTransition(() => setDates({ today: localDate(), max: localDate(VISIT_WINDOW_DAYS) }))
  }, [])

  const check = (name: Fields, value: string) => {
    const error = validate(name, value, dates.today || localDate(), dates.max || localDate(VISIT_WINDOW_DAYS))
    setErrors(prev => ({ ...prev, [name]: error }))
  }
  const onBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => check(event.target.name as Fields, event.target.value)
  // Once a field shows an error, re-check it as the user types so the message clears as soon as it's fixed.
  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.target.name === 'message') setMessageLength(event.target.value.length)
    if (errors[event.target.name as Fields]) check(event.target.name as Fields, event.target.value)
  }
  const invalid = (name: Fields) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onBlur,
    onChange,
  })
  const ring = (name: Fields) => (errors[name] ? 'ring-2 ring-[#a3341f]/70' : '')

  // Sends via WhatsApp for now. Swap for a real endpoint (Server Action, CRM or email) to also keep a record of leads.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const names: Fields[] = ['name', 'phone', 'email', 'budget', ...(mode === 'visit' ? (['visit-date'] as const) : []), 'message']
    const today = dates.today || localDate()
    const max = dates.max || localDate(VISIT_WINDOW_DAYS)
    const found: Errors = {}
    for (const name of names) {
      const error = validate(name, String(data.get(name) ?? ''), today, max)
      if (error) found[name] = error
    }
    setErrors(found)
    const first = names.find(name => found[name])
    if (first) {
      setSubmitted('')
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    // Send the details as a prefilled WhatsApp message to the sales number.
    const get = (name: string) => String(data.get(name) ?? '').trim()
    const plotChoice = get('plot')
    const visitDate = get('visit-date')
    const details = [
      `Name: ${get('name')}`,
      `Mobile: +91 ${normalisePhone(get('phone'))}`,
      `Email: ${get('email')}`,
      plotChoice && `Interested Plot: ${plotChoice === 'undecided' ? 'Not decided yet' : plotChoice}`,
      get('budget') && `Budget: ${get('budget')}`,
      visitDate && `Preferred Visit Date: ${new Date(`${visitDate}T00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}`,
      get('message') && `Message: ${get('message')}`,
    ].filter(Boolean)
    const text = [`*${mode === 'visit' ? 'Site Visit Request' : 'New Enquiry'} – ${project.name}*`, '', ...details].join('\n')
    const url = `https://wa.me/${project.whatsapp}?text=${encodeURIComponent(text)}`
    // No "noopener" feature here: with it, window.open always returns null and we couldn't detect a blocked popup.
    const opened = window.open(url, '_blank')
    if (opened) opened.opener = null
    else window.location.href = url

    const firstName = get('name').split(/\s+/)[0]
    setSubmitted(`Thank you, ${firstName}. WhatsApp has opened with your ${mode === 'visit' ? 'site visit request' : 'enquiry'} filled in. Tap Send to share it with our team.`)
    form.reset()
    setPlot('')
    setMessageLength(0)
  }

  return (
    <section id="contact" className={`${section} border-t border-line bg-[#eeede3]`}>
      <div className={`${wrap} grid overflow-hidden rounded-sm border border-line bg-paper lg:grid-cols-[.85fr_1.15fr]`}>
        <div className="relative isolate flex min-h-[290px] flex-col justify-end bg-forest p-6 text-white sm:p-9">
          <Photo name="park" alt="Tree-lined park and landscaped lawn" className="absolute inset-0 -z-20 h-full w-full" sizes="(min-width: 1024px) 40vw, 100vw" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071c15]/95 via-[#071c15]/55 to-[#071c15]/15" />
          <p className={`${label} text-gold`}>Walk the community</p>
          <h3 className="mt-2 font-display text-3xl">Book a Site Visit</h3>
          <p className="mt-2 max-w-sm text-sm leading-6 text-white">Pick a date that suits you and send your request on WhatsApp. Our team will call to confirm your visit.</p>
          <a href="#enquiry-form" onClick={() => contact('visit', plot)} className={`${gold} mt-5 self-start`}>
            <Icon name="calendar" size={17} /> Book a Site Visit
          </a>
        </div>

        <div id="enquiry-form" className="scroll-mt-24 p-5 sm:p-8 xl:p-10">
          <Heading tag="Get in Touch" title="Your Dream Plot Is Just One Step Away" />
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Request type">
            <button type="button" aria-pressed={mode === 'enquiry'} onClick={() => contact('enquiry', plot)} className={mode === 'enquiry' ? primary : outline}>
              Enquiry
            </button>
            <button type="button" aria-pressed={mode === 'visit'} onClick={() => contact('visit', plot)} className={mode === 'visit' ? primary : outline}>
              Site Visit
            </button>
          </div>
          <p className="mt-4 text-sm text-muted">Submitting opens WhatsApp with your details filled in, ready to send to our team at {project.phoneDisplay}.</p>
          <form onSubmit={submit} noValidate className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-bold">
              Full Name <span className="text-[#a3341f]" aria-hidden="true">*</span>
              <input required name="name" autoComplete="name" maxLength={60} placeholder="e.g. Asha Rao" className={`${field} ${ring('name')}`} {...invalid('name')} />
              <FieldError id="name-error" error={errors.name} />
            </label>
            <label className="text-sm font-bold">
              Mobile Number <span className="text-[#a3341f]" aria-hidden="true">*</span>
              <input required name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="e.g. 98765 43210" className={`${field} ${ring('phone')}`} {...invalid('phone')} />
              <FieldError id="phone-error" error={errors.phone} />
            </label>
            <label className="text-sm font-bold">
              Email Address <span className="text-[#a3341f]" aria-hidden="true">*</span>
              <input required name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" className={`${field} ${ring('email')}`} {...invalid('email')} />
              <FieldError id="email-error" error={errors.email} />
            </label>
            <label className="text-sm font-bold">
              Interested Plot
              <select name="plot" value={plot} onChange={event => setPlot(event.target.value)} className={field}>
                <option value="">Select a plot</option>
                {availablePlots.map(({ phase, plots }) => (
                  <optgroup key={phase} label={phase}>
                    {plots.map(([no, sqft]) => (
                      <option key={no} value={`${phase} – Plot ${no} (${sqft} sq. ft.)`}>Plot {no} · {sqft} sq. ft.</option>
                    ))}
                  </optgroup>
                ))}
                <option value="undecided">Not decided yet</option>
              </select>
            </label>
            <label className="text-sm font-bold sm:col-span-2">
              Preferred Budget
              <input name="budget" maxLength={BUDGET_MAX} placeholder="Enter a preferred range (optional)" className={`${field} ${ring('budget')}`} {...invalid('budget')} />
              <FieldError id="budget-error" error={errors.budget} />
            </label>
            {mode === 'visit' && (
              <label className="text-sm font-bold sm:col-span-2">
                Preferred Visit Date <span className="text-[#a3341f]" aria-hidden="true">*</span>
                <input name="visit-date" type="date" min={dates.today || undefined} max={dates.max || undefined} required className={`${field} ${ring('visit-date')}`} {...invalid('visit-date')} />
                <FieldError id="visit-date-error" error={errors['visit-date']} />
              </label>
            )}
            <label className="text-sm font-bold sm:col-span-2">
              <span className="flex items-baseline justify-between gap-3">
                Message
                <span className={`text-xs font-semibold ${messageLength > MESSAGE_MAX * 0.9 ? 'text-[#a3341f]' : 'text-muted'}`} aria-live="polite">
                  {messageLength}/{MESSAGE_MAX}
                </span>
              </span>
              <textarea name="message" rows={3} maxLength={MESSAGE_MAX} placeholder="Tell us what you’re looking for (optional)" className={`${field} ${ring('message')}`} {...invalid('message')} />
              <FieldError id="message-error" error={errors.message} />
            </label>
            <p className="-mt-1 text-xs text-muted sm:col-span-2">
              <span className="text-[#a3341f]">*</span> Required fields
            </p>
            <div className="sm:col-span-2">
              <button type="submit" className={`${primary} max-sm:w-full`}>
                {mode === 'visit' ? 'Request Visit on WhatsApp' : 'Send Enquiry on WhatsApp'} <Icon name="arrow" size={17} />
              </button>
              <p role="status" className={submitted ? 'mt-3 rounded-sm border border-line bg-ivory p-3 text-sm text-forest' : 'sr-only'}>
                {submitted}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
