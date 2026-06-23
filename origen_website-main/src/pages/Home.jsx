import { HeroSection } from '../components/home/HeroSection'
import { AboutPreview } from '../components/home/AboutPreview'
import { ServicesPreview } from '../components/home/ServicesPreview'
import { ImpactStats } from '../components/home/ImpactStats'
import { Partnerships } from '../components/home/Partnerships'
import { TeamPreview } from '../components/home/TeamPreview'
import { Testimonials } from '../components/home/Testimonials'
import { CTASection } from '../components/home/CTASection'

export function Home() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesPreview />
      <ImpactStats />
      <Partnerships />
      <TeamPreview />
      <Testimonials />
      <CTASection />
    </>
  )
}
