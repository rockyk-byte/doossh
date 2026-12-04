import Image from 'next/image'
import { Check } from 'lucide-react'
import { CtaLink } from '@/components/site/cta-link'
import { Reveal } from '@/components/site/reveal'

const points = ['Reach more customers', 'Promote offers and events', 'Manage bookings and orders', 'Grow digitally']

export function BusinessPromo() {
  return (
    <section aria-labelledby="biz-promo-title" className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-7">
        <Reveal variant="image" className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-5">
          <Image
            src="/images/business-owner.png"
            alt="A restaurant owner standing in her café"
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal className="flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">For businesses</p>
            <h2 id="biz-promo-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
              Grow Your Business With DOOSSH.
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Join DOOSSH and connect with customers looking for food, events, nightlife and celebration venues.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-xl border border-border px-4 py-3.5 font-medium">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand">
                  <Check className="size-3.5 text-foreground" aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/list-your-business">List Your Business</CtaLink>
            <CtaLink href="/for-businesses" variant="outline">
              Learn more
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
