"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const { name, role, tagline, avatarUrl, resumeUrl } = portfolioData.personalInfo;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 18 },
    },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, rotate: -2 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 60, damping: 15, delay: 0.4 },
    },
  };

  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = (targetElement as HTMLElement).offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 bg-white overflow-hidden"
    >
      {/* Editorial grid lines background for a premium design layout */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0">
        <div className="absolute left-[10%] top-0 bottom-0 w-px bg-black" />
        <div className="absolute left-[30%] top-0 bottom-0 w-px bg-black" />
        <div className="absolute left-[50%] top-0 bottom-0 w-px bg-black" />
        <div className="absolute left-[70%] top-0 bottom-0 w-px bg-black" />
        <div className="absolute left-[90%] top-0 bottom-0 w-px bg-black" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Text & Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Status Pill */}
          <motion.div variants={itemVariants} className="self-start">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/10 bg-zinc-50 text-[10px] font-mono tracking-widest uppercase text-black font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for Freelance & Contract
            </span>
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <motion.p
              variants={itemVariants}
              className="text-sm font-mono tracking-wider uppercase text-zinc-500"
            >
              Hi there, I am
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-black leading-none"
            >
              {name}
            </motion.h1>
            <motion.h2
              variants={itemVariants}
              className="text-2xl md:text-3xl font-medium text-zinc-800 tracking-tight"
            >
              {role}
            </motion.h2>
          </div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-zinc-600 text-lg md:text-xl max-w-xl font-normal leading-relaxed"
          >
            {tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <a
              href="#projects"
              onClick={(e) => handleCTAClick(e, "#projects")}
              className="group bg-black text-white hover:bg-zinc-900 px-8 py-4 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              View My Work
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href={resumeUrl}
              className="group border border-black text-black hover:bg-black hover:text-white px-8 py-4 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all duration-300"
            >
              <FileText size={16} />
              Read Resume
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Creative Portrait Framing */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            className="relative w-[280px] h-[350px] sm:w-[350px] sm:h-[430px]"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Background Graphic Shadow Frame */}
            <div className="absolute inset-0 border border-black translate-x-4 translate-y-4 rounded-2xl z-0 transition-transform duration-300 hover:translate-x-2 hover:translate-y-2" />

            {/* Inner Content Container */}
            <div className="absolute inset-0 bg-zinc-100 border border-black rounded-2xl overflow-hidden z-10 shadow-sm flex items-center justify-center group">
              {/* Profile Image */}
              <Image
                src={avatarUrl}
                alt={name}
                fill
                priority
                sizes="(max-w-768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale hover:grayscale-0"
              />

              {/* Decorative Corner Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute top-4 left-4 font-mono text-[10px] text-black bg-white/80 px-2 py-0.5 rounded border border-black/10 backdrop-blur-sm z-20">
                BCD // 10.6765° N
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
