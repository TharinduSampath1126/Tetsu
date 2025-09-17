import React from 'react'
import NavItem from "../../../components/navbar/navItem.tsx";
import heroBg from "../../../assets/Gif -home.png"

const hero = () => {
  return (

    <section className="w-full h-screen bg-cover "
      style={{ backgroundImage: `url(${heroBg})` }}>
    
      <NavItem/>
    

    </section>
  )
}

export default hero

