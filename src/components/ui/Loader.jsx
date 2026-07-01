export default function Loader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6F2ED]">

      <div className="flex flex-col items-center">

        <div className="h-20 w-20 animate-spin rounded-full border-4 border-gray-300 border-t-[#FF6B00]"></div>

        <h2 className="mt-8 text-3xl font-black">
          Print<span className="text-[#FF6B00]">Craft</span>
        </h2>

        <p className="mt-2 text-gray-500">
          Loading...
        </p>

      </div>

    </div>
  );
}