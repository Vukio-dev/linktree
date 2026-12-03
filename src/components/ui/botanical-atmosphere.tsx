"use client";

import { type ComponentPropsWithoutRef, useSyncExternalStore } from "react";

interface BotanicalCubeSpec {
  readonly left: string;
  readonly size: number;
  readonly duration: string;
  readonly delay: string;
}

const BOTANICAL_CUBES: readonly BotanicalCubeSpec[] = [
  { left: "5%", size: 84, duration: "16s", delay: "-9s" },
  { left: "12%", size: 22, duration: "13s", delay: "-3s" },
  { left: "19%", size: 56, duration: "20s", delay: "-14s" },
  { left: "27%", size: 18, duration: "25s", delay: "-6s" },
  { left: "34%", size: 72, duration: "22s", delay: "-17s" },
  { left: "42%", size: 36, duration: "18s", delay: "-4s" },
  { left: "49%", size: 26, duration: "24s", delay: "-12s" },
  { left: "57%", size: 60, duration: "17s", delay: "-1s" },
  { left: "65%", size: 20, duration: "15s", delay: "-8s" },
  { left: "72%", size: 88, duration: "21s", delay: "-15s" },
  { left: "80%", size: 46, duration: "19s", delay: "-5s" },
  { left: "87%", size: 30, duration: "26s", delay: "-20s" },
  { left: "93%", size: 52, duration: "18s", delay: "-11s" },
];

function subscribeReducedMotion(callback: () => void): () => void {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", callback);
    return () => mediaQuery.removeEventListener("change", callback);
  }
  return () => {};
}

function getReducedMotionSnapshot(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot(): boolean {
  return false;
}

function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
}

/**
 * Lightweight CSS-only falling botanical cubes in dual-mode `oklch()` alpha tokens.
 * Unmounts and disables completely under `prefers-reduced-motion: reduce`.
 */
export function BotanicalAtmosphere({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"div">) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`botanical-atmosphere pointer-events-none fixed inset-0 z-0 select-none overflow-hidden motion-reduce:hidden ${className}`.trim()}
      {...props}
    >
      <ul aria-hidden="true" className="relative h-full w-full">
        {BOTANICAL_CUBES.map((cube) => (
          <li
            key={`${cube.left}-${cube.size}`}
            className="hero-cube"
            style={{
              left: cube.left,
              width: `${cube.size}px`,
              height: `${cube.size}px`,
              animationDuration: cube.duration,
              animationDelay: cube.delay,
            }}
          />
        ))}
      </ul>
    </div>
  );
}
