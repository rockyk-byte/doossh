import Image from 'next/image'
import { Reveal } from '@/components/site/reveal'
import { cn } from '@/lib/utils'

type FeatureRowProps = {
  id?: string
  eyebrow: string
  title: string
  text: string
  points?: string[]
  image: { src: string; alt: string }
  reverse?: boolean
}

export function FeatureRow({ id, eyebrow, title, text, points, image, reverse }: FeatureRowProps) {
  return (
    <div id={id} className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-7">
      <Reveal
        variant="image"
        className={cn('relative aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-6', reverse && 'lg:order-2 lg:col-start-7')}
      >
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
      </Reveal>
      <Reveal className={cn('flex flex-col gap-5 lg:col-span-5', reverse ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8')}>
        <p className="eyebrow">{eyebrow}</p>
        <h3 className="text-balance font-display text-3xl font-semibold leading-[1.05] tracking-tight md:text-4xl">{title}</h3>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{text}</p>
        {points && (
          <ul className="flex flex-col">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 border-t border-border py-3 font-medium">
                <span className="size-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </div>
  )
}
