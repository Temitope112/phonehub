"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Battery, Camera, MemoryStick, MessageCircle } from "lucide-react";

const brands = ["All", "iPhone", "Samsung", "Tecno", "Infinix", "Pixel"];

const phones = [
  {
    name: "iPhone 14 Pro Max",
    brand: "iPhone",
    price: "₦950,000",
    image: "/iphone 14.jpg",
    storage: "256GB",
    camera: "48MP",
    battery: "4323mAh",
    condition: "UK Used",
  },
  {
    name: "Samsung Galaxy S23 Ultra",
    brand: "Samsung",
    price: "₦880,000",
    image: "/samsung s23.jpg",
    storage: "256GB",
    camera: "200MP",
    battery: "5000mAh",
    condition: "Brand New",
  },
  {
    name: "Tecno Camon 20 Pro",
    brand: "Tecno",
    price: "₦235,000",
    image: "/tecno.jpg",
    storage: "256GB",
    camera: "64MP",
    battery: "5000mAh",
    condition: "Brand New",
  },
  {
    name: "Infinix Note 30",
    brand: "Infinix",
    price: "₦215,000",
    image: "/infinix.jpg",
    storage: "128GB",
    camera: "64MP",
    battery: "5000mAh",
    condition: "Brand New",
  },
  {
    name: "Google Pixel 7 Pro",
    brand: "Pixel",
    price: "₦620,000",
    image: "/pixel.jpg",
    storage: "128GB",
    camera: "50MP",
    battery: "5000mAh",
    condition: "UK Used",
  },
  {
    name: "iPhone 13",
    brand: "iPhone",
    price: "₦580,000",
    image: "/iphone 13.jpg",
    storage: "128GB",
    camera: "12MP",
    battery: "3240mAh",
    condition: "UK Used",
  },
];

export default function FeaturedPhones() {
  const [activeBrand, setActiveBrand] = useState("All");

  const filteredPhones =
    activeBrand === "All"
      ? phones
      : phones.filter((phone) => phone.brand === activeBrand);

  return (
    <section className="bg-[#071020] px-5 py-24 text-white md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1450px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
              Featured Phones
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Browse Latest Deals
            </h2>

            <p className="mt-5 max-w-2xl leading-8 text-white/55">
              Explore available smartphones and filter by your preferred brand.
            </p>
          </div>

          <Link
            href="/phones"
            className="inline-flex w-fit rounded-full border border-white/10 px-6 py-3 font-bold text-white/70 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            View All Phones
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setActiveBrand(brand)}
              className={`rounded-full border px-5 py-2 text-sm font-bold transition ${
                activeBrand === brand
                  ? "border-cyan-400 bg-cyan-400 text-[#050816]"
                  : "border-white/10 text-white/60 hover:border-cyan-400 hover:text-white"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {filteredPhones.map((phone) => (
            <article
              key={phone.name}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50"
            >
              <div className="relative h-72 overflow-hidden bg-[#050816]">
                <Image
                  src={phone.image}
                  alt={phone.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <span className="absolute left-5 top-5 rounded-full bg-black/70 px-4 py-2 text-xs font-bold text-cyan-300 backdrop-blur">
                  {phone.condition}
                </span>
              </div>

              <div className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-cyan-300">
                      {phone.brand}
                    </p>
                    <h3 className="mt-2 text-2xl font-black">{phone.name}</h3>
                  </div>

                  <p className="text-right text-xl font-black text-cyan-300">
                    {phone.price}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-3 gap-3 border-y border-white/10 py-5 text-sm text-white/55">
                  <div className="flex flex-col gap-2">
                    <MemoryStick size={18} className="text-cyan-300" />
                    {phone.storage}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Camera size={18} className="text-cyan-300" />
                    {phone.camera}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Battery size={18} className="text-cyan-300" />
                    {phone.battery}
                  </div>
                </div>

                <a
                  href={`https://wa.me/2349037060290?text=${encodeURIComponent(
                    `Hello, I am interested in buying ${phone.name} listed at ${phone.price}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-cyan-400 px-6 py-4 font-black text-[#050816] transition hover:bg-cyan-300"
                >
                  <MessageCircle size={18} />
                  Buy on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}