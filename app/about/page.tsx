import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { BadgeCheck, Smartphone, Truck } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <Navbar />

      <section className="px-5 pb-20 pt-32 text-center md:px-10 lg:px-16">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
          About PhoneHub
        </p>

        <h1 className="mx-auto max-w-5xl text-5xl font-black leading-tight md:text-7xl">
          Making Phone Shopping Easier And More Trusted.
        </h1>

        <p className="mx-auto mt-6 max-w-3xl leading-8 text-white/60">
          PhoneHub helps customers browse available phones, compare options, and
          contact the vendor directly through WhatsApp.
        </p>
      </section>

      <section className="px-5 pb-24 md:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-3">
          {[
            {
              icon: Smartphone,
              title: "Quality Devices",
              text: "We showcase available phones with clear specifications and pricing.",
            },
            {
              icon: BadgeCheck,
              title: "Trusted Deals",
              text: "Customers can make informed decisions before contacting the vendor.",
            },
            {
              icon: Truck,
              title: "Easy Ordering",
              text: "Every product includes a WhatsApp order option for quick communication.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-[#050816]">
                  <Icon size={25} />
                </div>

                <h2 className="mt-7 text-2xl font-black">{item.title}</h2>

                <p className="mt-4 leading-7 text-white/55">{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <Footer />
    </main>
  );
}