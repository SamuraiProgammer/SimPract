import React from 'react'
import HeroSection from '../components/HeroSection'
import TrustAuthoritySection from '../components/TrustAuthoritySection'
import WhoWeServeSection from '../components/WhoWeServeSection'
import ThriveToolsSection from '../components/ThriveToolsSection'
import OnboardingSteps from '../components/OnboardingSteps.jsx'

const Home = () => {
  return (
    <>
      <HeroSection />
      <TrustAuthoritySection />
      <WhoWeServeSection />
      <ThriveToolsSection />
      <OnboardingSteps/>
    </>
  )
}

export default Home
