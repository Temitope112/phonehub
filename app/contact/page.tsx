"use client";

import { useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    interest: "",
    message: "",
  });

  const isValid =
    form.name.trim() &&
    form.phone.trim() &&
    form.interest.trim() &&
    form.message.trim();

  const sendWhatsApp = () => {
    if (!isValid) return;

    const text = `Hello PhoneHub,

I would like to make an enquiry.

Name: ${form.name}
Phone: ${form.phone}
Interested In: ${form.interest}

Message:
${form.message}`;

    window.open(
      `https://wa.me/2349037060290?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <Navbar />

      <section className="px-5 pb-20 pt-32 text-center md:px-10 lg:px-16">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
          Contact Vendor
        </p>

        <h1 className="text-5xl font-black leading-tight md:text-7xl">
          Ready To Buy Or Make Enquiries?
        </h1>

        <p className="mx-auto mt-6 max-w-3xl leading-8 text-white/60">
          Send a message and the vendor will respond through WhatsApp.
        </p>
      </section>

      <section className="px-5 pb-24 md:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-5">
            {[
              { icon: Phone, title: "Phone", text: "+234 903 706 0290" },
              { icon: Mail, title: "Email", text: "sales@phonehub.com" },
              { icon: MapPin, title: "Location", text: "Lagos, Nigeria" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-[#050816]">
                    <Icon size={22} />
                  </div>

                  <h2 className="mt-5 text-2xl font-bold">{item.title}</h2>
                  <p className="mt-2 text-white/55">{item.text}</p>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7"
          >
            <input
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#071020] px-5 py-4 outline-none focus:border-cyan-400"
            />

            <input
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="mt-5 w-full rounded-xl border border-white/10 bg-[#071020] px-5 py-4 outline-none focus:border-cyan-400"
            />

            <input
              placeholder="Interested Phone or Accessory"
              value={form.interest}
              onChange={(e) => setForm({ ...form, interest: e.target.value })}
              className="mt-5 w-full rounded-xl border border-white/10 bg-[#071020] px-5 py-4 outline-none focus:border-cyan-400"
            />

            <textarea
              rows={7}
              placeholder="Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-5 w-full resize-none rounded-xl border border-white/10 bg-[#071020] px-5 py-4 outline-none focus:border-cyan-400"
            />

            <button
              type="button"
              disabled={!isValid}
              onClick={sendWhatsApp}
              className={`mt-6 inline-flex w-full items-center justify-center gap-3 rounded-xl px-8 py-4 font-black transition ${
                isValid
                  ? "bg-cyan-400 text-[#050816] hover:bg-cyan-300"
                  : "cursor-not-allowed bg-white/10 text-white/40"
              }`}
            >
              Send Enquiry
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}