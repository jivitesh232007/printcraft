import Container from "../ui/Container";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-white">
      <Container>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-3">

          {/* Company */}

          <div>

            <h2 className="text-3xl font-black">
              Print
              <span className="text-[#FF6B00]">
                Craft
              </span>
            </h2>

            <p className="mt-5 leading-7 text-gray-500">
              Premium printing solutions for businesses,
              startups and brands across India.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-5 text-xl font-bold">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              <Link to="/" className="transition hover:text-[#FF6B00]">
                Home
              </Link>

              <Link to="/about" className="transition hover:text-[#FF6B00]">
                About
              </Link>

              <Link to="/services" className="transition hover:text-[#FF6B00]">
                Services
              </Link>

              <Link to="/products" className="transition hover:text-[#FF6B00]">
                Products
              </Link>

              <Link to="/portfolio" className="transition hover:text-[#FF6B00]">
                Portfolio
              </Link>

              <Link to="/contact" className="transition hover:text-[#FF6B00]">
                Contact
              </Link>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-5 text-xl font-bold">
              Contact
            </h3>

            <div className="space-y-4 text-gray-600">

              <p className="flex items-center gap-3">
                <Phone size={18} />
                +91 98765 43210
              </p>

              <p className="flex items-center gap-3">
                <Mail size={18} />
                info@printcraft.com
              </p>

              <p className="flex items-center gap-3">
                <MapPin size={18} />
                Hyderabad, Telangana
              </p>

            </div>

          </div>

        </div>

        <div className="border-t border-gray-200 py-6 text-center text-gray-500">

          © 2026 PrintCraft. All Rights Reserved.

        </div>

      </Container>
    </footer>
  );
}