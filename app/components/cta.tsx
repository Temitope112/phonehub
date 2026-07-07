import { MessageCircle, ShieldCheck, Truck, BadgeCheck } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-[#071020] px-5 py-24 text-white md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1250px] overflow-hidden rounded-[2.5rem] border border-cyan-400/20 bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-cyan-400/10 p-8 shadow-[0_30px_120px_rgba(34,211,238,.12)] md:p-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
              Need Help Choosing?
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              Tell Us Your Budget, We’ll Recommend The Best Phone.
            </h2>

            <p className="mt-6 max-w-2xl leading-8 text-white/60">
              Not sure which phone to buy? Chat with us on WhatsApp and get the
              best available options based on your budget, brand preference, and
              usage needs.
            </p>

            <a
              href={`https://wa.me/2349037060290?text=${encodeURIComponent(
                "Hello PhoneHub, I need help choosing a phone. My budget is:"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-cyan-400 px-8 py-4 font-black text-[#050816] transition hover:-translate-y-1 hover:bg-white"
            >
              <MessageCircle size={20} />
              Get Phone Recommendation
            </a>
          </div>

          <div className="grid gap-4">
            {[
              { icon: ShieldCheck, text: "Verified phone details" },
              { icon: BadgeCheck, text: "Brand-new and UK-used options" },
              { icon: Truck, text: "Pickup and delivery support" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.text}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#050816]/70 p-5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400 text-[#050816]">
                    <Icon size={22} />
                  </div>

                  <p className="font-semibold text-white/80">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}