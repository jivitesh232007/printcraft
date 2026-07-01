export default function ContactInfoCard({
  icon,
  title,
  value,
}) {
  return (
    <div className="flex items-center gap-5 rounded-3xl border-2 border-black bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-black bg-orange-100 text-[#FF6B00] transition-all duration-300 group-hover:scale-110">
        {icon}
      </div>

      <div>

        <h3 className="text-lg font-bold text-[#181818]">
          {title}
        </h3>

        <p className="mt-1 text-gray-500">
          {value}
        </p>

      </div>

    </div>
  );
}