"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [animationData, setAnimationData] = useState<object | null>(null);
  const [error, setError] = useState(false);
  const [showFallback, setShowFallback] = useState(true);

  useEffect(() => {
    // Load the Ripple loading animation from LottieFiles
    // Animation: https://lottiefiles.com/free-animation/ripple-loading-animation-FDPWc85Xcn
    
    // Try multiple URL formats for the animation
    const animationUrls = [
      `https://lottie.host/embed/${encodeURIComponent("FDPWc85Xcn")}.json`,
      `https://assets5.lottiefiles.com/packages/lf20_FDPWc85Xcn.json`,
      `https://lottie.host/embed/FDPWc85Xcn/FDPWc85Xcn.json`,
      // Alternative working loading animation as fallback
      `https://assets5.lottiefiles.com/packages/lf20_jcikwtux.json`,
    ];

    let currentIndex = 0;
    let timeoutId: NodeJS.Timeout;

    const tryLoadAnimation = (index: number) => {
      if (index >= animationUrls.length) {
        console.error("All animation URLs failed");
        setError(true);
        setShowFallback(true);
        return;
      }

      // Set a timeout to show fallback if loading takes too long
      timeoutId = setTimeout(() => {
        if (!animationData) {
          setShowFallback(true);
        }
      }, 500);

      fetch(animationUrls[index], {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          return res.json();
        })
        .then((data) => {
          clearTimeout(timeoutId);
          // Validate that it's a Lottie animation
          if (data && (data.v || data.fr || data.op)) {
            setAnimationData(data);
            setError(false);
            setShowFallback(false);
          } else {
            throw new Error("Invalid animation data");
          }
        })
        .catch((err) => {
          clearTimeout(timeoutId);
          console.warn(`Animation URL ${index + 1} failed:`, err);
          // Try next URL
          tryLoadAnimation(index + 1);
        });
    };

    tryLoadAnimation(0);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => {
      clearTimeout(timer);
      clearTimeout(timeoutId);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, delay: 2 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
      >
        {/* Subtle Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-accent/5" />

        {/* Lottie Animation Container - Ripple Loading Animation */}
        <div className="relative z-10 flex flex-col items-center justify-center gap-6">
          {animationData && !error && !showFallback ? (
            <div className="w-72 h-72 md:w-96 md:h-96">
              <Lottie
                animationData={animationData}
                loop={true}
                autoplay={true}
                style={{ width: "100%", height: "100%" }}
              />
            </div>
          ) : (
            // Fallback loading animation - Ripple effect using CSS
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-32 h-32 flex items-center justify-center">
                {/* Ripple circles */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute border-2 border-primary rounded-full"
                    style={{
                      width: `${40 + i * 30}px`,
                      height: `${40 + i * 30}px`,
                    }}
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.8, 0, 0.8],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeOut",
                    }}
                  />
                ))}
                {/* Center dot */}
                <motion.div
                  className="w-4 h-4 bg-primary rounded-full"
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
              <motion.p
                className="text-foreground/60 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Loading...
              </motion.p>
            </div>
          )}

          {/* Optional Loading Text */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-foreground/40 text-xs uppercase tracking-wider">
              Loading Experience
            </p>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
