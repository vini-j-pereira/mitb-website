// src/components/AnimatedSection.tsx
"use client";

import { motion, Variants } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function AnimatedSection({ children, className = '', delay = 0 }: AnimatedSectionProps) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, []);

  // Variantes com tipagem correta
  const variants: Variants = {
    hidden: {
      x: -100,
      opacity: 0
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "tween" as const,
        ease: "easeOut",
        duration: 0.6,
        delay: delay * 0.2
      }
    },
    exit: {
      x: 100,
      opacity: 0,
      transition: {
        type: "tween" as const,
        ease: "easeIn",
        duration: 0.4
      }
    }
  };

  return (
    <motion.section
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "exit"}
    >
      {children}
    </motion.section>
  );
}