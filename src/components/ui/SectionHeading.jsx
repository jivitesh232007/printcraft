export default function SectionHeading({
  badge,
  title,
  description,
  center = true,
}) {
  return (
    <div className={center ? "text-center" : ""}>

      {badge && (
        <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#FF6B00]">
          {badge}
        </span>
      )}

      <h2 className="mt-6 text-4xl font-black text-[#181818] md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
          {description}
        </p>
      )}

    </div>
  );
}