import { Reveal } from '@/components/site/reveal'

const moments = [
  {
    when: 'Friday, early evening',
    name: 'Eat-In',
    line: 'Dinner, sorted.',
    text: 'Reserve a table, catch a live countdown offer, order from your seat — or order ahead with Self Pickup.',
  },
  {
    when: 'Friday, late',
    name: 'Club-In',
    line: 'Then, the night.',
    text: 'Find a DJ night, concert or comedy show and book your entry, seats or table.',
  },
  {
    when: 'Next month',
    name: 'Party-In',
    line: 'A celebration to plan.',
    text: 'Discover banquet halls, lawns and farmhouses, and enquire about the right venue.',
  },
]

export function Connected() {
  return (
    <section aria-labelledby="connected-title" className="section-y border-t border-border">
      <div className="container-site flex flex-col gap-14 md:gap-20">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <p className="eyebrow">One connected lifestyle</p>
          <h2 id="connected-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
            One App. <span className="mark">Three Experiences.</span>
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Food, events and venues usually live in different apps. DOOSSH connects them, so one plan flows into the
            next — from dinner, to a night out, to the celebrations worth planning for.
          </p>
        </Reveal>

        <Reveal className="relative">
          <div className="absolute top-[11px] left-0 hidden h-px w-full bg-border md:block" aria-hidden="true">
            <div className="journey-fill h-px w-full bg-primary" />
          </div>
          <div className="absolute top-0 bottom-0 left-[11px] w-px bg-border md:hidden" aria-hidden="true">
            <div className="journey-fill-y h-full w-px bg-primary" />
          </div>
          <ol className="grid gap-10 md:grid-cols-3 md:gap-7">
            {moments.map((m, i) => (
              <li key={m.name} className="relative flex flex-col gap-5 pl-10 md:pl-0">
                <span
                  className="journey-node absolute top-0 left-0 size-6 rounded-full border-2 border-border md:static"
                  style={{ '--node-delay': `${400 + i * 550}ms` } as React.CSSProperties}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-3">
                  <p className="text-sm font-medium text-muted-foreground">{m.when}</p>
                  <p className="font-display text-5xl font-semibold tracking-tight text-primary md:text-6xl">{m.name}</p>
                  <h3 className="font-display text-2xl font-medium tracking-tight">{m.line}</h3>
                  <p className="max-w-xs text-pretty leading-relaxed text-muted-foreground">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
