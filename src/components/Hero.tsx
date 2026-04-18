"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SequenceScroll from "./SequenceScroll";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calculate opacities and transforms based on scroll
  // Note: scrollYProgress goes from 0 to 1 over the 400vh container.
  
  // 0% Section (0 to 0.15 fade out)
  const opacity0 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y0 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  // 30% Section (0.2 fade in, 0.3 peak, 0.4 fade out)
  const opacity30 = useTransform(scrollYProgress, [0.2, 0.3, 0.45], [0, 1, 0]);
  const x30 = useTransform(scrollYProgress, [0.2, 0.3, 0.45], [-50, 0, -50]);

  // 60% Section (0.5 fade in, 0.6 peak, 0.75 fade out)
  const opacity60 = useTransform(scrollYProgress, [0.5, 0.6, 0.75], [0, 1, 0]);
  const x60 = useTransform(scrollYProgress, [0.5, 0.6, 0.75], [50, 0, 50]);

  // 90% Section (0.8 fade in, 0.9+ peak)
  const opacity90 = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
  const y90 = useTransform(scrollYProgress, [0.8, 0.9], [50, 0]);

  return (
    <section ref={containerRef} className="relative">
      <SequenceScroll />
      
      {/* Overlays Wrapper - Fixed on top during scroll */}
      <div className="absolute top-0 left-0 w-full h-[400vh] pointer-events-none">
        <div className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden z-10">
          
          {/* 0% Text */}
          <motion.div 
            style={{ opacity: opacity0, y: y0 }}
            className="absolute flex flex-col items-center text-center"
          >
            <h2 className="text-6xl md:text-8xl font-light tracking-tight text-white mb-4">MatchaCih</h2>
            <p className="text-lg md:text-2xl text-[#a1c865] tracking-widest uppercase font-light">Pure Emerald Ritual</p>
          </motion.div>

          {/* 30% Text */}
          <motion.div 
            style={{ opacity: opacity30, x: x30 }}
            className="absolute left-6 md:left-24 text-left max-w-lg"
          >
            <h3 className="text-4xl md:text-6xl font-light leading-tight text-white mb-4">
              Vibrant<br /> <span className="text-[#a1c865] italic">Umami Energy</span>
            </h3>
            <p className="text-white/60 text-lg font-light">A profound balance of rich taste and vitality.</p>
          </motion.div>

          {/* 60% Text */}
          <motion.div 
            style={{ opacity: opacity60, x: x60 }}
            className="absolute right-6 md:right-24 text-right max-w-lg"
          >
            <h3 className="text-4xl md:text-6xl font-light leading-tight text-white mb-4">
              Velvety <span className="text-[#a1c865]">Marbled</span><br /> Texture
            </h3>
            <p className="text-white/60 text-lg font-light">Stone-ground perfection merging effortlessly.</p>
          </motion.div>

          {/* 90% Text & CTA */}
          <motion.div 
            style={{ opacity: opacity90, y: y90 }}
            className="absolute flex flex-col items-center text-center pointer-events-auto"
          >
            <h3 className="text-5xl md:text-7xl font-light text-white mb-10">Elevate Your Daily Ritual</h3>
            <button className="group relative px-10 py-5 rounded-full overflow-hidden bg-[#a1c865] text-[#050e08] transition-transform hover:scale-105 active:scale-95 duration-300">
                <span className="relative z-10 text-lg font-medium tracking-wide uppercase">Shop Now</span>
                <div className="absolute inset-0 bg-white scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] z-0 rounded-full" />
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
