import { BusinessForm } from '@/components/forms/business-form'
import { Reveal } from '@/components/site/reveal'

export function Registration({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const Heading = headingLevel
  return (
    <section id="register" aria-labelledby="register-title" className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-7">
        <Reveal className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="eyebrow">Registration</p>
          <Heading id="register-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
            List Your Business on <span className="mark">DOOSSH.</span>
          </Heading>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Tell us about your business and our team will get in touch.
          </p>
          <ol className="flex flex-col">
            {['Submit your details', 'Our team gets in touch', 'Complete onboarding', 'Get listed, subject to approval'].map(
              (s, i) => (
                <li key={s} className="flex items-center gap-4 border-t border-border py-3 text-sm font-medium">
                  <span className="font-display text-primary">0{i + 1}</span>
                  {s}
                </li>
              ),
            )}
          </ol>
        </Reveal>
        <Reveal delay={120} className="rounded-3xl border border-border bg-background p-6 shadow-[0_24px_60px_-30px_rgba(20,41,29,0.25)] md:p-10 lg:col-span-7 lg:col-start-6">
          <BusinessForm />
        </Reveal>
      </div>
    </section>
  )
}
