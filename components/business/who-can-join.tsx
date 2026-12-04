import Image from 'next/image'
import { Reveal } from '@/components/site/reveal'

const groups = [
  { name: 'Food', image: '/images/chef-plating.png', alt: 'A chef plating a dish', items: ['Restaurant', 'Café'] },
  {
    name: 'Nights',
    image: '/images/rooftop-lounge.png',
    alt: 'A rooftop lounge at dusk',
    items: ['Nightclub', 'Pub', 'Bar', 'Lounge', 'Rooftop', 'Event Organiser'],
  },
  { name: 'Celebrations', image: '/images/banquet.png', alt: 'A decorated banquet hall', items: ['Banquet', 'Venue'] },
]

export function WhoCanJoin() {
  return (
    <section aria-labelledby="join-title" className="section-y bg-muted">
      <div className="container-site flex flex-col gap-12 md:gap-16">
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <p className="eyebrow">Who can join</p>
          <h2 id="join-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
            One Platform for Every Experience Business.
          </h2>
        </Reveal>
        <ul className="grid gap-7 md:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal as="li" key={g.name} delay={i * 100} className="flex flex-col gap-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={g.image} alt={g.alt} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
              </div>
              <h3 className="font-display text-2xl font-semibold">{g.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-full border border-foreground/15 bg-background px-3.5 py-1.5 text-sm font-medium">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
        <p className="text-muted-foreground">…and other eligible hospitality and experience businesses.</p>
      </div>
    </section>
  )
}
