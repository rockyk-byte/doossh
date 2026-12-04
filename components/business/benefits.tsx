import { Building2, CalendarCheck, Eye, Megaphone, Ticket, UtensilsCrossed } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'

const benefits = [
  { title: 'Business Visibility', text: 'Showcase your business to potential customers.', Icon: Eye },
  { title: 'Offers & Promotions', text: 'Highlight available offers and experiences where supported.', Icon: Megaphone },
  { title: 'Bookings & Enquiries', text: 'Connect with customers interested in your business.', Icon: CalendarCheck },
  { title: 'Events & Ticket Discovery', text: 'Showcase events and ticket opportunities where supported.', Icon: Ticket },
  { title: 'Food Discovery', text: 'Help customers discover your restaurant and dining experiences.', Icon: UtensilsCrossed },
  { title: 'Venue Discovery', text: 'Showcase celebration spaces and venues.', Icon: Building2 },
]

export function Benefits() {
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-7">
        <Reveal className="flex flex-col gap-4 lg:col-span-5">
          <p className="eyebrow">Benefits</p>
          <h2 id="benefits-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
            Everything Your Business Needs to Get Discovered.
          </h2>
        </Reveal>
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-12">
          {benefits.map(({ title, text, Icon }, i) => (
            <Reveal as="li" key={title} delay={(i % 2) * 80} className="flex items-start gap-5 border-t border-border py-8">
              <Icon className="mt-1 size-6 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl font-semibold tracking-tight">{title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
