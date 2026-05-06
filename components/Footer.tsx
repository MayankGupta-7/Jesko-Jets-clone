'use client';

import { Plane } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-8">
            <Plane className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold tracking-widest uppercase">Jesko Jets</span>
          </div>
          <p className="text-white/40 max-w-sm tracking-wide leading-relaxed">
            Redefining the pinnacle of private aviation through unparalleled engineering, sustainable innovation, and bespoke luxury services for the world's most discerning travelers.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.3em] uppercase mb-8">Explore</h4>
          <ul className="space-y-4">
            {['Fleet', 'Experience', 'Global Network', 'Sustainability', 'Safety'].map((item) => (
              <li key={item}>
                <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors uppercase tracking-wider">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.3em] uppercase mb-8">Connect</h4>
          <ul className="space-y-4">
            {['Instagram', 'LinkedIn', 'Twitter', 'YouTube', 'Contact'].map((item) => (
              <li key={item}>
                <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors uppercase tracking-wider">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:row items-center justify-between pt-12 border-t border-white/5 gap-6 text-center md:text-left">
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/20">
          © 2026 Jesko Jets International. All Rights Reserved.
        </p>
        <div className="flex gap-8">
          <Link href="#" className="text-[10px] uppercase tracking-[0.4em] text-white/20 hover:text-white/40">Privacy Policy</Link>
          <Link href="#" className="text-[10px] uppercase tracking-[0.4em] text-white/20 hover:text-white/40">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
