import Container from "./Container";

export default function PageHero({
  badge,
  title,
  description,
}) {
  return (
    <section className="bg-[#F6F2ED] py-16">

      <Container>

        <div className="max-w-4xl">

          <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#FF6B00]">
            {badge}
          </span>

          <h1 className="mt-6 text-5xl font-black leading-tight text-[#181818] md:text-7xl">
            {title}
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">
            {description}
          </p>

        </div>

      </Container>

    </section>
  );
}