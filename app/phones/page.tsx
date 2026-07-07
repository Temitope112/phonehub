import Navbar from "../components/navbar";
import FeaturedPhones from "../components/featuredphones";
import Footer from "../components/footer";

export default function PhonesPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <Navbar />

      <section className="px-5 pb-10 pt-32 text-center md:px-10 lg:px-16">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
          Phone Collection
        </p>

        <h1 className="text-5xl font-black leading-tight md:text-7xl">
          Browse Available Phones
        </h1>

        <p className="mx-auto mt-6 max-w-3xl leading-8 text-white/60">
          Find quality UK-used and brand-new smartphones from trusted brands.
        </p>
      </section>

      <FeaturedPhones />
      <Footer />
    </main>
  );
}