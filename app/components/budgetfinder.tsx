import Link from "next/link";
import { MessageCircle, Search, Smartphone } from "lucide-react";

const budgets = [
  {
    range: "₦100k - ₦200k",
    title: "Budget Friendly",
    text: "Great for students, social media, calls, and everyday use.",
  },
  {
    range: "₦200k - ₦400k",
    title: "Mid Range",
    text: "Better camera, stronger battery, and smoother performance.",
  },
  {
    range: "₦400k - ₦700k",
    title: "Premium Value",
    text: "Flagship-level phones with strong specs and clean design.",
  },
  {
    range: "₦700k+",
    title: "Flagship Picks",
    text: "Top iPhones, Samsung Ultra models, and high-end devices.",
  },
];

export default function BudgetFinder() {
  return (
    <section className="bg-[#050816] px-5 py-24 text-white md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1450px]">
        <div className="text-center">
          <p className="mb-4 flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
            <Search size={18} />
            Budget Finder
          </p>

          <h2 className="text-4xl font-black leading-tight sm:text-5xl">
            Find The Best Phone For Your Budget
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/55">
            Not sure what phone to buy? Choose your budget range and message us
            directly for the best available options.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {budgets.map((item) => (
            <article
              key={item.range}
              className="group rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 transition hover:-translate-y-2 hover:border-cyan-400/50"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-[#050816]">
                <Smartphone size={24} />
              </div>

              <p className="mt-7 text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">
                {item.range}
              </p>

              <h3 className="mt-3 text-2xl font-black">{item.title}</h3>

              <p className="mt-4 min-h-[84px] leading-7 text-white/55">
                {item.text}
              </p>

              <a
                href={`https://wa.me/2349037060290?text=${encodeURIComponent(
                  `Hello PhoneHub, my budget is ${item.range}. Please recommend the best available phones for me.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full border border-cyan-400/30 px-5 py-3 font-bold text-cyan-300 transition group-hover:bg-cyan-400 group-hover:text-[#050816]"
              >
                <MessageCircle size={18} />
                Ask For Recommendation
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}