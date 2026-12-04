import Image from 'next/image'
import { Reveal } from '@/components/site/reveal'

type PageHeroProps = {
  eyebrow: string
  title: React.ReactNode
  text: string
  supporting?: string
  image?: { src: string; alt: string }
  children?: React.ReactNode
}

export function PageHero({ eyebrow, title, text, supporting, image, children }: PageHeroProps) {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-7">
        <div className={image ? 'flex flex-col gap-8 lg:col-span-6' : 'flex flex-col gap-8 lg:col-span-9'}>
          <Reveal className="flex flex-col gap-5">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="text-balance font-display text-5xl font-semibold leading-[0.98] tracking-tight md:text-6xl lg:text-7xl">
              {title}
            </h1>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-foreground/80 md:text-xl">{text}</p>
            {supporting && <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{supporting}</p>}
          </Reveal>
          {children && (
            <Reveal delay={150} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {children}
            </Reveal>
          )}
        </div>
        {image && (
          <Reveal variant="image" className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[4/3] lg:col-span-6 lg:aspect-[5/6]">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          </Reveal>
        )}
      </div>
    </section>
  )
}
