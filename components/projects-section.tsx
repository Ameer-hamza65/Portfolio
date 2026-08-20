"use client";

import PortfolioComponent from "./ui/project-component";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { allProjects } from "@/lib/portfolio-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import TextScrambleLoop from "./ui/text-scramble-effect";

export default function ProjectsSection() {
  const router = useRouter();

  const categories = ["All", ...Array.from(new Set(allProjects.map((p) => p.category).filter(Boolean)))];

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative bg-gray-950 py-16">
      <div className="section-container">
        <h2 id="projects-heading" className="section-title pt-4 font-grotesk text-gradient">
          <TextScrambleLoop text="Stuff I Built" />
        </h2>
        
        <Tabs defaultValue="All" aria-label="Project categories" className="w-full mb-8">
          <div className="w-full flex justify-start sm:justify-center overflow-x-auto pb-3 mb-8 no-scrollbar scroll-smooth">
            <TabsList aria-label="Filter projects by category" className="bg-gray-900/60 backdrop-blur-xl border border-white/10 p-1.5 rounded-2xl inline-flex flex-nowrap sm:flex-wrap h-auto gap-1 shrink-0">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat as string}
                  value={cat as string}
                  aria-label={`Filter by ${cat} projects`}
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-500 data-[state=active]:text-white data-[state=active]:shadow-glow-sm px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 text-gray-300 hover:text-white shrink-0 whitespace-nowrap"
                >
                  {cat as string}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((cat) => (
            <TabsContent key={cat as string} value={cat as string} className="mt-0 animate-fade-in focus-visible:outline-none">
              <div>
                {allProjects
                  .filter((project) => cat === "All" || project.category === cat)
                  .map((project, index) => (
                    <PortfolioComponent
                      key={index}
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
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="flex justify-center pb-12">
          <Button
            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-4 text-base font-semibold rounded-2xl transition-all duration-300 hover:scale-105 shadow-glow-sm hover:shadow-glow-md"
            aria-label="View all projects on the dedicated projects page"
            onClick={() => router.push("/projects")}
          >
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
