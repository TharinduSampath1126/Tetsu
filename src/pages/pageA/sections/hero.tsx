import React from "react";
import NavItem from "../../../components/navbar/navItem";
import heroBg from "../../../assets/Gif -home.png";
import BuyNow from "../../../assets/BuyNow.png";
import heroimg from "../../../assets/heroimg.png";

const Hero = () => {
  return (
    <section
      className="max-w-[1920px]  bg-cover bg-center relative bg-linear-to-b from-[#EE1010] via-[#761D1D] via-34% to-white "
      style={{  backgroundImage: `linear-gradient(to bottom, rgba(238, 16, 16, 1), rgba(118, 29, 29, 0.34)), `, fontFamily: 'var(--font-irish)'}}
    >
      
      
      <div className="relative z-10 w-full" style={{backgroundImage : `url(${heroBg})`}}>
        <div className="relative z-20">
          <div className="w-full max-w-[1802px] mx-auto fixed left-0 right-0">
            <NavItem />
          </div>

          <div className="pt-[327px] flex justify-center items-center px-4 container mx-auto">
            
                <div className="text-center flex flex-col items-center">
                  <h1 className="font-normal text-[264px]" style={{fontFamily: 'var(--font-blaster)'}}>TETSU</h1>
                  <p className="font-normal text-[32px] max-w-[801px]">Welcome to tetsu, where innovation meets tradition creating powerful solutions for the future, inspired by timeless values</p>
                  <img src={BuyNow} alt="" className="mt-10"/>
                </div>
            

                <div className="flex">
                  <div>
                    <img src={heroimg} alt="" className="max-w-full h-auto"/>
                  </div>

                  <div className="border h-[831px] w-[236px]">
                    <p className="font-[800] text-[229px] text-[#000000]/70">侍 強 さ</p>
                  </div>
                </div>

          </div>

          
        </div>
      </div>
      
      

    </section>
  );
};

export default Hero;

