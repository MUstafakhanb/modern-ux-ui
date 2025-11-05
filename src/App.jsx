import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Testimonals from "./components/Testimonals";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";

function App(){
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll(){
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll",handleScroll);

    return() => window.removeEventListener
  },[]);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar scrolled={scrolled}/>
      <Hero/>
      <Features/>
      <Pricing/>
      <Testimonals/>
      <Footer/>
    </div>
  )
}

export default App;