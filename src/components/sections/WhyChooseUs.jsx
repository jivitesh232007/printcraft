import Container from "../ui/Container";
import paperbox from "../../assets/images/hero/paperbox.png";
import { Link } from "react-router-dom";

import {
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Truck,
} from "lucide-react";

const points = [
  {
    icon: <Sparkles size={22} />,
    title: "Premium Materials",
    desc: "We use high-quality paper, inks and finishing for every order.",
  },
  {
    icon: <ShieldCheck size={22} />,
    title: "Trusted Quality",
    desc: "Every product is carefully checked before delivery.",
  },
  {
    icon: <Truck size={22} />,
    title: "Fast Delivery",
    desc: "Quick turnaround with secure shipping across India.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="pb-20">
      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <div className="relative">

            <div className="rounded-[40px] border-2 border-black bg-white p-10 shadow-xl">

              <img
                src={paperbox}
                alt="Packaging"
                className="mx-auto w-[420px]"
              />

            </div>

          </div>

          {/* Right */}

          <div>

            <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#FF6B00]">
              Why Choose Us
            </span>

            <h2 className="mt-6 text-5xl font-black text-[#181818]">
              We Print With
              <br />
              Precision & Passion.
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              From business cards to premium packaging,
              we help brands create a lasting first impression.
            </p>

            <div className="mt-10 space-y-6">

              {points.map((item) => (

                <div
                  key={item.title}
                  className="flex gap-5 rounded-3xl border border-black bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-[#FF6B00]">
                    {item.icon}
                  </div>

                  <div>

                    <h3 className="font-bold text-[#181818]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-gray-500">
                      {item.desc}
                    </p>

                  </div>

                </div>

              ))}

            </div>

            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600"
            >
              <CheckCircle2 size={20} />
              Learn More
            </Link>

          </div>

        </div>

      </Container>
    </section>
  );
}