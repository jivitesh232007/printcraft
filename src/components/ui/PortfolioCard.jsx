export default function PortfolioCard({ item }) {
  return (
    <div className="group overflow-hidden rounded-[32px] bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

      <div className="relative overflow-hidden">

        <img
          src={item.image}
          alt={item.title}
          className="h-72 w-full object-contain bg-[#FFF8F3] p-8 transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition duration-500 group-hover:opacity-100">

          <button className="rounded-xl bg-white px-6 py-3 font-semibold">
            View Project
          </button>

        </div>

      </div>

      <div className="p-7">

        <p className="text-sm font-semibold uppercase tracking-widest text-[#FF6B00]">
          {item.category}
        </p>

        <h3 className="mt-2 text-2xl font-bold">
          {item.title}
        </h3>

      </div>

    </div>
  );
}