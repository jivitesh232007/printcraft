export default function Badge({ children }) {
  return (
    <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#FF6B00]">
      {children}
    </span>
  );
}
