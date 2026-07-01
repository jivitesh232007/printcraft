export default function TextArea({
  label,
  ...props
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-semibold text-[#181818]">
        {label}
      </label>

      <textarea
        rows={6}
        {...props}
        className="
          w-full
          rounded-2xl
          border
          border-gray-300
          bg-white
          px-5
          py-4
          outline-none
          transition
          focus:border-[#FF6B00]
          focus:ring-4
          focus:ring-orange-100
        "
      />

    </div>
  );
}