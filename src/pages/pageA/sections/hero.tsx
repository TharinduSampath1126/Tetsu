import React from "react";
import NavItem from "../../../components/navbar/navItem";
import heroBg from "../../../assets/Gif -home.png";
import BuyNow from "../../../assets/BuyNow.png";
import heroimg from "../../../assets/heroimg.png";




const Hero = () => {
  return (

    <section
      className="relative  z-0 w-full 2xl:min-h-screen overflow-x-hidden overflow-y-hidden bg-linear-to-b from-[#EE1010] via-[#761D1D] via-34% to-white"
      style={{  backgroundImage: `linear-gradient(to bottom, rgba(238, 16, 16, 1), rgba(118, 29, 29, 0.34)), `, fontFamily: 'var(--font-irish)'}}
    >
        
      <div className=" z-10 w-full  2xl:min-h-screen 2xl:h-[1000px] h-[900px]" style={{backgroundImage : `url(${heroBg})`}}>

        <div className=" z-20 w-full h-[1000px]">

          <div className="w-full max-w-[1802px] mx-auto fixed left-0 right-0 z-50 ">
            <NavItem />
          </div>

          <div className="2xl:flex 2xl:flex-cols-2 flex-rows-2 relative justify-self-center mx-auto">

                    <div className="absolute z-10 2xl:right-[720px] justify-self-center w-[801px] h-[582.08px] 2xl:pt-[314px] pt-[120px] flex flex-col items-center">
                      <p className="font-blaster font-normal 2xl:text-[264px] text-[116px] leading-[100%] tracking-[0] text-center">TETSU</p>
                      <p className="font-irish font-normal 2xl:text-[32px] text-[16px] 2xl:w-[801px] 2xl:h-[101px] w-[333px] h-[57px] leading-[100%] tracking-[0] text-center">Welcome to tetsu, where innovation meets tradition creating powerful solutions for the future, inspired by timeless values</p>
                      <img src={BuyNow} alt="" className="2xl:w-[302px] 2xl:h-[177px] w-[204px] h-[129px] mt-8"/>
                    </div>
  
                    <div className="flex relative 2xl:pt-0  pt-80">
                      <img src={heroimg} alt="" className=" 2xl:w-full 2xl:h-auto w-[333px] h-auto  pt-[185px] 2xl:ml-150 justify-center "/>
                      <p className="absolute font-inter 2xl:right-[-170px] left-[-30px] 2xl:top-[80px]    font-extrabold  2xl:text-[229px] lg:text-[83.5px] text-[83.5px] leading-[100%] tracking-[30px] text-[#000000]/70 pt-[175px] [writing-mode:vertical-rl]">侍強さ</p>
                    </div>

          </div>

          

        </div>

      </div>
      
      

    </section>
  );
};

export default Hero;

