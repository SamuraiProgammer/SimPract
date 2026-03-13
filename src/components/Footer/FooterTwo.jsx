import React, { useState } from 'react';
import appstoreImage from "../../assets/download-on-the-app-store.png"
import googlestoreImage from "../../assets/get-it-on-google-play.png"
import eu from "../../assets/eu.png";
import hippa from "../../assets/hippa.png"
import iso from "../../assets/iso.png"
import {
  FacebookFilled,
  InstagramFilled,
  LinkedinFilled,
  YoutubeFilled,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import { ChevronDown } from 'lucide-react';

export default function Footer() {
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const footerSections = {
    'About our product': [
      'Overview',
      'Compare',
      'All features',
      'Customer stories',
      'Reviews'
    ],
    'For practitioners': [
      'Solo practices',
      'Group practices',
      'All specialties',
      'Sign in'
    ],
    'For clients': [
      'Access Client Portal',
      'Find a therapist',
      'Therapy-seeker resources'
    ],
    'Help & support': [
      'Product tutorials'
    ]
  };

  const mobileFooterSections = {
    'About our product': [
      'Overview',
      'Compare',
      'All features',
      'Customer stories',
      'Reviews'
    ],
    'For practitioners': [
      'Solo practices',
      'Group practices',
      'All specialties',
      'Sign in'
    ],
    'For clients': [
      'Access Client Portal',
      'Join telehealth',
      'Find a therapist',
      'Therapy-seeker resources'
    ],
    'Company': [
      'Press',
      'Partner with us',
      'Refer a colleague',
      'Health Plans',
      'Track Your Hours'
    ],
    'Help & support': [
      'Product tutorials'
    ]
  };

  return (
    <>
      {/* Footer */}
      <footer className="bg-black text-white footerAnchor">
        {/* Top section with logos and center columns */}
        <div className="full mx-auto flex flex-col md:flex-row items-start justify-between gap-12 md:gap-16 lg:gap-20 px-6 pt-12">
          {/* Left: Main Logo */}
          <div className="flex items-center space-x-3">
            <img
              src="/logo-white.png"
              alt="The Whole Point Logo"
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* Center: Four Columns - Hidden on mobile, visible on md and up */}
          <div className="hidden md:grid md:grid-cols-4 gap-12 lg:gap-16 xl:gap-20 flex-1 max-w-5xl">
            {/* About our product */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm whitespace-nowrap">About our product</h4>
              <ul className="space-y-3">
                {footerSections['About our product'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-300 hover:text-white hover:underline transition-colors text-sm whitespace-nowrap">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* For practitioners */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm whitespace-nowrap">For practitioners</h4>
              <ul className="space-y-3">
                {footerSections['For practitioners'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-300 hover:text-white hover:underline transition-colors text-sm whitespace-nowrap">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* For clients */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm whitespace-nowrap">For clients</h4>
              <ul className="space-y-3">
                {footerSections['For clients'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-300 hover:text-white hover:underline transition-colors text-sm whitespace-nowrap">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help & support */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm whitespace-nowrap">Help & support</h4>
              <ul className="space-y-3">
                {footerSections['Help & support'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-300 hover:text-white hover:underline transition-colors text-sm whitespace-nowrap">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Partner + WhatsApp */}
          <div className="flex flex-col items-start space-x-6">
              <p className="absolute text-xs pl-4">
                Initiative by
              </p>
              <img
                src="/sage-turtle-white.png"
                alt="Sage Turtle Logo"
                className="h-28 w-auto object-contain"
              />
          </div>
        </div>

        {/* Mobile Accordion Sections - Visible only on mobile */}
        <div className="md:hidden px-6 mt-8">
          <div className="space-y-4">
            {Object.entries(mobileFooterSections).map(([title, links]) => (
              <div key={title} className="border-b border-gray-700 pb-4">
                <button
                  onClick={() => toggleSection(title)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <h4 className="font-semibold text-white text-lg">{title}</h4>
                  <ChevronDown
                    className={`w-5 h-5 text-white transition-transform ${
                      openSections[title] ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSections[title] && (
                  <ul className="mt-4 space-y-3">
                    {links.map((link) => (
                      <li key={link}>
                        <a href="#" className="text-gray-300 hover:text-white block text-sm">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 🔹 NEW BOTTOM SECTION */}
        <div className="py-10 px-6 mt-8">
          {/* DESKTOP */}
          <div className="hidden md:block">
            <div className="full mx-auto">
              <div className="flex justify-between items-start">
                {/* LEFT SIDE */}
                <div className="flex flex-col gap-8">
                  {/* ISO / HIPAA / EU */}
                  <div className="flex items-center gap-8 opacity-80">
                    <a href="#"><img src={iso} alt="ISO" className="h-12" /></a>
                    <a href="#"><img src={hippa} alt="HIPAA" className="h-12" /></a>
                    <a href="#"><img src={eu} alt="EU" className="h-12" /></a>
                  </div>

                  {/* Copyright + Links SAME LINE */}
                  <div className="flex items-center gap-10 text-sm">
                    <div className="text-gray-400 whitespace-nowrap">
                      The Whole Point © {new Date().getFullYear()}
                    </div>

                    <div className="flex gap-8 text-white">
                      <Link to="/privacy-policy" className="hover:underline text-white visited:text-white" onClick={()=> window.scrollTo({top: 0, behavior: "smooth"})}>Privacy Policy</Link>
                      <Link to="/terms-of-service" className="hover:underline text-white visited:text-white" onClick={()=> window.scrollTo({top: 0, behavior: "smooth"})}>Terms & Conditions</Link>
                    </div>
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex flex-col items-start gap-8">
                  {/* Play Store + Logo SAME LEVEL */}
                  <div className="flex items-center gap-6">
                    <a href="#">
                      <img src={googlestoreImage} alt="Google Play" className="h-12 rounded-lg" />
                    </a>
                    <a href="#">
                      <img src={appstoreImage} alt="App Store" className="h-12 rounded-lg" />
                    </a>
                  </div>

                  {/* Social Icons Bigger */}
                  <div className="flex gap-16 text-[2.5rem]">
                    <a href="#"><FacebookFilled className="hover:text-gray-400 text-white transition" /></a>
                    <a href="#"><InstagramFilled className="hover:text-gray-400 text-white transition" /></a>
                    <a href="#"><LinkedinFilled className="hover:text-gray-400 text-white transition" /></a>
                    <a href="#"><YoutubeFilled className="hover:text-gray-400 text-white transition" /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE (unchanged center layout) */}
          <div className="flex flex-col items-center gap-8 text-center md:hidden">
            <div className="flex gap-6 opacity-80">
              <a href="#"><img src={iso} alt="ISO" className="h-12" /></a>
              <a href="#"><img src={hippa} alt="HIPAA" className="h-12" /></a>
              <a href="#"><img src={eu} alt="EU" className="h-12" /></a>
            </div>

            <div className="flex items-center gap-4">
              <a href="#"><img src={googlestoreImage} alt="Google Play" className="h-12" /></a>
              <a href="#"><img src={appstoreImage} alt="App Store" className="h-12" /></a>
            </div>

            <div className="flex gap-16 text-[2rem]">
              <a href="#"><FacebookFilled className="hover:text-gray-400 text-white transition" /></a>
              <a href="#"><InstagramFilled className="hover:text-gray-400 text-white transition" /></a>
              <a href="#"><LinkedinFilled className="hover:text-gray-400 text-white transition" /></a>
              <a href="#"><YoutubeFilled className="hover:text-gray-400 text-white transition" /></a>
            </div>

            <div className="text-sm text-gray-400">
              The Whole Point © 2026
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link to="/privacy-policy" className="hover:underline text-white" onClick={()=> window.scrollTo({top: 0, behavior: "smooth"})}>Privacy Policy</Link>
              <Link to="/terms-of-service" className="hover:underline text-white" onClick={()=> window.scrollTo({top: 0, behavior: "smooth"})}>Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}