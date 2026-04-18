"use client";
import Hero from "@/components/Hero";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

function AboutSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"]
  });
  
  const text = "Our matcha is shade-grown in Uji, Japan, capturing the profound depth of emerald fields and the essence of absolute calm. We bring you the purest grade nature has to offer.";
  const words = text.split(" ");

  return (
    <section ref={ref} className="py-32 md:py-64 px-6 md:px-24 bg-[#0a0f0d] flex items-center justify-center">
      <div className="max-w-5xl">
        <p className="text-3xl md:text-6xl font-light leading-snug md:leading-tight text-white flex flex-wrap gap-x-3 md:gap-x-4">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + (1 / words.length);
            const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
            return (
              <motion.span key={i} style={{ opacity }}>{word}</motion.span>
            );
          })}
        </p>
      </div>
    </section>
  );
}

function BentoSection() {
  return (
    <section className="py-24 px-6 md:px-24 bg-[#050e08]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-[#0a0f0d] aspect-square md:aspect-video rounded-3xl p-10 flex flex-col justify-end hover:bg-[#0c1210] transition-colors overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            {/* Placeholder for macro shot */}
            <div className="absolute inset-0 bg-[#a1c865]/10 group-hover:scale-105 transition-transform duration-1000 z-0" />
            <h4 className="text-4xl text-white font-light z-20">First Harvest</h4>
            <p className="text-[#a1c865] mt-2 z-20">Ceremonial Grade</p>
        </div>
        <div className="bg-[#0a0f0d] aspect-square rounded-3xl p-10 flex flex-col justify-end hover:bg-[#0c1210] transition-colors relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <div className="absolute inset-0 bg-[#a1c865]/5 group-hover:scale-105 transition-transform duration-1000 z-0" />
            <h4 className="text-2xl text-white font-light z-20">Stone Ground</h4>
            <p className="text-white/50 mt-2 z-20">Artisanal Process</p>
        </div>
        <div className="bg-[#0a0f0d] aspect-square rounded-3xl p-10 flex flex-col justify-end hover:bg-[#0c1210] transition-colors relative group overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <div className="absolute inset-0 bg-[#a1c865]/5 group-hover:scale-105 transition-transform duration-1000 z-0" />
            <h4 className="text-2xl text-white font-light z-20">Whisk & Flow</h4>
            <p className="text-white/50 mt-2 z-20">The Bamboo Standard</p>
        </div>
        <div className="md:col-span-2 bg-[#0a0f0d] aspect-square md:aspect-[2/1] rounded-3xl p-10 flex items-center justify-center hover:bg-[#a1c865] hover:text-[#050e08] group transition-all duration-500 cursor-pointer">
            <h4 className="text-4xl md:text-6xl font-light transition-colors group-hover:text-[#050e08] text-white flex items-center gap-4">
                Explore Shop 
                <span className="w-12 h-12 rounded-full border border-current flex items-center justify-center -rotate-45 group-hover:rotate-0 transition-transform duration-500">→</span>
            </h4>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
    return (
        <section className="py-32 px-6 md:px-24 bg-[#0a0f0d]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between border-t border-white/10 pt-16">
                <div className="mb-10 md:mb-0">
                    <p className="text-[#a1c865] text-8xl md:text-9xl font-light tracking-tighter">100<span className="text-6xl">%</span></p>
                    <p className="text-xl text-white/50 mt-6 tracking-widest uppercase font-light">Organic Certified</p>
                </div>
                <div className="mb-10 md:mb-0">
                    <p className="text-white text-8xl md:text-9xl font-light tracking-tighter">1st</p>
                    <p className="text-xl text-white/50 mt-6 tracking-widest uppercase font-light">Spring Harvest</p>
                </div>
                <div>
                    <p className="text-white text-8xl md:text-9xl font-light tracking-tighter">L<span className="opacity-50">/</span>T</p>
                    <p className="text-xl text-white/50 mt-6 tracking-widest uppercase font-light">L-Theanine Rich</p>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="relative bg-[#a1c865] pt-32 pb-10 px-6 md:px-24 overflow-hidden rounded-t-[3rem] md:rounded-t-[5rem]">
            <div className="max-w-7xl mx-auto text-[#050e08]">
                <h2 className="text-6xl md:text-[8rem] font-light tracking-tighter leading-none mb-16">MatchaCih</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20 border-b border-[#050e08]/20 pb-20">
                    <div>
                        <h4 className="font-semibold uppercase tracking-widest mb-6">Navigation</h4>
                        <ul className="space-y-3 font-light text-lg">
                            <li><a href="#" className="hover:opacity-50 transition-opacity">Shop</a></li>
                            <li><a href="#" className="hover:opacity-50 transition-opacity">Process</a></li>
                            <li><a href="#" className="hover:opacity-50 transition-opacity">Journal</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold uppercase tracking-widest mb-6">Connect</h4>
                        <ul className="space-y-3 font-light text-lg">
                            <li><a href="#" className="hover:opacity-50 transition-opacity">Instagram</a></li>
                            <li><a href="#" className="hover:opacity-50 transition-opacity">TikTok</a></li>
                            <li><a href="#" className="hover:opacity-50 transition-opacity">Email</a></li>
                        </ul>
                    </div>
                    <div className="flex flex-col items-start md:items-end text-left md:text-right">
                        <p className="font-light text-xl mb-6">Get 10% off your first ritual.</p>
                        <div className="flex border-b border-[#050e08] w-full md:w-auto pb-2">
                            <input type="email" placeholder="Email Address" className="bg-transparent border-none outline-none placeholder-[#050e08]/50 text-[#050e08] w-full" />
                            <button className="uppercase tracking-widest text-sm font-semibold ml-4">Join</button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-sm font-light uppercase tracking-widest opacity-60">
                    <p>© 2026 MatchaCih. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default function Home() {
  return (
    <main className="bg-[#050e08]">
      <Hero />
      
      {/* 
        This wrapper uses -mt-[100vh] so the next sections flow completely over the canvas
        which is sticky to the screen. To make this work correctly,
        Hero Tracker takes 400vh to scroll the sequence. Then the sequence stays fixed.
        The next div needs to be positioned relative so it covers it.
      */}
      <div className="relative z-10 bg-[#0a0f0d] mt-0 md:-mt-[10vh]">
        <AboutSection />
        <BentoSection />
        <StatsSection />
        <Footer />
      </div>
    </main>
  );
}
