"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { scrollScheduler } from "@/lib/scrollScheduler";

/**
 * Global kill-switch for Lenis smooth scrolling (Phase 6).
 * Set to false to instantly revert to 100% native browser scrolling.
 */
export const ENABLE_LENIS = true;

let globalLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return globalLenis;
}

export default function SmoothScroll() {
  useEffect(() => {
    if (!ENABLE_LENIS || typeof window === "undefined") return;

    // Gate: Enable ONLY when (pointer: fine) and NOT prefers-reduced-motion
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isFinePointer || prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false, // Touch devices keep native scrolling
      autoRaf: false,   // Single rAF loop coordinated below
      anchors: true,    // Intercept internal anchor clicks (#contact, #roi, etc.)
    });

    globalLenis = lenis;
    if (typeof window !== "undefined") {
      (window as unknown as { __lenis?: Lenis | null }).__lenis = lenis;
    }

    // HTML classes: disable native smooth scroll so it does not fight Lenis
    document.documentElement.classList.add("lenis");
    document.documentElement.classList.add("lenis-smooth");

    // Feed scroll offset into centralized scrollScheduler
    const handleScroll = (e: { scroll: number }) => {
      scrollScheduler.setScrollY(e.scroll);
    };
    lenis.on("scroll", handleScroll);

    // On-demand rAF loop: runs during scrolling and sleeps at 0% CPU/GPU when idle
    let rafId: number | null = null;
    let isRunning = true;
    let idleFrames = 0;

    function onFrame(time: number) {
      if (!isRunning) {
        rafId = null;
        return;
      }
      lenis.raf(time);
      const settled =
        !lenis.isScrolling &&
        Math.abs(lenis.velocity) < 0.01 &&
        Math.abs(lenis.targetScroll - lenis.animatedScroll) < 0.5;
      if (settled) {
        idleFrames++;
        if (idleFrames > 15) {
          rafId = null;
          return;
        }
      } else {
        idleFrames = 0;
      }
      rafId = requestAnimationFrame(onFrame);
    }

    function wake() {
      if (!isRunning) return;
      idleFrames = 0;
      if (rafId === null) {
        rafId = requestAnimationFrame(onFrame);
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "PageDown" ||
        e.key === "PageUp" ||
        e.key === "Home" ||
        e.key === "End" ||
        e.key === " "
      ) {
        wake();
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a[href^="#"]')) {
        wake();
      }
    };

    window.addEventListener("wheel", wake, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    document.addEventListener("click", onAnchorClick, { passive: true });

    // Wrap lenis.scrollTo so programmatic scrolls also wake the loop
    const origScrollTo = lenis.scrollTo.bind(lenis);
    lenis.scrollTo = ((...args: Parameters<typeof origScrollTo>) => {
      wake();
      return origScrollTo(...args);
    }) as typeof lenis.scrollTo;

    // Refresh Lenis and scheduler on window resize
    const handleResize = () => {
      lenis.resize();
      scrollScheduler.refresh();
      wake();
    };
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      isRunning = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      window.removeEventListener("wheel", wake);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("resize", handleResize);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      globalLenis = null;
      if (typeof window !== "undefined") {
        (window as unknown as { __lenis?: Lenis | null }).__lenis = null;
      }
      document.documentElement.classList.remove("lenis");
      document.documentElement.classList.remove("lenis-smooth");
    };
  }, []);

  return null;
}
