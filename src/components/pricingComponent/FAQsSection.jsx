import React from 'react'
// components/faqSection/FAQSection.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";

const faqs = [
  {
    question: "Are there any other fees?",
    answer:
      "You can sign up for any paid account as-is, or choose to add additional features to your plan for more tools and flexibility. Outside of optional add-ons, fees for processing insurance start at $.25 per claim, depending on your plan, and online payment processing fees are 3.15% + $0.30 for each successful transaction. There is also an annual $20 fee for The American Medical Association’s (AMA) Current Procedural Terminology (CPT®) codes. This includes an $18.50 CPT royalty charge from the AMA and a $1.50 processing fee.",
  },
  {
    question:
      "Can you tell me more about the annual AMA fee for CPT® code access?",
    answer: "Detailed explanation about AMA fee goes here...",
  },
  {
    question: "Are there any upfront costs?",
    answer: "No upfront costs. You only pay for your selected plan.",
  },
  {
    question: "Can I change my plan later?",
    answer: "Yes! You can upgrade or downgrade anytime.",
  },
  {
    question: "Is SimplePractice HIPAA compliant?",
    answer: "Yes, SimplePractice is fully HIPAA compliant.",
  },
  {
    question:
      "What is the cost for appointment reminders in SimplePractice?",
    answer: "Reminder pricing depends on your plan selection.",
  },
];

const FAQsSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const navigate = useNavigate();

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-[#F7F7F5] py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16">
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-5xl font-semibold text-[#123333] mb-10">
            FAQs
          </h2>

          <button
            onClick={() => navigate("/features/faqs")}
            className="border border-[#123333] text-[#123333] px-6 py-3 rounded-full transition-all duration-300 hover:bg-[#123333] hover:text-white"
          >
            See all FAQs
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="md:col-span-2 space-y-2">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
<div
  key={index}
  className={`rounded-3xl px-8 py-2transition-colors duration-300 ${
    isActive ? "bg-[#EDE7D9]" : "bg-transparent"
  }`}
>
  {/* HEADER */}
  <div className="flex justify-between items-center">
    <h3 className="text-2xl font-medium text-[#123333]">
      {faq.question}
    </h3>

    <button
      onClick={() => toggleFAQ(index)}
      className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full bg-[#F4D77B]"
    >
      <div
        className={`transition-transform duration-300 ${
          isActive ? "rotate-180" : ""
        }`}
      >
        {isActive ? (
          <MinusOutlined className="text-[#123333] text-lg" />
        ) : (
          <PlusOutlined className="text-[#123333] text-lg" />
        )}
      </div>
    </button>
  </div>

  {/* ANSWER */}
  <div
    className={`grid transition-all duration-500 ${
      isActive ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0"
    }`}
  >
    <div className="overflow-hidden">
      <p className="text-[#123333] text-lg leading-relaxed">
        {faq.answer}
      </p>
    </div>
  </div>
</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQsSection