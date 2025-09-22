import React from 'react'
import Marquee from "react-fast-marquee";
import AboutusBG from "../../../assets/AboutusBG.png"
import AboutimgL from "../../../assets/AboutimgL.png"
import AboutimgR from "../../../assets/AboutimgR.png"
import Storybg from "../../../assets/Storybg.png"
import Storyimg from "../../../assets/Storyimg.png"

function Aboutus() {
  return (
    <section className="relative text-black text-center overflow-hidden ">
      
        <div id='' className=' '>


            <div className='bg-[#EE1010] w-full 2xl:h-[122px] h-[69px]  content-center '>
                <Marquee className='overflow-y-hidden  2xl:text-[64px] text-[40px] font-normal leading-[100%] tracking-[0%] text-center font-irish'># $Tetsu$ # $Tetsu$ # $Tetsu$ # $Tetsu$ # $Tetsu$ # $Tetsu$ # $Tetsu$ # $Tetsu$ # $Tetsu$ # $Tetsu$ # </Marquee>
            </div>

            <div className='max-w-[1925px] 2xl:h-[1300px] lg:h-[810px] h-[650px]' style={{backgroundImage : `url(${AboutusBG})`}}>
                <h2 className="2xl:text-[200px] sm:text-[64px] font-normal leading-[100%] tracking-[0%] text-center font-blaster mb-[35px] 2xl:mb-10  pt-[33px] 2xl:pt-20" >
                    ABOUT US
                </h2>

                
                <div className="lg:max-w-[1334px] mx-auto font-['MedievalSharp'] text-lg leading-relaxed  px-[65px] 2xl:px-[0]">
                    <p className='font-irish 2xl:text-[32px] lg:text-[24px] sm:text-[16px] font-normal leading-[100%] tracking-[0%] text-center'>
                    Tetsu Token embodies the strength and resilience of its namesake, "Tetsu" meaning iron in
                    Japanese. Inspired by the unwavering spirit of the samurai, Tetsu Token is designed to 
                    provide a secure, reliable, and enduring platform for the future of decentralized finance.
                        With a focus on transparency, community, and innovation, Tetsu seeks to empower users
                        with the tools and opportunities needed to build lasting wealth in the blockchain space.
                        Whether you are a seasoned investor or a newcomer, Tetsu Token is your ally in navigating
                        the evolving world of crypto with honor and trust.
                    </p>
                </div>

                <div className='flex justify-between 2xl:w-full 2xl:h-auto  '>
                    <img src={AboutimgL} alt="" className='absolute z-0 w-[240px] h-auto 2xl:w-[915px] 2xl:h-[810px] lg:w-[615px] lg:h-[510px] left-[-30px]'/>
                    <img src={AboutimgR} alt="" className='absolute z-0 w-[240px] h-auto 2xl:w-[915px] 2xl:h-[810px] lg:w-[615px] lg:h-[510px] right-[-30px]'/>
                </div>
            </div>

            <div className='relative 2xl:top-[px] top-[-500px]'>
                <img src={Storybg} alt="" className='absolute '/>
                <div className='pt-[500px] flex'>
                    <img src={Storyimg} alt="" />
                    <div className='w-[812px] h-[831px] px-[55px] pt-[55px] '>
                        <h2 className="2xl:text-[200px] sm:text-[64px] text-[#EE1010] font-normal leading-[100%] tracking-[0%] text-center font-blaster mb-[35px] 2xl:mb-10  pt-[33px] 2xl:pt-20" >
                            STORY
                        </h2>
                        <p className='font-irish 2xl:text-[32px] lg:text-[24px] sm:text-[16px] font-normal leading-[100%] tracking-[0%] text-center'>
                            Born from the strength and resilience of ancient traditions, Tetsu Token draws its name from the Japanese
                            word for "iron," symbolizing unyielding fortitude and the power of transformation. Just as iron has shaped
                            the world—from samurai swords to modern industry—Tetsu Token aims to forge a new path in the digital realm.
                            Our mission is to create a community-driven ecosystem, where innovation and strength combine to build lasting
                            value. Tetsu Token is more than just a cryptocurrency; it is a symbol of endurance, trust, and a commitment
                            to breaking barriers. Join us as we embark on this journey to redefine the future of decentralized finance.
                        </p>
                    </div>
                </div>
            </div>

        </div>

        
      
    </section>
  )
}

export default Aboutus

