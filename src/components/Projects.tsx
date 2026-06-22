"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Github } from "./icons";
import { portfolioData } from "@/data/portfolio";

export default function Projects() {
  const { projects } = portfolioData;
  const bigProjects = projects.slice(0, 2);
  const smallProjects = projects.slice(2, 5);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  // Handle keyboard arrow sliding and ESC close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProject) return;
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (e.key === "ArrowRight" && selectedProject.gallery && selectedProject.gallery.length > 1) {
        setActiveImageIndex((prev) => (prev + 1) % selectedProject.gallery!.length);
      } else if (e.key === "ArrowLeft" && selectedProject.gallery && selectedProject.gallery.length > 1) {
        setActiveImageIndex((prev) => (prev - 1 + selectedProject.gallery!.length) % selectedProject.gallery!.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 90, damping: 18 },
    },
  };

  return (
    <section id="projects" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-mono tracking-widest uppercase text-zinc-400">
              04 // PORTFOLIO
            </span>
            <div className="h-px bg-zinc-200 flex-grow" />
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight text-black">
            Selected Works
          </h3>
        </div>

        {/* Big Projects (Full-row Split Banners) */}
        <motion.div
          className="flex flex-col gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {bigProjects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col md:flex-row bg-white border border-zinc-200 rounded-3xl overflow-hidden hover:border-black transition-all duration-300 group shadow-sm hover:shadow-md cursor-pointer w-full md:h-[400px]"
              onClick={() => {
                setSelectedProject(project);
                setActiveImageIndex(0);
              }}
            >
              {/* Image Wrap (60% width on desktop) */}
              <div className={`relative w-full md:w-3/5 h-[240px] md:h-full overflow-hidden border-b md:border-b-0 md:border-r border-zinc-200 ${project.mobileApp ? "bg-zinc-900" : "bg-zinc-50"}`}>
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  sizes="(max-w-1024px) 100vw, 60vw"
                  className={`filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-out ${project.mobileApp ? "object-contain scale-90" : "object-cover scale-100 group-hover:scale-[1.02]"}`}
                />
                
                {/* View Gallery Badge on Hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                  <span className="bg-white text-black text-xs font-mono font-bold tracking-widest uppercase px-6 py-3 rounded-full border border-black shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    VIEW GALLERY
                  </span>
                </div>

                {/* Featured Badge */}
                <span className="absolute top-4 left-4 bg-black text-white text-[9px] font-bold font-mono tracking-widest uppercase px-3 py-1.5 rounded-full z-10">
                  FEATURED WORK
                </span>
              </div>

              {/* Project Details (40% width on desktop) */}
              <div className="p-8 md:p-10 flex-1 flex flex-col justify-between space-y-6 md:h-full overflow-hidden">
                <div className="space-y-4">
                  <h4 className="text-2xl md:text-3xl font-extrabold tracking-tight text-black group-hover:underline decoration-black decoration-2">
                    {project.title}
                  </h4>
                  <p className="text-zinc-600 text-sm leading-relaxed max-w-xl line-clamp-4 md:line-clamp-5">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-6 pt-2">
                  {/* Tech stack capsules */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-zinc-50 text-zinc-700 text-[10px] font-semibold font-mono tracking-wider px-3 py-1.5 rounded-full border border-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Divider line */}
                  <div className="h-px bg-zinc-100 w-full" />

                  {/* Actions Links */}
                  <div className="flex items-center gap-6" onClick={(e) => e.stopPropagation()}>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-500 hover:text-black font-semibold text-xs font-mono flex items-center gap-1.5 transition-colors group-link"
                        aria-label={`GitHub Repository for ${project.title}`}
                      >
                        <Github size={16} />
                        SOURCE_CODE
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-500 hover:text-black font-semibold text-xs font-mono flex items-center gap-1.5 transition-colors group-link"
                        aria-label={`Live Demo for ${project.title}`}
                      >
                        <ExternalLink size={16} />
                        LIVE_PREVIEW
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Small Projects (3-column grid) */}
        {smallProjects.length > 0 && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 lg:mt-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {smallProjects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex flex-col bg-white border border-zinc-200 rounded-3xl overflow-hidden hover:border-black transition-all duration-300 group shadow-sm hover:shadow-md cursor-pointer h-full"
                onClick={() => {
                  setSelectedProject(project);
                  setActiveImageIndex(0);
                }}
              >
                {/* Project Card Image Wrap */}
                <div className="relative aspect-[16/10] w-full bg-zinc-100 overflow-hidden border-b border-zinc-200">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(max-w-768px) 100vw, 33vw"
                    className="object-cover filter grayscale group-hover:grayscale-0 scale-100 group-hover:scale-[1.03] transition-all duration-700 ease-out"
                  />
                  
                  {/* View Gallery Badge on Hover */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                    <span className="bg-white text-black text-[10px] font-mono font-bold tracking-widest uppercase px-5 py-2.5 rounded-full border border-black shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      VIEW GALLERY
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h4 className="text-xl font-bold tracking-tight text-black group-hover:underline decoration-black decoration-2">
                      {project.title}
                    </h4>
                    <p className="text-zinc-500 text-xs leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    {/* Tech stack capsules */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="bg-zinc-50 text-zinc-600 text-[9px] font-semibold font-mono tracking-wider px-2.5 py-1 rounded-full border border-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="text-zinc-400 text-[8px] font-bold font-mono self-center">
                          +{project.techStack.length - 3} MORE
                        </span>
                      )}
                    </div>

                    {/* Divider line */}
                    <div className="h-px bg-zinc-100 w-full" />

                    {/* Actions Links */}
                    <div className="flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-400 hover:text-black font-semibold text-[10px] font-mono flex items-center gap-1.5 transition-colors group-link"
                          aria-label={`GitHub Repository for ${project.title}`}
                        >
                          <Github size={14} />
                          SOURCE
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-400 hover:text-black font-semibold text-[10px] font-mono flex items-center gap-1.5 transition-colors group-link"
                          aria-label={`Live Demo for ${project.title}`}
                        >
                          <ExternalLink size={14} />
                          LIVE_PREVIEW
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* View All Projects Button */}
        {projects.length >= 5 && (
          <div className="flex justify-center mt-16">
            <Link
              href="/projects"
              className="bg-black hover:bg-zinc-900 text-white hover:scale-105 px-8 py-4 rounded-full text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <span>SEE ALL PROJECTS</span>
              <span className="bg-white/20 text-white text-[10px] font-mono px-2 py-0.5 rounded-full">
                {projects.length}
              </span>
            </Link>
          </div>
        )}
      </div>

      {/* Lightbox Gallery Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="relative w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl h-[75vh] md:h-[80vh] max-h-[700px]"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const galleryImages = selectedProject.gallery || [];
                const inactiveImages = [];
                if (galleryImages.length > 1) {
                  for (let offset = 1; offset <= Math.min(2, galleryImages.length - 1); offset++) {
                    const index = (activeImageIndex + offset) % galleryImages.length;
                    inactiveImages.push({
                      img: galleryImages[index],
                      index: index
                    });
                  }
                }
                const hasMultipleImages = galleryImages.length > 1;

                return (
                  <div className="relative w-full h-full overflow-hidden">
                    {/* Full-bleed Active Image Background */}
                    {galleryImages.length > 0 ? (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeImageIndex}
                          initial={{ opacity: 0, scale: 1.02 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.4, ease: "easeInOut" }}
                          className="absolute inset-0 w-full h-full"
                        >
                          <Image
                            src={galleryImages[activeImageIndex]}
                            alt={`${selectedProject.title} active slide`}
                            fill
                            sizes="(max-w-1024px) 100vw, 80vw"
                            className={selectedProject.mobileApp ? "object-contain scale-90" : "object-contain"}
                            priority
                          />
                        </motion.div>
                      </AnimatePresence>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-zinc-500 font-mono text-xs">
                        NO_IMAGE_AVAILABLE
                      </div>
                    )}

                    {/* Subtle dark gradient overlay at the bottom and top for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/50 pointer-events-none z-10" />

                    {/* Top Left: Screenshot Count / Category Info */}
                    <div className="absolute top-6 left-6 z-40 font-mono text-[9px] md:text-[10px] tracking-widest text-zinc-300 uppercase bg-black/45 backdrop-blur-sm px-3.5 py-1.5 rounded-md border border-white/10 shadow-lg">
                      04 // WORK_DECK {galleryImages.length > 1 ? `// PREVIEW ${String(activeImageIndex + 1).padStart(2, "0")}_${String(galleryImages.length).padStart(2, "0")}` : ""}
                    </div>

                    {/* Top Right: Close Button */}
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="absolute top-6 right-6 p-2.5 bg-black/40 hover:bg-white text-zinc-300 hover:text-black border border-white/10 hover:border-white rounded-full transition-all duration-300 hover:rotate-90 z-40 backdrop-blur-md cursor-pointer shadow-lg"
                      aria-label="Close gallery"
                    >
                      <X size={16} />
                    </button>

                    {/* Floating Previews Stack (Desktop: Right Center Side) */}
                    {hasMultipleImages && (
                      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:flex items-center z-30 select-none">
                        {inactiveImages.map((item, idx) => {
                          const isClickable = idx === 0;
                          return (
                            <motion.button
                              key={item.index}
                              layout
                              layoutId={`thumb-overlay-${item.index}`}
                              onClick={isClickable ? () => setActiveImageIndex(item.index) : undefined}
                              className={`thumb-stack-item relative w-36 aspect-[16/10] bg-zinc-900 border border-white/10 rounded-lg overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex-shrink-0 transition-colors duration-300 ${
                                isClickable ? "cursor-pointer hover:border-white" : "cursor-default pointer-events-none"
                              }`}
                              style={{
                                marginLeft: idx > 0 ? "-32px" : "0px",
                                zIndex: 20 - idx,
                                opacity: isClickable ? 0.95 : 0.4,
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 120,
                                damping: 20
                              }}
                              whileHover={isClickable ? { 
                                scale: 1.08, 
                                y: -8,
                                zIndex: 50,
                                transition: { duration: 0.2 } 
                              } : {}}
                              whileTap={isClickable ? { scale: 0.96 } : {}}
                            >
                              <Image
                                src={item.img}
                                alt={`thumbnail ${item.index}`}
                                fill
                                sizes="150px"
                                className={selectedProject.mobileApp ? "object-contain" : "object-cover"}
                              />
                              <div className={`absolute inset-0 bg-black/20 ${isClickable ? "hover:bg-transparent" : ""} transition-colors duration-300`} />
                            </motion.button>
                          );
                        })}
                      </div>
                    )}

                    {/* Floating Previews Stack (Mobile: Right Center Side) */}
                    {hasMultipleImages && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex md:hidden items-center z-30 select-none">
                        {inactiveImages.map((item, idx) => {
                          const isClickable = idx === 0;
                          return (
                            <motion.button
                              key={item.index}
                              layout
                              layoutId={`thumb-overlay-mobile-${item.index}`}
                              onClick={isClickable ? () => setActiveImageIndex(item.index) : undefined}
                              className={`thumb-stack-item relative w-20 aspect-[16/10] bg-zinc-900 border border-white/20 rounded shadow-md flex-shrink-0 transition-colors duration-300 ${
                                isClickable ? "" : "pointer-events-none"
                              }`}
                              style={{
                                marginLeft: idx > 0 ? "-12px" : "0px",
                                zIndex: 20 - idx,
                                opacity: isClickable ? 0.95 : 0.4,
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 120,
                                damping: 20
                              }}
                            >
                              <Image
                                src={item.img}
                                alt={`thumbnail ${item.index}`}
                                fill
                                sizes="80px"
                                className={selectedProject.mobileApp ? "object-contain" : "object-cover"}
                              />
                            </motion.button>
                          );
                        })}
                      </div>
                    )}

                    {/* Navigation Arrows for Accessibility */}
                    {hasMultipleImages && (
                      <>
                        <button
                          onClick={() =>
                            setActiveImageIndex(
                              (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
                            )
                          }
                          className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-white text-white hover:text-black border border-white/10 hover:border-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md z-20 opacity-0 group-hover/carousel:opacity-100 cursor-pointer shadow-md"
                          aria-label="Previous slide"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          onClick={() =>
                            setActiveImageIndex((prev) => (prev + 1) % galleryImages.length)
                          }
                          className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-white text-white hover:text-black border border-white/10 hover:border-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md z-20 opacity-0 group-hover/carousel:opacity-100 cursor-pointer shadow-md"
                          aria-label="Next slide"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}

                    {/* Floating Project Metadata (Bottom Right on Desktop, Bottom Left on Mobile) */}
                    <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-8 md:bottom-8 z-30 flex flex-col items-start md:items-end text-left md:text-right max-w-sm md:max-w-xl pointer-events-auto space-y-4">
                      {/* Title */}
                      <div className="space-y-1">
                        <h4 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                          {selectedProject.title}
                        </h4>
                      </div>

                      {/* Description */}
                      <p className="text-zinc-200 text-xs md:text-sm font-medium leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] max-w-md md:max-w-lg">
                        {selectedProject.description}
                      </p>

                      {/* Tech stack capsules */}
                      <div className="flex flex-wrap gap-1.5 justify-start md:justify-end">
                        {selectedProject.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="bg-black/40 text-zinc-100 text-[9px] font-bold font-mono tracking-wide px-2.5 py-1 rounded-md border border-white/10 backdrop-blur-md shadow-sm animate-fade-in"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons Links */}
                      <div className="flex items-center gap-3 pt-2">
                        {selectedProject.demoUrl && (
                          <a
                            href={selectedProject.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white hover:bg-zinc-200 text-black px-4 py-2.5 rounded-xl text-[10px] font-bold tracking-widest font-mono flex items-center gap-1.5 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 cursor-pointer"
                          >
                            <ExternalLink size={12} />
                            LIVE_PREVIEW
                          </a>
                        )}
                        {selectedProject.githubUrl && (
                          <a
                            href={selectedProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-white/20 hover:border-white text-white bg-black/45 hover:bg-black/60 px-4 py-2.5 rounded-xl text-[10px] font-bold tracking-widest font-mono flex items-center gap-1.5 transition-all duration-300 backdrop-blur-md shadow-md hover:scale-105 cursor-pointer"
                          >
                            <Github size={12} />
                            SOURCE_CODE
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
