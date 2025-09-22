import React, { useState } from 'react'
import favicon from "../../assets/favicon.png";
import nav1 from "../../assets/nav1.png";
import nav2 from "../../assets/nav2.png";
import nav3 from "../../assets/nav3.png";
import vector from "../../assets/Vector.png";
import {  Send, X } from "lucide-react";


const navItem: React.FC = () => {

    const [active, setActive] = useState("Home");
    const [isOpen, setIsOpen] = useState(false);

      const navLinks = [
        { id: "Home", label: "Home" },
        { id: "About Us", label: "About Us" },
        { id: "Story", label: "Story" },
        { id: "Road Map", label: "Road Map" },
        { id: "Tokenomics", label: "Tokenomics" },
      ];

      const navIcons = [
        {
          img : <img src={nav1} alt="nav1" />,
          bgcolor : "bg-white",
        },
        {
          img : <img src={nav2} alt="nav1" />,
          bgcolor : "bg-white",
        },
        {
          img : <img src={nav3} alt="nav1" />,
          bgcolor : "bg-white",
        }
      ]

      return (
        
        <nav className=" max-w-[1920px] h-[] px-[17px] md:px-[17px] lg:pt-10 lg:px-0 2xl:pl-[] 2xl:pr-[] 2xl:pt-[34px] pt-[13px]  flex flex-cols-3 justify-between  bg-black xl:bg-transparent  " style={{ fontFamily: 'var(--font-irish)' }}>
          
          <div className=' 2xl:w-[100px] 2xl:h-[100px] lg:w-[60px] lg:h-[60px] md:w-[60px] md:h-[60px] w-[40px] h-[40px]'>
            <img src={favicon} alt="" />
          </div>
          

          <div className='  gap-[63.37px] hidden xl:flex 2xl:flex '>
            {navLinks.map((navLink, index) => (
              <div key={index} className='content-center '>
                  <button className={`font-normal text-[28px]  ${
                    active === navLink.id
                    ? "bg-white  text-black font-normal px-[37px] text-[50px] rounded-[50.11px]"
                    : "hover:text-gray-200 text-white"
                  }`} 
                  onClick={() => setActive(navLink.id)}>
                    {navLink.id}
                  </button>
              </div>
            ))} 
          </div>


          <div className=' content-center'>
            <div className='hidden  xl:flex  gap-[16px] '>
              {navIcons.map((navIcon, index) => (
                <div key={index} className={`${navIcon.bgcolor} border-[#1E1E1E] border-[2.9px] shadow-[0px_6.96px_1.65px_0px_#1E1E1E] rounded-[16px]`}>
                    {navIcon.img}
                </div>
              ))}
            </div>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className='xl:hidden mr-[10px]'>
                  {isOpen ? <img src={vector}/> : <img src={vector}/>} 
            </button>
          </div>

          

        </nav>
        
        
    
  )
}

export default navItem
