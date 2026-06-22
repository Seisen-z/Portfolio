"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Github, Linkedin, Twitter, Facebook } from "./icons";
import { portfolioData } from "@/data/portfolio";

export default function Contact() {
  const { email, phone, address, messagePlaceholder } = portfolioData.contact;
  const { socials } = portfolioData.personalInfo;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus("error");
      setErrorMessage("Please fill out all required fields.");
      return;
    }

    setFormStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to send.");
      }

      setFormStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      setFormStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-zinc-50 border-t border-zinc-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-mono tracking-widest uppercase text-zinc-400">
              05 // COLLABORATE
            </span>
            <div className="h-px bg-zinc-200 flex-grow" />
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight text-black">
            Let's Talk Shop
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column: Contact details & Social Link Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <h4 className="text-2xl font-bold tracking-tight text-zinc-900">
                Have a project or partnership in mind?
              </h4>
              <p className="text-zinc-600 leading-relaxed text-base md:text-lg">
                I'm currently accepting select freelance projects, agency contracts, and full-time technical opportunities. Drop a line, and let's construct something premium.
              </p>
            </div>

            {/* Direct Information Blocks */}
            <div className="space-y-6">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-4 p-4 bg-white border border-zinc-200 rounded-xl hover:border-black transition-colors duration-300 group"
              >
                <div className="w-10 h-10 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-150 text-zinc-500 group-hover:text-black group-hover:bg-zinc-100 transition-colors">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">EMAIL_US</p>
                  <p className="text-sm font-semibold text-black">{email}</p>
                </div>
              </a>

              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-4 p-4 bg-white border border-zinc-200 rounded-xl hover:border-black transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-150 text-zinc-500 group-hover:text-black group-hover:bg-zinc-100 transition-colors">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">CALL_DIRECT</p>
                    <p className="text-sm font-semibold text-black">{phone}</p>
                  </div>
                </a>
              )}

              {address && (
                <div className="flex items-center gap-4 p-4 bg-white border border-zinc-200 rounded-xl">
                  <div className="w-10 h-10 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-150 text-zinc-500">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">LOCATION</p>
                    <p className="text-sm font-semibold text-black">{address}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Social profiles list */}
            <div className="space-y-4">
              <p className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                SOCIAL_NETWORKS
              </p>
              <div className="flex items-center gap-4">
                {socials.github && (
                  <a
                    href={socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white border border-zinc-200 rounded-full flex items-center justify-center text-zinc-500 hover:text-black hover:border-black transition-all duration-300"
                    aria-label="GitHub Profile"
                  >
                    <Github size={18} />
                  </a>
                )}
                {socials.linkedin && (
                  <a
                    href={socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white border border-zinc-200 rounded-full flex items-center justify-center text-zinc-500 hover:text-black hover:border-black transition-all duration-300"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin size={18} />
                  </a>
                )}
                {socials.twitter && (
                  <a
                    href={socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white border border-zinc-200 rounded-full flex items-center justify-center text-zinc-500 hover:text-black hover:border-black transition-all duration-300"
                    aria-label="Twitter Profile"
                  >
                    <Twitter size={18} />
                  </a>
                )}
                {socials.facebook && (
                  <a
                    href={socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white border border-zinc-200 rounded-full flex items-center justify-center text-zinc-500 hover:text-black hover:border-black transition-all duration-300"
                    aria-label="Facebook Profile"
                  >
                    <Facebook size={18} />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-zinc-200 p-8 md:p-10 rounded-3xl shadow-sm">
              <AnimatePresence mode="wait">
                {formStatus === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-12 text-center space-y-4"
                  >
                    <CheckCircle2 size={48} className="text-black" />
                    <h5 className="text-2xl font-bold tracking-tight text-black">
                      Message Dispatched!
                    </h5>
                    <p className="text-zinc-500 text-sm max-w-sm">
                      Thank you for reaching out. I've received your details and will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setFormStatus("idle")}
                      className="mt-6 border border-black hover:bg-black hover:text-white text-black font-semibold text-xs font-mono tracking-wider px-6 py-3 rounded-full transition-all duration-300"
                    >
                      SEND_ANOTHER_MESSAGE
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="block text-xs font-bold font-mono text-zinc-600 uppercase"
                        >
                          Full Name <span className="text-black">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-black placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-350"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="block text-xs font-bold font-mono text-zinc-600 uppercase"
                        >
                          Email Address <span className="text-black">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-black placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-350"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="subject"
                        className="block text-xs font-bold font-mono text-zinc-600 uppercase"
                      >
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project Consultation / Contract Job"
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-black placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-350"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="block text-xs font-bold font-mono text-zinc-600 uppercase"
                      >
                        Your Message <span className="text-black">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={messagePlaceholder || "Share your vision..."}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-black placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-350 resize-none"
                      />
                    </div>

                    {formStatus === "error" && (
                      <div className="p-4 bg-red-50 border border-red-100 text-red-700 text-xs rounded-xl font-mono">
                        {errorMessage}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={formStatus === "sending"}
                      className="w-full group bg-black hover:bg-zinc-900 disabled:bg-zinc-800 text-white py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      {formStatus === "sending" ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          DISPATCHING_MESSAGE...
                        </>
                      ) : (
                        <>
                          <Send size={16} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                          SEND_MESSAGE
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
