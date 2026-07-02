"use client";

import { motion } from "framer-motion";
import { Users, Award, ShieldAlert, BadgeCheck } from "lucide-react";

const stats = [
  { icon: <Users className="text-neon-blue" size={24} />, value: "10K+", label: "Happy Clients" },
  { icon: <Award className="text-neon-purple" size={24} />, value: "50M+", label: "Total Views Delivered" },
  { icon: <BadgeCheck className="text-neon-pink" size={24} />, value: "99.9%", label: "Satisfaction Rate" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual/Stats */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card p-6 rounded-2xl flex items-center gap-5 hover:translate-x-2 transition-transform duration-300"
                >
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 shadow-inner flex items-center justify-center">
                    {stat.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl sm:text-3xl font-extrabold text-white leading-none">
                      {stat.value}
                    </h4>
                    <p className="text-sm text-white/50 mt-1 font-medium">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: About Content */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <span className="text-xs uppercase tracking-widest font-bold text-neon-blue">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                About <span className="text-gradient-purple-blue">Brand Pilot Agency</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-white/70 text-base sm:text-lg font-light leading-relaxed"
            >
              Brand Pilot Agency helps businesses, creators, and brands grow their online presence through trusted, high-performance social media marketing services. 
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/70 text-base sm:text-lg font-light leading-relaxed"
            >
              We focus on delivering premium, high-quality engagement, fast order execution, highly competitive pricing, and 24/7 dedicated customer support. Whether you want to boost page credibility, drive organic interaction, or scale a channel from scratch, we have the ultimate solutions.
            </motion.p>

            {/* List items */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-sm text-white/80"
            >
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-neon-blue/20 text-neon-blue flex items-center justify-center font-bold text-xs">✓</div>
                <span>High-Quality Audiences</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-neon-blue/20 text-neon-blue flex items-center justify-center font-bold text-xs">✓</div>
                <span>Fast & Natural Delivery</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-neon-blue/20 text-neon-blue flex items-center justify-center font-bold text-xs">✓</div>
                <span>No Password Required</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-neon-blue/20 text-neon-blue flex items-center justify-center font-bold text-xs">✓</div>
                <span>100% Risk-Free Delivery</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
