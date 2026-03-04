import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Gallery from "@/components/sections/Gallery";
import Pricing from "@/components/sections/Pricing";
import Trainers from "@/components/sections/Trainers";
import Reviews from "@/components/sections/Reviews";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030303] text-white">
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <Pricing />
      <Trainers />
      <Reviews />
      <Contact />

      {/* Footer */}
      <footer className="w-full py-8 border-t border-white/10 bg-[#050505] text-center text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Nucleus Fitness. All rights reserved.</p>
        <p className="mt-2 text-xs">Train With Power. Transform With Precision.</p>
      </footer>
    </main>
  );
}
