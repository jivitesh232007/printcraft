import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";

import {
  CreditCard,
  Package,
  BookOpen,
  ShoppingBag,
  Gift,
  Image,
} from "lucide-react";

const services = [
  {
    icon: <CreditCard size={36} />,
    title: "Business Cards",
    description:
      "Premium business cards with matte, glossy, textured and luxury finishes.",
  },
  {
    icon: <Package size={36} />,
    title: "Packaging Solutions",
    description:
      "Custom product boxes, labels and packaging designed for your brand.",
  },
  {
    icon: <BookOpen size={36} />,
    title: "Brochures & Flyers",
    description:
      "Marketing materials that communicate your business professionally.",
  },
  {
    icon: <ShoppingBag size={36} />,
    title: "Paper Bags",
    description:
      "Eco-friendly custom shopping bags for retail stores and events.",
  },
  {
    icon: <Gift size={36} />,
    title: "Corporate Gifts",
    description:
      "Custom mugs, diaries, pens and promotional merchandise.",
  },
  {
    icon: <Image size={36} />,
    title: "Large Format Printing",
    description:
      "Banners, posters, standees and exhibition graphics with vibrant colors.",
  },
];

export default function Services() {
  return (
    <>
      <PageHero
        badge="Our Services"
        title="Complete Printing Solutions"
        description="Everything your business needs to build a professional brand identity."
      />

      <Section>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => (

            <div
              key={service.title}
              className="rounded-[32px] bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-[#FF6B00]">

                {service.icon}

              </div>

              <h2 className="mt-6 text-2xl font-bold">
                {service.title}
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                {service.description}
              </p>

            </div>

          ))}

        </div>

      </Section>
    </>
  );
}