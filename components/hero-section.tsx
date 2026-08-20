"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Download, Mail } from "lucide-react";
import Image from "next/image";
import Typewriter from "./ui/type-writer";
import { portfolioProfile } from "@/lib/portfolio-data";

export default function HeroSection() {
  return (
    <section
      id="intro"
      aria-label="Introduction and Overview"
      className="relative min-h-screen flex items-center pt-20 pb-20"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1"
          >
            <div className="space-y-6">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-blue-400 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-2"
                >
                  Hey, I'm {portfolioProfile.name}
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-grotesk tracking-tight mb-4 text-white"
                >
                  <span className="sr-only">
                    {portfolioProfile.name} - {portfolioProfile.headline}
                  </span>
                  <span aria-hidden="true">
                    <Typewriter />
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-xl md:text-2xl text-gradient font-semibold tracking-tight"
                >
                  {portfolioProfile.headline}
                </motion.p>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl"
              >
                {portfolioProfile.summary}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <Button
                  className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white font-medium px-6 py-2.5 rounded-xl shadow-glow-sm hover:shadow-glow-md hover:scale-[1.03] transition-all duration-300"
                  aria-label="Get in touch - scroll to contact form"
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Get in Touch <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  className="border-white/20 bg-white/[0.04] backdrop-blur-md text-gray-200 hover:text-white hover:bg-white/10 hover:border-blue-400/50 rounded-xl px-6 py-2.5 hover:scale-[1.03] transition-all duration-300"
                  asChild
                >
                  <a
                    href="/resume.pdf"
                    download="Ameer_Hamza_Resume.pdf"
                    aria-label={`Download ${portfolioProfile.name}'s resume PDF`}
                  >
                    <Download className="mr-2 h-4 w-4" aria-hidden="true" /> Download Resume
                  </a>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex items-center gap-3 pt-2"
                role="group"
                aria-label="Social media profiles"
              >
                <motion.a
                  href={portfolioProfile.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Ameer's GitHub profile (opens in new tab)"
                  className="text-gray-400 hover:text-white transition-all p-3 rounded-full bg-white/[0.03] hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/40 shadow-sm"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </motion.a>
                <motion.a
                  href={portfolioProfile.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Ameer's LinkedIn profile (opens in new tab)"
                  className="text-gray-400 hover:text-white transition-all p-3 rounded-full bg-white/[0.03] hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/40 shadow-sm"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </motion.a>

                <motion.a
                  href={`mailto:${portfolioProfile.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send email to Ameer"
                  className="text-gray-400 hover:text-white transition-all p-3 rounded-full bg-white/[0.03] hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/40 shadow-sm"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Dynamic glowing ambient backdrop */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/30 via-indigo-500/20 to-teal-400/30 rounded-3xl blur-3xl animate-pulse-glow" aria-hidden="true"></div>
              
              {/* Glassmorphic border container */}
              <div className="relative p-[1.5px] rounded-3xl bg-gradient-to-br from-blue-500/50 via-teal-400/30 to-purple-500/40 shadow-2xl h-full w-full">
                <div className="relative bg-gray-950/80 backdrop-blur-xl rounded-[calc(1.5rem-1.5px)] p-4 sm:p-5 h-full w-full overflow-hidden border border-white/10">
                  <div className="absolute inset-0 bg-grid opacity-25" aria-hidden="true"></div>
                  <div className="h-full w-full rounded-2xl overflow-hidden relative shadow-inner">
                    <Image
                      src="/ameerHamzaPhoto.png"
                      alt={`Portrait photo of ${portfolioProfile.name}, AI, Web, and Cloud Engineer`}
                      fill
                      className="object-cover object-top transition-transform duration-700 hover:scale-105"
                      priority
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="animate-bounce"
        >
          <Button
            variant="ghost"
            size="icon"
            aria-label="Scroll down to About section"
            className="rounded-full border border-white/15 bg-gray-900/60 backdrop-blur-md hover:bg-blue-500/20 hover:border-blue-400/50 hover:text-white transition-all shadow-lg"
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
