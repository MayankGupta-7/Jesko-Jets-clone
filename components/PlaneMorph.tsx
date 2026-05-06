'use client';

import { useScroll, useTransform, motion, useSpring } from 'framer-motion';
import { useEffect, useRef, useMemo } from 'react';
import { useImagePreloader } from '@/hooks/useImagePreloader';

const FRAME_COUNT = 120;
const SEQUENCE_PATH = '/sequence-2/ezgif-frame-';

export function PlaneMorph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const imageUrls = useMemo(() => {
    return Array.from({ length: FRAME_COUNT }, (_, i) => {
      const frameNumber = (i + 1).toString().padStart(3, '0');
      return `${SEQUENCE_PATH}${frameNumber}.jpg`;
    });
  }, []);

  const { images, isLoaded } = useImagePreloader(imageUrls);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const frameIndex = useTransform(smoothProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    if (!isLoaded || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const render = () => {
      const index = Math.floor(frameIndex.get());
      const image = images[index];
      if (!image) return;

      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      canvas.width = windowWidth;
      canvas.height = windowHeight;

      const scale = Math.max(windowWidth / image.width, windowHeight / image.height);
      const x = (windowWidth - image.width * scale) / 2;
      const y = (windowHeight - image.height * scale) / 2;

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, x, y, image.width * scale, image.height * scale);
    };

    const unsubscribe = frameIndex.on('change', render);
    window.addEventListener('resize', render);
    render();

    return () => {
      unsubscribe();
      window.removeEventListener('resize', render);
    };
  }, [isLoaded, images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[300vh] w-full bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="h-full w-full object-cover"
        />
        
        <div className="absolute inset-0 flex items-center justify-between px-20 pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="max-w-md"
          >
            <h2 className="text-4xl font-bold tracking-wider uppercase mb-4">Precision Engineering</h2>
            <p className="text-white/50 leading-relaxed tracking-wide">
              Every curve, every surface, meticulously designed for aerodynamic excellence. The Jesko G700 is more than a jet; it's a masterpiece of aeronautical science.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-right"
          >
            <div className="mb-8">
              <span className="block text-6xl font-bold tracking-tighter">0.85</span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/40">Mach Cruise Speed</span>
            </div>
            <div>
              <span className="block text-6xl font-bold tracking-tighter">7,500</span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/40">Nautical Mile Range</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
