"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GalleryPhoto } from "@/data/portfolio";
import { assetPath } from "@/lib/utils";
import { ChevronLeft, ChevronRight, CloseIcon } from "@/components/Icons";

interface LightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export default function Lightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % photos.length);
      if (e.key === "ArrowLeft")
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, photos.length, onClose, onNavigate]);

  const photo = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {photo && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
        >
          {/* Top Bar */}
          <div
            className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 sm:px-8 py-5"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-white/60">
              {String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")} · {photo.tag}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white flex items-center justify-center hover:bg-white/15 transition-colors"
            >
              <CloseIcon size={18} />
            </button>
          </div>

          {/* Image Stage */}
          <motion.div
            key={photo.src}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center gap-4"
          >
            <div className="relative w-full max-h-[72vh] rounded-2xl overflow-hidden border border-white/10 bg-[#0B0D10] flex items-center justify-center">
              <img
                src={assetPath(photo.src)}
                alt={photo.alt}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="text-center max-w-xl">
              <p className="font-display text-lg font-semibold text-white">{photo.title}</p>
              <p className="text-sm text-white/60 mt-1">{photo.caption}</p>
            </div>
          </motion.div>

          {/* Navigation Buttons */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex - 1 + photos.length) % photos.length);
                }}
                aria-label="Previous photo"
                className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/15 bg-black/60 text-white flex items-center justify-center hover:border-[#A3E635] hover:text-[#A3E635] transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex + 1) % photos.length);
                }}
                aria-label="Next photo"
                className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/15 bg-black/60 text-white flex items-center justify-center hover:border-[#A3E635] hover:text-[#A3E635] transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
