import Container from "../ui/Container";

import bag from "../../assets/images/hero/bag.png";
import paperbox from "../../assets/images/hero/paperbox.png";
import brochure from "../../assets/images/hero/brochure.png";
import cup from "../../assets/images/hero/cup.png";

const projects = [
  {
    title: "Luxury Packaging",
    category: "Packaging",
    image: paperbox,
  },
  {
    title: "Shopping Bags",
    category: "Branding",
    image: bag,
  },
  {
    title: "Premium Brochure",
    category: "Marketing",
    image: brochure,
  },
  {
    title: "Corporate Mug",
    category: "Merchandise",
    image: cup,
  },
];

export default function Portfolio() {
  return (
    <section className="py-28">
      <Container>

        {/* Heading */}

        <div className="text-center">

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#FF6B00]">
            Portfolio
          </span>

          <h2 className="mt-6 text-5xl font-black text-[#181818]">
            Recent Projects
          </h2>

          <p className="mt-5 text-gray-500">
            Some of our premium printing work.
          </p>

        </div>

        {/* Filter Buttons */}

        <div className="mt-12 flex flex-wrap justify-center gap-4">

          <button className="rounded-full bg-[#FF6B00] px-6 py-3 font-semibold text-white">
            All
          </button>

          <button className="rounded-full border px-6 py-3 hover:border-[#FF6B00] hover:text-[#FF6B00]">
            Branding
          </button>

          <button className="rounded-full border px-6 py-3 hover:border-[#FF6B00] hover:text-[#FF6B00]">
            Packaging
          </button>

          <button className="rounded-full border px-6 py-3 hover:border-[#FF6B00] hover:text-[#FF6B00]">
            Marketing
          </button>

        </div>

        {/* Portfolio Grid */}

        <div className="mt-16 grid gap-8 md:grid-cols-2">

          {projects.map((project) => (

            <div
              key={project.title}
              className="group overflow-hidden rounded-[36px] bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="relative h-[360px] overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 m-auto w-72 transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-[#FF6B00]/0 transition duration-500 group-hover:bg-[#FF6B00]/70">

                  <button className="translate-y-10 rounded-full bg-white px-6 py-3 font-semibold opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    View Project →
                  </button>

                </div>

              </div>

              <div className="p-8">

                <p className="text-sm font-semibold text-[#FF6B00]">
                  {project.category}
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  {project.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}