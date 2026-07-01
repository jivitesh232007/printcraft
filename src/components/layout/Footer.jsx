import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-12">

      <Container>

        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

          <div>

            <h2 className="text-3xl font-black">
              Print
              <span className="text-[#FF6B00]">
                Craft
              </span>
            </h2>

            <p className="mt-3 text-gray-500">
              Premium Printing Solutions
            </p>

          </div>

          <ul className="flex gap-8 text-gray-600">

            <li className="cursor-pointer hover:text-[#FF6B00]">
              Home
            </li>

            <li className="cursor-pointer hover:text-[#FF6B00]">
              Products
            </li>

            <li className="cursor-pointer hover:text-[#FF6B00]">
              Portfolio
            </li>

            <li className="cursor-pointer hover:text-[#FF6B00]">
              Contact
            </li>

          </ul>

        </div>

        <div className="mt-10 border-t pt-8 text-center text-gray-400">

          © 2026 PrintCraft. All Rights Reserved.

        </div>

      </Container>

    </footer>
  );
}