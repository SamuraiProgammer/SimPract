import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminImg from "../assets/Admin.webp";
import CareImg from "../assets/Care.jpg";
import GrowthImg from "../assets/Growth.jpg";

const tabsData = [
  {
    id: "admin",
    label: "Streamline admin tasks",
    bg: "bg-[#DCEFE3]",
    title: "Streamline admin tasks",
    description:
      "Save time with simplified scheduling, billing, and documentation tools built to support your workflow.",
    features: [
      "Credentialing",
      "AI-powered Note Taker",
      "Billing & payments",
      "Insurance",
      "Notes & documentation",
      "Scheduling",
    ],
    image: AdminImg,
  },
  {
    id: "care",
    label: "Improve client care",
    bg: "bg-[#EEDADA]",
    title: "Improve client care",
    description:
      "Track client progress, manage medication, and offer clients a seamless care experience with our all-in-one EHR software.",
    features: [
      "Telehealth",
      "Group appointments",
      "Client Portal",
      "Measurement-based care",
      "ePrescribe",
    ],
    image: CareImg,
  },
  {
    id: "growth",
    label: "Manage & grow your practice",
    bg: "bg-[#E3E6F7]",
    title: "Manage & grow your practice",
    description:
      "Expand your reach and grow your practice with marketing, reporting, and automation tools.",
    features: [
      "Analytics & reporting",
      "Online booking",
      "Automated reminders",
      "Website builder",
      "Marketing tools",
    ],
    image: GrowthImg,
  },
];

const ThriveToolsSection = () => {
  const [activeTab, setActiveTab] = useState("admin");
  const navigate = useNavigate()

  const activeData = tabsData.find((tab) => tab.id === activeTab);

  return (
    <section className={`rounded-[40px] w-[85%] mx-auto px-8 py-20 transition-all duration-500 ${activeData.bg}`}>
      
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-semibold text-[#18322D]">
          Intuitive tools to help you thrive
        </h2>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-16">
        <div className="bg-white rounded-full p-2 flex gap-2 shadow-sm">
          {tabsData.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300
                ${
                  activeTab === tab.id
                    ? "bg-[#18322D] text-white"
                    : "text-[#18322D] hover:bg-gray-100"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
        
        {/* Left */}
        <div>
          <h3 className="text-3xl font-semibold mb-4 text-[#18322D]">
            {activeData.title}
          </h3>

          <p className="text-[#3F5550] mb-6">
            {activeData.description}
          </p>

          <ul className="space-y-3 mb-8">
            {activeData.features.map((feature, index) => (
              <li key={index} className="text-[#18322D] font-medium">
                {feature}
              </li>
            ))}
          </ul>

          <button className="bg-[#18322D] text-white px-6 py-3 rounded-full hover:opacity-90 transition " onClick={() => navigate('/features')}>
            Explore all features
          </button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <div className="rounded-3xl overflow-hidden w-[420px] h-[420px]">
            <img
              src={activeData.image}
              alt={activeData.title}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThriveToolsSection;