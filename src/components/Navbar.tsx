/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-white/10 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div id="nav-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="nav-row" className="flex items-center justify-between h-12">
          {/* Logo Brand */}
          <div id="nav-brand-container" className="flex-shrink-0">
            <a
              id="nav-logo-link"
              href="#home"
              className="font-display font-black text-lg sm:text-xl uppercase tracking-tighter text-white flex items-center gap-2 hover:opacity-95 transition-opacity"
            >
              <span id="nav-logo-name">{PROFILE.name}</span>
              <span id="nav-logo-dot" className="h-1.5 w-1.5 bg-white animate-pulse"></span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div id="nav-desktop-links-container" className="hidden md:block">
            <div id="nav-desktop-links-list" className="flex space-x-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    id={`nav-link-${link.name.toLowerCase()}`}
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-none font-sans text-xs uppercase tracking-widest font-bold transition-all border-b ${
                      isActive
                        ? 'text-white border-white'
                        : 'text-zinc-500 hover:text-white border-transparent hover:border-white/10'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Social Icons & Contact Link */}
          <div id="nav-social-container" className="hidden md:flex items-center space-x-4">
            <a
              id="nav-social-github"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors p-1.5 rounded-none hover:bg-white/5"
              title="GitHub Profile"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              id="nav-social-linkedin"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors p-1.5 rounded-none hover:bg-white/5"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              id="nav-social-email"
              href={`mailto:${PROFILE.email}`}
              className="text-zinc-500 hover:text-white transition-colors p-1.5 rounded-none hover:bg-white/5"
              title="Send Email"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
            <a
              id="nav-action-cta"
              href="#contact"
              className="ml-2 px-4 py-2 bg-white text-black font-sans text-[10px] uppercase tracking-widest font-black rounded-none hover:bg-zinc-200 transition-all active:scale-95"
            >
              Connect
            </a>
          </div>

          {/* Mobile menu button */}
          <div id="nav-mobile-button-container" className="md:hidden flex items-center gap-2">
            <a
              id="nav-mobile-cta"
              href="#contact"
              className="px-3 py-1.5 bg-white text-black font-sans text-[10px] font-black uppercase tracking-widest rounded-none"
            >
              Connect
            </a>
            <button
              id="nav-hamburger-button"
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-none text-zinc-500 hover:text-white hover:bg-white/5 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 border-b border-white/10 bg-black shadow-xl' : 'max-h-0'
        }`}
      >
        <div id="mobile-menu-links" className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-left">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                id={`nav-mobile-link-${link.name.toLowerCase()}`}
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className={`block px-3 py-2.5 font-sans text-xs uppercase tracking-widest font-bold transition-colors ${
                  isActive
                    ? 'text-white bg-zinc-950 border-l border-white font-black'
                    : 'text-zinc-500 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>
        <div id="mobile-menu-socials" className="pt-2 pb-4 border-t border-white/10 flex justify-center space-x-6">
          <a
            id="nav-mobile-github"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-white p-2"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            id="nav-mobile-linkedin"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-white p-2"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            id="nav-mobile-email"
            href={`mailto:${PROFILE.email}`}
            className="text-zinc-500 hover:text-white p-2"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </nav>
  );
}
