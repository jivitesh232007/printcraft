import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";

import {
  Award,
  Users,
  Printer,
  BadgeCheck,
} from "lucide-react";

const stats = [
  {
    icon: <Printer size={34} />,
    number: "5000+",
    title: "Projects Completed",
  },
  {
    icon: <Users size={34} />,
    number: "1200+",
    title: "Happy Clients",
  },
  {
    icon: <Award size={34} />,
    number: "10+",
    title: "Years Experience",
  },
  {
    icon: <BadgeCheck size={34} />,
    number: "99%",
    title: "Customer Satisfaction",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        badge="About PrintCraft"
        title="Crafting Premium Printing Experiences"
        description="We help businesses build strong brands through high-quality printing, packaging, and promotional solutions."
      />

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">

          <div>

            <h2 className="text-4xl font-black">
              Who We Are
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              PrintCraft is a modern printing studio dedicated to delivering
              premium quality print products. From business cards and brochures
              to luxury packaging and corporate merchandise, we combine
              creativity with advanced printing technology.
            </p>

            <p className="mt-6 leading-8 text-gray-600">
              Our goal is simple: help businesses make a memorable first
              impression through exceptional print quality and professional
              branding solutions.
            </p>

          </div>

          <div className="grid grid-cols-2 gap-6">

            {stats.map((item) => (

              <div
                key={item.title}
                className="rounded-[28px] bg-white p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >

                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-[#FF6B00]">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-black text-[#181818]">
                  {item.number}
                </h3>

                <p className="mt-2 text-gray-500">
                  {item.title}
                </p>

              </div>

            ))}

          </div>

        </div>
      </Section>
    </>
  );
}