export default function ProductMockup({
  image,
  alt,
  className = "",
}) {
  return (
    <img
      src={image}
      alt={alt}
      className={`
        absolute
        select-none
        transition-all
        duration-500
        ease-out
        hover:-translate-y-2
        hover:scale-105
        hover:drop-shadow-[0_25px_45px_rgba(0,0,0,0.15)]
        ${className}
      `}
      draggable={false}
    />
  );
}