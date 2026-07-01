import Container from "../ui/Container";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

          {/* Logo */}

          <div>
            <h2 className="text-3xl font-black">
              Print
              <span className="text-[#FF6B00]">Craft</span>
            </h2>

            <p className="mt-3 text-gray-500">
              Premium Printing Solutions
            </p>
          </div>

          {/* Footer Navigation */}

          <ul className="flex flex-wrap items-center justify-center gap-8 text-gray-600">

            <li>
              <Link
                to="/"
                className="transition duration-300 hover:text-[#FF6B00]"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="transition duration-300 hover:text-[#FF6B00]"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/services"
                className="transition duration-300 hover:text-[#FF6B00]"
              >
                Services
              </Link>
            </li>

            <li>
              <Link
                to="/products"
                className="transition duration-300 hover:text-[#FF6B00]"
              >
                Products
              </Link>
            </li>

            <li>
              <Link
                to="/portfolio"
                className="transition duration-300 hover:text-[#FF6B00]"
              >
                Portfolio
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="transition duration-300 hover:text-[#FF6B00]"
              >
                Contact
              </Link>
            </li>

          </ul>

        </div>

        {/* Copyright */}

        <div className="mt-10 border-t border-gray-200 pt-8 text-center text-gray-400">
          © 2026 PrintCraft. All Rights Reserved.
        </div>

      </Container>
    </footer>
  );
}