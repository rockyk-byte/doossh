import { Reveal } from '@/components/site/reveal'

const steps = [
  { title: 'Submit Your Business Details.', text: 'Share a few details through the registration form.' },
  { title: 'Our Team Gets in Touch.', text: 'We reach out to understand your business.' },
  { title: 'Complete the Onboarding Process.', text: 'We guide you through setting up your listing.' },
  { title: 'Get Your Business Listed.', text: 'Subject to approval and supported onboarding.' },
]

export function BusinessSteps() {
  return (
    <section aria-labelledby="biz-steps-title" className="section-y bg-mint">
      <div className="container-site flex flex-col gap-14">
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <p className="eyebrow">How it works</p>
          <h2 id="biz-steps-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
            Getting Started Is Simple.
          </h2>
        </Reveal>
        <Reveal className="relative">
          <div className="absolute top-[11px] left-0 hidden h-0.5 w-full bg-foreground/10 lg:block" aria-hidden="true">
            <div className="journey-fill h-0.5 w-full bg-primary" />
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-5">
                <span
                  className="journey-node size-6 rounded-full border-2 border-foreground/15"
                  style={{ '--node-delay': `${300 + i * 450}ms` } as React.CSSProperties}
                  aria-hidden="true"
                />
                <span className="font-display text-sm font-semibold text-primary">Step 0{i + 1}</span>
                <h3 className="text-pretty font-display text-2xl font-semibold leading-tight tracking-tight">{s.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
