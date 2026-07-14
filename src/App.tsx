/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowUp, Code, Github, Linkedin, Mail, Heart, Globe, Terminal } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { PROFILE } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Toggle back to top button
      setShowScrollTop(window.scrollY > 500);

      // Track active section as we scroll
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200; // offset for sticky nav

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial calculation
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="app-root-container" className="bg-[#0b0f19] text-gray-200 min-h-screen relative font-sans antialiased overflow-x-hidden">
      
      {/* Sticky Header Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Contents Scrolling Sections */}
      <main id="portfolio-main-scroller">
        {/* Hero Area */}
        <div id="home-section-anchor">
          <Hero />
        </div>

        {/* About Narrative */}
        <div id="about-section-anchor">
          <About />
        </div>

        {/* Skills Matrix */}
        <div id="skills-section-anchor">
          <Skills />
        </div>

        {/* Projects Grid & Modal Details */}
        <div id="projects-section-anchor">
          <Projects />
        </div>

        {/* Experience Timeline */}
        <div id="experience-section-anchor">
          <Experience />
        </div>

        {/* Contact Inquiry Form */}
        <div id="contact-section-anchor">
          <Contact />
        </div>
      </main>

      {/* Footer Area */}
      <footer id="portfolio-footer" className="bg-[#070b13] border-t border-slate-800/80 py-12 relative z-10">
        <div id="footer-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div id="footer-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-slate-800/50 pb-8 mb-8 text-center md:text-left">
            
            {/* Column 1: Logo Brand */}
            <div id="footer-logo-col" className="space-y-3">
              <a href="#home" className="font-display font-bold text-lg tracking-tight text-white flex items-center justify-center md:justify-start gap-2">
                <span>{PROFILE.name}</span>
                <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
              </a>
              <p className="font-sans text-xs text-slate-400">
                Crafting robust modern full-stack systems and smart generative AI integrations.
              </p>
            </div>

            {/* Column 2: Quick anchor jumps */}
            <div id="footer-links-col" className="flex flex-wrap justify-center gap-6 text-xs text-slate-400 font-mono">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#experience" className="hover:text-white transition-colors">Experience</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>

            {/* Column 3: Contact quick connects */}
            <div id="footer-social-col" className="flex justify-center md:justify-end space-x-4 text-slate-400">
              <a
                id="footer-github"
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors p-2 bg-slate-900 border border-slate-800 rounded-lg"
                title="GitHub"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
              <a
                id="footer-linkedin"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors p-2 bg-slate-900 border border-slate-800 rounded-lg"
                title="LinkedIn"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a
                id="footer-mail"
                href={`mailto:${PROFILE.email}`}
                className="hover:text-white transition-colors p-2 bg-slate-900 border border-slate-800 rounded-lg"
                title="Email Direct"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>

          </div>

          {/* Copyright, standard design tag and UTC snapshot */}
          <div id="footer-info-row" className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-450 text-[11px] text-gray-400">
            <p id="footer-copyright">
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </p>
            
            <p id="footer-build-signature" className="flex items-center gap-1.5 font-mono">
              <Code className="h-3 w-3 text-cyan-400" />
              <span>Developed with</span>
              <Heart className="h-3 w-3 text-red-500 fill-red-500" />
              <span>and TypeScript</span>
            </p>
          </div>

        </div>
      </footer>

      {/* Floating Scroll To Top button */}
      <button
        id="scroll-to-top-button"
        onClick={handleScrollToTop}
        type="button"
        className={`fixed bottom-6 right-6 z-40 p-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer border border-blue-400/20 ${
          showScrollTop ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-4 invisible'
        }`}
        title="Scroll to Top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>

    </div>
  );
}

