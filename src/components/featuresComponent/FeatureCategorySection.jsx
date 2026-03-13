import React from "react";
// import { useNavigate } from "react-router-dom";

const FeatureCategorySection = ({
  title,
  description,
  image,
  cards = [],
}) => {
  // const navigate = useNavigate();

  const handleCardClick = (slug) => {
    // Uncomment when routes are ready
    // navigate(`/features/${slug}`);
  };

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Top Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          
          {/* Left Text */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-semibold text-[#123333] mb-6">
              {title}
            </h2>

            <p className="text-lg text-[#123333]/80 max-w-xl leading-relaxed">
              {description}
            </p>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <img
              src={image}
              alt={title}
              className="rounded-2xl w-full max-w-[550px]"
            />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(card.slug)}
              className="group border border-gray-200 rounded-3xl p-8 cursor-pointer transition-all duration-300 hover:bg-[#ebd7fa]"
            >
              {/* Icon */}
              {card.icon && (
                <div className="mb-6 text-[#123333] text-2xl">
                  {card.icon}
                </div>
              )}

              {/* Title */}
              <h3 className="text-xl font-medium text-[#123333] mb-6">
                {card.title}
              </h3>

              {/* Link Text */}
              <p className="text-[#123333] font-medium underline underline-offset-4 decoration-[#6333c7] group-hover:no-underline">
                {card.linkText}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCategorySection;