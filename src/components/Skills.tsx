"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import * as Icons from "./icons";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
  const { skillCategories } = portfolioData;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section id="skills" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-mono tracking-widest uppercase text-zinc-400">
              02 // CAPABILITIES
            </span>
            <div className="h-px bg-zinc-200 flex-grow" />
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight text-black">
            Technical Arsenal
          </h3>
        </div>

        {/* Categories Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              variants={itemVariants}
              className="bg-zinc-50 border border-zinc-100 p-8 rounded-2xl flex flex-col space-y-6 hover:border-black/10 transition-colors duration-300"
            >
              <h4 className="text-xl font-bold tracking-tight text-black font-mono border-b border-zinc-200 pb-3">
                {category.categoryName}
              </h4>
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => {
                  const IconComponent = skill.icon ? (Icons as any)[skill.icon] : null;
                  return (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center text-sm font-semibold">
                        <div className="flex items-center gap-2">
                          {IconComponent && <IconComponent size={16} className="text-black shrink-0" />}
                          <span className="text-zinc-800">{skill.name}</span>
                        </div>
                        {skill.level && (
                          <span className="text-zinc-500 font-mono text-xs">{skill.level}%</span>
                        )}
                      </div>
                      {skill.level && (
                        <div 
                          className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden"
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${skill.name} proficiency`}
                        >
                          <motion.div
                            className="h-full bg-black rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
