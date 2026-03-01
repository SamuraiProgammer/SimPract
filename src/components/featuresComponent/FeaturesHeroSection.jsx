import React from "react";
import FeaturesHeroImage from "../../assets/FeatureHeroImage.png";

const FeaturesHeroSection = () => {
  return (
    <section className="w-full bg-[#F5F1E8] pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl lg:text-6xl font-semibold text-[#123333] leading-tight">
              Features that helps you thrive
            </h1>

            <p className="text-lg text-[#123333]/80 max-w-xl">
              Our software for therapists works to simplify practice
              management, empowering practitioners as they care for others.
            </p>

            <button className="bg-[#F4B400] hover:bg-[#e0a800] text-[#123333] font-medium px-8 py-4 rounded-full w-fit transition-all duration-300">
              See product demo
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

        {/* Bottom Pills Section */}
        <div className="mt-20 flex flex-col lg:flex-row items-center gap-6">
          <p className="text-[#123333] font-medium">
            Explore our features by benefit:
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            {[
              "Streamline admin tasks",
              "Improve client care",
              "Manage & grow your practice",
              "Privacy & support",
            ].map((item, index) => (
              <button
                key={index}
                className="px-6 py-3 border border-[#123333] rounded-full text-[#123333] hover:bg-[#123333] hover:text-white transition-all duration-300"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturesHeroSection;


// import React from "react";

// import LaptopImage from "../../assets/LaptopImage.png";
// import ClientImage from "../../assets/ClientImage.png";
// import AppointmentCardImage from "../../assets/AppointmentCardImage.png";
// import VideoAppointmentImage from "../../assets/VideoAppointmentImage.png";

// const FeaturesHeroSection = () => {
//   return (
//     <section className="w-full bg-[#F5F1E8] pt-28 pb-16">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8">
//         {/* Top Content */}
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           {/* Left Side */}
//           <div className="flex flex-col gap-6">
//             <h1 className="text-5xl lg:text-6xl font-semibold text-[#123333] leading-tight">
//               Features that helps you thrive
//             </h1>

//             <p className="text-lg text-[#123333]/80 max-w-xl">
//               Our software for therapists works to simplify practice
//               management, empowering practitioners as they care for others.
//             </p>

//             <button className="bg-[#F4B400] hover:bg-[#e0a800] text-[#123333] font-medium px-8 py-4 rounded-full w-fit transition-all duration-300">
//               See product demo
//             </button>
//           </div>

//           {/* Right Side Images */}
//           <div className="relative flex justify-center lg:justify-end">
//             <div className="relative w-[480px] h-[480px]">
//               {/* Laptop */}
//               <img
//                 src=""
//                 alt="Laptop"
//                 className="absolute top-0 right-0 w-64 rounded-2xl shadow-lg"
//               />

//               {/* Video Appointment Card */}
//               <img
//                 src="{VideoAppointmentImage}"
//                 alt="Video Appointment"
//                 className="absolute top-20 left-0 w-72 rounded-2xl shadow-lg"
//               />

//               {/* Client Image */}
//               <img
//                 src="{ClientImage}"
//                 alt="Client"
//                 className="absolute bottom-0 left-16 w-60 rounded-2xl shadow-lg"
//               />

//               {/* Appointment Card */}
//               <img
//                 src="{AppointmentCardImage}"
//                 alt="Appointment Card"
//                 className="absolute bottom-10 right-0 w-56 rounded-2xl shadow-lg"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Bottom Pills */}
//         <div className="mt-20 flex flex-col lg:flex-row items-center gap-6">
//           <p className="text-[#123333] font-medium">
//             Explore our features by benefit:
//           </p>

//           <div className="flex flex-wrap gap-4">
//             {[
//               "Streamline admin tasks",
//               "Improve client care",
//               "Manage & grow your practice",
//               "Privacy & support",
//             ].map((item, index) => (
//               <button
//                 key={index}
//                 className="px-6 py-3 border border-[#123333] rounded-full text-[#123333] hover:bg-[#123333] hover:text-white transition-all duration-300"
//               >
//                 {item}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeaturesHeroSection;