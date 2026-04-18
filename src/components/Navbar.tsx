"use client";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "motion/react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: "-100%",
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
      },
    },
    open: {
      opacity: 1,
      y: "0%",
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
      },
    },
  };

  const linkVariants: Variants = {
    closed: { y: 50, opacity: 0 },
    open: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: 0.3 + i * 0.1,
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
      },
    }),
  };

  const menuItems = ["Shop", "Process", "Journal", "About"];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-40 px-6 py-6 flex justify-between items-center mix-blend-difference text-white">
        <div className="text-xl tracking-[0.2em] uppercase font-light cursor-pointer">
          MatchaCih
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-50 text-white hover:opacity-70 transition-opacity"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-30 bg-[#0a0f0d] flex flex-col justify-center px-6 md:px-24"
          >
            <div className="flex flex-col space-y-6">
              {menuItems.map((item, i) => (
                <div key={item} className="overflow-hidden">
                  <motion.a
                    href={`#${item.toLowerCase()}`}
                    custom={i}
                    variants={linkVariants}
                    onClick={() => setIsOpen(false)}
                    className="text-5xl md:text-8xl font-light text-white tracking-tight hover:text-[#a1c865] transition-colors inline-block cursor-pointer"
                  >
                    {item}
                  </motion.a>
                </div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute bottom-12 left-6 md:left-24 flex space-x-6 text-sm tracking-widest uppercase text-white/50"
            >
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">TikTok</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
