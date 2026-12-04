import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { CtaLink } from '@/components/site/cta-link'
import { Reveal } from '@/components/site/reveal'

const venues = [
  { title: 'Wedding Venues', text: 'Spaces for ceremonies and receptions.' },
  { title: 'Banquet Halls', text: 'Indoor halls for gatherings of every size.' },
  { title: 'Outdoor Lawns', text: 'Open-air settings for evening celebrations.' },
  { title: 'Farmhouses', text: 'Private getaways for parties and weekends.' },
  { title: 'Celebration Spaces', text: 'Birthdays, anniversaries and get-togethers.' },
  { title: 'Hotel and Venue Discovery', text: 'Hotels and venues for your occasion.' },
]

export function PartyInVenues() {
  return (
    <section aria-labelledby="partyin-title" className="section-y">
      <div className="container-site flex flex-col">
        <Reveal variant="image" className="relative aspect-[4/3] overflow-hidden rounded-2xl md:aspect-[16/7]">
          <Image
            src="/images/banquet.png"
            alt="A banquet hall set with round tables, floral centrepieces and warm chandeliers"
            fill
            sizes="(min-width: 1280px) 1180px, 100vw"
            className="object-cover"
          />
        </Reveal>

        <div className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-7 lg:pt-0">
          <Reveal className="relative hidden lg:col-span-4 lg:-mt-40 lg:block">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border-8 border-background">
              <Image
                src="/images/farmhouse.png"
                alt="A farmhouse courtyard prepared for a private celebration"
                fill
                sizes="400px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-10 lg:col-span-7 lg:col-start-6 lg:pt-16">
            <Reveal className="flex flex-col gap-4">
              <p className="eyebrow">Party-In · Hotels & Venues</p>
              <h2 id="partyin-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
                Find the Perfect Venue for Every Celebration.
              </h2>
              <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                Discover beautiful banquet halls, lawns, farmhouses and celebration spaces for your special occasions.
              </p>
            </Reveal>

            <ul className="grid sm:grid-cols-2 sm:gap-x-8">
              {venues.map((v, i) => (
                <Reveal as="li" key={v.title} delay={(i % 2) * 80} className="group flex items-start justify-between gap-4 border-t border-border py-5">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-xl font-semibold tracking-tight">{v.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                  </div>
                  <ArrowRight className="mt-1 size-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Reveal>
              ))}
            </ul>
            <CtaLink href="/hotels-venues" variant="outline" className="self-start">
              Explore Party-In
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
