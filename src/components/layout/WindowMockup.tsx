import * as React from "react";
import { cn, assetPath } from "@/lib/utils";

interface WindowMockupProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  // Kept optional for backward-compatibility with call sites
  title?: string;
  badge?: string;
  activeFile?: string;
}

export function WindowMockup({
  src,
  alt,
  className,
  priority = false,
}: WindowMockupProps) {
  return (
    <div className={cn("relative mx-auto w-full max-w-5xl", className)}>
      {/* Restrained ambient spotlight behind the application frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 rounded-[32px] bg-gradient-to-tr from-[#313C88]/12 via-slate-300/15 to-[#F59E0B]/10 blur-2xl opacity-80"
      />
      {/* Institutional frosted outer bezel */}
      <div className="rounded-[22px] bg-slate-900/[0.035] p-1.5 sm:p-2.5 ring-1 ring-slate-900/[0.08] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)]">
        <div className="group relative w-full rounded-[14px] border border-slate-200/90 bg-white overflow-hidden shadow-xs">
          <div className="relative w-full bg-slate-50 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={src}
              src={assetPath(src)}
              alt={alt}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              className="w-full h-auto block select-none animate-mockup-fade transition-transform duration-500 group-hover:scale-[1.003]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
