"use client";

import PortfolioComponent from "@/components/ui/project-component";
import { useState } from "react";
import { useRouter } from "next/navigation";
import TextScrambleLoop from "@/components/ui/text-scramble-effect";
import {
  useMarkInternalNavigation,
  markInternalNavigationToHome,
} from "@/hooks/use-intro-animation";
import { allProjects } from "@/lib/portfolio-data";

export default function ProjectsSection() {
  const router = useRouter();
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredProjects = allProjects.filter((project) => {
    if (categoryFilter === "All") return true;
    return project.category === categoryFilter;
  });

  // Mark that user has navigated within the site
  useMarkInternalNavigation();

  return (
    <section className="relative pt-6 md:pt-12 pb-16 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile: Header with back button and centered title */}
        <div className="block sm:hidden mb-8">
          <div className="relative flex items-center justify-center mb-4">
            <button
              className="absolute left-0 flex items-center gap-2 px-3 py-2 text-white bg-gray-900/80 hover:bg-gray-800 rounded-xl border border-white/10 hover:border-blue-400/50 backdrop-blur-md transition-all duration-300 shadow-sm"
              aria-label="Back to home page"
              onClick={() => {
                markInternalNavigationToHome();
                router.back();
              }}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back
            </button>
            <h1 className="text-white text-2xl font-bold font-grotesk text-gradient">
              <TextScrambleLoop
                text="Stuff I Built"
              />
            </h1>
          </div>
        </div>

        {/* Desktop: Original layout */}
        <div className="hidden sm:flex items-center justify-between mb-8 md:mb-12">
          <button
            className="flex items-center gap-2 px-4 py-2 text-white bg-gray-900/80 hover:bg-gray-800 rounded-xl border border-white/10 hover:border-blue-400/50 backdrop-blur-md transition-all duration-300 ml-8 md:ml-16 shadow-sm hover:scale-105"
            aria-label="Back to home page"
            onClick={() => {
              markInternalNavigationToHome();
              router.back();
            }}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back
          </button>
          <h1 className="text-white text-3xl md:text-4xl font-extrabold font-grotesk text-gradient absolute left-1/2 transform -translate-x-1/2">
            <TextScrambleLoop
              text="Stuff I Built"
            />
          </h1>
        </div>

        <div role="region" aria-label="Filter projects by category" className="flex items-center justify-start sm:justify-center overflow-x-auto max-w-full pb-3 mb-10 gap-2.5 sm:gap-3 no-scrollbar scroll-smooth">
          <button
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 shrink-0 whitespace-nowrap ${
              categoryFilter === "All"
                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-glow-sm scale-105"
                : "bg-white/[0.04] text-gray-300 border border-white/10 hover:border-blue-400/50 hover:text-white backdrop-blur-md"
            }`}
            aria-pressed={categoryFilter === "All"}
            aria-label="Filter all projects"
            onClick={() => setCategoryFilter("All")}
          >
            All Projects
          </button>
          <button
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 shrink-0 whitespace-nowrap ${
              categoryFilter === "AI & ML"
                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-glow-sm scale-105"
                : "bg-white/[0.04] text-gray-300 border border-white/10 hover:border-blue-400/50 hover:text-white backdrop-blur-md"
            }`}
            aria-pressed={categoryFilter === "AI & ML"}
            aria-label="Filter by AI and Machine Learning projects"
            onClick={() => setCategoryFilter("AI & ML")}
          >
            AI & ML
          </button>
          <button
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 shrink-0 whitespace-nowrap ${
              categoryFilter === "Automation"
                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-glow-sm scale-105"
                : "bg-white/[0.04] text-gray-300 border border-white/10 hover:border-blue-400/50 hover:text-white backdrop-blur-md"
            }`}
            aria-pressed={categoryFilter === "Automation"}
            aria-label="Filter by Automation projects"
            onClick={() => setCategoryFilter("Automation")}
          >
            Automation
          </button>
        </div>

        <div className="space-y-8 md:space-y-12 lg:space-y-16">
          {filteredProjects.map((project, index) => (
            <div key={index} className="max-w-7xl mx-auto">
              <PortfolioComponent
                title={project.title}
                projectHeading={project.projectHeading}
                description={project.description}
                imageUrl={project.imageUrl}
                features={project.features}
                techstack={project.techstack}
                projectUrl={project.projectUrl}
                theme={project.theme}
                gradient_from={project.gradient_from}
                gradient_via={project.gradient_via}
                gradient_to={project.gradient_to}
                githubUrl={project.githubUrl}
              />
            </div>
          ))}
        </div>

        <section
          className="sr-only"
          aria-label="Machine readable project details"
        >
          <h1>Projects by Ameer Hamza</h1>
          <ul>
            {allProjects.map((project) => (
              <li key={project.projectHeading}>
                {project.title} | {project.description} | Features:{" "}
                {project.features.join(" | ")} | Tech:{" "}
                {Object.keys(project.techstack).join(", ")} | URL:{" "}
                {project.projectUrl || project.githubUrl} | GitHub:{" "}
                {project.githubUrl}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
