import { BusinessPromo } from '@/components/home/business-promo'
import { CityDiscovery } from '@/components/home/city-discovery'
import { ClubInEvents } from '@/components/home/club-in-events'
import { Connected } from '@/components/home/connected'
import { Download } from '@/components/home/download'
import { EatInShowcase } from '@/components/home/eat-in-showcase'
import { Experiences } from '@/components/home/experiences'
import { HomeHero } from '@/components/home/hero'
import { HomeFaq } from '@/components/home/home-faq'
import { HowItWorks } from '@/components/home/how-it-works'
import { PartyInVenues } from '@/components/home/party-in-venues'
import { WhyDoossh } from '@/components/home/why-doossh'
import { FinalCta } from '@/components/site/final-cta'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Experiences />
      <CityDiscovery />
      <EatInShowcase />
      <ClubInEvents />
      <PartyInVenues />
      <Connected />
      <HowItWorks />
      <WhyDoossh />
      <Download />
      <BusinessPromo />
      <HomeFaq />
      <FinalCta />
    </>
  )
}
