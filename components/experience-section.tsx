"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  Award,
  ArrowUpRight,
  Download,
  FileText,
  Medal,
  Lock,
  Unlock,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import TextScrambleLoop from "./ui/text-scramble-effect";
import { portfolioProfile, certifications } from "@/lib/portfolio-data";

interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  type: "work" | "achievement";
  link?: string;
  experienceCertificate?: string;
  image?: string;
}

interface certification {
  title: string;
  badge?: string;
  issuer: string;
}

export default function ExperienceSection() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [hoveredAchievement, setHoveredAchievement] = useState<number | null>(
    null,
  );

  const workExperiences = portfolioProfile.workExperience;

  return (
    <section aria-label="Experience, achievements, and credentials" className="relative py-12 pb-8 bg-gray-950">
      {/* Work Experience Section */}
      <div
        id="experience"
        aria-labelledby="work-experience-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12"
      >
        <motion.h2
          id="work-experience-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title text-gradient font-grotesk"
        >
          <TextScrambleLoop
            text="Work Experience"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold"
          />
        </motion.h2>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-blue-400 opacity-50" aria-hidden="true"></div>

            {workExperiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`mb-8 md:mb-12 flex ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-start relative`}
              >
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 border-4 border-gray-950 shadow-glow-sm z-10" aria-hidden="true"></div>

                <div
                  className={`w-full md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <Card className="glass-card border-white/10 hover:border-blue-400/60 hover:shadow-glow-sm transition-all duration-300 card-hover rounded-2xl">
                    <CardContent className="p-5 sm:p-6">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20" aria-hidden="true">
                          <Briefcase className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-bold font-grotesk text-lg text-white">
                            <TextScrambleLoop
                              text={experience.title}
                              className=""
                            />
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-400 font-medium">
                            {experience.company}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-gray-300 leading-relaxed mb-5">
                        {experience.description}
                      </p>

                      <div className="flex justify-between items-center flex-wrap gap-2 pt-2 border-t border-white/5">
                        <Badge
                          variant="outline"
                          className="border-blue-500/30 bg-blue-500/5 text-blue-300 text-xs px-3 py-1 rounded-lg"
                        >
                          {experience.period}
                        </Badge>

                        {(experience as any).experienceCertificate && (
                          <Dialog
                            onOpenChange={(open) => {
                              if (open) setIsLoading(true);
                            }}
                          >
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                aria-label={`View internship certificate for ${experience.title}`}
                                className="flex items-center gap-1.5 text-xs border-white/15 bg-white/[0.04] text-blue-300 hover:bg-blue-500/20 hover:text-white rounded-lg transition-all"
                              >
                                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                                Experience Certificate
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl w-[90vw] max-h-[90vh] flex flex-col bg-gray-950/95 backdrop-blur-2xl border-white/15 rounded-2xl mt-4 shadow-2xl">
                              <DialogHeader>
                                <DialogTitle className="text-xl font-bold font-grotesk text-white">
                                  {experience.title} - Internship Certificate
                                </DialogTitle>
                              </DialogHeader>

                              <div className="flex-1 overflow-hidden rounded-xl border border-white/10 mt-4 relative">
                                {isLoading && (
                                  <div className="absolute inset-0 flex items-center justify-center bg-gray-950/80 backdrop-blur-sm z-10" role="status" aria-label="Loading certificate">
                                    <div className="flex flex-col items-center">
                                      <div className="h-8 w-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin mb-2" aria-hidden="true"></div>
                                      <p className="text-sm text-gray-400">
                                        Loading certificate...
                                      </p>
                                    </div>
                                  </div>
                                )}
                                <iframe
                                  src={`${(experience as any).experienceCertificate}#toolbar=0`}
                                  className="w-full h-[60vh] rounded-xl"
                                  title={`Internship certificate for ${experience.title}`}
                                  onLoad={() => setIsLoading(false)}
                                />
                              </div>

                              <DialogFooter className="mt-0 flex justify-between items-center">
                                <div className="flex gap-2">
                                  <a
                                    href={(experience as any).experienceCertificate}
                                    download
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Download internship certificate for ${experience.title}`}
                                  >
                                    <Button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white rounded-xl shadow-glow-sm">
                                      <Download className="h-4 w-4 mr-1" aria-hidden="true" />
                                      Download
                                    </Button>
                                  </a>
                                </div>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        )}

                        <a
                          href={experience.link || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${experience.company} website (opens in new tab)`}
                          className="inline-block transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-gray-900 rounded-lg"
                        >
                          <Badge
                            variant="outline"
                            className="bg-gradient-to-r from-blue-600 to-blue-500 text-white border-0 text-xs px-3 py-1 shadow-glow-sm flex items-center gap-1 font-medium hover:from-blue-500 hover:to-blue-600 rounded-lg"
                          >
                            <span>Work</span>
                            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                          </Badge>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>



      {/* Additional Certifications & Badges Section */}
      <div
        id="additional-certifications"
        aria-labelledby="badges-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20"
      >
        <motion.h2
          id="badges-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="section-title text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-14 text-gradient font-grotesk"
        >
          <TextScrambleLoop text="Credentials & Honors" />
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto px-4"
        >
          <div className="glass-card rounded-3xl p-5 sm:p-8 md:p-10 border-blue-500/20 shadow-glow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6" role="list" aria-label="Badges and Credentials list">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 * index,
                    type: "spring",
                    stiffness: 100,
                  }}
                  whileHover={{
                    y: -5,
                    scale: 1.02,
                  }}
                  className="p-6 bg-white/[0.03] backdrop-blur-md rounded-2xl border border-white/10 hover:border-blue-400/50 hover:bg-blue-500/10 transition-all group shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-500/10 p-3 rounded-xl border border-blue-500/20 group-hover:bg-blue-500/20 group-hover:border-blue-400/40 transition-all text-blue-400" aria-hidden="true">
                      <Medal className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-base sm:text-lg font-grotesk text-white group-hover:text-blue-300 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-400 mt-1">
                        {cert.subtitle}
                      </p>
                      {cert?.image && (
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="mt-3"
                        >
                          <Image
                            src={`/${cert.image}`}
                            alt={`${cert.title} badge`}
                            width={80}
                            height={80}
                            className="rounded-xl border border-white/10 object-contain"
                            unoptimized
                          />
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
