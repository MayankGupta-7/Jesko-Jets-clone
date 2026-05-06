'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Plane } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(5, 5, 5, 0)', 'rgba(5, 5, 5, 0.8)']
  );
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ['blur(0px)', 'blur(12px)']
  );

  return (
    <motion.nav
      style={{ backgroundColor, backdropFilter: backdropBlur }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between transition-all duration-300 border-b border-white/0 hover:border-white/5"
    >
      <Link href="/" className="flex items-center gap-2 group">
        <Plane className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-300" />
        <span className="text-xl font-bold tracking-widest uppercase">Jesko Jets</span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {['Experience', 'Fleet', 'Global', 'Charter'].map((item) => (
          <Link
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium tracking-widest uppercase hover:text-white/60 transition-colors"
          >
            {item}
          </Link>
        ))}
      </div>

      <button className="px-6 py-2 bg-white text-black text-xs font-bold tracking-widest uppercase rounded-full hover:bg-white/90 transition-all hover:scale-105 active:scale-95">
        Book Now
      </button>
    </motion.nav>
  );
}
