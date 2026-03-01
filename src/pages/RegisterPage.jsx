import React from 'react';
import { useNavigate } from 'react-router-dom';

const SimplePracticeSignup = () => {
  // Navigation handlers (currently commented out)
  
  const handlePractitionerClick = () => {
    // Navigate to practitioner sign-up page
    // Using React Router: 
     navigate('/login');
    // Or window.location.href = '/practitioner-signup';
    console.log('Navigating to practitioner signup...');
  };
  /*
  const handleClientClick = () => {
    // Navigate to client sign-up page
    // Using React Router: navigate('/client-signup');
    // Or window.location.href = '/client-signup';
    console.log('Navigating to client signup...');
  };
  */

  // Optional: Analytics tracking
  /*
  const trackCardClick = (cardType) => {
    console.log(`User clicked: ${cardType}`);
    // Add your analytics code here
    // Example: analytics.track('card_click', { card_type: cardType });
  };
  */
    const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex flex-col" style={{ fontFamily: 'DM Sans, system-ui, -apple-system, sans-serif' }}>
      {/* Header */}
      <header className="px-10 py-6 border-gray-100">
        <div className="text-[28px] font-semibold text-gray-800 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }} onClick={()=>navigate("/")}>
          TheWholePoint
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-5 py-15">
        <h1 className="text-5xl font-semibold text-gray-800 mb-15 tracking-tight text-center animate-fade-in-up" style={{ fontFamily: 'Outfit, sans-serif' }}>
          Start your free trial
        </h1>

        <div className="flex flex-col gap-5 w-full max-w-[480px]">
          {/* Practitioner Card */}
          <button
            onClick={handlePractitionerClick}
            className="flex items-center gap-5 px-9 py-8 border-2 border-gray-200 rounded-xl bg-white 
                     hover:bg-[#fffaeb] hover:border-[#e0d5b7] hover:-translate-y-0.5 hover:shadow-lg
                     transition-all duration-300 ease-out cursor-pointer text-left
                     animate-fade-in-up animation-delay-100"
          >
            <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center">
              <img 
                src="practitioner-icon.png" 
                alt="Practitioner icon" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-gray-800 mb-1 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
                Practitioner
              </h2>
              <p className="text-base text-gray-600 font-normal">
                I provide care
              </p>
            </div>
          </button>

          {/* Client Card */}
          <button
            // onClick={handleClientClick}
            className="flex items-center gap-5 px-9 py-8 border-2 border-gray-200 rounded-xl bg-white 
                     hover:bg-[#fffaeb] hover:border-[#e0d5b7] hover:-translate-y-0.5 hover:shadow-lg
                     transition-all duration-300 ease-out cursor-pointer text-left
                     animate-fade-in-up animation-delay-200"
          >
            <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center">
              <img 
                src="client-icon.png" 
                alt="Client icon" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-gray-800 mb-1 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
                Client
              </h2>
              <p className="text-base text-gray-600 font-normal">
                I receive care
              </p>
            </div>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-5 py-10 flex flex-col items-center gap-6 border-t border-gray-100 mt-auto animate-fade-in-up animation-delay-300">
        <div className="flex gap-8 items-center flex-wrap justify-center">
          {/* HIPAA Badge */}
          <div className="flex items-center gap-2 opacity-70">
            <div className="w-8 h-8">
              <img 
                src="hipaa-icon.png" 
                alt="HIPAA Compliant" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[15px] font-semibold text-gray-800">HIPAA</span>
              <span className="text-xs text-gray-600">Compliant</span>
            </div>
          </div>

          {/* HITRUST Badge */}
          <div className="flex items-center gap-2 opacity-70">
            <div className="w-8 h-8">
              <img 
                src="hitrust-icon.png" 
                alt="HITRUST CSF Certified" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[15px] font-semibold text-gray-800">HITRUST</span>
              <span className="text-xs text-gray-600">CSF Certified</span>
            </div>
          </div>
        </div>

        <div className="text-sm text-gray-600 text-center">
          © 2026 SimplePractice | {' '}
          <a href="#" className="text-gray-800 hover:opacity-70 transition-opacity">
            Terms
          </a>
          {' | '}
          <a href="#" className="text-gray-800 hover:opacity-70 transition-opacity">
            Privacy
          </a>
        </div>
      </footer>
    </div>
  );
};

export default SimplePracticeSignup;