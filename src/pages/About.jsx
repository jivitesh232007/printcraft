import { ArrowRight, Award, Users, Target } from "lucide-react";

export default function About() {
  return (
    <main>

      {/* Hero */}

      <section className="bg-[#F6F2ED] py-28">

        <div className="mx-auto max-w-7xl px-6">

          <p className="font-semibold uppercase tracking-[4px] text-[#FF6B00]">
            About PrintCraft
          </p>

          <h1 className="mt-6 max-w-4xl text-6xl font-black leading-tight text-[#181818]">
            Printing Solutions
            <br />
            That Elevate
            <span className="text-[#FF6B00]">
              {" "}Your Brand.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">
            PrintCraft delivers premium printing, packaging and branding
            solutions that help businesses leave a lasting impression.
            Every product is crafted with quality, precision and attention
            to detail.
          </p>

        </div>

      </section>

      {/* Story */}

      <section className="bg-white py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

          <div>

            <h2 className="text-5xl font-black text-[#181818]">
              Our Story
            </h2>

            <p className="mt-8 leading-8 text-gray-600">
              We started PrintCraft with one simple goal —
              to help businesses create professional branding
              through premium printing solutions.
            </p>

            <p className="mt-6 leading-8 text-gray-600">
              Whether it's business cards, brochures,
              packaging, promotional materials or corporate gifts,
              every order is produced with the same dedication to quality.
            </p>

            <button className="mt-10 flex items-center gap-3 rounded-2xl bg-[#FF6B00] px-8 py-4 font-semibold text-white transition hover:bg-orange-600">

              Explore Services

              <ArrowRight size={20} />

            </button>

          </div>

          <div className="rounded-[40px] bg-[#FFF7F1] p-14 shadow-lg">

            <div className="space-y-8">

              <div className="flex items-start gap-5">

                <Award className="text-[#FF6B00]" size={34} />

                <div>

                  <h3 className="text-xl font-bold">
                    Premium Quality
                  </h3>

                  <p className="mt-2 text-gray-600">
                    High-quality materials with modern printing technology.
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-5">

                <Users className="text-[#FF6B00]" size={34} />

                <div>

                  <h3 className="text-xl font-bold">
                    Customer First
                  </h3>

                  <p className="mt-2 text-gray-600">
                    Every project is completed according to customer needs.
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-5">

                <Target className="text-[#FF6B00]" size={34} />

                <div>

                  <h3 className="text-xl font-bold">
                    Precision
                  </h3>

                  <p className="mt-2 text-gray-600">
                    Attention to detail from design to final delivery.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}