import { CalendarCheck, Clock, Layers, MapPinned, ShoppingBag, Sparkles, Ticket } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'

const reasons = [
  { title: 'One app for multiple lifestyle experiences', text: 'Food, nights and celebrations together.', Icon: Layers },
  { title: 'Easy restaurant discovery and reservations', text: 'Find a place and reserve your table.', Icon: CalendarCheck },
  { title: 'Live countdown offers', text: 'Time-sensitive deals from participating restaurants.', Icon: Clock },
  { title: 'Self Pickup', text: 'Order ahead and collect without the wait.', Icon: ShoppingBag },
  { title: 'Events and nightlife discovery', text: 'Clubs, concerts, comedy and festivals.', Icon: Ticket },
  { title: 'Party venue discovery', text: 'Halls, lawns and farmhouses for occasions.', Icon: Sparkles },
  { title: 'Simple and smooth experience', text: 'Clear flows from discovery to experience.', Icon: MapPinned },
]

export function WhyDoossh() {
  return (
    <section aria-labelledby="why-title" className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-7">
        <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="eyebrow">Why DOOSSH</p>
          <h2 id="why-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
            Built for the Way You Go Out.
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Less switching between apps. More time for the meal, the night and the people.
          </p>
        </Reveal>

        <ul className="grid sm:grid-cols-2 sm:gap-x-8 lg:col-span-7 lg:col-start-6">
          {reasons.map(({ title, text, Icon }, i) => (
            <Reveal as="li" key={title} delay={(i % 2) * 80} className="flex gap-4 border-t border-border py-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-pretty font-semibold leading-snug text-foreground">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
