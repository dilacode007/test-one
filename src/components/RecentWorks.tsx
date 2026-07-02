"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import ImageLightbox from "./ImageLightbox";

interface RecentWorksProps {
  recentImages: string[];
}

export default function RecentWorks({ recentImages }: RecentWorksProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  // Humanize names from path e.g., "/recent-works/recent_work_1.jpg" -> "Facebook Boost Result"
  const getWorkTitle = (pathStr: string, index: number) => {
    const filename = (pathStr.split("/").pop() || "").toLowerCase();
    if (filename.includes("facebook") && filename.includes("like")) return "Facebook Likes Boost";
    if (filename.includes("facebook") && filename.includes("follower")) return "Facebook Followers Boost";
    if (filename.includes("youtube")) return "YouTube Views Growth";
    if (filename.includes("instagram")) return "Instagram Followers Growth";
    return `Client Growth Campaign #${index + 1}`;
  };

  return (
    <section id="recent-works" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-neon-blue">
            Our Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Recent <span className="text-gradient-purple-blue">Works</span> & Stats
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm sm:text-base font-light">
            Real growth results delivered to our clients. Check out these before and after statistics showing high quality reach.
          </p>
        </div>

        {recentImages.length === 0 ? (
          <div className="text-center py-12 glass-card rounded-3xl max-w-lg mx-auto border border-dashed border-white/20">
            <Sparkles className="w-12 h-12 mx-auto text-neon-blue animate-pulse mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">No Recent Works Found</h3>
            <p className="text-xs text-white/50 px-6">
              Add screenshots of your recent growth campaigns inside <code className="text-neon-blue bg-white/5 px-2 py-0.5 rounded">public/recent-works/</code> to showcase them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentImages.map((imagePath, idx) => (
              <motion.div
                key={imagePath}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glass-card group rounded-3xl overflow-hidden cursor-pointer shadow-xl flex flex-col bg-[#121212]/60 border border-white/5 hover:border-neon-blue/20"
                onClick={() => openLightbox(idx)}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/20">
                  <Image
                    src={imagePath}
                    alt={getWorkTitle(imagePath, idx)}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/25 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-md">
                        <Maximize2 className="text-white w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-white tracking-widest uppercase mt-2">
                        View Proof
                      </span>
                    </div>
                  </div>
                </div>

                {/* Info Card Body */}
                <div className="p-6 flex items-center justify-between border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center">
                      <TrendingUp size={16} className="text-neon-purple" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-white">
                        {getWorkTitle(imagePath, idx)}
                      </h4>
                      <p className="text-[10px] text-white/40 mt-0.5">Campaign Audit Case Study</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-neon-blue">
                    100% Real
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <ImageLightbox
        images={recentImages}
        activeIndex={activeIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
