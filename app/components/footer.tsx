import Link from "next/link";
import { Mail, MapPin, Phone, Smartphone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050816] px-5 py-16 text-white md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-[1450px] gap-12 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400 text-[#050816]">
              <Smartphone size={22} />
            </div>

            <div>
              <h2 className="text-xl font-black">PhoneHub</h2>
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/40">
                Mobile Store
              </p>
            </div>
          </Link>

          <p className="mt-5 leading-7 text-white/55">
            Quality phones, fair prices, and direct WhatsApp ordering for
            customers who want a simple buying experience.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Quick Links</h3>

          <div className="flex flex-col gap-3 text-white/55">
            <Link href="/">Home</Link>
            <Link href="/phones">Phones</Link>
            <Link href="/accessories">Accessories</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Popular Brands</h3>

          <div className="space-y-3 text-white/55">
            <p>iPhone</p>
            <p>Samsung</p>
            <p>Tecno</p>
            <p>Infinix</p>
            <p>Google Pixel</p>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Contact</h3>

          <div className="space-y-4 text-white/55">
            <p className="flex items-center gap-3">
              <Phone size={16} className="text-cyan-300" />
              +234 903 706 0290
            </p>

            <p className="flex items-center gap-3">
              <Mail size={16} className="text-cyan-300" />
              sales@phonehub.com
            </p>

            <p className="flex items-center gap-3">
              <MapPin size={16} className="text-cyan-300" />
              Lagos, Nigeria
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1450px] flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row">
        <p>© {new Date().getFullYear()} PhoneHub. All Rights Reserved.</p>

        <a
          href="https://temitope112.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-cyan-300"
        >
          Website crafted by Temitope Eniola
        </a>
      </div>
    </footer>
  );
}