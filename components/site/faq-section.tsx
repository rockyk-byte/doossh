import { FaqAccordion } from '@/components/site/faq-accordion'
import { Reveal } from '@/components/site/reveal'
import type { Faq } from '@/lib/faqs'

export function FaqSection({ title, items }: { title: string; items: Faq[] }) {
  return (
    <section aria-labelledby="page-faq-title" className="section-y bg-muted">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-7">
        <Reveal className="flex flex-col gap-4 lg:col-span-4">
          <p className="eyebrow">FAQ</p>
          <h2 id="page-faq-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-7 lg:col-start-6">
          <FaqAccordion items={items} />
        </Reveal>
      </div>
    </section>
  )
}
