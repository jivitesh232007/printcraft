import Container from "../ui/Container";
import { Menu } from "lucide-react";

import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 py-5">
      <Container>

        <nav className="flex h-24 items-center justify-between rounded-[32px] border border-[#ECECEC] bg-white px-10 shadow-[0_12px_40px_rgba(0,0,0,0.06)]">

          {/* Logo */}

          <div className="flex items-center gap-4 cursor-pointer">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF6B00] text-2xl font-black text-white shadow-lg">
              P
            </div>

            <div>

              <h1 className="text-[30px] font-black leading-none tracking-tight">
                Print
                <span className="text-[#FF6B00]">
                  Craft
                </span>
              </h1>

              <p className="mt-1 text-[11px] uppercase tracking-[3px] text-gray-500">
                Premium Print Studio
              </p>

            </div>

          </div>

          {/* Desktop Navigation */}

          <ul className="hidden items-center gap-10 lg:flex">

           {navLinks.map((item) => (

  <Link
    key={item.name}
    to={item.path}
    className="text-[15px] font-medium text-gray-700 transition-all duration-300 hover:text-[#FF6B00]"
  >
    {item.name}
  </Link>

))}

          </ul>

          {/* Right Side */}

          <div className="flex items-center gap-5">

            <div className="hidden xl:block text-right">

              <p className="text-xs text-gray-400">
                Call Us
              </p>

              <p className="font-semibold text-[#181818]">
                +91 98765 43210
              </p>

            </div>

             <Link
              to="/quote"
              className="rounded-2xl bg-[#FF6B00] px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#E65F00]">
              Get Quote →
            </Link>

            {/* Mobile Menu */}

            <button className="flex h-12 w-12 items-center justify-center rounded-xl border lg:hidden">
              <Menu size={22} />
            </button>

          </div>

        </nav>

      </Container>
    </header>
  );
}