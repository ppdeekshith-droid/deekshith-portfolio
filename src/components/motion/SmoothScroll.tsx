"use client";

import { ReactNode, useEffect } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Uses native hardware-composited smooth scrolling and resets scroll to the starting page on refresh.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);

    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return <>{children}</>;
}
