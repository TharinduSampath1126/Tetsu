import React, { useState } from 'react'
import favicon from "../../assets/favicon.png";
import { Home, Info, Book, Map, Coins, Send, X } from "lucide-react";


const navItem = () => {

    const [active, setActive] = useState("Home");

  const navLinks = [
    { id: "Home", label: "Home" },
    { id: "AboutUs", label: "About Us" },
    { id: "Story", label: "Story" },
    { id: "RoadMap", label: "Road Map" },
    { id: "Tokenomics", label: "Tokenomics" },
  ];

  return (
    
        <nav className="w-full  py-3 px-6 flex items-center justify-between shadow-md gap-[204px]">
      {/* Left Logo */}
      <div className="flex items-center">
        <img
          src={favicon} // replace with your image path
          alt="Logo"
          className="w-12 h-12 rounded-full border-2 border-white"
        />
      </div>

      {/* Center Nav Links */}
      <ul className="flex space-x-6 text-white font-medium">
        {navLinks.map((link) => (
          <li
            key={link.id}
            className={`cursor-pointer px-4 py-1 rounded-full transition-all duration-300 ${
              active === link.label
                ? "bg-white text-black font-semibold"
                : "hover:text-gray-200"
            }`}
            onClick={() => setActive(link.label)}
          >
            {link.label}
          </li>
        ))}
      </ul>

      {/* Right Social Icons */}
      <div className="flex space-x-3">
        <a
          href="#"
          className="p-2 border-2 border-white rounded-lg hover:bg-white hover:text-red-600 transition"
        >
          <Send size={18} />
        </a>
        <a
          href="#"
          className="p-2 border-2 border-white rounded-lg hover:bg-white hover:text-red-600 transition"
        >
          <X size={18} />
        </a>
      </div>
    </nav>
        // <div className='border w-[1802px] h-[100px]'>
        //     <div>
        //         <img src={favicon} alt="" />
        //     </div>

        //     <div>

        //     </div>

        //     <div>

        //     </div>

        // </div>
    
  )
}

export default navItem
