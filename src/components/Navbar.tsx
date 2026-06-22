"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Github, Linkedin, Twitter, Facebook, Telegram, Discord } from "./icons";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isScrolling = useRef(false);

  // Monitor scroll for header background opacity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Monitor scroll for active section highlight
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Trigger when section occupies the sweet spot of viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      if (isScrolling.current) return; // Skip observer changes while programmatic scrolling is in progress
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach((link) => {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Block body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    const targetSection = href.substring(1);
    setActiveSection(targetSection); // Immediately select target tab
    isScrolling.current = true; // Lock observer updates

    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = (targetElement as HTMLElement).offsetTop - 116; // Align with scroll-padding-top
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });

      // Unlock observer after smooth scroll completes (800ms)
      setTimeout(() => {
        isScrolling.current = false;
      }, 800);
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 bg-transparent transition-all duration-300 ${
        isScrolled ? "py-3" : "py-5"
      }`}>
        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Name */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, "#hero")}
            className="text-lg md:text-xl font-extrabold tracking-wider flex items-center gap-0.5 transition-opacity hover:opacity-90 font-mono"
            aria-label="Back to top"
          >
            <span className="text-black">ZANDRIX</span>
            <span className="text-amber-600">.DEV</span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center bg-white/60 border border-zinc-200/40 rounded-full p-1 shadow-sm backdrop-blur-md" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-colors duration-300 z-10 ${
                    isActive ? "text-white" : "text-zinc-500 hover:text-black"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-black rounded-full -z-10 shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Socials / Action Button */}
          <div className="hidden md:flex items-center space-x-4">
            {portfolioData.personalInfo.socials.github && (
              <a
                href={portfolioData.personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-black transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
            )}
            {portfolioData.personalInfo.socials.linkedin && (
              <a
                href={portfolioData.personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-black transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
            )}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="bg-black text-white hover:bg-zinc-800 px-4.5 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase transition-all duration-300 shadow-sm"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-black hover:bg-zinc-150 rounded-full transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-28 px-8 pb-12 flex flex-col justify-between md:hidden border-b border-zinc-200"
          >
            <nav className="flex flex-col space-y-6 text-left" aria-label="Mobile Navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`text-3xl font-bold tracking-tight transition-colors ${
                      isActive ? "text-black translate-x-2" : "text-zinc-400"
                    } hover:text-black transform transition-transform`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            <div className="flex flex-col space-y-6">
              <div className="h-px bg-zinc-200 w-full" />
              <div className="flex items-center space-x-6">
                {portfolioData.personalInfo.socials.github && (
                  <a
                    href={portfolioData.personalInfo.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-500 hover:text-black transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <Github size={24} />
                  </a>
                )}
                {portfolioData.personalInfo.socials.linkedin && (
                  <a
                    href={portfolioData.personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-500 hover:text-black transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin size={24} />
                  </a>
                )}
                {portfolioData.personalInfo.socials.twitter && (
                  <a
                    href={portfolioData.personalInfo.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-500 hover:text-black transition-colors"
                    aria-label="Twitter Profile"
                  >
                    <Twitter size={24} />
                  </a>
                )}
                {portfolioData.personalInfo.socials.facebook && (
                  <a
                    href={portfolioData.personalInfo.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-500 hover:text-black transition-colors"
                    aria-label="Facebook Profile"
                  >
                    <Facebook size={24} />
                  </a>
                )}
              </div>
              <p className="text-xs text-zinc-500 font-mono">
                {portfolioData.personalInfo.socials.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Left Social Bar (Desktop Only) */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-4 bg-transparent select-none">
        <div className="w-1.5 h-1.5 rounded-full bg-black shadow-[0_0_8px_rgba(0,0,0,0.25)] animate-pulse" />
        {portfolioData.personalInfo.socials.github && (
          <a href={portfolioData.personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="group relative flex items-center justify-center w-7 h-7 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 hover:scale-125 transition-all duration-200">
            <Github size={14} />
            <span className="absolute left-8 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-black text-white text-[9px] font-mono tracking-wider rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">GitHub</span>
          </a>
        )}
        {portfolioData.personalInfo.socials.linkedin && (
          <a href={portfolioData.personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="group relative flex items-center justify-center w-7 h-7 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 hover:scale-125 transition-all duration-200">
            <Linkedin size={14} />
            <span className="absolute left-8 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-black text-white text-[9px] font-mono tracking-wider rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">LinkedIn</span>
          </a>
        )}
        {portfolioData.personalInfo.socials.facebook && (
          <a href={portfolioData.personalInfo.socials.facebook} target="_blank" rel="noopener noreferrer" className="group relative flex items-center justify-center w-7 h-7 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 hover:scale-125 transition-all duration-200">
            <Facebook size={14} />
            <span className="absolute left-8 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-black text-white text-[9px] font-mono tracking-wider rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">Facebook</span>
          </a>
        )}
        {portfolioData.personalInfo.socials.telegram && (
          <a href={portfolioData.personalInfo.socials.telegram} target="_blank" rel="noopener noreferrer" className="group relative flex items-center justify-center w-7 h-7 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 hover:scale-125 transition-all duration-200">
            <Telegram size={14} className="stroke-current" />
            <span className="absolute left-8 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-black text-white text-[9px] font-mono tracking-wider rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">Telegram</span>
          </a>
        )}
        {portfolioData.personalInfo.socials.discord && (
          <a href={portfolioData.personalInfo.socials.discord} target="_blank" rel="noopener noreferrer" className="group relative flex items-center justify-center w-7 h-7 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 hover:scale-125 transition-all duration-200">
            <Discord size={14} className="fill-current" />
            <span className="absolute left-8 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-black text-white text-[9px] font-mono tracking-wider rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">Discord</span>
          </a>
        )}
        <div className="w-px h-6 bg-zinc-200" />
        <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-zinc-300 hover:text-black -rotate-90 whitespace-nowrap mt-2 transition-colors duration-200 cursor-default">SOCIAL</span>
      </div>
    </>
  );
}
