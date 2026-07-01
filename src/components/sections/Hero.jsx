import Container from "../ui/Container";
import ProductMockup from "../ui/ProductMockup";
import { Link } from "react-router-dom";

import bag from "../../assets/images/hero/bag.png";
import brochure from "../../assets/images/hero/brochure.png";
import card from "../../assets/images/hero/card.png";
import paperbox from "../../assets/images/hero/paperbox.png";
import cup from "../../assets/images/hero/cup.png";

export default function Hero() {
  return (
    <section className="pb-10">
      <Container>
        <div className="grid min-h-[560px] items-center gap-10 lg:grid-cols-2">

          {/* LEFT SIDE */}

          <div>

            <span className="inline-block rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold text-[#FF6B00]">
              Premium Printing Studio
            </span>

            <h1 className="mt-8 text-6xl font-black leading-[0.95] tracking-tight text-[#181818] xl:text-7xl">
              WE PRINT
              <br />
              <span className="text-[#FF6B00]">
                YOUR BRAND'S
              </span>
              <br />
              FIRST IMPRESSION.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-500">
              Business Cards, Packaging, Corporate Gifts and Branding
              solutions crafted for businesses that want to stand out.
            </p>

            <div className="mt-10 flex gap-6">

              <Link
                to="/products"
                className="rounded-2xl bg-[#FF6B00] px-10 py-5 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-xl"
              >
                Explore Products →
              </Link>

              <Link
                to="/portfolio"
                className="rounded-2xl border border-gray-300 bg-white px-10 py-5 font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                View Portfolio
              </Link>

            </div>

            {/* Trust Section */}

            <div className="mt-12 flex items-center gap-5">

              <div className="flex -space-x-3">

                <div className="h-12 w-12 rounded-full border-2 border-white bg-orange-300"></div>
                <div className="h-12 w-12 rounded-full border-2 border-white bg-orange-400"></div>
                <div className="h-12 w-12 rounded-full border-2 border-white bg-orange-500"></div>
                <div className="h-12 w-12 rounded-full border-2 border-white bg-orange-600"></div>

              </div>

              <div>

                <h3 className="text-lg font-bold">
                  5000+ Happy Clients
                </h3>

                <p className="text-sm text-gray-500">
                  Trusted by businesses across India
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="relative flex h-[600px] items-center justify-center">

            {/* Orange Glow */}

            <div className="absolute h-[500px] w-[500px] rounded-full bg-orange-200 opacity-25 blur-[120px]"></div>

            {/* Product Box */}

            <div className="relative h-[560px] w-[560px] rounded-[40px] border-2 border-black bg-white shadow-[0_35px_90px_rgba(0,0,0,0.08)]">

              <ProductMockup
                image={paperbox}
                alt="Packaging Box"
                className="left-20 top-10 w-60 float-1"
              />

              <ProductMockup
                image={bag}
                alt="Shopping Bag"
                className="right-8 top-20 w-52 float-2"
              />

              <ProductMockup
                image={brochure}
                alt="Brochure"
                className="left-44 top-56 w-[270px] float-3"
              />

              <ProductMockup
                image={card}
                alt="Business Card"
                className="left-10 bottom-16 w-48 float-4"
              />

              <ProductMockup
                image={cup}
                alt="Coffee Mug"
                className="right-8 bottom-10 w-44 float-5"
              />

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}