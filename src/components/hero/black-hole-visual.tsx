"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { ComponentType, CSSProperties, ReactNode } from "react";

type BlackHoleProps = {
  coreColor?: string;
  edgeColor?: string;
  speed?: number;
  dpr?: number;
  paused?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

const BlackHole = dynamic<BlackHoleProps>(
  () => import("@/components/hero/black-hole.jsx").then((module) => module.default as ComponentType<BlackHoleProps>),
  {
  ssr: false,
  loading: () => null,
  },
);

export function BlackHoleVisual() {
  const container = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [active, setActive] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
        setSupported(Boolean(context));
      } catch {
        setSupported(false);
      }
    }, 0);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const updatePreferences = () => {
      setReducedMotion(motionQuery.matches);
      setMobile(mobileQuery.matches);
    };
    updatePreferences();
    motionQuery.addEventListener("change", updatePreferences);
    mobileQuery.addEventListener("change", updatePreferences);

    return () => {
      window.clearTimeout(timeout);
      motionQuery.removeEventListener("change", updatePreferences);
      mobileQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      const timeout = window.setTimeout(() => setActive(true), 0);
      return () => window.clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "80px", threshold: 0.01 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden" ref={container}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(37,99,235,0.08),transparent_62%)]" />
      {supported && active && (
        <BlackHole
          className="size-full scale-[1.12] sm:scale-[1.3] lg:scale-[1.45]"
          coreColor="#ffffff"
          edgeColor="#2563EB"
          speed={mobile ? 0.55 : 0.8}
          dpr={mobile ? 1 : 1.25}
          paused={!active || reducedMotion}
        />
      )}
      {supported === false && (
        <span className="absolute bottom-5 left-5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-subtle sm:bottom-7 sm:left-7">
          WebGL visualization unavailable
        </span>
      )}
    </div>
  );
}
