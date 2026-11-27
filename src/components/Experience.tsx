"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  const { experiences } = portfolioData;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section id="experience" className="py-24 bg-zinc-50 border-t border-b border-zinc-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-mono tracking-widest uppercase text-zinc-400">
              03 // HISTORY
            </span>
            <div className="h-px bg-zinc-200 flex-grow" />
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight text-black">
            Work Experience
          </h3>
        </div>

        {/* Timeline Wrapper */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central path line */}
          <div className="absolute left-4 md:left-[13rem] top-0 bottom-0 w-[1px] bg-zinc-200" />

          {/* Timeline Items */}
          <motion.div
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {experiences.map((exp, index) => {

              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative grid grid-cols-1 md:grid-cols-[12rem_minmax(0,1fr)] items-start"
                >
                  {/* Timeline Dot Node */}
                  <div className="absolute left-4 md:left-[13rem] w-4 h-4 bg-white border-2 border-black rounded-full -translate-x-1/2 top-6 z-10" />

                  {/* Left (Date / Placeholder for alignment) */}
                  <div className="hidden md:flex min-w-0 pr-4 items-start justify-end pt-6">
                    <div className="text-sm font-mono text-zinc-500 space-y-2 text-right">
                      <div className="text-zinc-700 font-semibold">{exp.duration}</div>
                      <div>{exp.location}</div>
                    </div>
                  </div>

                  {/* Right (Content Block) */}
                  <div className="min-w-0 pl-12 md:pl-8">
                    <motion.div
                      className="bg-white border border-zinc-200/80 p-5 sm:p-8 rounded-2xl shadow-sm hover:border-black/25 transition-all duration-300 relative"
                      whileHover={{ y: -4 }}
                    >
                      {/* Meta Section — visible on mobile only; desktop shows it on the opposing timeline side */}
                      <div className="md:hidden flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-semibold text-zinc-500 font-mono mb-4">
                        <span className="flex items-center gap-1.5 bg-zinc-100 px-2.5 py-1 rounded-md text-zinc-800">
                          <Calendar size={12} />
                          {exp.duration}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin size={12} />
                          {exp.location}
                        </span>
                      </div>

                      {/* Role & Company */}
                      <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-black">
                        {exp.role}
                      </h4>
                      <p className="text-base sm:text-lg font-semibold text-zinc-800 mb-4 font-mono">
                        {exp.company}
                      </p>

                      {/* Description */}
                      <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                        {exp.description}
                      </p>

                      {/* Accomplishments Bullets */}
                      <ul className="space-y-2 mb-6" aria-label="Key Accomplishments">
                        {exp.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-zinc-600 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-black mt-1.5 flex-shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technology Tag Capsules */}
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="bg-zinc-50 border border-zinc-200 text-zinc-700 text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
