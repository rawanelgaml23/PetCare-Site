import AboutBanner from './home/AboutBanner'
import AdoptSection from './home/AdoptSection'
import CareSection from './home/CareSection'
import FoodShowcase from './home/FoodShowcase'
import Hero from './home/Hero'
import Services from './home/Services'

export default function Home() {
  return (
    <>
      <Hero />
      <FoodShowcase />
      <Services />
      <CareSection />
      <AdoptSection />
      <AboutBanner />
    </>
  )
}
