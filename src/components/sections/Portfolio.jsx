import { useState } from "react";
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

const filters = [
  "All",
  "Branding",
  "Packaging",
  "Marketing",
  "Merchandise",
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section className="pb-20">
      <Container>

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

        {/* Filters */}

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          {filters.map((filter) => (

            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border-2 px-6 py-3 font-semibold transition ${
                activeFilter === filter
                  ? "border-black bg-[#FF6B00] text-white"
                  : "border-black bg-white hover:bg-[#FF6B00] hover:text-white"
              }`}
            >
              {filter}
            </button>

          ))}

        </div>

        {/* Grid */}

        <div className="mt-12 grid gap-8 md:grid-cols-2">

          {filteredProjects.map((project) => (

            <div
              key={project.title}
              className="group overflow-hidden rounded-[36px] border-2 border-black bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="relative m-6 h-[300px] overflow-hidden rounded-3xl border-2 border-black bg-[#FFF8F3]">

                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 m-auto w-64 transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-[#FF6B00]/0 transition duration-500 group-hover:bg-[#FF6B00]/70">

                  <button className="translate-y-10 rounded-full border-2 border-black bg-white px-6 py-3 font-semibold opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    View Project →
                  </button>

                </div>

              </div>

              <div className="px-8 pb-8">

                <p className="text-sm font-semibold text-[#FF6B00]">
                  {project.category}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-[#181818]">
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