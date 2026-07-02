"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import ImageLightbox from "./ImageLightbox";

interface PackagesProps {
  packageImages: string[];
}

export default function Packages({ packageImages }: PackagesProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  // Humanize names from paths e.g., "/packages/tiktok_package.jpg" -> "TikTok Growth Package"
  const getPackageTitle = (pathStr: string) => {
    const filename = pathStr.split("/").pop() || "";
    const cleanName = filename.replace("_package.jpg", "").replace("_package.png", "");
    if (cleanName.toLowerCase() === "tiktok") return "TikTok Likes & Views";
    if (cleanName.toLowerCase() === "facebook") return "Facebook Page Boost";
    if (cleanName.toLowerCase() === "youtube") return "YouTube Subscriber Boost";
    if (cleanName.toLowerCase() === "instagram") return "Instagram Feed Boost";
    return cleanName.charAt(0).toUpperCase() + cleanName.slice(1) + " Package";
  };

  return (
    <section id="packages" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Dynamic light glows */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-neon-blue">
            Pricing Plans
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Our Premium <span className="text-gradient-purple-blue">Packages</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm sm:text-base font-light">
            Choose the package that fits your goals. Click on any pricing card image below to view details in full screen.
          </p>
        </div>

        {packageImages.length === 0 ? (
          <div className="text-center py-12 glass-card rounded-3xl max-w-lg mx-auto border border-dashed border-white/20">
            <Sparkles className="w-12 h-12 mx-auto text-neon-blue animate-pulse mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">No Packages Found</h3>
            <p className="text-xs text-white/50 px-6">
              Drop your package images in the <code className="text-neon-blue bg-white/5 px-2 py-0.5 rounded">public/packages/</code> folder to display them here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {packageImages.map((imagePath, idx) => (
              <motion.div
                key={imagePath}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card group rounded-3xl overflow-hidden cursor-pointer shadow-xl flex flex-col h-full bg-[#121212]/50 border border-white/5 hover:border-neon-blue/20"
                onClick={() => openLightbox(idx)}
              >
                {/* Image Box */}
                <div className="relative aspect-square w-full overflow-hidden bg-black/30">
                  <Image
                    src={imagePath}
                    alt={getPackageTitle(imagePath)}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/25 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                      <Maximize2 className="text-white w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Package Footer Label */}
                <div className="p-5 flex items-center justify-between bg-black/20 border-t border-white/5">
                  <div>
                    <h4 className="text-sm font-extrabold text-white tracking-wide">
                      {getPackageTitle(imagePath)}
                    </h4>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-neon-blue mt-0.5">
                      Premium Boost
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-white/50 group-hover:text-neon-blue transition-colors duration-200">
                    Click to Zoom
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <ImageLightbox
        images={packageImages}
        activeIndex={activeIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
