import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Portfolio from "../pages/Portfolio";
import Contact from "../pages/Contact";
import Quote from "../pages/Quote";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
export default function Router() {
  return (
    <BrowserRouter>

      <div className="min-h-screen bg-[#F6F2ED]">

        <Navbar />

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route path="/portfolio" element={<Portfolio />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/quote" element={<Quote />} />
          <Route
  path="/products"
  element={<Products />}
/>

<Route
  path="/products/:id"
  element={<ProductDetails />}
/>
        </Routes>

        <Footer />

      </div>

    </BrowserRouter>
  );
}