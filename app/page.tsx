import { Navbar } from '@/components/Navbar';
import { HeroScroll } from '@/components/HeroScroll';
import { PlaneMorph } from '@/components/PlaneMorph';
import { Globe } from '@/components/Globe';
import { Footer } from '@/components/Footer';
import { SmoothScroll } from '@/components/SmoothScroll';

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-background relative">
        <Navbar />
        <HeroScroll />
        
        {/* Mid-section Copy */}
        <section className="py-48 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <span className="text-[10px] uppercase tracking-[1em] text-white/30 mb-12 block">Philosophy</span>
            <h2 className="text-4xl md:text-6xl font-light tracking-wide uppercase leading-tight">
              A journey defined by <br />
              <span className="font-bold">absolute silence</span> and <br />
              <span className="italic font-serif">effortless motion.</span>
            </h2>
          </div>
        </section>

        <PlaneMorph />

        {/* Feature Grid */}
        <section className="py-48 px-6 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-24">
            <div className="space-y-6">
              <div className="w-12 h-px bg-white/20" />
              <h3 className="text-xl font-bold tracking-widest uppercase">The Cabin</h3>
              <p className="text-white/40 leading-relaxed tracking-wide">
                Configured with hand-stitched leathers and sustainable exotic woods, our cabins offer the quietest environment in the sky.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-12 h-px bg-white/20" />
              <h3 className="text-xl font-bold tracking-widest uppercase">Technology</h3>
              <p className="text-white/40 leading-relaxed tracking-wide">
                Equipped with ultra-high-speed Ka-band connectivity and the most advanced flight deck in business aviation history.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-12 h-px bg-white/20" />
              <h3 className="text-xl font-bold tracking-widest uppercase">Sustainability</h3>
              <p className="text-white/40 leading-relaxed tracking-wide">
                Leading the charge with 100% SAF (Sustainable Aviation Fuel) compatibility and carbon-neutral flight operations.
              </p>
            </div>
          </div>
        </section>

        <Globe />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
