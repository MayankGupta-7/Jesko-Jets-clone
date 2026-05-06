'use client';

import { useScroll, useTransform, motion, useSpring } from 'framer-motion';
import { useEffect, useRef, useState, useMemo } from 'react';
import { useImagePreloader } from '@/hooks/useImagePreloader';

const FRAME_COUNT = 120;
const SEQUENCE_PATH = '/sequence-1/ezgif-frame-';

export function HeroScroll() {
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
    offset: ['start start', 'end end'],
  });

  // Smooth out the frame index calculation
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

      // Handle resize and drawing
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

  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.2]);
  
  const subOpacity = useTransform(scrollYProgress, [0.4, 0.6, 0.8], [0, 1, 0]);
  const subY = useTransform(scrollYProgress, [0.4, 0.6, 0.8], [50, 0, -50]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="h-full w-full object-cover"
        />
        
        {/* Loading State Overlay */}
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-background z-50">
            <div className="flex flex-col items-center gap-4">
              <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-full bg-white" 
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">Initializing Sequence</p>
            </div>
          </div>
        )}

        {/* Text Overlays */}
        <motion.div 
          style={{ opacity: titleOpacity, scale: titleScale }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
        >
          <h1 className="text-5xl md:text-8xl font-bold tracking-[0.4em] uppercase mb-6 leading-none">
            Above The <br /><span className="text-white/20">Ordinary</span>
          </h1>
          <p className="text-xs md:text-sm tracking-[0.5em] uppercase text-white/60">
            The Jesko G700 Series
          </p>
        </motion.div>

        <motion.div 
          style={{ opacity: subOpacity, y: subY }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
        >
          <h2 className="text-3xl md:text-5xl font-medium tracking-[0.2em] uppercase max-w-4xl">
            Unrivaled speed. <br />Unmatched comfort.
          </h2>
        </motion.div>
      </div>
    </div>
  );
}
