"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState, memo } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  splitBy?: "word" | "letter";
}

export const AnimatedText = memo(function AnimatedText({
  text,
  className = "",
  delay = 0,
  stagger = 0.05,
  splitBy = "word",
}: AnimatedTextProps) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const words = splitBy === "word" ? text.split(" ") : text.split("");

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            duration: 0.5,
            delay: delay + index * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
          {splitBy === "word" && index < words.length - 1 && "\u00A0"}
        </motion.span>
      ))}
    </span>
  );
});

