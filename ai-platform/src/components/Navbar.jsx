import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#172B36]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div className="font-mono text-xl font-bold text-[#FFC801]">
          AIFlow
        </div>

        <ul className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <li>
            <a
              href="#features"
              className="transition duration-200 hover:text-white"
            >
              Features
            </a>
          </li>

          <li>
            <a
              href="#pricing"
              className="transition duration-200 hover:text-white"
            >
              Pricing
            </a>
          </li>

          <li>
            <a
              href="#testimonials"
              className="transition duration-200 hover:text-white"
            >
              Reviews
            </a>
          </li>

          <li>
            <a
              href="#faq"
              className="transition duration-200 hover:text-white"
            >
              FAQ
            </a>
          </li>
        </ul>

        <button className="hidden rounded-full bg-[#FFC801] px-5 py-2 font-medium text-black transition duration-200 hover:scale-105 md:block">
          Start Free
        </button>

        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="text-2xl text-white">☰</span>
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#172B36] md:hidden">
          <div className="flex flex-col gap-4 p-6">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#testimonials">Reviews</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
      )}
    </header>
  );
}