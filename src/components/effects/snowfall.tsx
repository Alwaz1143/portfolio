"use client";

import { useEffect, useRef } from "react";

const flakes = Array.from({ length: 120 }, (_, index) => ({
  id: index,
  left: (index * 37) % 101,
  top: -8 + ((index * 31) % 116),
  depth: 0.12 + ((index * 29) % 89) / 100,
  delay: -((index * 1.13) % 16),
  duration: 11 + ((index * 13) % 11),
  drift: ((index * 23) % 51) - 25,
}));

export function Snowfall() {
  const snowfallRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const snowfall = snowfallRef.current;
    if (!snowfall) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const updateReaction = () => {
      frame = 0;
      const elements = snowfall.children;
      const reactionRadius = 190;

      flakes.forEach((flake, index) => {
        const element = elements[index] as HTMLElement;
        const bounds = element.getBoundingClientRect();
        const distanceX = bounds.left + bounds.width / 2 - pointerX;
        const distanceY = bounds.top + bounds.height / 2 - pointerY;
        const distance = Math.hypot(distanceX, distanceY);

        if (distance < reactionRadius) {
          const influence = 1 - distance / reactionRadius;
          const push = influence * (8 + flake.depth * 18);
          const directionX = distance === 0 ? 0 : distanceX / distance;
          const directionY = distance === 0 ? -1 : distanceY / distance;
          element.style.setProperty("--snow-cursor-x", `${directionX * push}px`);
          element.style.setProperty("--snow-cursor-y", `${directionY * push - influence * flake.depth * 5}px`);
        } else {
          element.style.setProperty("--snow-cursor-x", "0px");
          element.style.setProperty("--snow-cursor-y", "0px");
        }
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(updateReaction);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="snowfall" ref={snowfallRef}>
      {flakes.map((flake) => (
        <span
          className="snowflake"
          key={flake.id}
          style={
            {
              "--snow-left": `${flake.left}%`,
              "--snow-top": `${flake.top}%`,
              "--snow-depth": flake.depth,
              "--snow-size": `${1.4 + flake.depth * 3.2}px`,
              "--snow-opacity": 0.32 + flake.depth * 0.55,
              "--snow-secondary-opacity": (0.32 + flake.depth * 0.55) * 0.72,
              "--snow-glow": `${3 + flake.depth * 7}px`,
              "--snow-blur": `${(1 - flake.depth) * 1.2}px`,
              "--snow-delay": `${flake.delay}s`,
              "--snow-duration": `${flake.duration - flake.depth * 3}s`,
              "--snow-drift": `${flake.drift * (0.7 + flake.depth)}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
