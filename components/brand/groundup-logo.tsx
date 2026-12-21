"use client";

/**
 * GroundUp Logo System
 * 
 * Renders official brand logo assets from /logo/:
 * - /logo/logo.png
 * - /logo/logomark.png
 * - /logo/textlogo.png
 */

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "full" | "icon" | "wordmark" | "compact";
  /** Override height in pixels */
  size?: number;
}

export function GroundUpLogo({ className, variant = "full", size }: LogoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className={cn("flex items-center gap-2 select-none", className)}>
        <span className="font-extrabold text-xl text-[#1E3A8A] tracking-tight">
          GroundUp<span className="text-[#FF7A00]">.</span>
        </span>
      </div>
    );
  }

  if (variant === "icon") {
    const s = size ?? 32;
    return (
      <Image
        src="/logo/logomark.png"
        alt="GroundUp"
        width={s}
        height={s}
        className={cn("object-contain", className)}
        onError={() => setImgError(true)}
      />
    );
  }

  if (variant === "wordmark") {
    const h = size ?? 24;
    return (
      <Image
        src="/logo/textlogo.png"
        alt="GroundUp"
        width={h * 4}
        height={h}
        className={cn("object-contain h-auto", className)}
        onError={() => setImgError(true)}
      />
    );
  }

  // Default: Full variant using official /logo/logo.png
  const h = size ?? 36;
  return (
    <div className={cn("flex items-center shrink-0", className)}>
      <Image
        src="/logo/logo.png"
        alt="GroundUp Construction Management Platform"
        width={160}
        height={h}
        style={{ height: `${h}px`, width: "auto" }}
        className="object-contain max-h-10"
        onError={() => setImgError(true)}
        priority
      />
    </div>
  );
}

export function GroundUpIcon({ size = 32, className }: { size?: number; className?: string }) {
  return <GroundUpLogo variant="icon" size={size} className={className} />;
}

export function GroundUpWordmark({ className }: { className?: string }) {
  return <GroundUpLogo variant="wordmark" className={className} />;
}
