import { CtaLink } from '@/components/site/cta-link'
import { FaqTabs } from '@/components/site/faq-tabs'
import { Reveal } from '@/components/site/reveal'
import { businessFaqs, consumerFaqs, generalFaqs } from '@/lib/faqs'

export function HomeFaq() {
  return (
    <section aria-labelledby="faq-title" className="section-y bg-muted">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-7">
        <Reveal className="flex flex-col gap-6 lg:col-span-4">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-5xl">
              Questions, Answered.
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              {"Can't find what you're looking for? Our team is happy to help."}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6">
            <CtaLink href="/help" variant="text">
              Visit Help Centre
            </CtaLink>
            <CtaLink href="/contact" variant="text">
              Contact us
            </CtaLink>
          </div>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-7 lg:col-start-6">
          <FaqTabs
            groups={[
              { label: 'Using the app', items: consumerFaqs },
              { label: 'For businesses', items: businessFaqs },
              { label: 'General', items: generalFaqs },
            ]}
          />
        </Reveal>
      </div>
    </section>
  )
}
