"use client";

import { motion } from "framer-motion";
// Removed useScroll and useTransform for performance
// import { useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
// Removed 3D imports for performance - can be re-enabled if needed
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls, Sphere } from "@react-three/drei";
import { useRef } from "react";
import { AnimatedText } from "./AnimatedText";
import { AnimatedBackground } from "./AnimatedBackground";

// Removed AnimatedSphere for performance
// function AnimatedSphere() {
//   return (
//     <Sphere args={[1, 32, 32]} position={[0, 0, 0]}>
//       <meshStandardMaterial
//         color="#3b82f6"
//         wireframe
//         opacity={0.2}
//         transparent
//       />
//     </Sphere>
//   );
// }

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  // Disabled scroll effects for better performance - can be re-enabled if needed
  // const { scrollYProgress } = useScroll({
  //   target: containerRef,
  //   offset: ["start start", "end start"],
  // });

  // const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  // const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Interactive Animated Background - Optimized with reduced particles */}
      <AnimatedBackground intensity="low" showParticles={true} showGrid={false} />

      {/* Optional 3D Background - Disabled for performance, can be re-enabled */}
      {/* <motion.div
        style={{ opacity, y }}
        className="absolute inset-0 opacity-10 pointer-events-none z-0"
      >
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <AnimatedSphere />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} />
        </Canvas>
      </motion.div> */}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Greeting */}
          <motion.div variants={itemVariants} className="mb-4">
            <AnimatedText
              text="Hi! I'm"
              className="text-2xl sm:text-3xl md:text-4xl text-foreground/60 font-light"
              delay={0.2}
              stagger={0.05}
            />
          </motion.div>

          {/* Main Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4"
          >
            <AnimatedText
              text="Chaminka Aththanayaka"
              className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient"
              delay={0.5}
              stagger={0.1}
            />
          </motion.h1>

          {/* Roles */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xl sm:text-2xl md:text-3xl font-medium">
              <AnimatedText
                text="Software & Web Developer"
                className="text-foreground/90"
                delay={0.8}
                stagger={0.05}
              />
              <span className="text-foreground/40 hidden sm:inline">•</span>
              <AnimatedText
                text="Project Manager"
                className="text-foreground/90"
                delay={1.1}
                stagger={0.05}
              />
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-foreground/70 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            <AnimatedText
              text="Building functional, user-focused digital solutions with Java, Kotlin, Laravel, and modern web technologies."
              delay={1.4}
              stagger={0.03}
            />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/projects"
              className="group relative inline-flex items-center px-8 py-4 bg-primary text-white rounded-full font-medium overflow-hidden transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary to-accent"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 flex items-center">
                View Projects
                <ArrowRight
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                  size={20}
                />
              </span>
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center px-8 py-4 border-2 border-foreground/20 text-foreground rounded-full font-medium hover:border-primary hover:text-primary transition-all backdrop-blur-sm bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Get in Touch
            </Link>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center px-6 py-4 text-foreground/70 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-full"
            >
              <Download className="mr-2" size={20} />
              Resume
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => {
            window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
          }}
        >
          <span className="text-xs text-foreground/50 uppercase tracking-wider mb-2">
            scroll down
          </span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="text-foreground/40" size={24} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

