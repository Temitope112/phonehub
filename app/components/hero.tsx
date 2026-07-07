import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Truck,
  BadgeCheck,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#050816] px-5 pb-20 pt-32 text-white md:px-10 lg:px-16">
      <div className="absolute right-0 top-20 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="absolute left-0 bottom-0 h-[350px] w-[350px] rounded-full bg-blue-700/20 blur-[100px]" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-110px)] max-w-[1450px] items-center gap-14 lg:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
            <BadgeCheck size={18} />
            Trusted Phone Deals In Nigeria
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Buy Quality Phones With{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Confidence.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
            Browse clean UK-used and brand-new smartphones, compare prices, and
            order directly through WhatsApp. Fast, simple, and reliable.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/phones"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-cyan-400 px-8 py-4 font-bold text-[#050816] transition hover:bg-cyan-300"
            >
              Browse Phones
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Contact Vendor
            </Link>
          </div>

          <div className="mt-12 grid gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">
            {[
              {
                icon: Smartphone,
                title: "Latest Devices",
                text: "iPhone, Samsung, Tecno, Infinix & more.",
              },
              {
                icon: ShieldCheck,
                title: "Trusted Quality",
                text: "Verified phones with clear product details.",
              },
              {
                icon: Truck,
                title: "Easy Delivery",
                text: "Order through WhatsApp and arrange delivery.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex gap-3">
                  <Icon className="shrink-0 text-cyan-300" size={24} />

                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/45">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-[100px]" />

          <div className="relative mx-auto max-w-[520px] rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-[0_30px_120px_rgba(34,211,238,.12)]">
            <div className="relative h-[420px] overflow-hidden rounded-[1.5rem] bg-[#08111f] sm:h-[560px]">
              <Image
                src="/iphone 14.jpg"
                alt="Premium smartphone"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 520px"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-[#071020]/90 p-5 backdrop-blur-xl">
              <p className="text-sm text-white/50">Hot Deal</p>
              <div className="mt-2 flex items-center justify-between gap-4">
                <h3 className="text-xl font-black">iPhone 14 Pro Max</h3>
                <p className="font-black text-cyan-300">₦950,000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}