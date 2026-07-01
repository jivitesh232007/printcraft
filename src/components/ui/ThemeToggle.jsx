import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { dark, setDark } = useTheme();

  return (
    <button
      onClick={() => setDark(!dark)}
      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6B00] text-white transition hover:scale-110"
    >
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}