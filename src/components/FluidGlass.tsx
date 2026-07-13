"use client";
import { useEffect, useRef } from "react";

interface FluidGlassProps {
  color?: string;
  animate?: boolean;
  className?: string;
  isPrismatic?: boolean;
}

export default function FluidGlass({
  color = "#00aaff",
  animate = true,
  className = "",
  isPrismatic = false,
}: FluidGlassProps) {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animate) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Parallax effect restricted to ONLY the orb near the mouse
      if (!orbRef.current) return;

      const rect = orbRef.current.parentElement!.getBoundingClientRect();
      const orbCenterX = rect.left + rect.width / 2;
      const orbCenterY = rect.top + rect.height / 2;

      const distanceX = e.clientX - orbCenterX;
      const distanceY = e.clientY - orbCenterY;

      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

      // Only move if the mouse is close to THIS SPECIFIC circle (within 300px radius)
      if (distance < 300) {
        const intensity = 1 - Math.pow(distance / 300, 2); // Smoother falloff
        // Max horizontal/vertical shift is roughly 15-20px
        const maxShift = 20;
        const moveX = -(distanceX / 300) * maxShift * intensity;
        const moveY = -(distanceY / 300) * maxShift * intensity;

        orbRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
      } else {
        orbRef.current.style.transform = `translate(0px, 0px)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [animate]);

  return (
    <div
      className={`pointer-events-none flex h-full w-full items-center justify-center ${className}`}
    >
      <div
        ref={orbRef}
        className="h-full w-full rounded-full transition-transform duration-400 ease-out will-change-transform"
        style={{
          background: isPrismatic
            ? `radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.45) 0%, rgba(0, 163, 255, 0.4) 25%, rgba(138, 43, 226, 0.4) 50%, rgba(255, 105, 180, 0.4) 75%, rgba(255, 140, 0, 0.4) 100%)`
            : `radial-gradient(120% 120% at 30% 30%, ${color}80, ${color}10)`,
          boxShadow: `
            inset 3px 3px 8px rgba(255, 255, 255, 0.4),
            inset -4px -4px 12px rgba(0, 0, 0, 0.4),
            0 15px 35px rgba(0, 0, 0, 0.3)
          `,
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
        }}
      />
    </div>
  );
}
