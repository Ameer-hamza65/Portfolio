"use client";

import type React from "react";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Code,
  Database,
  Server,
  Globe,
  Layers,
  GitBranch,
  Palette,
  Braces,
  FileCode,
  LayoutGrid,
  Cloud,
  Repeat,
  Brain,
  Cpu,
  Bot,
  Workflow,
  Zap,
  Network,
  Eye,
  Settings,
  LineChart,
  BarChart,
  Binary,
  Wrench,
  Focus,
  MessageSquare,
  Container,
  FileText,
  Search
} from "lucide-react";
import TextScrambleLoop from "./ui/text-scramble-effect";
import { portfolioProfile } from "@/lib/portfolio-data";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: { name: string; icon: React.ReactNode }[];
}

export default function SkillsSection() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Frontend Development",
      icon: <Globe className="h-5 w-5" />,
      skills: [
        { name: "HTML", icon: <Code className="h-4 w-4" /> },
        { name: "CSS", icon: <Palette className="h-4 w-4" /> },
        { name: "Tailwind CSS", icon: <Palette className="h-4 w-4" /> },
        { name: "JavaScript", icon: <Braces className="h-4 w-4" /> },
        { name: "React", icon: <LayoutGrid className="h-4 w-4" /> },
      ],
    },
    {
      title: "Machine Learning",
      icon: <Brain className="h-5 w-5" />,
      skills: [
        { name: "NumPy", icon: <Database className="h-4 w-4" /> },
        { name: "Pandas", icon: <Database className="h-4 w-4" /> },
        { name: "Matplotlib", icon: <LineChart className="h-4 w-4" /> },
        { name: "Seaborn", icon: <BarChart className="h-4 w-4" /> },
        { name: "Scikit Learn", icon: <Binary className="h-4 w-4" /> },
        { name: "PyTorch", icon: <Cpu className="h-4 w-4" /> },
        { name: "TensorFlow", icon: <Cpu className="h-4 w-4" /> },
      ],
    },
    {
      title: "Computer Vision",
      icon: <Eye className="h-5 w-5" />,
      skills: [
        { name: "CNN", icon: <Network className="h-4 w-4" /> },
        { name: "YOLO", icon: <Focus className="h-4 w-4" /> },
        { name: "OpenCV", icon: <Eye className="h-4 w-4" /> },
        { name: "Object Detection", icon: <Focus className="h-4 w-4" /> },
        { name: "OCR", icon: <FileText className="h-4 w-4" /> },
      ],
    },
    {
      title: "Generative AI",
      icon: <Bot className="h-5 w-5" />,
      skills: [
        { name: "LLMs", icon: <MessageSquare className="h-4 w-4" /> },
        { name: "HuggingFace", icon: <Bot className="h-4 w-4" /> },
        { name: "Fine Tuning", icon: <Wrench className="h-4 w-4" /> },
        { name: "LoRA & QLoRA", icon: <Settings className="h-4 w-4" /> },
        { name: "GGUF", icon: <Database className="h-4 w-4" /> },
        { name: "RAG", icon: <Search className="h-4 w-4" /> },
      ],
    },
    {
      title: "AI Automation",
      icon: <Workflow className="h-5 w-5" />,
      skills: [
        { name: "n8n", icon: <Workflow className="h-4 w-4" /> },
        { name: "Zapier", icon: <Zap className="h-4 w-4" /> },
        { name: "Make.com", icon: <Zap className="h-4 w-4" /> },
        { name: "LangChain", icon: <Network className="h-4 w-4" /> },
        { name: "LangGraph", icon: <Network className="h-4 w-4" /> },
        { name: "MCP", icon: <Server className="h-4 w-4" /> },
        { name: "CRMs", icon: <Database className="h-4 w-4" /> },
      ],
    },
    {
      title: "Cloud & Deployment",
      icon: <Cloud className="h-5 w-5" />,
      skills: [
        { name: "Docker", icon: <Container className="h-4 w-4" /> },
        { name: "AWS", icon: <Cloud className="h-4 w-4" /> },
        { name: "Azure", icon: <Cloud className="h-4 w-4" /> },
        { name: "VPS", icon: <Server className="h-4 w-4" /> },
      ],
    },
  ];

  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative py-24 bg-gray-950">
      <div className="section-container">
        <motion.h2
          id="skills-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title text-gradient font-grotesk"
        >
          <TextScrambleLoop text="Skills & Tech Stack" />
        </motion.h2>

        <Tabs defaultValue="frontend" aria-label="Technical skill categories" className="w-full">
          <div className="w-full flex justify-center pb-4 mb-10 px-2">
            <TabsList aria-label="Select skill category" className="bg-gray-900/60 backdrop-blur-xl border border-white/10 p-2 rounded-2xl flex flex-wrap justify-center h-auto gap-2 sm:gap-3 w-full max-w-5xl">
              {skillCategories.map((category) => (
                <TabsTrigger
                  key={category.title}
                  value={category.title.toLowerCase().split(" ")[0]}
                  aria-label={`View ${category.title}`}
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-500 data-[state=active]:text-white data-[state=active]:shadow-glow-sm text-gray-300 flex items-center justify-center gap-2 py-2.5 px-4 sm:px-5 rounded-xl text-sm font-medium transition-all duration-300 hover:text-white shrink-0"
                >
                  <span aria-hidden="true">{category.icon}</span>
                  <span>{category.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {skillCategories.map((category) => (
            <TabsContent
              key={category.title}
              value={category.title.toLowerCase().split(" ")[0]}
              className="mt-0 animate-fade-in focus-visible:outline-none"
            >
              <div className="glass-card rounded-2xl p-5 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-gradient font-grotesk flex items-center gap-3">
                  <span className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex-shrink-0" aria-hidden="true">
                    {category.icon}
                  </span>{" "}
                  <TextScrambleLoop
                    text={category.title}
                    className="inline break-words"
                  />
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6" role="list" aria-label={`${category.title} list`}>
                  {category.skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.08 }}
                      whileHover={{ y: -6, scale: 1.03 }}
                    >
                      <Card className="glass-card border-white/10 hover:border-blue-400/60 hover:shadow-glow-sm transition-all duration-300 h-full">
                        <CardContent className="p-4 sm:p-6 flex flex-col items-center text-center justify-center">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-blue-500/15 to-teal-400/10 border border-blue-500/20 flex items-center justify-center mb-3 sm:mb-4 text-blue-400 shadow-inner group-hover:scale-110 transition-transform flex-shrink-0" aria-hidden="true">
                            {skill.icon}
                          </div>
                          <h4 className="font-semibold text-white text-xs sm:text-sm md:text-base tracking-tight break-words">{skill.name}</h4>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14"
        >
          <div className="glass-card rounded-2xl p-6 sm:p-8 border-blue-500/20 shadow-glow-sm">
            <h3 className="text-xl sm:text-2xl font-bold mb-6 text-center font-grotesk text-white">
              <TextScrambleLoop text="AI & Developer Tooling" />
            </h3>
            <div
              className="relative flex w-full overflow-hidden py-4 group"
              role="region"
              aria-label="AI and developer tooling technologies marquee"
            >
              <div className="flex w-max animate-marquee space-x-4 group-hover:[animation-play-state:paused]">
                {[...portfolioProfile.skills.toolsAndTechnologies, ...portfolioProfile.skills.toolsAndTechnologies].map((tool, index) => (
                  <div
                    key={index}
                    className="px-6 py-3 bg-white/[0.04] backdrop-blur-md rounded-full text-sm border border-white/10 hover:border-blue-400/60 hover:text-blue-300 hover:bg-blue-500/10 transition-all font-medium whitespace-nowrap cursor-default shadow-sm hover:scale-105"
                  >
                    {tool}
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-gray-950 to-transparent" aria-hidden="true"></div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-gray-950 to-transparent" aria-hidden="true"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
