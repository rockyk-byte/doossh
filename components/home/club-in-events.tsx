import Image from 'next/image'
import { CtaLink } from '@/components/site/cta-link'
import { Reveal } from '@/components/site/reveal'

const highlights = [
  'Nightclub Entry Tickets',
  'Seat & Table Booking',
  'VIP and Lounge Tables',
  'Early Ticket Offers',
  'Festivals and Live Music',
  'Sports and College Events',
  'Event Discovery',
]

export function ClubInEvents() {
  return (
    <section aria-labelledby="clubin-title" className="section-y bg-muted">
      <div className="container-site flex flex-col gap-12 md:gap-16">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="eyebrow">Club-In</p>
            <h2 id="clubin-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl lg:text-6xl">
              {"Your City's Nights, Concerts & VIP Experiences."}
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-lg leading-relaxed text-muted-foreground">
            Explore exciting nightlife, live concerts, festivals and events happening around you.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-12 md:grid-rows-[repeat(2,minmax(0,1fr))] md:gap-6">
          <Reveal variant="image" className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl md:col-span-8 md:row-span-2 md:aspect-auto md:min-h-[520px]">
            <Image
              src="/images/dj-night.png"
              alt="A DJ performing to a packed dance floor under coloured lights"
              fill
              sizes="(min-width: 768px) 780px, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal variant="image" className="relative aspect-[3/4] overflow-hidden rounded-2xl md:col-span-4 md:aspect-auto">
            <Image
              src="/images/live-music.png"
              alt="A singer performing live on stage with a guitar"
              fill
              sizes="(min-width: 768px) 380px, 50vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal variant="image" className="relative aspect-[3/4] overflow-hidden rounded-2xl md:col-span-4 md:aspect-auto">
            <Image
              src="/images/festival.png"
              alt="An open-air music festival crowd at dusk"
              fill
              sizes="(min-width: 768px) 380px, 50vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-7">
          <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-2 font-display text-2xl font-medium leading-snug tracking-tight text-foreground md:text-3xl lg:col-span-9">
            {highlights.map((h, i) => (
              <li key={h} className="flex items-baseline gap-3">
                <span>{h}</span>
                {i < highlights.length - 1 && (
                  <span className="text-primary/50" aria-hidden="true">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className="lg:col-span-3 lg:flex lg:items-end lg:justify-end">
            <CtaLink href="/party-events">Explore Club-In</CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
