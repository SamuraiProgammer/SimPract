import React from 'react'
import HeroSection from '../components/HeroSection'
import TrustAuthoritySection from '../components/TrustAuthoritySection'
import WhoWeServeSection from '../components/WhoWeServeSection'
import ThriveToolsSection from '../components/ThriveToolsSection'
import OnboardingSteps from '../components/OnboardingSteps.jsx'
import TestimonialCarousel from '../components/Testimonialcarousel.jsx'

const Home = () => {
  return (
    <>
      <HeroSection />
      <TrustAuthoritySection />
      <WhoWeServeSection />
      <ThriveToolsSection />
      <TestimonialCarousel />
      <OnboardingSteps/>
    </>
  )
}

export default Home
