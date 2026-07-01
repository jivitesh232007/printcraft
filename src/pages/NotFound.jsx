import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">

      <h1 className="text-8xl font-black text-[#FF6B00]">
        404
      </h1>

      <h2 className="mt-6 text-4xl font-black text-[#181818]">
        Page Not Found
      </h2>

      <p className="mt-5 max-w-xl text-lg text-gray-500">
        Sorry, the page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-10 rounded-2xl bg-[#FF6B00] px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#E65F00]"
      >
        Back To Home
      </Link>

    </div>
  );
}