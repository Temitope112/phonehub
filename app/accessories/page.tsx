import Navbar from "../components/navbar";
import Accessories from "../components/accessories";
import Footer from "../components/footer";

export default function AccessoriesPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <Navbar />

      <section className="px-5 pb-10 pt-32 text-center md:px-10 lg:px-16">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
          Accessories
        </p>

        <h1 className="text-5xl font-black leading-tight md:text-7xl">
          Phone Accessories
        </h1>

        <p className="mx-auto mt-6 max-w-3xl leading-8 text-white/60">
          Shop chargers, earbuds, pouches, power banks, and more.
        </p>
      </section>

      <Accessories />
      <Footer />
    </main>
  );
}