import Image from 'next/image'
import { Clock } from 'lucide-react'
import { CtaLink } from '@/components/site/cta-link'

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="container-site flex flex-col gap-10 lg:gap-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-7">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <p className="eyebrow">Food · Nights · Celebrations</p>
            <h1
              id="hero-title"
              className="text-balance font-display text-5xl font-semibold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-[5.75rem]"
            >
              Three Experiences. <span className="mark">One Super App.</span>
            </h1>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5 lg:pb-2">
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Reserve tables, discover live countdown offers, order from your seat and use Self Pickup to skip the
              queue. Plus explore events, book tickets and discover celebration venues.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <CtaLink href="/#download">Download App</CtaLink>
              <CtaLink href="/#experiences" variant="outline">
                Explore Experiences
              </CtaLink>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[16/10] lg:aspect-[16/7]">
            <Image
              src="/images/hero.png"
              alt="Friends sharing dinner on a rooftop restaurant terrace overlooking the city at golden hour"
              fill
              priority
              sizes="(min-width: 1280px) 1180px, 100vw"
              className="object-cover object-[60%_center]"
            />
          </div>

          <div className="relative -mt-14 ml-4 flex max-w-sm overflow-hidden rounded-2xl bg-background shadow-[0_24px_60px_-28px_rgba(20,41,29,0.45)] sm:absolute sm:bottom-6 sm:left-6 sm:mt-0 sm:ml-0 md:bottom-8 md:left-8">
            <div className="flex w-16 shrink-0 items-center justify-center bg-brand">
              <Clock className="size-6 text-foreground" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1 border-l border-dashed border-foreground/25 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Self Pickup</p>
              <p className="font-display text-xl font-semibold leading-tight text-foreground">
                Order Ahead. Skip the Queue. Save Time.
              </p>
            </div>
          </div>

          <p className="mt-6 hidden max-w-xs text-right text-sm leading-relaxed text-muted-foreground sm:absolute sm:right-0 sm:-bottom-14 sm:mt-0 sm:block">
            {"Your city's best food, nights & celebrations — one app."}
          </p>
        </div>
      </div>
    </section>
  )
}
