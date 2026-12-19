import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SuitesSection from "@/components/SuitesSection";
import DiningSection from "@/components/DiningSection";
import BanquetSection from "@/components/BanquetSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#171513]">
      <Navbar />
      <HeroSection />
      <SuitesSection />
      <DiningSection />
      <BanquetSection />
      <Footer />
    </main>
  );
}
