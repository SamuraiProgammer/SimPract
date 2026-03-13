import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import SoloPractices from "../../assets/Solopractices.jpg";
import GroupPractices from "../../assets/GrouppracticesTwo.jpg";
import WholePointCircle from "../../assets/WholePointCircle.svg"

const specialties = [
  {
    title: "Solo practices",
    image: SoloPractices,
    description:
      "Get your private practice up and running with an all-in-one practice management solution.",
  },
  {
    title: "Group practices",
    image: GroupPractices,
    description:
      "Streamline every element of your team practice management, from scheduling to client care.",
  }
];

const WhoWeServe = () => {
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
                        ? "text-[#6333c7]"
                        : "text-[#8AA19C]"
                    }`}
                  >
                    {/* Leaf icon */}
                    {isActive && (
                      <img className="w-5 h-5" src={WholePointCircle}/>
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

export default WhoWeServe;