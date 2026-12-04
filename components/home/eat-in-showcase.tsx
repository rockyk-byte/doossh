import Image from 'next/image'
import { CtaLink } from '@/components/site/cta-link'
import { Reveal } from '@/components/site/reveal'
import { cn } from '@/lib/utils'

const features = [
  { title: 'Table Reservations', text: 'Find restaurants and reserve your table.' },
  { title: 'Live Countdown Offers', text: 'Discover time-sensitive food deals.' },
  { title: 'On-Table Ordering', text: 'Browse menus and order directly from your seat.' },
  { title: 'Self Pickup', text: 'Place your order before arrival, skip the queue and save time.', highlight: true },
]

export function EatInShowcase() {
  return (
    <section aria-labelledby="eatin-title" className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-7">
        <div className="flex flex-col gap-10 lg:col-span-6">
          <Reveal className="flex flex-col gap-4">
            <p className="eyebrow">Eat-In</p>
            <h2 id="eatin-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
              Every Meal, From Discovery to the Final Bill.
            </h2>
          </Reveal>

          <ol className="flex flex-col">
            {features.map((f, i) => (
              <Reveal
                as="li"
                key={f.title}
                delay={i * 90}
                className={cn(
                  'grid grid-cols-[3rem_1fr] gap-4 border-t border-border py-6',
                  f.highlight && 'rounded-2xl border-t-0 bg-mint px-5 md:px-6',
                )}
              >
                <span className="pt-1 font-display text-sm font-semibold text-primary">0{i + 1}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="flex flex-wrap items-center gap-3 font-display text-2xl font-semibold tracking-tight">
                    {f.title}
                    {f.highlight && (
                      <span className="rounded-full bg-brand px-2.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-wider text-foreground">
                        Skip the queue
                      </span>
                    )}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <CtaLink href="/eat-in" variant="outline" className="self-start">
            Explore Eat-In
          </CtaLink>
        </div>

        <div className="relative lg:col-span-5 lg:col-start-8">
          <Reveal variant="image" className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/self-pickup.png"
              alt="A customer collecting a packed takeaway order from a restaurant counter"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal
            delay={200}
            className="relative mx-4 -mt-24 flex flex-col gap-5 rounded-2xl border border-border bg-background p-6 shadow-[0_24px_60px_-30px_rgba(20,41,29,0.45)] md:p-8 lg:absolute lg:-left-20 lg:bottom-10 lg:mx-0 lg:mt-0 lg:max-w-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Self Pickup</p>
            <p className="text-balance font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
              Order Before You Arrive. Pick Up Without the Wait.
            </p>
            <ol className="flex items-center gap-2 text-sm font-medium text-foreground">
              {['Order ahead', 'Arrive', 'Collect'].map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  {i > 0 && <span className="h-px w-5 bg-foreground/25" aria-hidden="true" />}
                  <span className={cn('rounded-full px-3 py-1', i === 2 ? 'bg-brand' : 'bg-muted')}>{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
