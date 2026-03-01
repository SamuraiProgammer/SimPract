// // components/pricingComponent/FeaturesSection.jsx

import { Sparkles, FileText } from "lucide-react";
import { ArrowRight } from "lucide-react";

const FeaturesSection = () => {
  return (
    <section className="bg-[#E8DBB8] py-20 px-6">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* ===================== */}
        {/* Core Features Section */}
        {/* ===================== */}
        <div className="bg-[#F3F3F3] rounded-[40px] p-12">
          <h2 className="text-[32px] font-semibold text-[#0D3B3E] mb-10">
            Core features included in every plan
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-12 text-[#0D3B3E] text-[18px]">
            <div>Paperless intake documents</div>
            <div>Telehealth</div>
            <div>Online payments</div>
            <div>Progress notes</div>
            <div>EHR mobile app</div>
            <div>Client Portal website & mobile app</div>
            <div>Access to live support</div>
          </div>
        </div>

        {/* ===================== */}
        {/* Bottom Two Column Layout */}
        {/* ===================== */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* LEFT SIDE */}
          <div className="md:col-span-2 bg-[#F3F3F3] rounded-[40px] px-4">
            
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-[32px] font-semibold text-[#0D3B3E]">
                Add-on features available to every plan
              </h2>

              <div className="bg-[#BFE3C6] text-[#0D3B3E] px-6 py-2 rounded-full text-[16px] font-medium">
                50% off for 3 months
              </div>
            </div>

            {/* Cards */}
            <div className="space-y-8">

              {/* Card 1 */}
              <div className="bg-[#E9ECEF] rounded-2xl px-8 py-8 flex items-center justify-between">
                <div>
                  <h3 className="text-[22px] font-semibold text-[#0D3B3E]">
                    AI-powered Note Taker
                  </h3>

                  <p className="text-[18px] text-[#344B4D] mt-3">
                    Free for 30 days, then add for{" "}
                    <span className="line-through text-[#6B7D7F]">$35</span>{" "}
                    <span className="font-medium">$17.50/month</span>
                  </p>
                </div>

                <button className="flex items-center gap-2 text-[#0D3B3E] text-[18px] font-medium border-b border-[#0D3B3E] pb-1">
                  Learn more
                  <ArrowRight size={18} />
                </button>
              </div>

              {/* Card 2 */}
              <div className="bg-[#E9ECEF] rounded-2xl px-8 py-8 flex items-center justify-between">
                <div>
                  <h3 className="text-[22px] font-semibold text-[#0D3B3E]">
                    ePrescribe
                  </h3>

                  <p className="text-[18px] text-[#344B4D] mt-3">
                    Add for{" "}
                    <span className="line-through text-[#6B7D7F]">$49</span>{" "}
                    <span className="font-medium">$24.50/month</span>, plus a
                    one-time setup fee of $89
                  </p>
                </div>

                <button className="flex items-center gap-2 text-[#0D3B3E] text-[18px] font-medium border-b border-[#0D3B3E] pb-1">
                  Learn more
                  <ArrowRight size={18} />
                </button>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE YELLOW CARD */}
          <div className="bg-[#EAC95A] rounded-[40px] p-12 flex flex-col justify-center">
            <h3 className="text-[36px] font-semibold text-[#0D3B3E] mb-6">
              Try all our features
            </h3>

            <p className="text-[18px] text-[#0D3B3E] leading-relaxed">
              Your free trial gives you access to{" "}
              <span className="font-semibold">
                every feature in our Plus plan.
              </span>{" "}
              Explore them all, then pick the plan that works best for you.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

// import Tooltip from './Tooltip'; // Import the Tooltip component you already have

// export default function FeaturesSection() {
//   const coreFeatures = [
//     { icon: '📄', text: 'Paperless intake documents' },
//     { icon: '🎥', text: 'Telehealth' },
//     { icon: '$', text: 'Online payments' },
//     { icon: '📝', text: 'Progress notes' },
//     { icon: '📱', text: 'EHR mobile app' },
//     { icon: '🌐', text: 'Client Portal website & mobile app' },
//     { icon: '🗣️', text: 'Access to live support' },
//   ];

//   return (
//     <section className="py-16 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Core Features Heading */}
//         <div className="text-center mb-10">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
//             Core features included in every plan
//           </h2>
//         </div>

//         {/* Core Features Grid – matches 4-per-row on lg, icons + text centered */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
//           {coreFeatures.map((feature, index) => (
//             <div
//               key={index}
//               className="flex flex-col items-center text-center"
//             >
//               <span className="text-5xl mb-4">{feature.icon}</span>
//               <p className="text-gray-800 font-medium text-base">
//                 {feature.text}
//                 {feature.text === 'Online payments' && (
//                   <Tooltip content="Additional transaction fees may apply.">
//                     <sup className="text-xs text-gray-500 cursor-help ml-1">①</sup>
//                   </Tooltip>
//                 )}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* Main Grid: Add-ons (2 cols) + CTA (1 col) on lg */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Add-ons Column (spans 2 on lg) */}
//           <div className="lg:col-span-2 space-y-10">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center lg:text-left">
//               Add-on features available to every plan
//             </h2>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* AI-powered Note Taker Card */}
//               <div className="bg-[#fff4cc] rounded-2xl p-6 border border-yellow-300">
//                 <div className="flex flex-col h-full">
//                   <h3 className="text-xl font-bold text-gray-900 flex items-center mb-3">
//                     <span className="text-3xl mr-3">✨</span>
//                     AI-powered Note Taker
//                   </h3>
//                   <p className="text-gray-700 flex-grow">
//                     Free for 30 days, then add for $35/month
//                     <Tooltip content="Pricing after trial; subject to change.">
//                       <sup className="text-xs text-gray-500 cursor-help ml-1">①</sup>
//                     </Tooltip>
//                   </p>
//                   <div className="mt-4">
//                     <a href="#" className="text-emerald-600 hover:underline font-medium">
//                       Learn more
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               {/* ePrescribe Card */}
//               <div className="bg-[#fff4cc] rounded-2xl p-6 border border-yellow-300">
//                 <div className="flex flex-col h-full">
//                   <h3 className="text-xl font-bold text-gray-900 flex items-center mb-3">
//                     <span className="text-3xl mr-3">📄</span>
//                     ePrescribe
//                   </h3>
//                   <p className="text-gray-700 flex-grow">
//                     Add for $49/month, plus a one-time setup fee of $89
//                     <Tooltip content="Setup fee is one-time only.">
//                       <sup className="text-xs text-gray-500 cursor-help ml-1">①</sup>
//                     </Tooltip>
//                   </p>
//                   <div className="mt-4">
//                     <a href="#" className="text-emerald-600 hover:underline font-medium">
//                       Learn more
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Try All Features CTA Box */}
//           <div className="bg-[#fff4cc] rounded-2xl p-8 border border-yellow-400 flex flex-col justify-center">
//             <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
//               Try all our features
//             </h3>
//             <p className="text-gray-800 text-lg leading-relaxed">
//               Your free trial gives you access to <strong>every feature</strong> in our Plus plan. Explore them all, then pick the plan that works best for you.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }