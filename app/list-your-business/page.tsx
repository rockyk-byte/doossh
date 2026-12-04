import type { Metadata } from 'next'
import { Registration } from '@/components/business/registration'
import { CtaLink } from '@/components/site/cta-link'
import { FaqSection } from '@/components/site/faq-section'
import { businessFaqs } from '@/lib/faqs'

export const metadata: Metadata = {
  title: 'List Your Business',
  description: 'Tell us about your restaurant, café, club, event or venue business and the DOOSSH team will get in touch.',
}

export default function ListYourBusinessPage() {
  return (
    <>
      <div className="pt-20 md:pt-24">
        <Registration headingLevel="h1" />
      </div>
      <section className="pb-16 md:pb-24">
        <div className="container-site flex flex-col items-start gap-4 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-pretty text-lg text-muted-foreground">Want to know more before you register?</p>
          <CtaLink href="/for-businesses" variant="outline">
            Why businesses join DOOSSH
          </CtaLink>
        </div>
      </section>
      <FaqSection title="Before You Register." items={businessFaqs} />
    </>
  )
}
