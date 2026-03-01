import React from 'react'
import SpecialtyHeroSection from '../components/specialtyComponent/SpecialtyHeroSection'
import FeatureCategorySection from "../components/featuresComponent/FeatureCategorySection";
import { specialtySections } from "../constants/specialtyData";
import WhoWeServe from '../components/specialtyComponent/WhoWeServer';

const Specialty = () => {
  return (
    <>
    <SpecialtyHeroSection/>
    {specialtySections.map((section, index) => (
        <FeatureCategorySection
          key={index}
          title={section.title}
          description={section.description}
          image={section.image}
          cards={section.cards}
        />
      ))}
      <WhoWeServe/>
    </>
  )
}

export default Specialty