'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Field, describedBy, inputClass } from '@/components/forms/field'
import { FormStatus } from '@/components/forms/form-status'
import { emailPattern, phonePattern, submitForm, type SubmitResult } from '@/lib/forms'
import { formEndpoints } from '@/lib/site'
import { cn } from '@/lib/utils'

const businessTypes = [
  'Restaurant',
  'Café',
  'Club',
  'Pub',
  'Bar',
  'Lounge',
  'Event Organiser',
  'Party Hall',
  'Banquet',
  'Venue',
  'Experience',
  'Other',
]

type Values = {
  businessName: string
  ownerName: string
  businessType: string
  phone: string
  email: string
  message: string
  consent: boolean
}

type Errors = Partial<Record<keyof Values, string>>

const initial: Values = { businessName: '', ownerName: '', businessType: '', phone: '', email: '', message: '', consent: false }

function validate(v: Values): Errors {
  const e: Errors = {}
  if (!v.businessName.trim()) e.businessName = 'Enter your business name.'
  if (!v.ownerName.trim()) e.ownerName = 'Enter the owner’s name.'
  if (!v.businessType) e.businessType = 'Choose your business type.'
  if (!v.phone.trim()) e.phone = 'Enter a phone number.'
  else if (!phonePattern.test(v.phone.trim())) e.phone = 'Enter a valid 10-digit mobile number.'
  if (!v.email.trim()) e.email = 'Enter an email address.'
  else if (!emailPattern.test(v.email.trim())) e.email = 'Enter a valid email address, like name@business.com.'
  if (!v.consent) e.consent = 'Please confirm you agree to be contacted.'
  return e
}

export function BusinessForm() {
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
      document.getElementById(`biz-${firstInvalid}`)?.focus()
      return
    }
    setPending(true)
    const res = await submitForm(formEndpoints.businessListing, values)
    setPending(false)
    setResult(res)
    if (res.status === 'success') setValues(initial)
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6" aria-describedby="biz-form-note">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="biz-businessName" label="Business name" required error={errors.businessName}>
          <input
            id="biz-businessName"
            name="businessName"
            autoComplete="organization"
            value={values.businessName}
            onChange={(e) => update('businessName', e.target.value)}
            aria-invalid={!!errors.businessName}
            aria-describedby={describedBy('biz-businessName', errors.businessName)}
            className={cn(inputClass, 'h-12')}
          />
        </Field>
        <Field id="biz-ownerName" label="Owner name" required error={errors.ownerName}>
          <input
            id="biz-ownerName"
            name="ownerName"
            autoComplete="name"
            value={values.ownerName}
            onChange={(e) => update('ownerName', e.target.value)}
            aria-invalid={!!errors.ownerName}
            aria-describedby={describedBy('biz-ownerName', errors.ownerName)}
            className={cn(inputClass, 'h-12')}
          />
        </Field>
      </div>

      <Field id="biz-businessType" label="Business type" required error={errors.businessType}>
        <select
          id="biz-businessType"
          name="businessType"
          value={values.businessType}
          onChange={(e) => update('businessType', e.target.value)}
          aria-invalid={!!errors.businessType}
          aria-describedby={describedBy('biz-businessType', errors.businessType)}
          className={cn(inputClass, 'h-12 appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10')}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2314291d' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="" disabled>
            Select a type
          </option>
          {businessTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="biz-phone" label="Phone number" required error={errors.phone}>
          <input
            id="biz-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            value={values.phone}
            onChange={(e) => update('phone', e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('biz-phone', errors.phone)}
            className={cn(inputClass, 'h-12')}
          />
        </Field>
        <Field id="biz-email" label="Email address" required error={errors.email}>
          <input
            id="biz-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@business.com"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('biz-email', errors.email)}
            className={cn(inputClass, 'h-12')}
          />
        </Field>
      </div>

      <Field id="biz-message" label="Message">
        <textarea
          id="biz-message"
          name="message"
          rows={4}
          placeholder="Tell us about your business, location or what you'd like to promote."
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          className={cn(inputClass, 'resize-y py-3 leading-relaxed')}
        />
      </Field>

      <div className="flex flex-col gap-2">
        <label htmlFor="biz-consent" className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-foreground">
          <input
            id="biz-consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(e) => update('consent', e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy('biz-consent', errors.consent)}
            className="mt-0.5 size-5 shrink-0 accent-primary"
          />
          <span>
            I agree to be contacted by the DOOSSH team about listing my business.
            <span className="text-primary" aria-hidden="true">
              {' *'}
            </span>
          </span>
        </label>
        {errors.consent && (
          <p id="biz-consent-error" className="pl-8 text-sm font-medium text-destructive">
            {errors.consent}
          </p>
        )}
      </div>

      <FormStatus result={result} successText="Thank you. Your business details were sent and our team will get in touch." />

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-7 font-semibold text-primary-foreground transition-colors duration-300 hover:bg-foreground disabled:opacity-70"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {pending ? 'Submitting…' : 'Submit Business Listing'}
      </button>
      <p id="biz-form-note" className="text-sm text-muted-foreground">
        Fields marked * are required.
      </p>
    </form>
  )
}
