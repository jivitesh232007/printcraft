import Container from "../ui/Container";
import FeatureCard from "../ui/FeatureCard";

import {
  Gem,
  Clock3,
  Palette,
  BadgeIndianRupee,
  Truck,
  Headset,
} from "lucide-react";

const features = [
  {
    icon: <Gem size={28} />,
    title: "Premium Quality",
    description: "Finest materials & latest technology",
  },
  {
    icon: <Clock3 size={28} />,
    title: "Fast Turnaround",
    description: "Quick production & on-time delivery",
  },
  {
    icon: <Palette size={28} />,
    title: "Custom Solutions",
    description: "Tailored designs for every business",
  },
  {
    icon: <BadgeIndianRupee size={28} />,
    title: "Affordable Pricing",
    description: "Premium quality at competitive rates",
  },
  {
    icon: <Truck size={28} />,
    title: "Pan India Delivery",
    description: "Fast delivery across India",
  },
  {
    icon: <Headset size={28} />,
    title: "Dedicated Support",
    description: "Helping you at every step",
  },
];

export default function Features() {
  return (
    <section className="py-24">
      <Container>

        <div className="mb-14 text-center">

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#FF6B00]">
            Why Choose PrintCraft
          </span>

          <h2 className="mt-6 text-5xl font-black text-[#181818]">
            Premium Printing,
            <br />
            Exceptional Service.
          </h2>

        </div>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}

        </div>

      </Container>
    </section>
  );
}