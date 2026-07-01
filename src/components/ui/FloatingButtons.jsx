import { Phone, MessageCircle } from "lucide-react";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">

      {/* WhatsApp */}

      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-110"
      >
        <MessageCircle size={28} />
      </a>

      {/* Call */}

      <a
        href="tel:+919876543210"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF6B00] text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-110"
      >
        <Phone size={28} />
      </a>

    </div>
  );
}