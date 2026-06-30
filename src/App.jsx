import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Features from "./components/sections/Features";
import Categories from "./components/sections/Categories";
import Process from "./components/sections/Process";
import Portfolio from "./components/sections/Portfolio";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Testimonials from "./components/sections/Testimonials";
function App() {
  return (
    <main className="min-h-screen bg-[#F6F2ED]">
      <Navbar />
      <Hero />
      <Features />
      <Categories />
      <Process />
      <Portfolio />
      <WhyChooseUs />
      <Testimonials />
    </main>
  );
}

export default App;