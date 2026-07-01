import { Link } from "react-router-dom";

export default function Button({
  children,
  to,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-8 py-4 font-semibold transition-all duration-300";

  const styles = {
    primary:
      "bg-[#FF6B00] text-white shadow-lg hover:-translate-y-1 hover:bg-[#E65F00]",

    secondary:
      "border border-gray-300 bg-white text-[#181818] hover:border-[#FF6B00] hover:text-[#FF6B00]",

    outline:
      "border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white",
  };

  if (to) {
    return (
      <Link
        to={to}
        className={`${base} ${styles[variant]} ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      className={`${base} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}