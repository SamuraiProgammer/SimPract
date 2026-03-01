import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ChevronDown, Monitor, ArrowRight } from 'lucide-react';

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

  const clientsLinks = [
    'Access Client Portal',
    'Join telehealth',
    'Find a therapist',
    'Therapy-seeker resources'
  ];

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
    <div className="w-full bg-[#ffe999] rounded-t-[3rem]">
      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
          <div className="flex-shrink-0">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-yellow-400 rounded-lg flex items-center justify-center border-8 border-gray-800 relative">
              <Monitor className="w-16 h-16 md:w-20 md:h-20 text-white" strokeWidth={2.5} />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-24 md:w-32 h-3 md:h-4 bg-gray-800 rounded-t-sm"></div>
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
              Start for free
            </h2>
            <p className="text-base md:text-lg text-gray-700 mb-6 max-w-2xl">
              Try our practice management software and all its features free for 30 days, no credit card required.
            </p>
            <button className="bg-gray-900 text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
              Start free trial
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-yellow-400">
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Disclaimer */}
          <div className="mb-8 text-sm text-gray-800 space-y-2">
            <p>*Based on SimplePractice system data</p>
            <p>All names are fictitious and for illustrative purposes only. Names used do not represent actual practitioners or clients.</p>
          </div>

          <div className="border-t border-gray-800 pt-12">
            {/* Desktop Layout */}
            <div className="hidden md:grid md:grid-cols-6 gap-8 lg:gap-12 mb-12">
              {/* Newsletter Section */}
              <div className="col-span-2">
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                      <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                    </div>
                    <span className="text-xl font-semibold text-gray-900">SimplePractice</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    Sign up for updates
                  </h3>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Email address"
                      disabled
                      className="w-full px-4 py-3 bg-white border-2 border-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-md transition-colors">
                      <ArrowRight className="w-5 h-5 text-gray-900" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-800 mt-3 leading-relaxed">
                    By entering your email address, you are opting-in to receive emails from SimplePractice on its various products, solutions, and/or offerings. Unsubscribe anytime.
                  </p>
                  
                  {/* Social Icons */}
                  <div className="flex gap-3 mt-6">
                    <a href="#" className="w-10 h-10 border-2 border-gray-900 rounded-md flex items-center justify-center hover:bg-gray-900 hover:text-white transition-colors">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 border-2 border-gray-900 rounded-md flex items-center justify-center hover:bg-gray-900 hover:text-white transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 border-2 border-gray-900 rounded-md flex items-center justify-center hover:bg-gray-900 hover:text-white transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 border-2 border-gray-900 rounded-md flex items-center justify-center hover:bg-gray-900 hover:text-white transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* About our product */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">About our product</h4>
                <ul className="space-y-3">
                  {footerSections['About our product'].map((link) => (
                    <li key={link}>
                      <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* For practitioners + For clients */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">For practitioners</h4>
                <ul className="space-y-3 mb-8">
                  {footerSections['For practitioners'].map((link) => (
                    <li key={link}>
                      <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
                
                <h4 className="font-semibold text-gray-900 mb-4">For clients</h4>
                <ul className="space-y-3">
                  {clientsLinks.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
                <ul className="space-y-3">
                  {footerSections['Company'].map((link) => (
                    <li key={link}>
                      <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Help & support */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Help & support</h4>
                <ul className="space-y-3">
                  {footerSections['Help & support'].map((link) => (
                    <li key={link}>
                      <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Mobile Layout - Accordions */}
            <div className="md:hidden space-y-6 mb-12">
              {/* Newsletter Section - Always visible on mobile */}
              <div className="bg-yellow-300 p-6 rounded-lg -mx-6">
                <p className="text-sm text-gray-800 mb-4 leading-relaxed">
                  By entering your email address, you are opting-in to receive emails from SimplePractice on its various products, solutions, and/or offerings. Unsubscribe anytime.
                </p>
              </div>

              {/* Accordion Sections */}
              {Object.entries(mobileFooterSections).map(([title, links]) => (
                <div key={title} className="border-b-2 border-gray-900 pb-4">
                  <button
                    onClick={() => toggleSection(title)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <h4 className="font-semibold text-gray-900 text-lg">{title}</h4>
                    <ChevronDown
                      className={`w-6 h-6 text-gray-900 transition-transform ${
                        openSections[title] ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openSections[title] && (
                    <ul className="mt-4 space-y-3">
                      {links.map((link) => (
                        <li key={link}>
                          <a href="#" className="text-gray-800 hover:text-gray-900 block">
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* App Store Badges and Compliance Badges */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-8">
              {/* App Store Badges */}
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a href="#" className="inline-block">
                  <div className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-3 hover:bg-gray-800 transition-colors">
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    <div>
                      <div className="text-xs">Download on the</div>
                      <div className="text-lg font-semibold -mt-1">App Store</div>
                    </div>
                  </div>
                </a>
                <a href="#" className="inline-block">
                  <div className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-3 hover:bg-gray-800 transition-colors">
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                    </svg>
                    <div>
                      <div className="text-xs">GET IT ON</div>
                      <div className="text-lg font-semibold -mt-1">Google Play</div>
                    </div>
                  </div>
                </a>
              </div>

              {/* Compliance Badges */}
              <div className="flex flex-wrap justify-center md:justify-end items-center gap-6 md:gap-8">
                <div className="flex items-center gap-2">
                  <svg className="w-8 h-8 text-gray-800" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12,2L4,5V11.09C4,16.14 7.41,20.85 12,22C16.59,20.85 20,16.14 20,11.09V5L12,2M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9L10,17Z"/>
                  </svg>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">HIPAA</div>
                    <div className="text-xs text-gray-800">Compliant</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-8 h-8 text-gray-800" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z"/>
                  </svg>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">HITRUST</div>
                    <div className="text-xs text-gray-800">CSF Certified</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-8 h-8 text-gray-800" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19,8L15,12H18A6,6 0 0,1 12,18C11,18 10.03,17.75 9.2,17.3L7.74,18.76C8.97,19.54 10.43,20 12,20A8,8 0 0,0 20,12H23M6,12A6,6 0 0,1 12,6C13,6 13.97,6.25 14.8,6.7L16.26,5.24C15.03,4.46 13.57,4 12,4A8,8 0 0,0 4,12H1L5,16L9,12"/>
                  </svg>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">PCI</div>
                    <div className="text-xs text-gray-800">Compliant</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="space-y-8 lg:flex lg:justify-between">
              {/* Copyright */}
              <p className="text-sm text-gray-800 text-center md:text-left">
                Proudly made in Noida, UP © 2026 SimplePractice, LLC
              </p>

              {/* Footer Links */}
              <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm">
                <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline">Terms</a>
                <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline">Privacy</a>
                <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline">BAA</a>
                <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline">Cookie Preferences</a>
                <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline">Do Not Share My Personal Information</a>
                <a href="#" className="text-gray-800 hover:text-gray-900 hover:underline">System status</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// import { Input, Button } from 'antd';
// import {
//   FacebookOutlined,
//   TwitterOutlined,
//   InstagramOutlined,
//   LinkedinOutlined,
//   SendOutlined,
// } from '@ant-design/icons';

// const footerLinks = {
//   'About our product': ['Product demo', 'Pricing', 'Compare', 'All features', 'Customer stories', 'Reviews'],
//   'For practitioners': ['Switch to SimplePractice', 'New practices', 'Solo practices', 'Group practices', 'All specialties', 'Sign in'],
//   'For clients': ['Access Client Portal', 'Join telehealth', 'Find a therapist'],
//   'Company': ['About us', 'Careers', 'Press', 'Partner with us', 'Refer a colleague'],
//   'Help & support': ['Help Center', 'FAQs', 'Product tutorials'],
// };

// const Footer = () => {
//   return (
//     <footer className="bg-primary text-primary-foreground">
//       <div className="section-container py-12 lg:py-16">
//         <div className="grid lg:grid-cols-6 gap-8 mb-12">
//           <div className="lg:col-span-2">
//             <h3 className="text-xl font-display mb-4">SimplePractice</h3>
//             <p className="text-sm text-primary-foreground/70 mb-4">Sign up for updates</p>
//             <div className="flex gap-2">
//               <Input
//                 placeholder="Email address"
//                 className="!bg-primary-foreground/10 !border-primary-foreground/20 !text-primary-foreground !placeholder-primary-foreground/40 !rounded-full"
//               />
//               <Button
//                 icon={<SendOutlined />}
//                 className="!bg-accent !border-accent !text-accent-foreground !rounded-full"
//               />
//             </div>
//             <div className="flex gap-4 mt-6 text-xl text-primary-foreground/70">
//               <FacebookOutlined className="hover:text-primary-foreground cursor-pointer transition-colors" />
//               <TwitterOutlined className="hover:text-primary-foreground cursor-pointer transition-colors" />
//               <InstagramOutlined className="hover:text-primary-foreground cursor-pointer transition-colors" />
//               <LinkedinOutlined className="hover:text-primary-foreground cursor-pointer transition-colors" />
//             </div>
//           </div>

//           {Object.entries(footerLinks).map(([title, links]) => (
//             <div key={title}>
//               <h4 className="text-sm font-semibold mb-3 text-primary-foreground/90">{title}</h4>
//               <ul className="space-y-2">
//                 {links.map((link) => (
//                   <li key={link}>
//                     <a href="#" className="text-xs text-primary-foreground/60 hover:text-primary-foreground transition-colors">
//                       {link}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>

//         <div className="border-t border-primary-foreground/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
//           <p className="text-xs text-primary-foreground/50">
//             Proudly made in Noida, UP © 2026 SimplePractice, LLC
//           </p>
//           <div className="flex gap-4 text-xs text-primary-foreground/50">
//             <a href="#" className="hover:text-primary-foreground transition-colors">Terms</a>
//             <a href="#" className="hover:text-primary-foreground transition-colors">Privacy</a>
//             <a href="#" className="hover:text-primary-foreground transition-colors">BAA</a>
//             <a href="#" className="hover:text-primary-foreground transition-colors">System status</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
