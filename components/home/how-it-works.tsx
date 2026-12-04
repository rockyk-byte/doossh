import { Reveal } from '@/components/site/reveal'

const steps = [
  { title: 'Discover', text: 'Find restaurants, offers, events and venues around you.' },
  { title: 'Choose', text: 'Reserve, order, book tickets or use Self Pickup.' },
  { title: 'Enjoy', text: 'Visit, collect, celebrate and enjoy the experience.' },
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="section-y bg-muted">
      <div className="container-site flex flex-col gap-14 md:gap-20">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <p className="eyebrow">How it works</p>
            <h2 id="how-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
              From Discovery to the Experience.
            </h2>
          </div>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
            Three steps, whether {"it's"} tonight&apos;s dinner, a weekend concert or a family celebration.
          </p>
        </Reveal>

        <Reveal className="relative">
          <div className="absolute top-[11px] left-0 hidden h-0.5 w-full rounded-full bg-foreground/10 md:block" aria-hidden="true">
            <div className="journey-fill h-0.5 w-full rounded-full bg-primary" />
          </div>
          <div className="absolute top-0 bottom-0 left-[11px] w-0.5 bg-foreground/10 md:hidden" aria-hidden="true">
            <div className="journey-fill-y h-full w-0.5 bg-primary" />
          </div>
          <ol className="grid gap-12 md:grid-cols-3 md:gap-7">
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex flex-col gap-6 pl-12 md:pl-0">
                <span
                  className="journey-node absolute top-0 left-0 size-6 rounded-full border-2 border-foreground/15 md:static"
                  style={{ '--node-delay': `${300 + i * 600}ms` } as React.CSSProperties}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-3">
                  <span className="font-display text-sm font-semibold text-primary">Step 0{i + 1}</span>
                  <h3 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{s.title}</h3>
                  <p className="max-w-xs text-pretty leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
