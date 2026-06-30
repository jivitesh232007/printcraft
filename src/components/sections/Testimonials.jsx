import Container from "../ui/Container";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    company: "TechNova",
    review:
      "Excellent print quality and amazing customer service. Everything was delivered on time.",
  },
  {
    name: "Priya Verma",
    company: "Glow Cosmetics",
    review:
      "The packaging quality exceeded our expectations. Highly recommended.",
  },
  {
    name: "Arjun Patel",
    company: "Urban Brew",
    review:
      "Professional team, premium finish and affordable pricing.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28">
      <Container>

        <div className="text-center mb-16">

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#FF6B00]">
            Testimonials
          </span>

          <h2 className="mt-6 text-5xl font-black text-[#181818]">
            What Our Clients Say
          </h2>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {testimonials.map((item) => (

            <div
              key={item.name}
              className="rounded-[30px] bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
            >

              <Quote className="text-orange-500" size={34} />

              <p className="mt-6 leading-8 text-gray-600">
                "{item.review}"
              </p>

              <div className="mt-8">

                <h3 className="font-bold text-lg">
                  {item.name}
                </h3>

                <p className="text-gray-500">
                  {item.company}
                </p>

              </div>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}