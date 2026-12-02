"use client";

import { ReactNode, useEffect } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Uses native browser hardware-composited smooth scrolling to avoid JS scroll-jacking lag.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return <>{children}</>;
}
