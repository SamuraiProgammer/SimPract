import React from 'react'
import FeaturesHeroSection from '../components/featuresComponent/FeaturesHeroSection'
import FeatureCategorySection from "../components/featuresComponent/FeatureCategorySection";
import PrivacySupportSection from '../components/specialtyComponent/PrivacySupportSection';
import { featuresSections } from "../constants/featuresData";
import Switch from "../assets/Switch.svg"

const cards = [
    {
      title: "Security",
      description:
        "Whether it’s electronically stored or transmitted, your data is secure.",
      linkText: "Stay HIPAA compliant",
      slug: "security",
      icon: "🔒",
    },
    {
      title: "Support",
      description:
        "Access virtual classes and webinars, live chat with specialists, and more.",
      linkText: "Find the answers you need",
      slug: "support",
      icon: "👥",
    },
    {
      title: "Switch to SimplePractice",
      description:
        "Our Customer Success team is here to answer questions and provide one-on-one assistance when you’re ready to switch to our EHR.",
      linkText: "Learn more about switching",
      slug: "switching",
      icon: "💻",
      image: Switch,
    },
  ]

const Features = () => {
  return (
    <>
    <FeaturesHeroSection/>
          {featuresSections.map((section, index) => (
        <FeatureCategorySection
          key={index}
          title={section.title}
          description={section.description}
          image={section.image}
          cards={section.cards}
        />
      ))}
    <PrivacySupportSection
  cards={cards}
/>
    </>
  )
}

export default Features