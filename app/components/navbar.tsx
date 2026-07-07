"use client";

import Link from "next/link";
import { Menu, Smartphone, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Phones",
    href: "/phones",
  },
  {
    name: "Accessories",
    href: "/accessories",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#050816]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1450px] items-center justify-between px-5 md:px-10 lg:px-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white">
            <Smartphone size={22} />
          </div>

          <div>
            <h1 className="text-xl font-black tracking-tight text-white">
              PhoneHub
            </h1>

            <p className="text-[10px] uppercase tracking-[0.35em] text-white/45">
              Mobile Store
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-white/70 transition hover:text-cyan-400"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="/contact"
          className="hidden rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-[#050816] transition hover:bg-cyan-300 md:inline-flex"
        >
          Contact Us
        </Link>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-white/10 p-2 text-white lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-[#050816] lg:hidden">
          <div className="mx-auto flex max-w-[1450px] flex-col gap-5 px-5 py-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-medium text-white/75 transition hover:text-cyan-400"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-cyan-400 py-3 text-center font-bold text-[#050816]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}