import Container from "../ui/Container";
import {
  MessageCircle,
  PencilRuler,
  Printer,
  Truck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Consult",
    desc: "Tell us what you need.",
  },
  {
    number: "02",
    icon: PencilRuler,
    title: "Design",
    desc: "We prepare your artwork.",
  },
  {
    number: "03",
    icon: Printer,
    title: "Print",
    desc: "Premium printing process.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Deliver",
    desc: "Fast delivery to your doorstep.",
  },
];

export default function Process() {
  return (
    <section className="py-28">
      <Container>

        <div className="text-center">

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#FF6B00]">
            How It Works
          </span>

          <h2 className="mt-6 text-5xl font-black text-[#181818]">
            Printing Made
            <br />
            Simple.
          </h2>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-4">

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group rounded-[30px] bg-white p-8 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >

                <p className="text-sm font-bold tracking-[4px] text-orange-500">
                  {step.number}
                </p>

                <div className="mx-auto my-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 text-[#FF6B00]">
                  <Icon size={36} />
                </div>

                <h3 className="text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-gray-500">
                  {step.desc}
                </p>

              </div>
            );
          })}

        </div>

      </Container>
    </section>
  );
}