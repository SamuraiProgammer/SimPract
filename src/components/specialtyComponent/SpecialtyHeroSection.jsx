import FeaturesHeroImage from "../../assets/specialtyheroimage.webp";

const SpecialtyHeroSection = () => {
  return (
    <section className="w-full bg-[#F5F1E8] pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl lg:text-6xl font-semibold text-[#123333] leading-tight">
              Software for your speciality. <span className="bg-[#fd6] rounded-lg">Simplicity </span>for your day.
            </h1>

            <p className="text-lg text-[#123333]/80 max-w-xl">
              Our admin and client care features work together to simplify every part of practice management. Because everyone should have the tools they need to thrive.
            </p>

            <button className="bg-[#F4B400] hover:bg-[#e0a800] text-[#123333] font-medium px-8 py-4 rounded-full w-fit transition-all duration-300">
              start free trial
            </button>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <img
              src={FeaturesHeroImage}
              alt="Features preview"
              className="w-full max-w-[550px] h-auto"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default SpecialtyHeroSection;