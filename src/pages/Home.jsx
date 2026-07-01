import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";
import Categories from "../components/sections/Categories";
import Portfolio from "../components/sections/Portfolio";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import Testimonials from "../components/sections/Testimonials";
import CTA from "../components/sections/CTA";
import ProductGrid from "../components/sections/ProductGrid";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <ProductGrid />
      <Categories />
      <Portfolio />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </>
  );
}