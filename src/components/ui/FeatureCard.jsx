export default function FeatureCard({
  icon,
  title,
  description,
}) {
  return (
    <div className="group flex items-center gap-5 rounded-3xl border border-black/10 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-black/20 hover:shadow-2xl">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-[#FF6B00] transition duration-300 group-hover:scale-110">
        {icon}
      </div>

      <div>

        <h3 className="font-bold text-[#181818]">
          {title}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {description}
        </p>

      </div>

    </div>
  );
}