'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Field, describedBy, inputClass } from '@/components/forms/field'
import { FormStatus } from '@/components/forms/form-status'
import { emailPattern, submitForm, type SubmitResult } from '@/lib/forms'
import { formEndpoints } from '@/lib/site'
import { cn } from '@/lib/utils'

const topics = ['General enquiry', 'App support', 'Business support', 'Partnerships', 'Other']

type Values = { name: string; email: string; topic: string; message: string }
type Errors = Partial<Record<keyof Values, string>>
const initial: Values = { name: '', email: '', topic: topics[0], message: '' }

function validate(v: Values): Errors {
  const e: Errors = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!v.email.trim()) e.email = 'Enter an email address.'
  else if (!emailPattern.test(v.email.trim())) e.email = 'Enter a valid email address, like name@email.com.'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<SubmitResult | null>(null)

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setResult(null)
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    setPending(true)
    const res = await submitForm(formEndpoints.contact, values)
    setPending(false)
    setResult(res)
    if (res.status === 'success') setValues(initial)
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="contact-name" label="Your name" required error={errors.name}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('contact-name', errors.name)}
            className={cn(inputClass, 'h-12')}
          />
        </Field>
        <Field id="contact-email" label="Email address" required error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('contact-email', errors.email)}
            className={cn(inputClass, 'h-12')}
          />
        </Field>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-semibold text-foreground">What is it about?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <label
              key={t}
              className="cursor-pointer rounded-full border border-input px-4 py-2 text-sm font-medium transition-colors has-checked:border-primary has-checked:bg-mint has-checked:text-primary has-focus-visible:ring-3 has-focus-visible:ring-primary/20"
            >
              <input
                type="radio"
                name="topic"
                value={t}
                checked={values.topic === t}
                onChange={() => update('topic', t)}
                className="sr-only"
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="contact-message" label="Message" required error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy('contact-message', errors.message)}
          className={cn(inputClass, 'resize-y py-3 leading-relaxed')}
        />
      </Field>

      <FormStatus result={result} successText="Thank you. Your message was sent and the team will get back to you." />

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-13 items-center justify-center gap-2 self-start rounded-full bg-primary px-7 font-semibold text-primary-foreground transition-colors duration-300 hover:bg-foreground disabled:opacity-70"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {pending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
