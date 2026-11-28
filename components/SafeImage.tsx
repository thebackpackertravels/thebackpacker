"use client";

import Image from "next/image";
import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Fills its (relatively positioned) parent. If the photo fails to load,
 * a navy-to-ocean gradient shows instead of a broken image icon.
 */
export default function SafeImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-600 to-ocean-600 ${className}`}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
