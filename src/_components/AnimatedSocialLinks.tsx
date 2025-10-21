// src/components/AnimatedSocialLinks.tsx (Easing Customizado Corrigido)
"use client";

import { motion, Transition } from 'framer-motion';
import Link from 'next/link';
import { InstagramLogoIcon, GithubLogoIcon } from '@phosphor-icons/react/dist/ssr';
import { useState, useEffect } from 'react';

export default function AnimatedSocialLinks() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY <= 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Usando easing functions pré-definidas do Framer Motion
  const getTransition = (showing: boolean): Transition => ({
    type: "tween",
    ease: showing ? "easeOut" : "easeIn",
    duration: showing ? 0.6 : 0.4
  });

  if (!isMounted) {
    return (
      <div className="fixed top-8 right-8 flex items-center gap-4 z-50">
        {/* Render estático */}
      </div>
    );
  }

  return (
    <motion.div 
      className="fixed top-28 right-26 flex items-center gap-4 z-50"
      initial={{ x: 100, opacity: 0 }}
      animate={{ 
        x: isVisible ? 0 : 200,
        opacity: isVisible ? 1 : 0
      }}
      transition={getTransition(isVisible)}
    >
      <motion.div
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "tween", duration: 0.2 }}
      >
        <Link 
          className="bg-[#e5e8ca] rounded-lg p-2 hover:bg-[#4d4d4d] hover:text-[#e5e8ca] transition-colors duration-300 block shadow-lg" 
          href="https://www.instagram.com/mitb.chain/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <InstagramLogoIcon size={28} /> 
        </Link>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "tween", duration: 0.2 }}
      >
        <Link
          className="bg-[#e5e8ca] rounded-lg p-2 hover:bg-[#4d4d4d] hover:text-[#e5e8ca] transition-colors duration-300 block shadow-lg" 
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GithubLogoIcon size={28} />
        </Link>
      </motion.div>
    </motion.div>
  );
}