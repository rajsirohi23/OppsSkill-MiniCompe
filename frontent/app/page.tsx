import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col items-center justify-center overflow-hidden pt-24">
        {/* Background futuristic texture overlay */}
        <div className="absolute inset-0 bg-[url('/tech-grid.svg')] bg-center bg-cover opacity-10 pointer-events-none"></div>

        {/* Main Content */}
        <div className="z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
            Welcome to <span className="text-white">MiniCompete</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl mx-auto">
            Your ultimate platform for futuristic competitions, powered by AI & modern tech stack. Explore, compete, and conquer.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <a
              href="#competitions"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-400 text-black font-semibold hover:scale-105 transition-transform"
            >
              Explore Competitions
            </a>
            <a
              href="#login"
              className="px-6 py-3 rounded-xl border border-cyan-400 text-cyan-400 font-semibold hover:bg-cyan-400 hover:text-black transition-colors"
            >
              Login / Signup
            </a>
          </div>
        </div>

        {/* Subtle animated tech particles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-1 h-1 bg-cyan-400 rounded-full animate-pulse"></div>
          <div className="absolute top-2/3 left-2/3 w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-200"></div>
          <div className="absolute top-1/2 left-1/4 w-1.5 h-1.5 bg-pink-500 rounded-full animate-pulse delay-500"></div>
        </div>
      </main>
    </>
  );
}
