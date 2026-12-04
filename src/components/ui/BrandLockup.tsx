import * as React from "react";
import Link from "next/link";
import { MashBrandIcon } from "@/components/ui/MashBrandIcon";
import { assetPath, cn } from "@/lib/utils";

interface BrandLockupProps {
  size?: "sm" | "default" | "lg";
  variant?: "light" | "dark";
  href?: string;
  className?: string;
}

export function BrandLockup({
  size = "default",
  variant = "light",
  href = "/",
  className,
}: BrandLockupProps) {
  const iconSize = size === "sm" ? 24 : size === "lg" ? 36 : 28;
  const wordmarkHeight = size === "sm" ? 21 : size === "lg" ? 31 : 24;
  const wordmarkSrc = assetPath(
    variant === "dark" ? "/ledgervouch-wordmark-dark.svg" : "/ledgervouch-wordmark.svg"
  );

  const content = (
    <div
      className={cn(
        "group inline-flex items-center gap-2.5 select-none transition-all duration-150 cursor-pointer",
        className
      )}
    >
      <MashBrandIcon
        size={iconSize}
        variant={variant}
        className="transition-transform duration-200 group-hover:scale-105 shrink-0"
      />
      <img
        src={wordmarkSrc}
        alt="LedgerVouch"
        height={wordmarkHeight}
        style={{ height: `${wordmarkHeight}px`, width: "auto" }}
        className="shrink-0 select-none object-contain"
        draggable={false}
        decoding="async"
      />
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center">
        {content}
      </Link>
    );
  }

  return content;
}
