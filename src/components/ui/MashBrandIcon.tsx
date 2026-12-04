import React from "react";
import { assetPath } from "@/lib/utils";

export interface MashBrandIconProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  size?: number | string;
  variant?: "light" | "dark";
  className?: string;
}

/**
 * LedgerVouch Celtic Rosette Knot Brand Icon (2A blue-violet gradient on light, crisp white on dark).
 */
export function MashBrandIcon({
  size = 24,
  variant = "light",
  className = "",
  alt = "LedgerVouch Brand Mark",
  ...props
}: MashBrandIconProps) {
  const pixelSize = typeof size === "number" ? `${size}px` : size;
  const svgSrc = assetPath(variant === "dark" ? "/brand-logo-white.svg" : "/brand-logo.svg");

  return (
    <img
      src={svgSrc}
      alt={alt}
      width={typeof size === "number" ? size : undefined}
      height={typeof size === "number" ? size : undefined}
      style={{ width: pixelSize, height: pixelSize, objectFit: "contain" }}
      className={`shrink-0 select-none ${className}`}
      draggable={false}
      decoding="async"
      {...props}
    />
  );
}

export default MashBrandIcon;
