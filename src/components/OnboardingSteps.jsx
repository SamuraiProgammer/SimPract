import React from 'react';
import step1 from "../assets/Step1.png"
import step2 from "../assets/Step2.png"
import step3 from "../assets/Step3.png"
import step4 from "../assets/Step4.png"
import { useNavigate } from 'react-router-dom';

const OnboardingSteps = () => {
  const navigate = useNavigate();
  const steps = [
    {
      id: 1,
      title: 'STEP 1',
      description: 'Create your SimplePractice account in less than 5 minutes.',
      imageSrc: step1, // Replace with your image path
      bgColor: 'bg-red-200',
      textBgColor: 'bg-red-50'
    },
    {
      id: 2,
      title: 'STEP 2',
      description: 'Explore all our features on the Plus plan free for 30 days.',
      imageSrc: step2, // Replace with your image path
      bgColor: 'bg-green-200',
      textBgColor: 'bg-green-50'
    },
    {
      id: 3,
      title: 'STEP 3',
      description: 'Once your trial ends, pick your preferred paid plan.',
      imageSrc: step3, // Replace with your image path
      bgColor: 'bg-blue-200',
      textBgColor: 'bg-blue-50'
    },
    {
      id: 4,
      title: 'STEP 4',
      description: 'Customize your plan with add-on features and see prices up front.',
      imageSrc: step4, // Replace with your image path
      bgColor: 'bg-yellow-300',
      textBgColor: 'bg-yellow-50'
    }
  ];

  const handleCardClick = () => {
    // Future navigation to pricing page
    // window.location.href = '/pricing';
    // or with React Router:
    navigate('/pricing');
    console.log('Navigate to /pricing');
  };

  const handleButtonClick = () => {
    // Future navigation to pricing page
    // window.location.href = '/pricing';
    // or with React Router:
    navigate('/pricing');
    console.log('Navigate to /pricing');
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Four simple steps to get started
          </h2>
          <button
            onClick={handleButtonClick}
            className="hidden md:block px-6 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-full hover:bg-[#123333] hover:text-white hover:border-[#123333] transition-colors duration-300"
          >
            See plans and pricing
          </button>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            return (
              <div
                key={step.id}
                onClick={handleCardClick}
                className="cursor-pointer group transition-transform duration-300 hover:scale-105 rounded-2xl overflow-hidden shadow-md"
              >
                {/* Image Container */}
                <div className={`${step.bgColor} p-12 flex items-center justify-center aspect-square transition-all duration-300 group-hover:shadow-xl`}>
                  <img 
                    src={step.imageSrc} 
                    alt={step.title}
                    className="w-32 h-32 object-contain"
                  />
                </div>
                
                {/* Text Content with Background */}
                <div className={`${step.textBgColor} p-6 space-y-2`}>
                  <h3 className="text-sm font-bold text-gray-900 tracking-wide">
                    {step.title}
                  </h3>
                  <p className="text-gray-700 text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Button */}
        <div className="mt-8 flex justify-center md:hidden">
          <button
            onClick={handleButtonClick}
            className="px-6 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-full hover:bg-[#123333] hover:text-white hover:border-[#123333] transition-colors duration-300"
          >
            See plans and pricing
          </button>
        </div>
      </div>
    </section>
  );
};

export default OnboardingSteps;


// import React from 'react';
// import { Monitor, UserPlus, CheckCircle, ListPlus } from 'lucide-react';

// const OnboardingSteps = () => {
//   const steps = [
//     {
//       id: 1,
//       title: 'STEP 1',
//       description: 'Create your SimplePractice account in less than 5 minutes.',
//       icon: Monitor,
//       bgColor: 'bg-red-200',
//       iconColor: 'text-gray-800'
//     },
//     {
//       id: 2,
//       title: 'STEP 2',
//       description: 'Explore all our features on the Plus plan free for 30 days.',
//       icon: UserPlus,
//       bgColor: 'bg-green-200',
//       iconColor: 'text-gray-800'
//     },
//     {
//       id: 3,
//       title: 'STEP 3',
//       description: 'Once your trial ends, pick your preferred paid plan.',
//       icon: CheckCircle,
//       bgColor: 'bg-blue-200',
//       iconColor: 'text-gray-800'
//     },
//     {
//       id: 4,
//       title: 'STEP 4',
//       description: 'Customize your plan with add-on features and see prices up front.',
//       icon: ListPlus,
//       bgColor: 'bg-yellow-300',
//       iconColor: 'text-gray-800'
//     }
//   ];

//   const handleCardClick = () => {
//     // Future navigation to pricing page
//     // window.location.href = '/pricing';
//     // or with React Router:
//     // navigate('/pricing');
//     console.log('Navigate to /pricing');
//   };

//   const handleButtonClick = () => {
//     // Future navigation to pricing page
//     // window.location.href = '/pricing';
//     // or with React Router:
//     // navigate('/pricing');
//     console.log('Navigate to /pricing');
//   };

//   return (
//     <section className="py-16 px-4 bg-white">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
//             Four simple steps to get started
//           </h2>
//           <button
//             onClick={handleButtonClick}
//             className="hidden md:block px-6 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-full hover:bg-[#123333] hover:text-white hover:border-[#123333] transition-colors duration-300"
//           >
//             See plans and pricing
//           </button>
//         </div>

//         {/* Steps Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {steps.map((step) => {
//             const Icon = step.icon;
//             return (
//               <div
//                 key={step.id}
//                 onClick={handleCardClick}
//                 className="cursor-pointer group transition-transform duration-300 hover:scale-105"
//               >
//                 {/* Icon Container */}
//                 <div className={`${step.bgColor} rounded-2xl p-12 mb-4 flex items-center justify-center aspect-square transition-all duration-300 group-hover:shadow-xl`}>
//                   <Icon className={`w-24 h-24 ${step.iconColor}`} strokeWidth={1.5} />
//                 </div>
                
//                 {/* Text Content */}
//                 <div className="space-y-2">
//                   <h3 className="text-sm font-bold text-gray-900 tracking-wide">
//                     {step.title}
//                   </h3>
//                   <p className="text-gray-700 text-base leading-relaxed">
//                     {step.description}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Mobile Button */}
//         <div className="mt-8 flex justify-center md:hidden">
//           <button
//             onClick={handleButtonClick}
//             className="px-6 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-full hover:bg-[#123333] hover:text-white hover:border-[#123333] transition-colors duration-300"
//           >
//             See plans and pricing
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default OnboardingSteps;