"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  link?: string;
}

export default function ProjectCard({
  title,
  description,
  image,
  link,
}: ProjectCardProps) {
  return (
    <motion.div
      className="glass-card rounded-2xl overflow-hidden shadow-xl border border-white/10 hover:border-blue-400/60 transition-all duration-300 group hover:shadow-glow-sm hover:-translate-y-1.5 flex flex-col h-full"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="relative w-full h-60 overflow-hidden bg-gray-950">
        <Image
          src={image}
          alt={`Screenshot preview of ${title}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-60 pointer-events-none" />
      </div>
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl font-bold font-grotesk text-white mb-2 group-hover:text-blue-400 transition-colors">{title}</h3>
          <p className="text-gray-300 text-sm leading-relaxed mb-6">{description}</p>
        </div>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View project ${title} (opens in new tab)`}
            className="inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-semibold rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all duration-300 shadow-glow-sm hover:scale-[1.02] text-center"
          >
            View Project
          </a>
        )}
      </div>
    </motion.div>
  );
}