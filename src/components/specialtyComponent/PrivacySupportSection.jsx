import React from "react";
// import { useNavigate } from "react-router-dom";

const PrivacySupportSection = ({ cards = [] }) => {
  // const navigate = useNavigate();

  const handleClick = (slug) => {
    // navigate(`/features/${slug}`);
  };

  return (
    <section className="w-full bg-[#eefcef] py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <h2 className="text-4xl lg:text-5xl font-semibold text-[#123333] text-center mb-16">
          Get comprehensive <br /> privacy & support
        </h2>

        {/* Top Two Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {cards.slice(0, 2).map((card, index) => (
            <div
              key={index}
              onClick={() => handleClick(card.slug)}
              className="group cursor-pointer rounded-3xl p-10 bg-[#9be8a8] transition-all duration-300 hover:bg-[#d3f3d9]"
            >
              {/* Icon + Title Row */}
              <div className="flex items-center gap-4 mb-6">
                <div className="text-3xl text-[#123333]">
                  {card.icon}
                </div>

                <h3 className="text-2xl font-semibold text-[#123333]">
                  {card.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-[#123333]/90 mb-6 leading-relaxed">
                {card.description}
              </p>

              {/* Link with underline */}
              <p className="font-semibold text-[#123333] relative inline-block">
                {card.linkText}
                <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-[#123333] transition-opacity duration-300 group-hover:opacity-0"></span>
              </p>
            </div>
          ))}
        </div>

        {/* Third Card (Image Left, Content Right) */}
        {cards[2] && (
          <div
            onClick={() => handleClick(cards[2].slug)}
            className="group cursor-pointer rounded-3xl p-12 bg-[#9be8a8] transition-all duration-300 hover:bg-[#d3f3d9]"
          >
            <div className="flex flex-col md:flex-row items-start gap-8">

              {/* Image Left */}
              {cards[2].image && (
                <img
                  src={cards[2].image}
                  alt={cards[2].title}
                  className="w-28 flex-shrink-0"
                />
              )}

              {/* Text Content Right */}
              <div>
                <h3 className="text-2xl font-semibold text-[#123333] mb-4">
                  {cards[2].title}
                </h3>

                <p className="text-[#123333]/90 mb-6 max-w-2xl leading-relaxed">
                  {cards[2].description}
                </p>

                <p className="font-semibold text-[#123333] relative inline-block">
                  {cards[2].linkText}
                  <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-[#123333] transition-opacity duration-300 group-hover:opacity-0"></span>
                </p>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default PrivacySupportSection;