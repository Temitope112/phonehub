import Image from "next/image";
import { Headphones, MessageCircle } from "lucide-react";

const accessories = [
  {
    name: "Oraimo FreePods",
    price: "₦28,000",
    image: "/oraimo.jpg",
  },
  {
    name: "Fast Charger",
    price: "₦12,000",
    image: "/charger.jpg",
  },
  {
    name: "Phone Pouch",
    price: "₦5,000",
    image: "/pouch.jpg",
  },
  {
    name: "Power Bank",
    price: "₦35,000",
    image: "/power.jpg",
  },
];

export default function Accessories() {
  return (
    <section className="bg-[#071020] px-5 py-24 text-white md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1450px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
              <Headphones size={18} />
              Accessories
            </p>

            <h2 className="text-4xl font-black sm:text-5xl">
              Complete Your Setup
            </h2>

            <p className="mt-5 max-w-2xl leading-8 text-white/55">
              Shop useful phone accessories including earbuds, chargers, pouches,
              and power banks.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {accessories.map((item) => (
            <article
              key={item.name}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] transition hover:-translate-y-2 hover:border-cyan-400/50"
            >
              <div className="relative h-64 overflow-hidden bg-[#050816]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-black">{item.name}</h3>
                <p className="mt-2 text-2xl font-black text-cyan-300">
                  {item.price}
                </p>

                <a
                  href={`https://wa.me/2349037060290?text=${encodeURIComponent(
                    `Hello, I am interested in buying ${item.name} listed at ${item.price}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-cyan-400 px-5 py-3 font-black text-[#050816] transition hover:bg-cyan-300"
                >
                  <MessageCircle size={18} />
                  Order Item
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}