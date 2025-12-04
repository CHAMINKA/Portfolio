"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

interface LottieLoaderProps {
  animationUrl?: string;
  animationData?: object;
  duration?: number;
}

export function LottieLoader({
  animationUrl,
  animationData,
  duration = 2000,
}: LottieLoaderProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [animationDataState, setAnimationDataState] = useState<object | null>(
    animationData || null
  );

  // Fetch animation if URL is provided
  useEffect(() => {
    if (animationUrl && !animationData) {
      fetch(animationUrl)
        .then((res) => res.json())
        .then((data) => {
          setAnimationDataState(data);
        })
        .catch((err) => {
          console.error("Failed to load Lottie animation:", err);
        });
    }
  }, [animationUrl, animationData]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  if (!isLoading) return null;

  if (!animationDataState && !animationUrl) {
    // Fallback to default animation if no data provided
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: duration / 1000 - 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-foreground/60">Loading...</p>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, delay: duration / 1000 - 0.5 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
      >
        <div className="relative w-64 h-64 md:w-80 md:h-80">
          {animationDataState && (
            <Lottie
              animationData={animationDataState}
              loop={true}
              autoplay={true}
              style={{ width: "100%", height: "100%" }}
            />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}




