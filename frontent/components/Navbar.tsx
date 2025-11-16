// next-frontend/components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-gray-900/70 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link href="/" className="text-2xl font-bold text-white tracking-wide hover:text-cyan-400 transition-colors">
          MiniCompete
        </Link>

        {/* Links */}
        <div className="flex items-center space-x-6">
          <Link
            href="/login"
            className="px-4 py-2 rounded-lg border border-cyan-400 text-cyan-400 font-medium hover:bg-cyan-400 hover:text-black transition-colors"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-400 text-black font-medium hover:scale-105 transition-transform"
          >
            Signup
          </Link>
        </div>
      </div>
    </nav>
  );
}
