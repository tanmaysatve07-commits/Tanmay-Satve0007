/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowRight, Code, Sparkles, Terminal, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data';

export default function Hero() {
  const roles = [
    'Full Stack Developer',
    'AI Integration Specialist',
    'Custom Systems Architect',
    'TypeScript Enthusiast'
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[currentRoleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setTypedText(currentFullText.slice(0, typedText.length + 1));
        setTypingSpeed(100);

        if (typedText === currentFullText) {
          // Finished typing, wait before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setTypedText(currentFullText.slice(0, typedText.length - 1));
        setTypingSpeed(40);

        if (typedText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(500); // pause before typing next
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentRoleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#050505]"
    >
      {/* Background Graphic with Overlay */}
      <div id="hero-background-wrapper" className="absolute inset-0 z-0">
        <img
          id="hero-bg-img"
          src="/src/assets/images/hero_background_1784043230519.jpg"
          alt="Abstract tech cyber grid"
          className="w-full h-full object-cover opacity-10 grayscale"
          referrerPolicy="no-referrer"
        />
        <div id="hero-gradient-overlay" className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-[#050505]" />
      </div>

      {/* Grid Lines inspired by the Design */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-px h-full bg-white/[0.03]" />
        <div className="w-px h-full bg-white/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-white/[0.03] hidden md:block" />
        <div className="w-px h-full bg-white/[0.03]" />
      </div>

      {/* Hero Content Container */}
      <div id="hero-content-container" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center lg:text-left py-12 md:py-20">
        <div id="hero-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text content (Left on desktop) */}
          <div id="hero-text-block" className="lg:col-span-8 flex flex-col items-center lg:items-start space-y-8">
            
            {/* Tag badge */}
            <motion.div
              id="hero-tag-badge"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-400 font-mono text-xs uppercase tracking-widest"
            >
              <Sparkles className="h-3.5 w-3.5 text-yellow-500 animate-pulse" />
              <span>Available for Freelance & Contracts / 2026</span>
            </motion.div>

            {/* Main Title inspired by the Massive Bold style */}
            <div id="hero-title-container" className="space-y-0 w-full select-none text-left">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display font-black text-5xl sm:text-7xl md:text-8xl leading-none tracking-tighter text-white uppercase block"
              >
                CRAFTING
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-wrap items-center gap-x-4 sm:gap-x-8 leading-none"
              >
                <span className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tighter text-white uppercase">
                  INTELLIGENT
                </span>
                <span className="serif-italic text-3xl sm:text-5xl md:text-6xl lowercase text-zinc-400 font-normal">
                  interfaces
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="font-display font-black text-5xl sm:text-7xl md:text-8xl leading-none tracking-tighter outline-text uppercase block"
              >
                SYSTEMS
              </motion.div>
            </div>

            {/* Interactive Role badge */}
            <motion.div
              id="hero-role-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-3 border-l-2 border-zinc-500 pl-4 py-1 self-start"
            >
              <p className="font-mono text-sm sm:text-base text-zinc-300 flex items-center gap-2">
                <Terminal className="h-4.5 w-4.5 text-zinc-400" />
                <span className="text-zinc-200">{typedText}</span>
                <span className="w-1.5 h-4 bg-zinc-350 animate-pulse">|</span>
              </p>
            </motion.div>

            {/* Tagline */}
            <motion.p
              id="hero-tagline-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="font-sans text-sm sm:text-base md:text-lg text-zinc-400 max-w-xl leading-relaxed text-left"
            >
              {PROFILE.tagline}
            </motion.p>

            {/* Call to Actions */}
            <motion.div
              id="hero-ctas-container"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a
                id="hero-cta-projects"
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black hover:bg-zinc-200 font-sans text-sm font-bold uppercase tracking-wider transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                Selected Work
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                id="hero-cta-contact"
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent hover:bg-white/5 text-white font-sans text-sm font-bold uppercase tracking-wider border border-white/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                Contact
              </a>
            </motion.div>

          </div>

          {/* Avatar Image Block (Right on desktop) */}
          <div id="hero-image-block" className="lg:col-span-4 flex justify-center items-center">
            <motion.div
              id="hero-avatar-wrapper"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 80, delay: 0.4 }}
              className="relative w-64 h-64 sm:w-72 sm:h-72"
            >
              {/* Monochromatic Border Ring */}
              <div id="avatar-glow-ring" className="absolute inset-0 bg-gradient-to-tr from-white/10 via-white/30 to-white/5 p-[1px]" />
              
              {/* Inside card clip */}
              <div id="avatar-inner-ring" className="absolute inset-[3px] bg-[#050505] p-2 flex items-center justify-center">
                <img
                  id="avatar-image-asset"
                  src="/src/assets/images/developer_avatar_1784043216844.jpg"
                  alt="Tanmay Satve Avatar"
                  className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Mini Tech Badges */}
              <motion.div
                id="floating-badge-code"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -top-3 -right-3 bg-zinc-900 border border-white/10 p-2 rounded-lg shadow-xl flex items-center justify-center"
              >
                <Code className="h-4 w-4 text-white" />
              </motion.div>

              <motion.div
                id="floating-badge-ai"
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-3 -left-3 bg-zinc-900 border border-white/10 p-2 rounded-lg shadow-xl flex items-center justify-center"
              >
                <Cpu className="h-4 w-4 text-white" />
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
