"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
}

interface AnimatedBackgroundProps {
  intensity?: "low" | "medium" | "high";
  showParticles?: boolean;
  showGrid?: boolean;
}

export function AnimatedBackground({
  intensity = "low",
  showParticles = true,
  showGrid = false,
}: AnimatedBackgroundProps = {}) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const mousePositionRef = useRef({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>();

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const springConfig = { damping: 60, stiffness: 80 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  // Initialize particles - Reduced count for performance but still visible
  useEffect(() => {
    const particleCount = intensity === "high" ? 12 : intensity === "medium" ? 8 : 5;
    const newParticles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
      });
    }

    setParticles(newParticles);
  }, [intensity]);

  // Animate particles with throttled requestAnimationFrame
  useEffect(() => {
    if (!showParticles) return;
    
    let lastTime = 0;
    const throttleMs = 50; // Throttle to ~20fps for smoother animation
    
    const animate = (currentTime: number) => {
      if (currentTime - lastTime >= throttleMs) {
        setParticles((prev) =>
          prev.map((particle) => ({
            ...particle,
            x: (particle.x + particle.speedX + 100) % 100,
            y: (particle.y + particle.speedY + 100) % 100,
          }))
        );
        lastTime = currentTime;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [showParticles]);

  // Mouse tracking with heavy throttling for performance
  useEffect(() => {
    let ticking = false;
    let lastTime = 0;
    const throttleMs = 50; // Update max 20 times per second for smoother feel
    
    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastTime < throttleMs) return;
      
      if (!ticking && containerRef.current) {
        requestAnimationFrame(() => {
          const rect = containerRef.current!.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;

          mouseX.set(x);
          mouseY.set(y);
          mousePositionRef.current = { x, y };
          ticking = false;
          lastTime = now;
        });
        ticking = true;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      {/* Animated Gradient Background - Slower animation for performance */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.12) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.12) 0%, transparent 50%)",
            "radial-gradient(circle at 50% 20%, rgba(59, 130, 246, 0.12) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.12) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Mouse-following gradient - Optimized with lighter opacity */}
      <motion.div
        className="absolute inset-0 opacity-15 will-change-transform"
        style={{
          background: `radial-gradient(circle 400px at ${mouseXSpring}% ${mouseYSpring}%, rgba(59, 130, 246, 0.12) 0%, transparent 50%)`,
          transform: "translateZ(0)",
        }}
      />

      {/* Floating Particles - Optimized */}
      {showParticles && particles.map((particle) => {
        return (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-primary/15 blur-sm will-change-transform"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              transform: "translateZ(0)", // GPU acceleration
            }}
            animate={{
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Animated Grid Pattern */}
      {showGrid && (
      <motion.div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "50px 50px"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      )}

      {/* Floating Orbs - Animated but slower for performance */}
      {[...Array(2)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl opacity-12 will-change-transform"
          style={{
            width: `${200 + i * 100}px`,
            height: `${200 + i * 100}px`,
            background: i === 0
              ? "radial-gradient(circle, rgba(59, 130, 246, 0.25), transparent)"
              : "radial-gradient(circle, rgba(139, 92, 246, 0.25), transparent)",
            transform: "translateZ(0)",
          }}
          animate={{
            x: [
              `${20 + i * 20}%`,
              `${70 - i * 20}%`,
              `${20 + i * 20}%`,
            ],
            y: [
              `${30 + i * 10}%`,
              `${60 - i * 10}%`,
              `${30 + i * 10}%`,
            ],
          }}
          transition={{
            duration: 25 + i * 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Mouse Cursor Effect - Lighter for performance */}
      <motion.div
        className="absolute w-48 h-48 rounded-full blur-3xl opacity-[0.06] pointer-events-none will-change-transform"
        style={{
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.3), transparent 70%)",
          x: mouseXSpring,
          y: mouseYSpring,
          left: "-96px",
          top: "-96px",
          transform: "translateZ(0)",
        }}
      />
    </div>
  );
}

