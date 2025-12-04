"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Code,
  Palette,
  Smartphone,
  Zap,
  Database,
  Cloud,
} from "lucide-react";
import { useRef, useState } from "react";

const skills = [
  {
    category: "Frontend",
    icon: Code,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    category: "Design",
    icon: Palette,
    items: ["UI/UX Design", "Figma", "Prototyping", "Design Systems"],
    color: "from-purple-500 to-pink-500",
  },
  {
    category: "Mobile",
    icon: Smartphone,
    items: ["React Native", "iOS", "Android", "PWA"],
    color: "from-green-500 to-emerald-500",
  },
  {
    category: "Performance",
    icon: Zap,
    items: ["Optimization", "Lighthouse", "Core Web Vitals", "PWA"],
    color: "from-yellow-500 to-orange-500",
  },
  {
    category: "Backend",
    icon: Database,
    items: ["Node.js", "PostgreSQL", "MongoDB", "REST APIs"],
    color: "from-indigo-500 to-purple-500",
  },
  {
    category: "DevOps",
    icon: Cloud,
    items: ["Vercel", "Docker", "CI/CD", "GitHub Actions"],
    color: "from-sky-500 to-blue-500",
  },
];

function SkillCard({
  skill,
  index,
}: {
  skill: (typeof skills)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Reduced spring stiffness for better performance
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 80 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 80 });

  // Reduced rotation angles for smoother performance
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-3deg", "3deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const Icon = skill.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="h-full"
    >
      <div className="relative h-full p-6 bg-gradient-to-br from-background to-foreground/5 rounded-2xl border border-foreground/10 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 backdrop-blur-sm overflow-hidden group">
        {/* Gradient Background on Hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-10`}
        />

        {/* Icon */}
        <motion.div
          animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 flex items-center mb-6"
        >
          <div className={`p-4 bg-gradient-to-br ${skill.color} rounded-xl shadow-lg`}>
            <Icon className="text-white" size={28} />
          </div>
          <h3 className="text-xl font-bold ml-4 text-foreground group-hover:text-primary transition-colors">
            {skill.category}
          </h3>
        </motion.div>

        {/* Skills List */}
        <ul className="relative z-10 space-y-3">
          {skill.items.map((item, itemIndex) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + itemIndex * 0.05 }}
              className="text-foreground/80 flex items-center group/item"
            >
              <motion.span
                animate={isHovered ? { x: 4 } : { x: 0 }}
                transition={{ duration: 0.2, delay: itemIndex * 0.05 }}
                className="text-primary mr-3 text-lg"
              >
                ▹
              </motion.span>
              <span className="group-hover/item:text-primary transition-colors">
                {item}
              </span>
            </motion.li>
          ))}
        </ul>

        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{
            background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)",
          }}
          animate={{
            x: isHovered ? ["-100%", "200%"] : "-100%",
          }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block text-sm text-primary font-medium mb-4 uppercase tracking-wider"
          >
            Expertise
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Skills & Technologies
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Technologies and tools I work with to build exceptional digital experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill.category} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

