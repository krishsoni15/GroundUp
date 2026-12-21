"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Play, Volume2, VolumeX } from "lucide-react";

interface LaunchVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookDemo: () => void;
}

/**
 * Full-screen widescreen lightbox player for the GroundUp 60s launch intro video.
 */
export function LaunchVideoModal({ isOpen, onClose, onBookDemo }: LaunchVideoModalProps) {
  const [mounted, setMounted] = useState(false);
  const [autoMuted, setAutoMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setAutoMuted(false);
      return;
    }
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Direct-link visits without a prior user gesture block unmuted autoplay;
        // fall back to muted autoplay with a clear unmute toggle.
        video.muted = true;
        setAutoMuted(true);
        video.play().catch(() => {});
      });
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, mounted, onClose]);

  const handleToggleUnmute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setAutoMuted(video.muted);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8 bg-slate-950/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl space-y-3"
          >
            {/* Top Cinema Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="inline-flex items-center gap-2.5 text-white">
                <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-[#F97316] text-white shadow-sm">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-tight leading-none">
                    GroundUp Product Walkthrough
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    60s Widescreen Overview · Site Request to Delivery
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {autoMuted && (
                  <button
                    type="button"
                    onClick={handleToggleUnmute}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
                  >
                    <VolumeX className="h-3.5 w-3.5" />
                    Tap to Unmute
                  </button>
                )}
                {!autoMuted && (
                  <button
                    type="button"
                    onClick={handleToggleUnmute}
                    aria-label="Toggle sound"
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookDemo();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold transition-colors cursor-pointer shadow-md"
                >
                  21-Day Free Demo
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 16:9 Widescreen Player */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/15 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.8)]">
              <video
                ref={videoRef}
                src="/videos/groundup-launch.mp4"
                poster="/images/launch-video-poster.jpg"
                controls
                autoPlay
                playsInline
                preload="metadata"
                onVolumeChange={() => {
                  if (videoRef.current) {
                    setAutoMuted(videoRef.current.muted);
                  }
                }}
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
