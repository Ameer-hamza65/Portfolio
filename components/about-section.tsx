"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, MapPin, GraduationCap } from "lucide-react";
import TextScrambleLoop from "./ui/text-scramble-effect";

export default function AboutSection() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.5,
      },
    }),
  };

  const educationData = [
    {
      degree: "B.Tech Computer Science and Engineering",
      institution: "Keshav Memorial Institute Of Technology",
      period: "Nov 2022 - Feb 2026",
      grade: "CGPA: 8.5/10.0",
    },
    {
      degree: "Intermediate Education",
      institution: "Keshav Smarak Junior College",
      period: "2020 - 2022",
      grade: "Marks: 977/1000",
    },
    {
      degree: "Secondary Schooling",
      institution: "Gowtham Model School",
      period: "2020",
      grade: "CGPA: 10.0/10.0",
    },
  ];

  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 bg-gray-950">
      <div className="section-container">
        <motion.h2
          id="about-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title text-gradient font-grotesk"
        >
          <TextScrambleLoop text="My Professional Side" />
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="h-full"
          >
            <div className="gradient-border-box h-full">
              <div className="gradient-border-box-inner p-6 sm:p-8 flex flex-col justify-between h-full relative overflow-hidden">
                <div className="absolute inset-0 bg-dots opacity-20" aria-hidden="true"></div>
                <div className="relative z-10">
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8">
                    I am a developer who works on making software systems that
                    can grow and make a difference. I have worked on both
                    full-stack development and applied AI. I like using my
                    strong backend skills and modern web technologies to solve
                    real-world problems. I'm always looking for new ways to use
                    intelligent systems in real-life situations.
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-colors">
                      <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400" aria-hidden="true">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider text-gray-400 block font-medium">Email</span>
                        <a
                          href="mailto:ameerhmza547@gmail.com"
                          className="text-white text-sm sm:text-base hover:text-blue-400 transition-colors font-medium"
                          aria-label="Send email to ameerhmza547@gmail.com"
                        >
                          ameerhmza547@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-colors">
                      <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400" aria-hidden="true">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider text-gray-400 block font-medium">Location</span>
                        <p className="text-white text-sm sm:text-base font-medium">
                          Hyderabad, Telangana, India
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-colors">
                      <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400" aria-hidden="true">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider text-gray-400 block font-medium">Education</span>
                        <p className="text-white text-sm sm:text-base font-medium">
                          B.Tech in Computer Science
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm uppercase tracking-wider text-gray-400 font-semibold mb-4">Core Areas</h3>
                    <div className="flex flex-wrap gap-2.5" role="list" aria-label="Core areas of expertise">
                      {[
                        "AI Engineering",
                        "LLM Apps (RAG / Agents)",
                        "Full-Stack Web Development",
                        "Backend APIs",
                        "React + Next.js",
                        "Node.js + Express",
                        "TypeScript",
                        "PostgreSQL",
                        "AWS EC2 & S3",
                        "DevOps Practices (CI/CD, Docker)",
                      ].map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/30 hover:border-blue-400/60 px-3 py-1 text-xs font-medium rounded-lg transition-all hover:scale-105"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h3 className="section-subtitle font-grotesk text-2xl">Education</h3>

              <div className="space-y-4">
                {educationData.map((edu, index) => (
                  <motion.div
                    key={index}
                    custom={index}
                    variants={fadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Card className="glass-card hover:border-blue-400/50 hover:shadow-glow-sm transition-all duration-300">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h4 className="font-bold text-base sm:text-lg text-white break-words">{edu.degree}</h4>
                          <Badge variant="outline" className="border-blue-500/30 text-blue-400 text-xs shrink-0 mt-0.5">
                            {edu.grade}
                          </Badge>
                        </div>
                        <p className="text-blue-400 text-xs sm:text-sm font-medium mb-3 break-words">{edu.institution}</p>
                        <div className="flex justify-between text-xs text-gray-400">
                          <span>{edu.period}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

