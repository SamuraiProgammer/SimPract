import React from "react";
import { Button } from "antd";
import { UserOutlined } from "@ant-design/icons";
import heroVideo from "../assets/videos/hero-video.mp4";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">
        {/* Heading */}
        <h1 className="text-white text-4xl md:text-6xl font-light leading-tight max-w-3xl">
          Everything you need to thrive in private practice
        </h1>

        {/* Subtext */}
        <p className="text-white/90 text-lg md:text-xl mt-6 max-w-2xl">
          Simplify your day with the all-in-one practice management software
          trusted by over 250,000 practitioners.
        </p>

        {/* CTA Cards */}
        <div className="flex flex-col md:flex-row gap-6 mt-10">
          {/* Card 1 */}
          <div className="bg-white/10 backdrop-blur-md border border-yellow-400 rounded-xl p-6 w-full md:w-80">
            <div className="flex items-center gap-3 text-white text-lg font-medium">
              <UserOutlined />
              Get credentialed for free
            </div>
            <p className="text-white/80 mt-3 text-sm">
              Get paneled with up to two payers when you sign up for
              SimplePractice.
            </p>
            <div className="flex items-center gap-6 ml-auto mt-4">
              <button className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2.5 rounded-full font-medium transition-all">
                claim this offer
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white/10 backdrop-blur-md border border-yellow-400 rounded-xl p-6 w-full md:w-80">
            <h3 className="text-white text-lg font-medium">
              Free 30-day trial
            </h3>
            <p className="text-white/80 mt-3 text-sm">
              Explore our EHR free for 30 days, no credit card required.
            </p>
            <div className="flex items-center gap-6 ml-auto mt-4">
              <button className="border border-yellow-400 hover:bg-yellow-500 px-6 py-2.5 rounded-full font-medium transition-all" onClick={()=> navigate("/login")}>
                start free trial
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;