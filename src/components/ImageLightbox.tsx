"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ImageLightboxProps {
  images: string[];
  activeIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function ImageLightbox({
  images,
  activeIndex,
  isOpen,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle keyboard events (Esc, Left, Right)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, images]);

  const handlePrev = () => {
    if (images.length === 0) return;
    const nextIndex = (activeIndex - 1 + images.length) % images.length;
    onChangeIndex(nextIndex);
  };

  const handleNext = () => {
    if (images.length === 0) return;
    const nextIndex = (activeIndex + 1) % images.length;
    onChangeIndex(nextIndex);
  };

  if (!isOpen || images.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md cursor-zoom-out"
        onClick={onClose}
      >
        {/* Top Control Bar */}
        <div className="absolute top-4 left-0 right-0 z-10 flex items-center justify-between px-6">
          <div className="text-sm font-semibold tracking-widest text-white/60 bg-black/45 px-3 py-1.5 rounded-full border border-white/5">
            {activeIndex + 1} / {images.length}
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-4 py-2 bg-black/85 text-neon-blue border border-neon-blue/30 hover:border-neon-blue rounded-full font-bold text-sm shadow-xl hover:bg-neon-blue hover:text-black transition-all duration-300 cursor-pointer"
            aria-label="Close lightbox"
          >
            <X size={18} />
            Close
          </button>
        </div>

        {/* Navigation Buttons */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 z-10 p-3 text-white/70 hover:text-neon-blue hover:scale-105 transition-all duration-200 rounded-full hover:bg-white/10 cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft size={36} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 z-10 p-3 text-white/70 hover:text-neon-blue hover:scale-105 transition-all duration-200 rounded-full hover:bg-white/10 cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight size={36} />
            </button>
          </>
        )}

        {/* Image Display */}
        <div
          className="relative max-w-[90vw] max-h-[75vh] w-full h-full flex items-center justify-center"
        >
          <motion.div
            key={activeIndex}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full"
          >
            <Image
              src={images[activeIndex]}
              alt={`Fullscreen preview ${activeIndex + 1}`}
              fill
              className="object-contain"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
          </motion.div>
        </div>

        {/* Bottom Helper Instruction */}
        <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
          <span className="inline-block px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/40 bg-black/45 rounded-full border border-white/5">
            Click anywhere or press ESC to exit
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
