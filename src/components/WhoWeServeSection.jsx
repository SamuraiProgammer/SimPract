import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import ImgTherapist from "../assets/therapist.jpg";
import ImgSLP from "../assets/Slp.jpg";
import ImgOT from "../assets/Ot.jpeg";
import ImgPsych from "../assets/Psychiatrist.jpg";

const specialties = [
  {
    title: "Therapists",
    image: ImgTherapist,
    description:
      "Our EHR software includes integrated telehealth, a robust template library, and helpful insurance tools, making it easy for you to manage your practice while caring for clients.",
  },
  {
    title: "Speech-Language Pathologists",
    image: ImgSLP,
    description:
      "Streamline documentation, scheduling, and billing so you can focus more on delivering exceptional speech therapy services.",
  },
  {
    title: "Occupational Therapists",
    image: ImgOT,
    description:
      "Whether you’re treating clients in-person or virtually, our practice management software is here to help.",
  },
  {
    title: "Psychiatrists",
    image: ImgPsych,
    description:
      "Manage patient medications and keep medical information secure with ePrescribe and customizable rate tables.",
  },
];

const WhoWeServeSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate()

  return (
    <section className=" bg-white py-24 px-6"> {/**bg-[#F3F4F2] */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        
        {/* LEFT SIDE */}
        <div>
          <p className="text-sm tracking-widest font-semibold text-[#1F3B36] mb-10">
            WHO WE’RE FOR
          </p>

          <div className="space-y-6">
            {specialties.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={index}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="group cursor-pointer"
                >
                  <h2
                    className={`text-4xl md:text-5xl transition-all duration-300 flex items-center gap-3 ${
                      isActive
                        ? "text-[#163C36]"
                        : "text-[#8AA19C]"
                    }`}
                  >
                    {/* Leaf icon */}
                    {isActive && (
                      <span className="text-[#F2C94C] text-2xl">❧</span>
                    )}

                    {item.title}

                    {/* Arrow */}
                    <span
                      className={`transition-all duration-300 ${
                        isActive
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-2"
                      }`}
                    >
                      →
                    </span>
                  </h2>
                </div>
              );
            })}
          </div>

          {/* Button */}
          <button className="mt-10 px-8 py-3 rounded-full border border-[#163C36] text-[#163C36] transition-all duration-300 hover:bg-[#163C36] hover:text-white" onClick={()=> navigate("/specialty")}>
            View all specialties
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <div className="rounded-3xl overflow-hidden">
            <img
              key={activeIndex}
              src={specialties[activeIndex].image}
              alt={specialties[activeIndex].title}
              className="w-full object-cover transition-opacity duration-500"
            />
          </div>

          <p className="mt-6 text-lg text-[#1F3B36] leading-relaxed max-w-md">
            {specialties[activeIndex].description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhoWeServeSection;