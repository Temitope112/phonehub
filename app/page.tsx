import Navbar from "./components/navbar";
import Hero from "./components/hero";
import FeaturedPhones from "./components/featuredphones";
import WhyBuyFromUs from "./components/whybuyfromus";
import Accessories from "./components/accessories";
import CTA from "./components/cta";
import Footer from "./components/footer";
import BudgetFinder from "./components/budgetfinder";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <Navbar />
      <Hero />
      <FeaturedPhones />
      <WhyBuyFromUs />
      <Accessories />
      <BudgetFinder />
      <CTA />
      <Footer />
    </main>
  );
}