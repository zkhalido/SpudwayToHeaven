import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import LocationSection from "@/components/LocationSection";
import CateringSection from "@/components/CateringSection";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection />
      <MenuSection />
      <LocationSection />
      <CateringSection />
      
      {/* Simple Footer */}
      <footer className="bg-[#0b0710] py-8 text-center text-white/50 text-sm border-t border-white/10 relative z-10">
        <p>&copy; {new Date().getFullYear()} Spudway To Heaven Food Truck. All cosmic rights reserved.</p>
        <p className="mt-2">Keep on rockin' in the free world.</p>
      </footer>
    </main>
  );
}
