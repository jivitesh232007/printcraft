export default function ContactInfoCard({
  icon,
  title,
  value,
}) {
  return (
    <div className="flex items-center gap-5 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-[#FF6B00]">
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