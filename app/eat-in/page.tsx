import type { Metadata } from 'next'
import { CtaLink } from '@/components/site/cta-link'
import { FaqSection } from '@/components/site/faq-section'
import { FeatureRow } from '@/components/site/feature-row'
import { FinalCta } from '@/components/site/final-cta'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { consumerFaqs } from '@/lib/faqs'

export const metadata: Metadata = {
  title: 'Eat-In — Restaurants, Offers & Self Pickup',
  description:
    'Discover restaurants, reserve tables, unlock Live Countdown Offers, order from your seat and skip the queue with Self Pickup on DOOSSH.',
}

const jumpLinks = [
  { label: 'Discover', href: '#discover' },
  { label: 'Reserve', href: '#reserve' },
  { label: 'Countdown Offers', href: '#offers' },
  { label: 'On-Table Ordering', href: '#ordering' },
  { label: 'Self Pickup', href: '#pickup' },
]

export default function EatInPage() {
  return (
    <>
      <PageHero
        eyebrow="Eat-In"
        title={
          <>
            Find Your Table. <span className="mark">Skip the Wait.</span>
          </>
        }
        text="Discover restaurants near you, reserve a table, catch live food offers, order from your seat or pick up on the way."
        image={{ src: '/images/eat-in.png', alt: 'Friends sharing dishes at a busy restaurant table' }}
      >
        <CtaLink href="/#download">Download App</CtaLink>
        <CtaLink href="#discover" variant="outline">
          Explore Eat-In
        </CtaLink>
      </PageHero>

      <nav aria-label="Eat-In features" className="sticky top-[72px] z-20 border-y border-border bg-background/90 backdrop-blur">
        <ul className="container-site flex gap-2 overflow-x-auto py-3">
          {jumpLinks.map((l) => (
            <li key={l.href} className="shrink-0">
              <a
                href={l.href}
                className="inline-flex rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-mint hover:text-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="eat-features-title" className="section-y">
        <h2 id="eat-features-title" className="sr-only">
          Eat-In features
        </h2>
        <div className="container-site flex flex-col gap-24 md:gap-32">
          <FeatureRow
            id="discover"
            eyebrow="Restaurant discovery"
            title="Restaurants Worth Going Out For."
            text="Browse restaurants and cafés around you by cuisine, mood and occasion — from everyday favourites to special nights."
            points={['Search by cuisine and area', 'Menus and photos in the app', 'Places for every occasion']}
            image={{ src: '/images/dining-room.png', alt: 'A warmly lit restaurant dining room' }}
          />
          <FeatureRow
            id="reserve"
            reverse
            eyebrow="Table reservations"
            title="Reserve Before You Leave Home."
            text="Pick a date, time and party size, and arrive to a table that's ready for you at participating restaurants."
            points={['Choose time and party size', 'Booking details in one place']}
            image={{ src: '/images/hero.png', alt: 'Friends at a reserved rooftop table' }}
          />
        </div>
      </section>

      <section id="offers" aria-labelledby="offers-title" className="section-y bg-primary text-primary-foreground">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-7">
          <Reveal className="flex flex-col gap-5 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Live Countdown Offers</p>
            <h2 id="offers-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
              Great Deals Don&apos;t Wait. Neither Should You.
            </h2>
            <p className="max-w-lg text-pretty text-lg leading-relaxed text-primary-foreground/80">
              Time-sensitive food deals from participating restaurants. Every offer shows how long it&apos;s live, so you
              know exactly what&apos;s available right now.
            </p>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
            <div className="flex flex-col gap-4 rounded-3xl bg-background p-6 text-foreground md:p-8" aria-label="Example offer">
              <span className="self-start rounded-full bg-mint px-3 py-1 text-xs font-semibold text-primary">Example offer</span>
              <p className="font-display text-2xl font-semibold">Lunch combo offer</p>
              <div className="flex gap-3 font-display" aria-hidden="true">
                {[
                  ['00', 'hrs'],
                  ['42', 'min'],
                  ['18', 'sec'],
                ].map(([n, u]) => (
                  <div key={u} className="flex flex-1 flex-col items-center rounded-2xl bg-muted py-4">
                    <span className="text-4xl font-semibold tabular-nums">{n}</span>
                    <span className="text-xs text-muted-foreground">{u}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">Illustrative only. Live offers appear in the app.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="eat-more-title" className="section-y">
        <h2 id="eat-more-title" className="sr-only">
          Ordering and pickup
        </h2>
        <div className="container-site flex flex-col gap-24 md:gap-32">
          <FeatureRow
            id="ordering"
            eyebrow="On-Table Ordering"
            title="Order From Your Seat."
            text="At participating restaurants, browse the menu in the app and place your order directly from your table — no waving for attention."
            image={{ src: '/images/chef-plating.png', alt: 'A chef finishing a plated dish in the kitchen' }}
          />
          <FeatureRow
            id="pickup"
            reverse
            eyebrow="Self Pickup"
            title="Order Ahead. Walk In. Pick Up."
            text="Place your order before you arrive, skip the queue and collect your food when it's ready."
            points={['Skip the queue', 'Collect when ready', 'Save time on busy days']}
            image={{ src: '/images/self-pickup.png', alt: 'A customer collecting a takeaway order at a counter' }}
          />
        </div>
      </section>

      <FaqSection title="Eat-In, Explained." items={consumerFaqs.slice(1, 4)} />
      <FinalCta
        title="Hungry? Start in the App."
        text="Download DOOSSH to discover restaurants, live offers and Self Pickup near you."
        secondary={{ label: 'List Your Restaurant', href: '/list-your-business' }}
      />
    </>
  )
}
