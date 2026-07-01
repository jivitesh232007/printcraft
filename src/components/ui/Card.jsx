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
        border-gray-100
        bg-white
        shadow-sm
        p-8
        transition-all
        duration-300
        ${
          hover
            ? "hover:-translate-y-2 hover:shadow-2xl"
            : ""
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}