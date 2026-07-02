"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { FacebookIcon, InstagramIcon, YoutubeIcon, TikTokIcon } from "./Icons";

const servicesList = [
  {
    title: "Facebook Growth",
    icon: <FacebookIcon size={32} className="text-white group-hover:text-neon-purple transition-colors duration-300" />,
    description: "Amplify your reach and build brand authority with page likes and followers.",
    bullets: ["Facebook Followers", "Facebook Page Likes", "Instant Delivery"],
    color: "rgba(239, 68, 68, 0.15)",
  },
  {
    title: "Instagram Growth",
    icon: <InstagramIcon size={32} className="text-white group-hover:text-neon-blue transition-colors duration-300" />,
    description: "Get real, organic-looking interaction to rank higher on the Instagram feed.",
    bullets: ["Instagram Followers", "Instagram Profile Likes", "Reels & Video Views"],
    color: "rgba(255, 204, 0, 0.15)",
  },
  {
    title: "YouTube Growth",
    icon: <YoutubeIcon size={32} className="text-white group-hover:text-neon-purple transition-colors duration-300" />,
    description: "Boost your channel metrics and achieve monetization requirements faster.",
    bullets: ["YouTube Subscribers", "YouTube Video Views", "High Retention Likes"],
    color: "rgba(239, 68, 68, 0.15)",
  },
  {
    title: "TikTok Growth",
    icon: <TikTokIcon size={32} className="text-white group-hover:text-neon-blue transition-colors duration-300" />,
    description: "Go viral and trends-focused with immediate visual validation on your short clips.",
    bullets: ["TikTok Video Likes", "TikTok Instant Views", "Viral Reach Boost"],
    color: "rgba(255, 204, 0, 0.15)",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] rounded-full bg-neon-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-neon-blue">
            Our Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            What We <span className="text-gradient-purple-blue">Do Best</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm sm:text-base font-light">
            We provide specialized, high-retention social media marketing boosting packages to fit every digital creator and brand's goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesList.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card group p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between"
            >
              {/* Card Color Glow Accent */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-[40px] -z-10"
                style={{
                  background: `radial-gradient(circle at center, ${service.color} 0%, transparent 60%)`,
                }}
              />

              <div className="space-y-6">
                {/* Icon Box */}
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-neon-blue transition-all duration-300">
                  {service.icon}
                </div>

                {/* Service Info */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-neon-blue transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                {/* Bullets */}
                <ul className="space-y-2 text-xs font-semibold text-white/50">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA button */}
              <div className="pt-8">
                <a
                  href="#packages"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-neon-blue hover:text-white transition-colors duration-200"
                >
                  View Packages
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
