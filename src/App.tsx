import NavItem from "./components/navbar/navItem.tsx";
import Hero from "../src/pages/pageA/sections/hero.tsx";
import Ribbon from "./components/customUi/Ribbon.tsx";
import Aboutus from "./pages/pageA/sections/Aboutus.tsx";
// import Check from "./pages/pageA/sections/check.tsx"



function App() {
  return (
    <section className="relative min-h-screen w-full flex justify-center overflow-x-hidden">
        <div className="max-w-[1920px] w-full">
          <Hero/>
          
          <Aboutus/>
          
        </div>
    </section>
  );
}

export default App;
