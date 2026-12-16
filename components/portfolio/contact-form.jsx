'use client'

import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'

const INITIAL = { name: '', email: '', budget: '', message: '' }
const BUDGETS = ['Under $5k', '$5k – $15k', '$15k – $40k', '$40k+']

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.message.trim().length < 10) errors.message = 'Tell me a little more (at least 10 characters).'
  return errors
}

function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-sky">
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass =
  'w-full rounded-lg border border-line bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted/70 focus:border-sky focus:ring-2 focus:ring-sky/20'

export default function ContactForm({ showBudget = false }) {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setSent(true)
      setValues(INITIAL)
    }
  }

  if (sent) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-background p-10 text-center"
      >
        <CheckCircle2 className="size-12 text-sky" aria-hidden="true" />
        <h3 className="text-2xl font-bold">Message sent!</h3>
        <p className="max-w-sm leading-relaxed text-muted">
          Thanks for reaching out. I&apos;ll get back to you within one business day.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="text-sm font-semibold text-sky hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-line bg-background p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input
            id="name"
            name="name"
            value={values.name}
            onChange={update}
            placeholder="Jane Cooper"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={inputClass}
          />
        </Field>
        <Field id="email" label="Email address" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={update}
            placeholder="jane@company.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={inputClass}
          />
        </Field>
      </div>
      {showBudget && (
        <Field id="budget" label="Project budget (optional)">
          <select id="budget" name="budget" value={values.budget} onChange={update} className={inputClass}>
            <option value="">Select a range</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      )}
      <Field id="message" label="Project details" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={update}
          placeholder="What are you building, and how can I help?"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${inputClass} resize-y`}
        />
      </Field>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky px-5 py-3 text-sm font-semibold text-paper transition hover:bg-sky-light"
      >
        Send message
        <Send className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}
