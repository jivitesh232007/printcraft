import Button from "./Button";

export default function PortfolioModal({
  item,
  onClose,
}) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl overflow-hidden rounded-[36px] bg-white"
        onClick={(e) => e.stopPropagation()}
      >

        <img
          src={item.image}
          alt={item.title}
          className="h-[450px] w-full object-contain bg-[#FFF8F3] p-12"
        />

        <div className="p-10">

          <p className="font-semibold uppercase tracking-[3px] text-[#FF6B00]">
            {item.category}
          </p>

          <h2 className="mt-3 text-4xl font-black">
            {item.title}
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            {item.description}
          </p>

          <Button
            to="/quote"
            className="mt-8"
          >
            Request Similar Design
          </Button>

        </div>

      </div>
    </div>
  );
}