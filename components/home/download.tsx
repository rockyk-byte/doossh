import { Reveal } from '@/components/site/reveal'
import { StoreButtons } from '@/components/site/store-buttons'

const words = ['Discover.', 'Book.', 'Dine.', 'Celebrate.']

const inside = [
  { name: 'Eat-In', items: 'Reserve · Countdown offers · On-table ordering · Self Pickup' },
  { name: 'Club-In', items: 'Nightlife · Concerts · Comedy · Event tickets' },
  { name: 'Party-In', items: 'Banquet halls · Lawns · Farmhouses · Venues' },
]

export function Download() {
  return (
    <section id="download" aria-labelledby="download-title" className="section-y bg-mint">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-7">
        <Reveal className="lg:col-span-7">
          <h2 id="download-title" className="font-display text-6xl font-semibold leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl">
            {words.map((w, i) => (
              <span key={w} className="block">
                {i === words.length - 1 ? <span className="mark">{w}</span> : w}
              </span>
            ))}
            <span className="sr-only"> All in DOOSSH.</span>
          </h2>
        </Reveal>

        <Reveal delay={150} className="flex flex-col gap-8 lg:col-span-5">
          <p className="text-pretty text-lg leading-relaxed text-foreground/80">
            Download DOOSSH to explore restaurants, live food offers, Self Pickup, events, nightlife and celebration
            venues — all in one app.
          </p>
          <StoreButtons />
          <dl className="flex flex-col">
            {inside.map((x) => (
              <div key={x.name} className="flex flex-col gap-0.5 border-t border-foreground/10 py-3 sm:flex-row sm:gap-4">
                <dt className="w-24 shrink-0 font-display font-semibold text-primary">{x.name}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{x.items}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
