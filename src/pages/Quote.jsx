import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";

export default function Quote() {
  return (
    <>
      <PageHero
        badge="Get A Free Quote"
        title="Tell Us About Your Printing Project"
        description="Fill in a few details and we'll provide you with the best quotation for your printing requirements."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">

          {/* Quote Form */}

          <div className="rounded-[32px] border-2 border-black bg-white p-10 shadow-xl">

            <h2 className="mb-8 text-3xl font-black">
              Request A Quote
            </h2>

            <div className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-2xl border-2 border-black p-4 outline-none transition focus:border-[#FF6B00]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-2xl border-2 border-black p-4 outline-none transition focus:border-[#FF6B00]"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-2xl border-2 border-black p-4 outline-none transition focus:border-[#FF6B00]"
              />

              <select className="w-full rounded-2xl border-2 border-black p-4 outline-none transition focus:border-[#FF6B00]">
                <option>Select Printing Service</option>
                <option>Business Cards</option>
                <option>Brochures</option>
                <option>Packaging</option>
                <option>Banners</option>
                <option>Custom Merchandise</option>
              </select>

              <input
                type="number"
                placeholder="Estimated Quantity"
                className="w-full rounded-2xl border-2 border-black p-4 outline-none transition focus:border-[#FF6B00]"
              />

              <input
                type="date"
                className="w-full rounded-2xl border-2 border-black p-4 outline-none transition focus:border-[#FF6B00]"
              />

              <select className="w-full rounded-2xl border-2 border-black p-4 outline-none transition focus:border-[#FF6B00]">
                <option>Estimated Budget</option>
                <option>Below ₹5,000</option>
                <option>₹5,000 - ₹20,000</option>
                <option>₹20,000 - ₹50,000</option>
                <option>Above ₹50,000</option>
              </select>

              <textarea
                rows="5"
                placeholder="Describe your project..."
                className="w-full rounded-2xl border-2 border-black p-4 outline-none transition focus:border-[#FF6B00]"
              ></textarea>

              <button className="w-full rounded-2xl bg-[#FF6B00] py-4 text-lg font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#E65F00] hover:shadow-xl">
                Request Quote
              </button>

            </div>

          </div>

          {/* Right Side */}

          <div className="flex flex-col justify-center rounded-[32px] border-2 border-black bg-[#FF6B00] p-10 text-white shadow-xl">

            <h2 className="text-4xl font-black">
              Why Choose PrintCraft?
            </h2>

            <p className="mt-6 text-lg leading-8 text-orange-100">
              We specialize in premium printing solutions for businesses,
              startups, and individuals. Whether you need business cards,
              packaging, brochures, or custom merchandise, our team delivers
              exceptional quality with quick turnaround times.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <span className="text-2xl">✅</span>
                <p>High Quality Printing</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-2xl">✅</span>
                <p>Fast Delivery</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-2xl">✅</span>
                <p>Custom Design Support</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-2xl">✅</span>
                <p>Affordable Pricing</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-2xl">✅</span>
                <p>Trusted by Hundreds of Customers</p>
              </div>

            </div>

          </div>

        </div>
      </Section>
    </>
  );
}