import { CtaLink } from '@/components/site/cta-link'
import { Reveal } from '@/components/site/reveal'

type FinalCtaProps = {
  title?: string
  text?: string
  primary?: { label: string; href: string }
  secondary?: { label: string; href: string }
}

export function FinalCta({
  title = 'Your City. Your Plans. One App.',
  text = 'Download DOOSSH to discover food, nights and celebrations — or list your business and reach new customers.',
  primary = { label: 'Download App', href: '/#download' },
  secondary = { label: 'List Your Business', href: '/list-your-business' },
}: FinalCtaProps) {
  return (
    <section aria-labelledby="final-cta-title" className="py-16 md:py-24">
      <div className="container-site">
        <Reveal className="grid gap-8 rounded-3xl bg-primary p-8 text-primary-foreground md:p-12 lg:grid-cols-12 lg:items-end lg:gap-7 lg:p-16">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <h2 id="final-cta-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
              {title}
            </h2>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <CtaLink href={primary.href} className="bg-brand text-foreground hover:bg-background">
              {primary.label}
            </CtaLink>
            <CtaLink
              href={secondary.href}
              variant="outline"
              className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:border-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"
            >
              {secondary.label}
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
