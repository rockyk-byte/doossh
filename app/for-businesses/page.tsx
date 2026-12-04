import type { Metadata } from 'next'
import { Benefits } from '@/components/business/benefits'
import { BusinessSteps } from '@/components/business/business-steps'
import { Registration } from '@/components/business/registration'
import { WhoCanJoin } from '@/components/business/who-can-join'
import { CtaLink } from '@/components/site/cta-link'
import { FaqSection } from '@/components/site/faq-section'
import { FinalCta } from '@/components/site/final-cta'
import { PageHero } from '@/components/site/page-hero'
import { businessFaqs } from '@/lib/faqs'

export const metadata: Metadata = {
  title: 'For Businesses',
  description:
    'Get discovered by people actively looking for places to eat, events to attend and venues to book. List your restaurant, café, club or venue on DOOSSH.',
}

export default function ForBusinessesPage() {
  return (
    <>
      <PageHero
        eyebrow="For business owners"
        title={
          <>
            Grow Your Business with <span className="mark">DOOSSH.</span>
          </>
        }
        text="Get discovered by people actively looking for places to eat, events to attend and venues to book."
        supporting="Whether you own a restaurant, café, nightclub, pub, banquet hall, rooftop lounge or event business, DOOSSH helps you showcase your business to potential customers."
        image={{ src: '/images/business-hero.png', alt: 'A restaurant team preparing the dining room before service' }}
      >
        <CtaLink href="#register">List Your Business</CtaLink>
        <CtaLink href="#benefits" variant="outline">
          See the benefits
        </CtaLink>
      </PageHero>
      <WhoCanJoin />
      <Benefits />
      <BusinessSteps />
      <Registration />
      <FaqSection title="Questions from Business Owners." items={businessFaqs} />
      <FinalCta
        title="Let's Bring Your Business to More People."
        text="Share your details and the DOOSSH team will take you through onboarding."
        primary={{ label: 'List Your Business', href: '#register' }}
        secondary={{ label: 'Contact the team', href: '/contact' }}
      />
    </>
  )
}
