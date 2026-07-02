"use client";

import Image from "next/image";
import { MessageCircle, ArrowRight, Star, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Glowing Radial Backgrounds - Subdued for a clean, classic corporate look */}
      <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] rounded-full bg-neon-blue/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] rounded-full bg-neon-purple/5 blur-[100px] pointer-events-none" />

      {/* Cyber Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-neon-blue"
            >
              <Zap size={12} className="fill-neon-blue animate-bounce" />
              Grow Social Media Faster
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white"
            >
              Grow Your <br />
              <span className="text-gradient-purple-blue">Social Media</span> Presence
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/70 text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
            >
              We provide high-quality social media followers, likes, views and subscribers for businesses, creators and brands. Real engagement, instant delivery.
            </motion.p>

            {/* Key Value Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-white/80 py-2"
            >
              <div className="flex items-center gap-2">
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-neon-blue" />
                <span>100% Safe Service</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="https://wa.me/94707926767?text=Hi%20Brand%20Pilot,%20I'm%20interested%20in%20your%20social%20media%20boosting%20packages!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 w-full sm:w-auto rounded-full font-bold text-black bg-neon-blue hover:shadow-[0_0_25px_rgba(255,229,0,0.35)] transition-all duration-300 hover:scale-105 hover:bg-white cursor-pointer"
              >
                <MessageCircle size={20} />
                Contact on WhatsApp
              </a>
              <a
                href="#packages"
                className="flex items-center justify-center gap-2 px-8 py-4 w-full sm:w-auto rounded-full font-bold text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                View Packages
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Right Image Column */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Glowing Backdrop Circle behind image */}
            <div className="absolute w-[20rem] h-[20rem] sm:w-[25rem] sm:h-[25rem] rounded-full bg-gradient-to-r from-neon-blue to-neon-purple opacity-20 blur-[60px] animate-pulse" />

             {/* Mockup Card showing Instagram Package */}
            <div className="relative w-full max-w-[400px] aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/10 hover:border-neon-blue/30 transition-colors duration-500 bg-[#121212]/80 p-2">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src="/hero_illustration.png"
                  alt="Digital Growth Dashboard Illustration"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                />
              </div>
            </div>
            
            {/* Dynamic floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 sm:-right-8 bg-[#121212]/90 border border-white/15 rounded-2xl p-4 shadow-xl backdrop-blur-md flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold">
                ✓
              </div>
              <div>
                <p className="text-xs text-white/50 font-semibold uppercase tracking-wider">Fastest Delivery</p>
                <p className="text-sm text-white font-bold">100% Guaranteed</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
