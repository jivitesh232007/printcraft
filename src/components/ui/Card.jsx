export default function Card({
  children,
  className = "",
  hover = true,
}) {
  return (
    <div
      className={`
        rounded-[32px]
        border
        border-black/10
        bg-white
        shadow-md
        p-8
        transition-all
        duration-300
        ${
          hover
            ? "hover:-translate-y-2 hover:border-black/20 hover:shadow-2xl"
            : ""
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}