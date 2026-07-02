"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hide loading screen after 1.8 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]"
        >
          {/* Decorative glowing background gradients */}
          <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-neon-blue/10 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-neon-purple/10 blur-[100px] pointer-events-none" />

          <div className="relative flex flex-col items-center">
            {/* Spinning Loader Rings */}
            <div className="relative w-24 h-24">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute inset-0 border-4 border-t-neon-blue border-r-transparent border-b-transparent border-l-transparent rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                className="absolute inset-2 border-4 border-b-neon-purple border-r-transparent border-t-transparent border-l-transparent rounded-full"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="absolute inset-4 border-2 border-t-neon-pink border-l-transparent border-b-transparent border-r-transparent rounded-full"
              />
            </div>

            {/* Glowing Brand Name */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-8 text-2xl md:text-3xl font-extrabold tracking-widest text-gradient-purple-blue"
            >
              BRAND PILOT
            </motion.h1>
            
            {/* Agency subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-2 text-xs uppercase tracking-widest text-white/70"
            >
              Digital Growth Agency
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
