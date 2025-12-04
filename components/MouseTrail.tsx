"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

interface TrailPoint {
  x: number;
  y: number;
  id: number;
}

// Optimized MouseTrail - Lightweight version
export function MouseTrail() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 150 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  useEffect(() => {
    let ticking = false;
    let lastTime = 0;
    const throttleMs = 32; // ~30fps for better performance

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      
      if (now - lastTime >= throttleMs) {
        if (!ticking) {
          requestAnimationFrame(() => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
            ticking = false;
            lastTime = now;
          });
          ticking = true;
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {/* Main cursor dot - Lightweight */}
      <motion.div
        className="absolute w-3 h-3 rounded-full bg-primary/20 blur-sm"
        style={{
          x: mouseXSpring,
          y: mouseYSpring,
          left: "-6px",
          top: "-6px",
        }}
      />
    </div>
  );
}

