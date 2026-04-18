"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "motion/react";

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, 191]);

  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;
      
      for (let i = 1; i <= 192; i++) {
        const img = new Image();
        img.src = `/sequence/ezgif-frame-${i.toString().padStart(3, "0")}.jpg`;
        img.onload = () => {
          loadedCount++;
          setProgress(Math.round((loadedCount / 192) * 100));
          if (loadedCount === 192) {
            setImages(loadedImages);
            // Slight delay feeling to ensure it feels like a sequence loaded completely
            setTimeout(() => setLoaded(true), 400);
          }
        };
        img.onerror = () => {
            loadedCount++;
            setProgress(Math.round((loadedCount / 192) * 100));
            if (loadedCount === 192) {
                setImages(loadedImages);
                setTimeout(() => setLoaded(true), 400);
            }
        };
        loadedImages.push(img);
      }
    };
    loadImages();
  }, []);

  const renderCanvas = () => {
    if (!loaded || images.length === 0 || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const idx = Math.round(frameIndex.get());
    const img = images[idx];

    if (img && img.complete && img.naturalWidth !== 0) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShift_x,
        centerShift_y,
        img.width * ratio,
        img.height * ratio
      );
    }
  };

  useMotionValueEvent(frameIndex, "change", () => {
    renderCanvas();
  });

  useEffect(() => {
    if (loaded && images.length > 0) {
        renderCanvas();
    }
  }, [loaded]);

  useEffect(() => {
    const handleResize = () => {
        renderCanvas();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [loaded, images]);

  return (
    <>
      {/* Preloader */}
      <div 
        className={`fixed inset-0 z-50 bg-[#050e08] flex flex-col items-center justify-center transition-all duration-[1200ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          loaded ? 'opacity-0 -translate-y-full pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="overflow-hidden">
            <h1 className={`text-[#a1c865] tracking-[0.2em] font-light text-2xl md:text-4xl mb-4 transition-transform duration-1000 ${loaded ? 'translate-y-full' : 'translate-y-0'}`}>
                MATCHACIH
            </h1>
        </div>
        <div className="w-48 h-[1px] bg-white/20 relative overflow-hidden">
            <div 
                className="absolute inset-y-0 left-0 bg-[#a1c865] transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
        <p className="text-[#a1c865]/60 mt-4 text-xs font-mono tracking-widest">{progress}%</p>
      </div>

      <div ref={containerRef} className="h-[400vh] w-full relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050e08]">
          <canvas ref={canvasRef} className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 z-[5] pointer-events-none bg-black/10" />
        </div>
      </div>
    </>
  );
}
