import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'

const eatIn = ['Discover restaurants', 'Explore menus', 'Reserve tables', 'Live Countdown Food Offers', 'On-Table Ordering', 'Self Pickup']
const clubIn = ['Nightclubs', 'DJ nights', 'Concerts', 'Comedy shows', 'Festivals', 'Live music', 'Sports & college events', 'Event tickets']
const partyIn = ['Banquet halls', 'Farmhouses', 'Lawns', 'Party venues', 'Celebration spaces', 'Hotel & venue discovery']

function ExploreLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-sm font-semibold text-primary"
    >
      <span className="underline-offset-4 group-hover:underline">{label}</span>
      <span className="grid size-8 place-items-center rounded-full border border-primary/30 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </span>
    </Link>
  )
}

export function Experiences() {
  return (
    <section id="experiences" aria-labelledby="experiences-title" className="section-y">
      <div className="container-site flex flex-col gap-12 md:gap-16">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <p className="eyebrow">Explore</p>
            <h2
              id="experiences-title"
              className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl lg:text-6xl"
            >
              Three Experiences. One Connected Lifestyle.
            </h2>
          </div>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
            From everyday dining to unforgettable nights and celebrations, explore everything your city has to offer.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Eat-In: wide editorial frame with an inline index */}
          <Reveal as="article" className="flex flex-col gap-6 lg:col-span-7">
            <Link href="/eat-in" className="group relative block aspect-[16/11] overflow-hidden rounded-2xl" tabIndex={-1} aria-hidden="true">
              <Image
                src="/images/eat-in.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </Link>
            <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-10">
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Food & Dining</p>
                <h3 className="font-display text-4xl font-semibold tracking-tight">Eat-In</h3>
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-pretty leading-relaxed text-foreground/80">
                  {eatIn.map((item, i) => (
                    <span key={item}>
                      {item}
                      {i < eatIn.length - 1 && <span className="px-2 text-primary" aria-hidden="true">/</span>}
                    </span>
                  ))}
                </p>
                <ExploreLink href="/eat-in" label="Explore Eat-In" />
              </div>
            </div>
          </Reveal>

          {/* Club-In: poster-like mint panel */}
          <Reveal as="article" delay={120} className="flex flex-col overflow-hidden rounded-2xl bg-mint lg:col-span-5">
            <div className="group relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-[5/4]">
              <Image
                src="/images/club-in.png"
                alt="Crowd with raised hands at a concert under stage lights"
                fill
                sizes="(min-width: 1024px) 500px, 100vw"
                className="object-cover object-[center_35%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-1 flex-col gap-6 p-6 md:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-4xl font-semibold tracking-tight">Club-In</h3>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Events & Nightlife</p>
              </div>
              <ul className="flex flex-col font-display text-lg font-medium uppercase leading-snug tracking-wide text-foreground">
                {clubIn.map((item) => (
                  <li key={item} className="border-t border-foreground/10 py-1.5">
                    {item}
                  </li>
                ))}
              </ul>
              <ExploreLink href="/party-events" label="Explore Club-In" />
            </div>
          </Reveal>

          {/* Party-In: cinematic band with an overlaid caption */}
          <Reveal as="article" className="relative lg:col-span-12">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl md:aspect-[21/9]">
              <Image
                src="/images/party-in.png"
                alt="An elegant outdoor lawn set for an evening celebration with string lights and floral décor"
                fill
                sizes="(min-width: 1280px) 1180px, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="relative mx-4 -mt-20 flex flex-col gap-5 rounded-2xl bg-background p-6 shadow-[0_24px_60px_-30px_rgba(20,41,29,0.45)] md:absolute md:right-8 md:bottom-8 md:mx-0 md:mt-0 md:max-w-md md:p-8">
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Venues & Celebrations</p>
                <h3 className="font-display text-4xl font-semibold tracking-tight">Party-In</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {partyIn.map((item) => (
                  <li key={item} className="rounded-full border border-border px-3 py-1.5 text-sm text-foreground/80">
                    {item}
                  </li>
                ))}
              </ul>
              <ExploreLink href="/hotels-venues" label="Explore Party-In" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
