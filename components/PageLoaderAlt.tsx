"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

// Alternative loading screen - Wave/Flow style
export function PageLoaderAlt() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 18 + 7;
      });
    }, 90);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2400);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, delay: 1.9 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-background overflow-hidden"
      >
        {/* Animated Wave Background */}
        <div className="absolute inset-0">
          <motion.svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1200 800"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M0,400 Q300,300 600,400 T1200,400 L1200,800 L0,800 Z"
              fill="rgba(59, 130, 246, 0.1)"
              animate={{
                d: [
                  "M0,400 Q300,300 600,400 T1200,400 L1200,800 L0,800 Z",
                  "M0,400 Q300,500 600,400 T1200,400 L1200,800 L0,800 Z",
                  "M0,400 Q300,300 600,400 T1200,400 L1200,800 L0,800 Z",
                ],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.path
              d="M0,400 Q300,500 600,400 T1200,400 L1200,800 L0,800 Z"
              fill="rgba(139, 92, 246, 0.08)"
              animate={{
                d: [
                  "M0,400 Q300,500 600,400 T1200,400 L1200,800 L0,800 Z",
                  "M0,400 Q300,300 600,400 T1200,400 L1200,800 L0,800 Z",
                  "M0,400 Q300,500 600,400 T1200,400 L1200,800 L0,800 Z",
                ],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            />
          </motion.svg>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-10">
          {/* Wave Loading Icon */}
          <div className="relative w-32 h-32">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-0 bg-primary rounded-full"
                style={{
                  width: "8px",
                  height: "40px",
                  left: `${i * 20}px`,
                  top: "50%",
                  transformOrigin: "center",
                }}
                animate={{
                  height: [20, 60, 20],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Text */}
          <motion.div
            className="text-center space-y-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Loading
            </h2>
            <p className="text-foreground/50 text-sm">Please wait...</p>
          </motion.div>

          {/* Progress */}
          <div className="w-64 space-y-2">
            <div className="h-0.5 bg-foreground/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="text-center text-foreground/40 text-xs">
              {Math.round(progress)}%
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

