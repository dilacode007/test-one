"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageSquare, Maximize2, Sparkles, Star } from "lucide-react";
import { motion } from "framer-motion";
import ImageLightbox from "./ImageLightbox";

interface CustomerReviewsProps {
  reviewImages: string[];
}

export default function CustomerReviews({ reviewImages }: CustomerReviewsProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="reviews" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Decorative gradient glowing circles */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-neon-blue">
            Client Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Customer <span className="text-gradient-purple-blue">Reviews</span> & Proof
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm sm:text-base font-light">
            Don't just take our word for it. Here are recent chat screenshots from our satisfied clients confirming successful deliveries.
          </p>
        </div>

        {reviewImages.length === 0 ? (
          <div className="text-center py-12 glass-card rounded-3xl max-w-lg mx-auto border border-dashed border-white/20">
            <Sparkles className="w-12 h-12 mx-auto text-neon-blue animate-pulse mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">No Reviews Found</h3>
            <p className="text-xs text-white/50 px-6">
              Add WhatsApp feedback screenshots inside <code className="text-neon-blue bg-white/5 px-2 py-0.5 rounded">public/customer-reviews/</code> to load them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {reviewImages.map((imagePath, idx) => (
              <motion.div
                key={imagePath}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card group rounded-3xl overflow-hidden cursor-pointer shadow-xl bg-[#121212]/50 border border-white/5 hover:border-neon-blue/20 flex flex-col h-full"
                onClick={() => openLightbox(idx)}
              >
                {/* Image Container with standard tall screenshot aspect ratio */}
                <div className="relative aspect-[9/16] w-full overflow-hidden bg-black/45">
                  <Image
                    src={imagePath}
                    alt={`Customer Review ${idx + 1}`}
                    fill
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                    <div className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/25 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-md">
                      <Maximize2 className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-white tracking-widest uppercase mt-2">
                      Zoom Review
                    </span>
                  </div>
                </div>

                {/* Rating Card Footer */}
                <div className="p-5 flex items-center justify-between bg-black/30 border-t border-white/5">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-extrabold text-white">Client Chat Proof #{idx + 1}</span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={11} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <div className="p-2 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400">
                    <MessageSquare size={14} className="fill-green-400/20" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <ImageLightbox
        images={reviewImages}
        activeIndex={activeIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
