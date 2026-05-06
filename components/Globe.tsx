'use client';

import { motion } from 'framer-motion';

export function Globe() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-background">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover opacity-60 scale-110"
      >
        <source src="/globe-loop.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs font-bold tracking-[1em] uppercase text-white/40 mb-8"
        >
          Global Reach
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-6xl md:text-9xl font-bold tracking-[0.2em] uppercase leading-none mb-12"
        >
          World <br /><span className="text-white/10">Without</span> <br />Borders
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-24"
        >
          {[
            { label: 'Destinations', value: '1,200+' },
            { label: 'Flight Hours', value: '500k+' },
            { label: 'Countries', value: '180+' },
            { label: 'Safety Rating', value: 'IS-BAO' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="text-2xl font-bold tracking-tight">{stat.value}</span>
              <span className="text-[10px] uppercase tracking-widest text-white/30">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
