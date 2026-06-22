"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { name } = portfolioData.personalInfo;

  return (
    <footer className="bg-white border-t border-zinc-150 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center font-mono text-xs">
            ZD
          </span>
          <p className="text-xs text-zinc-500 font-mono">
            © {currentYear} {name.toUpperCase()}. ALL RIGHTS RESERVED.
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <p className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">
            DESIGNED & BUILT BY {name.split(" ")[0].toUpperCase()}
          </p>
          <a
            href="#hero"
            className="text-xs font-bold font-mono text-zinc-500 hover:text-black transition-colors"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            BACK_TO_TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
