import Container from "../ui/Container";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="py-28">
      <Container>

        <div className="overflow-hidden rounded-[40px] bg-[#FF6B00] px-12 py-20 text-center text-white shadow-2xl">

          <p className="text-sm font-semibold uppercase tracking-[4px]">
            Ready To Start?
          </p>

          <h2 className="mt-6 text-5xl font-black leading-tight">
            Let's Bring Your Brand
            <br />
            To Life.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-orange-100">
            From business cards to premium packaging, we deliver
            print solutions that leave a lasting impression.
          </p>

          <Link
            to="/quote"
            className="group mt-10 inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 font-semibold text-[#FF6B00] transition-all duration-300 hover:scale-105"
          >
            Get Free Quote

            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

        </div>

      </Container>
    </section>
  );
}