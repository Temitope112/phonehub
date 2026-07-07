import { BadgeCheck, ShieldCheck, Truck, WalletCards } from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Verified Phones",
    text: "Every phone is checked and listed with clear details before sale.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Vendor",
    text: "Buy with confidence from a reliable phone seller.",
  },
  {
    icon: Truck,
    title: "Easy Delivery",
    text: "Arrange delivery or pickup directly through WhatsApp.",
  },
  {
    icon: WalletCards,
    title: "Fair Pricing",
    text: "Get quality phones at competitive and transparent prices.",
  },
];

export default function WhyBuyFromUs() {
  return (
    <section className="bg-[#050816] px-5 py-24 text-white md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1450px]">
        <div className="text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
            Why Buy From Us
          </p>

          <h2 className="text-4xl font-black sm:text-5xl">
            A Better Way To Buy Phones
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/55">
            PhoneHub makes it easier for customers to find quality smartphones,
            compare options, and order with confidence.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 transition hover:-translate-y-2 hover:border-cyan-400/50"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-[#050816]">
                  <Icon size={25} />
                </div>

                <h3 className="mt-7 text-2xl font-black">{item.title}</h3>

                <p className="mt-4 leading-7 text-white/55">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}