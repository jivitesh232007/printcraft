import Container from "../ui/Container";

import card from "../../assets/images/hero/card.png";
import paperbox from "../../assets/images/hero/paperbox.png";
import brochure from "../../assets/images/hero/brochure.png";
import cup from "../../assets/images/hero/cup.png";
import bag from "../../assets/images/hero/bag.png";

const categories = [
  {
    title: "Business Cards",
    image: card,
    className: "lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Packaging",
    image: paperbox,
    className: "",
  },
  {
    title: "Brochures",
    image: brochure,
    className: "",
  },
  {
    title: "Coffee Mugs",
    image: cup,
    className: "",
  },
  {
    title: "Paper Bags",
    image: bag,
    className: "lg:col-span-2",
  },
];

export default function Categories() {
  return (
    <section className="pb-24">
      <Container>

        <div className="text-center">

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#FF6B00]">
            Our Products
          </span>

          <h2 className="mt-6 text-5xl font-black text-[#181818]">
            Print Everything
            <br />
            Your Brand Needs.
          </h2>

        </div>

        <div className="mt-16 grid auto-rows-[280px] gap-6 lg:grid-cols-4">

          {categories.map((item) => (

            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-[32px] bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${item.className}`}
            >

              <img
                src={item.image}
                alt={item.title}
                className="absolute right-0 bottom-0 w-52 transition duration-500 group-hover:scale-105"
              />

              <div className="p-8">

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-500">
                  Premium quality printing.
                </p>

              </div>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}