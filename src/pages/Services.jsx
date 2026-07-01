import {
  Palette,
  Package,
  CreditCard,
  Gift,
  Printer,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: <CreditCard size={34} />,
    title: "Business Cards",
    desc: "Premium business cards with luxury finishes and custom designs.",
  },
  {
    icon: <Package size={34} />,
    title: "Packaging",
    desc: "Custom product boxes, labels and premium packaging solutions.",
  },
  {
    icon: <Palette size={34} />,
    title: "Brand Identity",
    desc: "Complete branding materials that create lasting impressions.",
  },
  {
    icon: <Gift size={34} />,
    title: "Corporate Gifts",
    desc: "Branded merchandise and promotional products for businesses.",
  },
  {
    icon: <Printer size={34} />,
    title: "Large Format Printing",
    desc: "Banners, posters, standees and outdoor advertising materials.",
  },
];

export default function Services() {
  return (
    <main>

      {/* Hero */}

      <section className="bg-[#F6F2ED] py-28">

        <div className="mx-auto max-w-7xl px-6 text-center">

          <p className="font-semibold uppercase tracking-[4px] text-[#FF6B00]">
            Our Services
          </p>

          <h1 className="mt-6 text-6xl font-black text-[#181818]">
            Printing Solutions
            <br />
            For Every Business.
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600">
            From business cards to premium packaging,
            PrintCraft offers complete printing and branding
            solutions under one roof.
          </p>

        </div>

      </section>

      {/* Services */}

      <section className="bg-white py-24">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => (

            <div
              key={service.title}
              className="group rounded-[32px] border border-gray-100 bg-white p-8 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-[#FF6B00]">

                {service.icon}

              </div>

              <h2 className="text-2xl font-bold">

                {service.title}

              </h2>

              <p className="mt-5 leading-8 text-gray-600">

                {service.desc}

              </p>

              <button className="mt-8 flex items-center gap-3 font-semibold text-[#FF6B00] transition hover:gap-5">

                Learn More

                <ArrowRight size={18} />

              </button>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}