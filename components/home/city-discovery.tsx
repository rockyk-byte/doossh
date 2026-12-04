import Image from 'next/image'
import { Music2, PartyPopper, UtensilsCrossed } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'

const stops = [
  {
    label: 'Eat-In',
    title: 'Food around you',
    text: 'Restaurants, menus, tables and live countdown offers nearby.',
    Icon: UtensilsCrossed,
    pos: 'left-[14%] top-[62%]',
  },
  {
    label: 'Club-In',
    title: 'Nights & events',
    text: 'Clubs, concerts, comedy and festivals happening in your city.',
    Icon: Music2,
    pos: 'left-[48%] top-[28%]',
  },
  {
    label: 'Party-In',
    title: 'Places to celebrate',
    text: 'Banquet halls, lawns and farmhouses for your next occasion.',
    Icon: PartyPopper,
    pos: 'left-[80%] top-[56%]',
  },
]

export function CityDiscovery() {
  return (
    <section aria-labelledby="city-title" className="section-y bg-mint">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-7">
        <Reveal className="flex flex-col gap-8 lg:col-span-4">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">City discovery</p>
            <h2 id="city-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
              {"Discover What's Happening in Your City."}
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Find great food, exciting events and beautiful places around you.
            </p>
          </div>
          <ol className="flex flex-col">
            {stops.map(({ label, title, text, Icon }) => (
              <li key={label} className="flex gap-4 border-t border-foreground/10 py-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-background text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <p className="font-semibold text-foreground">
                    {title} <span className="text-sm font-medium text-primary">· {label}</span>
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal variant="image" className="relative lg:col-span-8">
          <figure className="flex flex-col gap-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[16/11]">
              <Image
                src="/images/city.png"
                alt="Aerial view of a green Indian city neighbourhood with tree-lined roads"
                fill
                sizes="(min-width: 1024px) 780px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-background/25" aria-hidden="true" />
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 size-full"
                aria-hidden="true"
              >
                <path
                  d="M14 62 C 24 40, 36 26, 48 28 S 70 46, 80 56"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.6"
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  className="opacity-70"
                  style={{ strokeWidth: 6 }}
                />
                <path
                  d="M14 62 C 24 40, 36 26, 48 28 S 70 46, 80 56"
                  fill="none"
                  stroke="#007d3c"
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  className="route-path"
                  style={{ strokeWidth: 3 }}
                />
              </svg>
              {stops.map(({ label, Icon, pos }) => (
                <div key={label} className={`absolute ${pos} -translate-x-1/2 -translate-y-1/2`}>
                  <div className="relative flex flex-col items-center gap-2">
                    <span className="relative grid size-11 place-items-center">
                      <span className="marker-pulse absolute inset-0 rounded-full bg-brand/60" aria-hidden="true" />
                      <span className="relative grid size-11 place-items-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-lg">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="whitespace-nowrap rounded-full bg-background px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
                      {label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <figcaption className="text-sm text-muted-foreground">
              Illustrative view. Explore live listings near you in the DOOSSH app.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
