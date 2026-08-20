"use client";

import { motion } from "framer-motion";
import { certifications } from "@/lib/portfolio-data";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import TextScrambleLoop from "./ui/text-scramble-effect";

export default function CertificationsSection() {
  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="relative py-24 bg-gray-950">
      <div className="section-container">
        <motion.h2
          id="certifications-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title text-gradient font-grotesk mb-14"
        >
          <TextScrambleLoop text="Certifications & Badges" />
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" role="list" aria-label="Certifications list">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col group border border-white/10 hover:border-blue-400/60 hover:shadow-glow-sm transition-all duration-300">
                <div className="relative h-48 w-full bg-white/[0.04] backdrop-blur-md flex items-center justify-center p-4 border-b border-white/10">
                  <Image
                    src={`/${cert.image}`}
                    alt={`Certificate credential for ${cert.title} issued by ${cert.subtitle}`}
                    fill
                    className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-grotesk mb-2 text-white group-hover:text-blue-300 transition-colors break-words">{cert.title}</h3>
                    <p className="text-blue-400 text-sm font-medium mb-6 break-words">{cert.subtitle}</p>
                  </div>
                  
                  <div className="mt-auto flex flex-wrap gap-2 pt-2 border-t border-white/5">
                    {cert.links.map((link, linkIndex) => (
                      <a
                        key={linkIndex}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${link.name} for ${cert.title} (opens in new tab)`}
                        className="inline-flex items-center text-xs font-semibold text-gray-200 hover:text-white bg-white/[0.04] hover:bg-blue-500/20 px-3.5 py-1.5 rounded-full transition-all border border-white/10 hover:border-blue-400/50 hover:scale-105 shrink-0"
                      >
                        {link.name} <ExternalLink className="ml-1.5 h-3 w-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
