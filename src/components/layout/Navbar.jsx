import Container from "../ui/Container";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "../ui/ThemeToggle";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Products", path: "/products" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 py-5">
      <Container>

        <nav className="flex h-24 items-center justify-between rounded-[32px] border border-[#ECECEC] bg-white px-10 shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-colors duration-300 dark:border-gray-700 dark:bg-[#181818]">

          {/* Logo */}

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-4"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF6B00] text-2xl font-black text-white shadow-lg">
              P
            </div>

            <div>

              <h1 className="text-[30px] font-black leading-none tracking-tight dark:text-white">
                Print
                <span className="text-[#FF6B00]">Craft</span>
              </h1>

              <p className="mt-1 text-[11px] uppercase tracking-[3px] text-gray-500 dark:text-gray-400">
                Premium Print Studio
              </p>

            </div>

          </Link>

          {/* Desktop Navigation */}

          <ul className="hidden items-center gap-10 lg:flex">

            {navLinks.map((item) => (

              <li key={item.name}>

                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `relative text-[15px] font-medium transition-all duration-300 ${
                      isActive
                        ? "text-[#FF6B00]"
                        : "text-gray-700 hover:text-[#FF6B00] dark:text-gray-200"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.name}

                      <span
                        className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-[#FF6B00] transition-all duration-300 ${
                          isActive ? "w-full" : "w-0"
                        }`}
                      />
                    </>
                  )}
                </NavLink>

              </li>

            ))}

          </ul>

          {/* Right Side */}

          <div className="flex items-center gap-5">

            <div className="hidden text-right xl:block">

              <p className="text-xs text-gray-400">
                Call Us
              </p>

              <p className="font-semibold text-[#181818] dark:text-white">
                +91 98765 43210
              </p>

            </div>

            <ThemeToggle />

            <Link
              to="/quote"
              className="hidden rounded-2xl bg-[#FF6B00] px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#E65F00] lg:block"
            >
              Get Quote →
            </Link>

            {/* Mobile Menu Button */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-300 transition lg:hidden dark:border-gray-600 dark:text-white"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>

        </nav>

        {/* Mobile Menu */}

        {menuOpen && (

          <div className="mt-4 rounded-[28px] border border-gray-200 bg-white p-6 shadow-2xl lg:hidden dark:border-gray-700 dark:bg-[#181818]">

            <div className="flex flex-col gap-5">

              {navLinks.map((item) => (

                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-lg font-semibold transition ${
                      isActive
                        ? "text-[#FF6B00]"
                        : "text-[#181818] hover:text-[#FF6B00] dark:text-white"
                    }`
                  }
                >
                  {item.name}
                </NavLink>

              ))}

              <Link
                to="/quote"
                onClick={() => setMenuOpen(false)}
                className="mt-3 rounded-2xl bg-[#FF6B00] px-6 py-3 text-center font-semibold text-white"
              >
                Get Quote →
              </Link>

            </div>

          </div>

        )}

      </Container>
    </header>
  );
}