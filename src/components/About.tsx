"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function About() {
  const { bioFull, stats } = portfolioData.personalInfo;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section id="about" className="py-24 bg-zinc-50 border-t border-b border-zinc-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left Column: Heading & Editorial Biography */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-6">
              <motion.div variants={itemVariants} className="flex items-center gap-4">
                <span className="text-xs font-mono tracking-widest uppercase text-zinc-400">
                  01 // BACKGROUND
                </span>
                <div className="h-px bg-zinc-200 flex-grow" />
              </motion.div>

              <motion.h3
                variants={itemVariants}
                className="text-4xl md:text-5xl font-extrabold tracking-tight text-black"
              >
                Fusing visual interface design with software logic.
              </motion.h3>

              <motion.div
                variants={itemVariants}
                className="text-zinc-600 text-lg md:text-xl font-normal leading-relaxed space-y-6 pt-4"
              >
                <p>{bioFull}</p>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Stats + Quote */}
          <div className="lg:col-span-6 flex flex-col justify-center gap-4">
            {/* Stats Row */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 w-full"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="bg-white border border-zinc-200/80 p-6 rounded-2xl flex flex-col justify-between h-36 shadow-sm hover:border-black transition-all duration-300 group"
                  whileHover={{ y: -4 }}
                >
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black font-mono transition-transform duration-300 group-hover:scale-105 inline-block">
                    {stat.value}
                  </span>
                  <span className="text-xs font-semibold text-zinc-500 group-hover:text-black transition-colors duration-300 leading-snug">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Quote Block */}
            <motion.div
              variants={itemVariants}
              className="p-6 bg-zinc-100 border border-zinc-200 rounded-2xl flex items-start gap-4"
            >
              <span className="text-3xl text-zinc-400 font-serif leading-none">&ldquo;</span>
              <p className="text-sm italic text-zinc-600 leading-relaxed">
                Design is not just what it looks like and feels like. Design is how it works. I strive to align software architecture directly with premium visual interfaces.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
