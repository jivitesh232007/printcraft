import Badge from "./Badge";

export default function SectionHeading({
  badge,
  title,
  description,
  center = true,
}) {
  return (
    <div className={center ? "mb-16 text-center" : "mb-16"}>

      {badge && <Badge>{badge}</Badge>}

      <h2 className="mt-6 text-4xl font-black leading-tight text-[#181818] md:text-5xl">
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