import { Section } from "lucide-react"

<div class="builder-blocks css-h47494" builder-type="blocks"><div class="builder-block builder-645cf5e54baf4d91b254e41ec61d453d builder-has-component css-1p3w7xi" builder-id="builder-645cf5e54baf4d91b254e41ec61d453d"><section class="flex justify-center items-center"><div class="max-w-desktop w-full my-0 mx-10 sm:mx-5"><div class="builder-blocks builder-blocks-child css-h47494" builder-type="blocks" builder-parent-id="builder-645cf5e54baf4d91b254e41ec61d453d"><div class="builder-block builder-a88d232050394c8d90bbecbe0d0e99cd css-xhbiq3" builder-id="builder-a88d232050394c8d90bbecbe0d0e99cd"><div class="builder-block builder-ea6c4f8dc43d4eb097e5749d81e90b19 css-totf9z" builder-id="builder-ea6c4f8dc43d4eb097e5749d81e90b19"><div class="builder-block builder-4c45ef958d8b4399ae2cff073843c106 header3 builder-has-component css-1p8d6es" builder-id="builder-4c45ef958d8b4399ae2cff073843c106"><span class="builder-text css-1qggkls"><h3>SimplePractice is the leading <span class="yellow">practice management software</span> for mental health, helping you <span class="yellow">simplify everything</span> from admin work to clinical&nbsp;care.</h3></span></div></div><div class="builder-block builder-9f5d1adb72504abe85360a7a399c395a css-fytp3l" builder-id="builder-9f5d1adb72504abe85360a7a399c395a"><div class="builder-block builder-9e6a2e5246fc4736a0989862b23da517 css-h2fycd" builder-id="builder-9e6a2e5246fc4736a0989862b23da517" style="width: 97px; height: 30px;"><picture><img alt="hipaa logo" loading="lazy" fetchpriority="auto" class="builder-image" src="https://cdn.builder.io/api/v1/image/assets%2Fc1dd4445883e49dcb7e2794dbacad44e%2Fd653fe42de144e97b87b46f396d19f0b" sizes="(max-width: 638px) 21vw,  (max-width: 998px) 13vw, 10vw" style="opacity: 1; transition: opacity 0.2s ease-in-out; object-fit: contain; object-position: center center; position: absolute; height: 100%; width: 100%; left: 0px; top: 0px;"></picture><div class="builder-image-sizer w-full pointer-events-none text-[0px]" style="padding-top: 70.41%;"> </div></div><div class="builder-block builder-9e6a2e5246fc4736a0989862b23da517 css-h2fycd" builder-id="builder-9e6a2e5246fc4736a0989862b23da517" builder-index="1" style="width: 115px; height: 30px;"><picture><img alt="hitrust logo" loading="lazy" fetchpriority="auto" class="builder-image" src="https://cdn.builder.io/api/v1/image/assets%2Fc1dd4445883e49dcb7e2794dbacad44e%2F2b198d86e3a1413d935cfebe037d8887" sizes="(max-width: 638px) 21vw,  (max-width: 998px) 13vw, 10vw" style="opacity: 1; transition: opacity 0.2s ease-in-out; object-fit: contain; object-position: center center; position: absolute; height: 100%; width: 100%; left: 0px; top: 0px;"></picture><div class="builder-image-sizer w-full pointer-events-none text-[0px]" style="padding-top: 70.41%;"> </div></div><div class="builder-block builder-9e6a2e5246fc4736a0989862b23da517 css-h2fycd" builder-id="builder-9e6a2e5246fc4736a0989862b23da517" builder-index="2" style="width: 110px; height: 30px;"><picture><img alt="pci compliance logo" loading="lazy" fetchpriority="auto" class="builder-image" src="https://cdn.builder.io/api/v1/image/assets%2Fc1dd4445883e49dcb7e2794dbacad44e%2F6ff43a4634a44e7f8addc5ca6ec560cb" sizes="(max-width: 638px) 21vw,  (max-width: 998px) 13vw, 10vw" style="opacity: 1; transition: opacity 0.2s ease-in-out; object-fit: contain; object-position: center center; position: absolute; height: 100%; width: 100%; left: 0px; top: 0px;"></picture><div class="builder-image-sizer w-full pointer-events-none text-[0px]" style="padding-top: 70.41%;"> </div></div></div></div></div></div></section></div><img src="https://cdn.builder.io/api/v1/pixel?apiKey=c1dd4445883e49dcb7e2794dbacad44e" aria-hidden="true" alt="" role="presentation" width="0" height="0" class="builder-block builder-pixel-4ac8mnfe4fk css-1o0lc0i" builder-id="builder-pixel-4ac8mnfe4fk"></div>



Removed Header Section

// import React, { useState, useRef, useEffect } from "react";
// import { DownOutlined } from "@ant-design/icons";
// import Logo from "../../assets/Logo.svg";


// const menuData = {
//     who: {
//         leftTitle: "Who we're for",
//         leftDesc:
//             "No matter where you are in your private practice journey, we’re here to help with easy-to-use tools.",
//         leftImage:
//             "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=800",
//         columns: [
//             {
//                 title: "BY PRACTICE TYPE",
//                 items: ["New practices", "Solo practices", "Group practices"],
//             },
//             {
//                 title: "BY SPECIALITY",
//                 items: [
//                     "Therapists",
//                     "Speech-language pathologists",
//                     "Occupational therapists",
//                 ],
//             },
//             {
//                 title: "",
//                 items: ["Psychiatrists", "All specialities"],
//             },
//         ],
//     },
//     features: {
//         columns: [
//             {
//                 title: "Features",
//                 items: ["Scheduling", "Billing", "Telehealth", "Client Portal"],
//             },
//         ],
//     },
//     resources: {
//         columns: [
//             {
//                 title: "Features",
//                 items: ["Scheduling", "Billing", "Telehealth", "Client Portal"],
//             },
//         ],
//     }
// };

// const Header = () => {
//     const [activeMenu, setActiveMenu] = useState(null);
//     const timeoutRef = useRef(null);

//     const handleEnter = (menu) => {
//         clearTimeout(timeoutRef.current);
//         setActiveMenu(menu);
//     };

//     const handleLeave = () => {
//         timeoutRef.current = setTimeout(() => {
//             setActiveMenu(null);
//         }, 150);
//     };

//     const NavItem = ({ label, menuKey }) => {
//         const isActive = activeMenu === menuKey;

//         return (
//             <div
//                 className="relative px-3 py-8 cursor-pointer"
//                 onMouseEnter={() => handleEnter(menuKey)}
//                 onMouseLeave={handleLeave}
//             >
//                 <div className="flex items-center gap-1 font-medium text-[16px]">
//                     <span>{label}</span>

//                     <DownOutlined
//                         className={`
//             text-xs
//             transition-all duration-300 ease-out
//             ${isActive ? "rotate-180 -translate-y-0.5" : "rotate-0 translate-y-0"}
//           `}
//                     />
//                 </div>

//                 <span
//                     className={`
//           absolute left-0 bottom-6 h-[2px] bg-black w-full
//           transition-transform duration-300 ease-out
//           ${isActive ? "scale-x-100 origin-left" : "scale-x-0 origin-right"}
//         `}
//                 />
//             </div>
//         );
//     };


//     return (
//         <header
//             className="w-full bg-white h-32 border-b z-50 border-gray-200 relative"
//             onMouseLeave={handleLeave}
//         >
//             <div className="max-w-[1300px] mx-auto flex items-center justify-between px-6">
//                 {/* Logo */}
//                 <div className="flex items-center gap-4 h-full">
//                     {/* {user && (
//             <MenuOutlined
//               onClick={() => setShowSidebar(true)}
//               className="text-[2.4rem] text-[#6333C7] cursor-pointer"
//             />
//           )} */}
//                     <img
//                         src={Logo}
//                         alt="The Whole Point"
//                         className="py-[0.5rem] h-[6rem] sm:h-[8rem] cursor-pointer"
//                         onClick={() => handleNav("/")}
//                     />
//                 </div>

//                 {/* Nav */}
//                 <div className="flex items-center gap-10">
//                     <NavItem label="Who we're for" menuKey="who" />
//                     <NavItem label="Features" menuKey="features" />
//                     <NavItem label="Resources" menuKey="resources" />

//                     <div className="relative px-3 py-8 cursor-pointer group">
//                         <span className="font-medium text-[16px]">Pricing</span>
//                         <span
//                             className="
//                 absolute left-0 bottom-6 h-[2px] bg-black
//                 w-full scale-x-0 origin-left
//                 transition-transform duration-300 ease-out
//                 group-hover:scale-x-100
//               "
//                         />
//                     </div>
//                 </div>

//                 {/* Right Side */}
//                 <div className="flex items-center gap-6">
//                     <button className="font-medium">Sign in</button>

//                     <button className="bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded-full font-medium transition-all">
//                         Start free trial
//                     </button>
//                 </div>
//             </div>

//             {/* MEGA MENU */}
//             <div
//                 onMouseEnter={() => clearTimeout(timeoutRef.current)}
//                 onMouseLeave={handleLeave}
//                 className={`
//           absolute left-0 w-full bg-white shadow-xl border-t border-gray-200
//           transition-all duration-300 ease-out
//           ${activeMenu
//                         ? "opacity-100 translate-y-0 pointer-events-auto"
//                         : "opacity-0 -translate-y-2 pointer-events-none"
//                     }
//         `}
//             >
//                 {activeMenu && (
//                     <div className="max-w-[1300px] mx-auto px-6 py-10 grid grid-cols-4 gap-10">
//                         {/* LEFT IMAGE BLOCK */}
//                         {menuData[activeMenu].leftImage && (
//                             <div>
//                                 <img
//                                     src={menuData[activeMenu].leftImage}
//                                     alt="menu"
//                                     className="rounded-xl w-full h-48 object-cover mb-4"
//                                 />
//                                 <h3 className="text-lg font-semibold mb-2">
//                                     {menuData[activeMenu].leftTitle}
//                                 </h3>
//                                 <p className="text-gray-600 text-sm">
//                                     {menuData[activeMenu].leftDesc}
//                                 </p>
//                             </div>
//                         )}

//                         {/* COLUMNS */}
//                         {menuData[activeMenu].columns.map((col, index) => (
//                             <div key={index}>
//                                 {col.title && (
//                                     <h4 className="text-sm font-semibold text-gray-400 mb-4">
//                                         {col.title}
//                                     </h4>
//                                 )}
//                                 <ul className="space-y-3">
//                                     {col.items.map((item, i) => (
//                                         <li
//                                             key={i}
//                                             className="text-[16px] font-medium hover:text-black cursor-pointer transition"
//                                         >
//                                             {item}
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </div>
//                         ))}
//                     </div>
//                 )}
//             </div>
//         </header>
//     );
// };

// export default Header;


// const menuData = {
//   who: {
//     leftTitle: "Who we're for",
//     leftDesc:
//       "No matter where you are in your private practice journey, we’re here to help with easy-to-use tools.",
//     leftImage:
//       "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=800",
//     columns: [
//       {
//         title: "BY PRACTICE TYPE",
//         items: [
//           { label: "New practices" },
//           { label: "Solo practices" },
//           { label: "Group practices" },
//         ],
//       },
//       {
//         title: "BY SPECIALITY",
//         items: [
//           { label: "Therapists" },
//           { label: "Speech-language pathologists" },
//           { label: "Occupational therapists" },
//         ],
//       },
//       {
//         title: "",
//         items: [
//           { label: "Psychiatrists" },
//           { label: "All specialities" },
//         ],
//       },
//     ],
//   },

//   resources: {
//     leftTitle: "Resources",
//     leftDesc:
//       "Whether you're providing or seeking care, we offer helpful tools and tips.",
//     leftImage:
//       "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800",

//     columns: [
//       {
//         title: "FOR PRACTITIONERS",
//         items: [
//           {
//             label: "Blog",
//             desc: "Find inspiration and insights.",
//           },
//           {
//             label: "Resources",
//             desc: "Download free worksheets and templates.",
//           },
//           {
//             label: "Events",
//             desc: "Watch expert-led sessions on demand.",
//           },
//         ],
//       },
//       {
//         title: "FOR CLIENTS",
//         items: [
//           {
//             label: "Find a therapist",
//             desc: "Connect with the right therapist for you.",
//             external: true,
//           },
//           {
//             label: "Therapy-seeker resources",
//             desc: "View useful content, news, and advice.",
//             external: true,
//           },
//         ],
//       },
//       {
//         title: "PRODUCT SUPPORT",
//         items: [
//           {
//             label: "Product tutorials",
//             desc: "See how to get the most out of SimplePractice.",
//             external: true,
//           },
//           {
//             label: "Help Center",
//             desc: "Get answers and advice from our team.",
//             external: true,
//           },
//           {
//             label: "FAQs",
//             desc: "Explore all of our frequently asked questions.",
//           },
//         ],
//       },
//     ],
//   },

//   features: {
//     columns: [
//       {
//         title: "Features",
//         items: [
//           { label: "Scheduling" },
//           { label: "Billing" },
//           { label: "Telehealth" },
//           { label: "Client Portal" },
//         ],
//       },
//     ],
//   },
// };

import React, { useState, useRef } from "react";
import { DownOutlined, MenuOutlined, CloseOutlined } from "@ant-design/icons";
import Logo from "../../assets/Logo.svg";
import { useNavigate } from "react-router-dom";

const menuData = {
    who: {
        leftTitle: "Who we're for",
        leftDesc:
            "No matter where you are in your private practice journey, we’re here to help with easy-to-use tools.",
        leftImage:
            "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=800",
        columns: [
            {
                title: "BY PRACTICE TYPE",
                items: ["New practices", "Solo practices", "Group practices"],
            },
            {
                title: "BY SPECIALITY",
                items: [
                    "Therapists",
                    "Speech-language pathologists",
                    "Occupational therapists",
                ],
            },
            {
                title: "",
                items: ["Psychiatrists", "All specialities"],
            },
        ],
    },
    features: {
        columns: [
            {
                title: "Features",
                items: ["Scheduling", "Billing", "Telehealth", "Client Portal"],
            },
        ],
    },
    resources: {
        columns: [
            {
                title: "Features",
                items: ["Scheduling", "Billing", "Telehealth", "Client Portal"],
            },
        ],
    }
};

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const timeoutRef = useRef(null);
  const navigate = useNavigate();

  const handleEnter = (menu) => {
    clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const NavItem = ({ label, menuKey }) => {
    const isActive = activeMenu === menuKey;

    return (
      <div
        className="relative px-3 py-5 cursor-pointer"
        onMouseEnter={() => handleEnter(menuKey)}
      >
        <div className="flex items-center gap-1 font-medium text-[1rem]">
          <span>{label}</span>
          <DownOutlined
            className={`text-xs transition-all duration-300 ${
              isActive ? "rotate-180 -translate-y-0.5" : ""
            }`}
          />
        </div>

        <span
          className={`absolute left-0 bottom-3 h-[0.125rem] bg-black w-full
          transition-transform duration-300
          ${isActive ? "scale-x-100 origin-left" : "scale-x-0 origin-right"}
        `}
        />
      </div>
    );
  };

  return (
    <>
  <header
    className="fixed top-0 left-0 w-full bg-white h-[5rem] border-b border-gray-200 z-50"
    onMouseLeave={handleLeave}
  >
    <div className="max-w-[1300px] mx-auto flex items-center h-full px-6">

      {/* Logo */}
      <div className="flex items-center">
        <img
          src={Logo}
          alt="The Whole Point"
          className="w-[20.5rem] h-[5rem] object-contain cursor-pointer"
          onClick={()=> navigate("/")}
        />
      </div>

      {/* Desktop Nav */}
      <div className="hidden lg:flex items-center gap-8 ml-10">
        <NavItem label="Who we're for" menuKey="who" />
        <NavItem label="Features" menuKey="features" />
        <NavItem label="Resources" menuKey="resources" />

        <div className="relative px-3 py-5 cursor-pointer group">
          <span className="font-medium text-[1rem]">Pricing</span>
          <span className="absolute left-0 bottom-3 h-[0.125rem] bg-black w-full scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
        </div>
      </div>

      {/* Desktop Buttons */}
      <div className="hidden lg:flex items-center gap-6 ml-auto">
        <button className="font-medium text-[1rem]">Sign in</button>

        <button className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2.5 rounded-full font-medium transition-all">
          Start free trial
        </button>
      </div>

      {/* Mobile Hamburger */}
      <div className="lg:hidden ml-auto">
        <MenuOutlined
          onClick={() => setIsSidebarOpen(true)}
          className="text-[1.8rem] cursor-pointer"
        />
      </div>
    </div>

    {/* ================= DESKTOP MEGA MENU (UNCHANGED LOGIC) ================= */}
    <div
      onMouseEnter={() => clearTimeout(timeoutRef.current)}
      onMouseLeave={handleLeave}
      className={`
        hidden lg:block
        absolute left-0 top-[5rem] w-full bg-white shadow-xl border-t border-gray-200
        transition-all duration-300 ease-out
        ${
          activeMenu
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }
      `}
    >
      {activeMenu && (
        <div className="max-w-[1300px] mx-auto px-6 py-10 grid grid-cols-4 gap-10">

          {/* LEFT IMAGE BLOCK */}
          {menuData[activeMenu].leftImage && (
            <div>
              <img
                src={menuData[activeMenu].leftImage}
                alt="menu"
                className="rounded-xl w-full h-[12rem] object-cover mb-4"
              />
              <h3 className="text-lg font-semibold mb-2">
                {menuData[activeMenu].leftTitle}
              </h3>
              <p className="text-gray-600 text-sm">
                {menuData[activeMenu].leftDesc}
              </p>
            </div>
          )}

          {/* COLUMNS (YOUR ORIGINAL LOGIC) */}
          {menuData[activeMenu].columns.map((col, index) => (
            <div key={index}>
              {col.title && (
                <h4 className="text-sm font-semibold text-gray-400 mb-4">
                  {col.title}
                </h4>
              )}
              <ul className="space-y-3">
                {col.items.map((item, i) => (
                  <li
                    key={i}
                    className="text-[1rem] font-medium hover:text-black cursor-pointer transition"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  </header>

  {/* Spacer */}
  <div className="h-[5rem]" />

  {/* ================= MOBILE SIDEBAR ================= */}
  <div
    className={`fixed inset-0 bg-white z-[100] transform transition-transform duration-300 
      ${isSidebarOpen ? "translate-x-0" : "translate-x-full"}`}
  >
    <div className="flex justify-between items-center h-[5rem] px-6 border-b">
      <img
        src={Logo}
        alt="Logo"
        className="w-[12rem] h-[3rem] object-contain"
      />
      <CloseOutlined
        onClick={() => setIsSidebarOpen(false)}
        className="text-[1.6rem] cursor-pointer"
      />
    </div>

    <div className="flex flex-col p-8 gap-6 text-[1.2rem] font-medium">
      <div>Who we're for</div>
      <div>Features</div>
      <div>Resources</div>
      <div>Pricing</div>

      <div className="border-t pt-6 flex flex-col gap-4">
        <button className="text-left">Sign in</button>
        <button className="bg-yellow-400 py-3 rounded-full">
          Start free trial
        </button>
      </div>
    </div>
  </div>
</>
  );
};

export default Header;