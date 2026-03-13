import React, { useState, useRef } from "react";
import WhatsappTalk from "../../components/WhatsappTalk";
import {
  DownOutlined,
  MenuOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import Logo from "../../assets/Logo.svg";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {menuData, featuresData} from "../../constants/headerData.js"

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
            className={`text-xs transform transition-transform duration-300 ${
              isActive ? "rotate-180" : ""
            }`}
          />
        </div>

        {/* Proper underline animation */}
        <span
          className={`absolute bottom-3 h-[2px] bg-black transition-all duration-300 ease-in-out
            ${isActive ? "left-0 right-0" : "left-0 right-full"}
          `}
        />
      </div>
    );
  };

  // Special NavItem for Features
  const FeaturesNavItem = () => {
    const isActive = activeMenu === "features";

    return (
      <div
        className="relative px-3 py-5 cursor-pointer"
        onMouseEnter={() => handleEnter("features")}
      >
        <div className="flex items-center gap-1 font-medium text-[1rem]">
          <span>Features</span>

          <DownOutlined
            className={`text-xs transform transition-transform duration-300 ${
              isActive ? "rotate-180" : ""
            }`}
          />
        </div>

        {/* Proper underline animation */}
        <span
          className={`absolute bottom-3 h-[2px] bg-black transition-all duration-300 ease-in-out
            ${isActive ? "left-0 right-0" : "left-0 right-full"}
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
          <div>
            <img
              src={Logo}
              alt="Logo"
              className="w-[20.5rem] h-[5rem] object-contain cursor-pointer"
              onClick={() => navigate("/")}
            />
          </div>

          <div className="hidden lg:flex items-center gap-8 ml-10">
            <NavItem label="Who we're for" menuKey="who" />
            <FeaturesNavItem />

            <div className="relative px-3 py-5 cursor-pointer group">
              <NavLink to="/pricing"><span className="font-medium text-[1rem]">Pricing</span></NavLink>
              <span className="absolute bottom-3 h-[2px] bg-black left-0 right-full transition-all duration-300 group-hover:right-0" />
            </div>
          </div>

          

          <div className="hidden lg:flex items-center gap-6 ml-auto">
            <WhatsappTalk
              phoneNumber="918448154111"
              message="Hi"
              tooltip="Click here to chat on WhatsApp!"
            />
            <button className="font-medium hover:text-[#6333c7] text-[1rem]" onClick={()=> navigate("/login")}>Sign in</button>
            <button className="bg-[#722ed1] text-white px-6 py-2.5 rounded-full font-medium transition-all" onClick={()=> navigate("/register")}>
              Book a Demo
            </button>
          </div>

          <div className="lg:hidden ml-auto">
            <MenuOutlined
              onClick={() => setIsSidebarOpen(true)}
              className="text-[1.8rem] cursor-pointer"
            />
          </div>
        </div>

        {/* MEGA MENU */}
        <div
          onMouseEnter={() => clearTimeout(timeoutRef.current)}
          onMouseLeave={handleLeave}
          className={`hidden lg:block absolute left-0 top-[5rem] w-full bg-white shadow-xl border-t
            transition-all duration-300
            ${
              activeMenu
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 -translate-y-2 pointer-events-none"
            }`}
        >
          {/* Features Dropdown - Special Layout */}
          {activeMenu === "features" && (
            <div className="max-w-[1300px] mx-auto px-6">
              {/* Yellow Banner Section */}
              <div className="bg-[#ebd7fa] rounded-2xl px-8 py-8 my-8">
                <h3 className="text-2xl font-semibold mb-3">
                  {featuresData.title}
                </h3>
                <p className="text-gray-700 mb-4 text-[15px]">
                  {featuresData.description}
                </p>
                <div className="flex gap-6">
                  {featuresData.links.map((link, index) => (
                    <Link
                      key={index}
                      to="/features"
                      className="text-[15px] font-medium underline hover:no-underline"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-4 gap-8 pb-10">
                {featuresData.columns.map((col, index) => (
                  <div key={index}>
                    <h4 className="text-xs font-semibold text-gray-500 mb-5 tracking-wide uppercase">
                      {col.title}
                    </h4>
                    <ul className="space-y-4">
                      {col.items.map((item, i) => (
                        <li key={i}>
                          <span className="text-[15px] transition">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Other Menus - Original Layout */}
          {activeMenu && activeMenu !== "features" && (
            <div className="max-w-[1300px] mx-auto px-6 py-10 grid grid-cols-4 gap-10">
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

              {menuData[activeMenu].columns.map((col, index) => (
                <div key={index}>
                  {col.title && (
                    <h4 className="text-sm font-semibold text-gray-500 mb-5 tracking-wide">
                      {col.title}
                    </h4>
                  )}

                  <ul className="space-y-6">
                    {col.items.map((item, i) => (
                      <li key={i} className="cursor-pointer">
                        <div className="flex items-center gap-2">
                          <span className="text-[1rem] font-medium hover:text-black transition">
                            {item.label}
                          </span>
                          {item.external && <span>↗</span>}
                        </div>

                        {item.desc && (
                          <p className="text-gray-500 text-sm mt-1">
                            {item.desc}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="h-[5rem]" />

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 bg-white z-[100] transform transition-transform duration-300 
        ${isSidebarOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-between items-center h-[5rem] px-6 border-b">
          <img src={Logo} alt="Logo" className="w-[12rem]" />
          <CloseOutlined
            onClick={() => setIsSidebarOpen(false)}
            className="text-[1.6rem] cursor-pointer"
          />
        </div>

        <div className="flex flex-col p-8 gap-6 text-[1.2rem] font-medium">
          <div>Who we're for</div>
          <div>Features</div>
          {/* <div>Resources</div> */}
          <div>Pricing</div>

          <div className="border-t pt-6 flex flex-col gap-4">
            <button className="text-left">Sign in</button>
            <button className="bg-[#722ed1] py-3 rounded-full" onClick={()=> navigate("/register")}>
              Book a demo
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;