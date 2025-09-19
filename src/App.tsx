import NavItem from "./components/navbar/navItem.tsx";
import Hero from "../src/pages/pageA/sections/hero.tsx";

function App() {
  return (
    <section className="min-h-screen w-full flex justify-center overflow-x-hidden">
        <div className="max-w-[1920px] w-full">
          <Hero/>
          
        </div>
    </section>
  );
}

export default App;
